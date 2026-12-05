"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { SessionUser } from "@/lib/local-auth";
import type { Rating } from "@/lib/srs";
import type { Skill, VocabularyWord } from "@/lib/types";
import { buildCourse, pairKeyOf, type LocalizedCourse, type LocalizedLesson } from "@/lib/i18n/curriculum";
import { LANGUAGES, type LangCode } from "@/lib/i18n/languages";
import { getUI, type UIText } from "@/lib/i18n/translations";
import {
  getOnboardingText,
  type DailyMinutes,
  type LearningLevel,
  type OnboardingText,
} from "@/lib/i18n/onboarding-translations";
import {
  addCustomWordToDeck,
  applyCardReview,
  completeOnboarding,
  countCompletedLessons,
  createInitialLearnerState,
  getNextLesson,
  getPairProgress,
  loadLearnerState,
  recordLessonAttempt,
  removeWordFromDeck,
  reopenOnboarding,
  saveLearnerState,
  saveWordsToDeck,
  setNativeLanguage,
  setTargetLanguage,
  type AttemptRecord,
  type LearnerState,
  type LessonProgressRecord,
  type SavedVocabRecord,
} from "@/lib/learner-store";

interface LearnerContextValue {
  user: SessionUser;
  hydrated: boolean;
  state: LearnerState;
  hasChosenNative: boolean;
  onboardingCompleted: boolean;
  nativeLang: LangCode;
  targetLang: LangCode;
  dailyMinutes: DailyMinutes;
  learningLevel: LearningLevel;
  ui: UIText;
  onboardingUi: OnboardingText;
  course: LocalizedCourse;
  progress: Record<string, LessonProgressRecord>;
  nextLesson: LocalizedLesson | null;
  completedCount: number;
  pairAttempts: AttemptRecord[];
  pairSavedWords: SavedVocabRecord[];
  dueWords: SavedVocabRecord[];
  speakingKey: string | null;
  speechSupported: boolean;
  toggleSpeak: (key: string, text: string, locale: string, rate?: number) => void;
  stopSpeech: () => void;
  selectNativeLang: (lang: LangCode) => void;
  selectTargetLang: (lang: LangCode) => void;
  finishOnboarding: (prefs: {
    nativeLang: LangCode;
    targetLang: LangCode;
    dailyMinutes: DailyMinutes;
    learningLevel: LearningLevel;
  }) => void;
  startReonboarding: () => void;
  completeLesson: (input: {
    lessonId: string;
    score: number;
    correct: number;
    total: number;
    passed: boolean;
    xp: number;
    durationSeconds: number;
    bySkill: { skill: Skill; correct: number; total: number }[];
  }) => { firstCompletion: boolean; nextState: LearnerState };
  saveLessonVocab: (words: VocabularyWord[]) => number;
  addCustomVocab: (term: string, translation: string) => void;
  removeVocab: (wordId: string) => void;
  reviewVocab: (wordId: string, rating: Rating) => void;
  logout: () => Promise<void>;
}

const LearnerContext = createContext<LearnerContextValue | null>(null);

export function LearnerProvider({ user, children }: { user: SessionUser; children: ReactNode }) {
  const [state, setState] = useState<LearnerState>(() => createInitialLearnerState());
  const [hydrated, setHydrated] = useState(false);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [speechSupported, setSpeechSupported] = useState(false);

  useEffect(() => {
    const loaded = loadLearnerState(user.key);
    setState(loaded);
    setHydrated(true);
    setSpeechSupported(typeof window !== "undefined" && "speechSynthesis" in window);
  }, [user.key]);

  // Continuous mandatory session enforcement across pages, back-button restores, and open tabs
  useEffect(() => {
    let active = true;
    const forceToLogin = () => {
      if (!active) return;
      const current = `${window.location.pathname}${window.location.search}`;
      const target = current && current !== "/" ? `/?next=${encodeURIComponent(current)}` : "/";
      window.location.replace(target);
    };

    const verifySession = async () => {
      try {
        const res = await fetch("/api/auth/me", {
          method: "GET",
          cache: "no-store",
          credentials: "same-origin",
        });
        if (!active) return;
        if (!res.ok) {
          forceToLogin();
          return;
        }
        const data = (await res.json().catch(() => null)) as { authenticated?: boolean; user?: { key?: string } } | null;
        if (!data?.authenticated || data.user?.key !== user.key) {
          forceToLogin();
        }
      } catch {
        // Ignore transient offline hiccups without stranding the user.
      }
    };

    const onVisibility = () => {
      if (document.visibilityState === "visible") void verifySession();
    };
    const onFocus = () => void verifySession();
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) void verifySession();
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === "lingua:session:logout") forceToLogin();
    };

    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== "undefined") {
      channel = new BroadcastChannel("lingua-session");
      channel.onmessage = (event) => {
        if (event.data === "logout") forceToLogin();
      };
    }

    const timer = window.setInterval(() => void verifySession(), 60_000);
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("storage", onStorage);

    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("storage", onStorage);
      channel?.close();
    };
  }, [user.key]);

  const hasChosenNative = state.nativeLang !== null;
  const nativeLang: LangCode = state.nativeLang ?? "en";
  const targetLang: LangCode = state.targetLang === nativeLang ? (nativeLang === "en" ? "te" : "en") : state.targetLang;

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = nativeLang;
    }
  }, [nativeLang]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const persist = useCallback(
    (updater: (prev: LearnerState) => LearnerState): LearnerState => {
      let result = state;
      setState((prev) => {
        result = updater(prev);
        saveLearnerState(user.key, result);
        return result;
      });
      return result;
    },
    [state, user.key],
  );

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingKey(null);
  }, []);

  const toggleSpeak = useCallback(
    (key: string, text: string, locale: string, rate = 0.92) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      if (speakingKey === key) {
        window.speechSynthesis.cancel();
        setSpeakingKey(null);
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = locale;
      utterance.rate = rate;
      // Pick a matching voice when available for clearer Indian/regional accents
      const voices = window.speechSynthesis.getVoices();
      const prefix = locale.toLowerCase().split("-")[0];
      const match =
        voices.find((v) => v.lang.toLowerCase() === locale.toLowerCase()) ??
        voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
      if (match) utterance.voice = match;
      utterance.onend = () => setSpeakingKey((cur) => (cur === key ? null : cur));
      utterance.onerror = () => setSpeakingKey((cur) => (cur === key ? null : cur));
      setSpeakingKey(key);
      window.speechSynthesis.speak(utterance);
    },
    [speakingKey],
  );

  const selectNativeLang = useCallback(
    (lang: LangCode) => {
      stopSpeech();
      persist((prev) => setNativeLanguage(prev, lang));
    },
    [persist, stopSpeech],
  );

  const selectTargetLang = useCallback(
    (lang: LangCode) => {
      stopSpeech();
      persist((prev) => setTargetLanguage(prev, lang));
    },
    [persist, stopSpeech],
  );

  const finishOnboarding = useCallback(
    (prefs: {
      nativeLang: LangCode;
      targetLang: LangCode;
      dailyMinutes: DailyMinutes;
      learningLevel: LearningLevel;
    }) => {
      stopSpeech();
      persist((prev) => completeOnboarding(prev, prefs));
    },
    [persist, stopSpeech],
  );

  const startReonboarding = useCallback(() => {
    stopSpeech();
    persist((prev) => reopenOnboarding(prev));
  }, [persist, stopSpeech]);

  const ui = useMemo(() => getUI(nativeLang), [nativeLang]);
  const onboardingUi = useMemo(() => getOnboardingText(nativeLang), [nativeLang]);
  const course = useMemo(() => buildCourse(nativeLang, targetLang), [nativeLang, targetLang]);
  const pairKey = useMemo(() => pairKeyOf(nativeLang, targetLang), [nativeLang, targetLang]);
  const progress = useMemo(() => getPairProgress(state, nativeLang, targetLang), [state, nativeLang, targetLang]);
  const nextLesson = useMemo(
    () => getNextLesson(course.flatLessons, progress, state.learningLevel),
    [course.flatLessons, progress, state.learningLevel],
  );
  const completedCount = useMemo(
    () => countCompletedLessons(course.flatLessons, progress),
    [course.flatLessons, progress],
  );

  const pairAttempts = useMemo(
    () => state.attempts.filter((a) => a.pairKey === pairKey),
    [state.attempts, pairKey],
  );

  const pairSavedWords = useMemo(
    () => state.savedWords.filter((w) => w.pairKey === pairKey),
    [state.savedWords, pairKey],
  );

  const dueWords = useMemo(() => {
    const now = Date.now();
    return pairSavedWords.filter((w) => new Date(w.due_at).getTime() <= now);
  }, [pairSavedWords]);

  const completeLesson = useCallback(
    (input: {
      lessonId: string;
      score: number;
      correct: number;
      total: number;
      passed: boolean;
      xp: number;
      durationSeconds: number;
      bySkill: { skill: Skill; correct: number; total: number }[];
    }) => {
      const outcome = recordLessonAttempt(state, {
        nativeLang,
        targetLang,
        ...input,
      });
      setState(outcome.nextState);
      saveLearnerState(user.key, outcome.nextState);
      return outcome;
    },
    [state, nativeLang, targetLang, user.key],
  );

  const saveLessonVocab = useCallback(
    (words: VocabularyWord[]) => {
      const { nextState, added } = saveWordsToDeck(state, pairKey, words);
      if (added > 0) {
        setState(nextState);
        saveLearnerState(user.key, nextState);
      }
      return added;
    },
    [state, pairKey, user.key],
  );

  const addCustomVocab = useCallback(
    (term: string, translation: string) => {
      persist((prev) => addCustomWordToDeck(prev, pairKey, term, translation));
    },
    [persist, pairKey],
  );

  const removeVocab = useCallback(
    (wordId: string) => {
      persist((prev) => removeWordFromDeck(prev, wordId));
    },
    [persist],
  );

  const reviewVocab = useCallback(
    (wordId: string, rating: Rating) => {
      persist((prev) => applyCardReview(prev, wordId, rating));
    },
    [persist],
  );

  const logout = useCallback(async () => {
    stopSpeech();
    await fetch("/api/auth/logout", {
      method: "POST",
      headers: { "X-Requested-With": "lingua-app" },
    });
    try {
      if (typeof BroadcastChannel !== "undefined") {
        const ch = new BroadcastChannel("lingua-session");
        ch.postMessage("logout");
        ch.close();
      }
      window.localStorage.setItem("lingua:session:logout", String(Date.now()));
    } catch {
      // Ignore storage/channel errors cleanly.
    }
    window.location.replace("/");
  }, [stopSpeech]);

  const value = useMemo<LearnerContextValue>(
    () => ({
      user,
      hydrated,
      state,
      hasChosenNative,
      onboardingCompleted: state.onboardingCompleted,
      nativeLang,
      targetLang,
      dailyMinutes: state.dailyMinutes,
      learningLevel: state.learningLevel,
      ui,
      onboardingUi,
      course,
      progress,
      nextLesson,
      completedCount,
      pairAttempts,
      pairSavedWords,
      dueWords,
      speakingKey,
      speechSupported,
      toggleSpeak,
      stopSpeech,
      selectNativeLang,
      selectTargetLang,
      finishOnboarding,
      startReonboarding,
      completeLesson,
      saveLessonVocab,
      addCustomVocab,
      removeVocab,
      reviewVocab,
      logout,
    }),
    [
      user,
      hydrated,
      state,
      hasChosenNative,
      nativeLang,
      targetLang,
      ui,
      onboardingUi,
      course,
      progress,
      nextLesson,
      completedCount,
      pairAttempts,
      pairSavedWords,
      dueWords,
      speakingKey,
      speechSupported,
      toggleSpeak,
      stopSpeech,
      selectNativeLang,
      selectTargetLang,
      finishOnboarding,
      startReonboarding,
      completeLesson,
      saveLessonVocab,
      addCustomVocab,
      removeVocab,
      reviewVocab,
      logout,
    ],
  );

  return <LearnerContext.Provider value={value}>{children}</LearnerContext.Provider>;
}

export function useLearner() {
  const ctx = useContext(LearnerContext);
  if (!ctx) throw new Error("useLearner must be used within LearnerProvider");
  return ctx;
}

export function useNativeMeta() {
  const { nativeLang } = useLearner();
  return LANGUAGES[nativeLang];
}
