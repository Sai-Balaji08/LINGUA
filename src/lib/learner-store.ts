import { nextReview, type Rating } from "@/lib/srs";
import type { Skill, VocabularyWord } from "@/lib/types";
import { defaultTargetFor, isLangCode, type LangCode } from "./i18n/languages";
import { pairKeyOf, type LocalizedLesson } from "./i18n/curriculum";
import {
  DAILY_MINUTE_OPTIONS,
  LEARNING_LEVEL_OPTIONS,
  type DailyMinutes,
  type LearningLevel,
} from "./i18n/onboarding-translations";

export interface LessonProgressRecord {
  lessonId: string;
  status: "in_progress" | "completed";
  bestScore: number;
  attempts: number;
  completedAt: string | null;
  updatedAt: string;
}

export interface AttemptRecord {
  id: string;
  pairKey: string;
  lessonId: string;
  score: number;
  correct: number;
  total: number;
  passed: boolean;
  xp: number;
  durationSeconds: number;
  bySkill: { skill: Skill; correct: number; total: number }[];
  completedAt: string;
}

export interface SavedVocabRecord {
  id: string;
  pairKey: string;
  term: string;
  translation: string;
  transliteration: string | null;
  custom?: boolean;
  ease_factor: number;
  interval_days: number;
  repetitions: number;
  lapses: number;
  due_at: string;
  last_reviewed_at: string | null;
}

export interface LearnerState {
  nativeLang: LangCode | null;
  targetLang: LangCode;
  dailyMinutes: DailyMinutes;
  learningLevel: LearningLevel;
  onboardingCompleted: boolean;
  progressByPair: Record<string, Record<string, LessonProgressRecord>>;
  attempts: AttemptRecord[];
  savedWords: SavedVocabRecord[];
}

export function createInitialLearnerState(): LearnerState {
  return {
    nativeLang: null,
    targetLang: "en",
    dailyMinutes: 10,
    learningLevel: "beginner",
    onboardingCompleted: false,
    progressByPair: {},
    attempts: [],
    savedWords: [],
  };
}

export function storageKeyForUser(userKey: string): string {
  return `lingua:learner:v2:${userKey}`;
}

export function loadLearnerState(userKey: string): LearnerState {
  if (typeof window === "undefined") return createInitialLearnerState();
  try {
    const raw = window.localStorage.getItem(storageKeyForUser(userKey));
    if (!raw) return createInitialLearnerState();
    const parsed = JSON.parse(raw) as Partial<LearnerState>;
    const nativeLang = isLangCode(parsed.nativeLang) ? parsed.nativeLang : null;
    const rawTarget = isLangCode(parsed.targetLang) ? parsed.targetLang : nativeLang ? defaultTargetFor(nativeLang) : "en";
    const targetLang = nativeLang && rawTarget === nativeLang ? defaultTargetFor(nativeLang) : rawTarget;
    const dailyMinutes = (DAILY_MINUTE_OPTIONS as readonly number[]).includes(parsed.dailyMinutes ?? -1)
      ? (parsed.dailyMinutes as DailyMinutes)
      : 10;
    const learningLevel = (LEARNING_LEVEL_OPTIONS as readonly string[]).includes(parsed.learningLevel ?? "")
      ? (parsed.learningLevel as LearningLevel)
      : "beginner";
    return {
      nativeLang,
      targetLang,
      dailyMinutes,
      learningLevel,
      onboardingCompleted: Boolean(parsed.onboardingCompleted),
      progressByPair: parsed.progressByPair && typeof parsed.progressByPair === "object" ? parsed.progressByPair : {},
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      savedWords: Array.isArray(parsed.savedWords) ? parsed.savedWords : [],
    };
  } catch {
    return createInitialLearnerState();
  }
}

export function saveLearnerState(userKey: string, state: LearnerState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKeyForUser(userKey), JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly.
  }
}

export function setNativeLanguage(state: LearnerState, nativeLang: LangCode): LearnerState {
  const nextTarget = state.targetLang === nativeLang ? defaultTargetFor(nativeLang) : state.targetLang;
  return { ...state, nativeLang, targetLang: nextTarget };
}

export function setTargetLanguage(state: LearnerState, targetLang: LangCode): LearnerState {
  if (state.nativeLang === targetLang) return state;
  return { ...state, targetLang };
}

export function completeOnboarding(
  state: LearnerState,
  prefs: {
    nativeLang: LangCode;
    targetLang: LangCode;
    dailyMinutes: DailyMinutes;
    learningLevel: LearningLevel;
  },
): LearnerState {
  const safeTarget = prefs.targetLang === prefs.nativeLang ? defaultTargetFor(prefs.nativeLang) : prefs.targetLang;
  return {
    ...state,
    nativeLang: prefs.nativeLang,
    targetLang: safeTarget,
    dailyMinutes: prefs.dailyMinutes,
    learningLevel: prefs.learningLevel,
    onboardingCompleted: true,
  };
}

export function reopenOnboarding(state: LearnerState): LearnerState {
  return { ...state, onboardingCompleted: false };
}

export function getPairProgress(state: LearnerState, nativeLang: LangCode, targetLang: LangCode): Record<string, LessonProgressRecord> {
  return state.progressByPair[pairKeyOf(nativeLang, targetLang)] ?? {};
}

export function getNextLesson(
  flatLessons: LocalizedLesson[],
  progress: Record<string, LessonProgressRecord>,
  level: LearningLevel = "beginner",
): LocalizedLesson | null {
  if (!flatLessons.length) return null;
  const startId =
    level === "advanced" ? "work-1" : level === "intermediate" ? "food-1" : flatLessons[0].id;
  const startIdx = Math.max(0, flatLessons.findIndex((l) => l.id === startId));
  const ordered = [...flatLessons.slice(startIdx), ...flatLessons.slice(0, startIdx)];
  return ordered.find((l) => progress[l.id]?.status !== "completed") ?? flatLessons[0];
}

export function getNextLessonAfter(
  flatLessons: LocalizedLesson[],
  currentLessonId: string,
  progress: Record<string, LessonProgressRecord>,
): LocalizedLesson | null {
  if (!flatLessons.length) return null;
  const idx = flatLessons.findIndex((l) => l.id === currentLessonId);
  if (idx < 0) return getNextLesson(flatLessons, progress);
  const unfinished = (l: LocalizedLesson) => progress[l.id]?.status !== "completed";
  return flatLessons.slice(idx + 1).find(unfinished) ?? flatLessons.slice(0, idx).find(unfinished) ?? flatLessons[idx + 1] ?? null;
}

export function countCompletedLessons(
  flatLessons: LocalizedLesson[],
  progress: Record<string, LessonProgressRecord>,
): number {
  return flatLessons.filter((l) => progress[l.id]?.status === "completed").length;
}

export function recordLessonAttempt(
  state: LearnerState,
  input: {
    nativeLang: LangCode;
    targetLang: LangCode;
    lessonId: string;
    score: number;
    correct: number;
    total: number;
    passed: boolean;
    xp: number;
    durationSeconds: number;
    bySkill: { skill: Skill; correct: number; total: number }[];
    now?: Date;
  },
): { nextState: LearnerState; firstCompletion: boolean } {
  const nowIso = (input.now ?? new Date()).toISOString();
  const key = pairKeyOf(input.nativeLang, input.targetLang);
  const pairProgress = { ...(state.progressByPair[key] ?? {}) };
  const existing = pairProgress[input.lessonId];
  const wasCompleted = existing?.status === "completed";
  const completedNow = wasCompleted || input.passed;

  pairProgress[input.lessonId] = {
    lessonId: input.lessonId,
    status: completedNow ? "completed" : "in_progress",
    bestScore: Math.max(existing?.bestScore ?? 0, input.score),
    attempts: (existing?.attempts ?? 0) + 1,
    completedAt: wasCompleted ? existing.completedAt : input.passed ? nowIso : null,
    updatedAt: nowIso,
  };

  const attempt: AttemptRecord = {
    id: `${input.lessonId}-${Date.now()}`,
    pairKey: key,
    lessonId: input.lessonId,
    score: input.score,
    correct: input.correct,
    total: input.total,
    passed: input.passed,
    xp: input.xp,
    durationSeconds: Math.max(1, input.durationSeconds),
    bySkill: input.bySkill,
    completedAt: nowIso,
  };

  const nextState: LearnerState = {
    ...state,
    progressByPair: {
      ...state.progressByPair,
      [key]: pairProgress,
    },
    attempts: [attempt, ...state.attempts].slice(0, 200),
  };

  return { nextState, firstCompletion: input.passed && !wasCompleted };
}

export function saveWordsToDeck(
  state: LearnerState,
  pairKey: string,
  words: VocabularyWord[],
  now = new Date(),
): { nextState: LearnerState; added: number } {
  const existingIds = new Set(state.savedWords.map((w) => w.id));
  const fresh: SavedVocabRecord[] = [];
  for (const w of words) {
    if (existingIds.has(w.id)) continue;
    fresh.push({
      id: w.id,
      pairKey,
      term: w.term,
      translation: w.translation,
      transliteration: w.transliteration,
      ease_factor: 2.5,
      interval_days: 0,
      repetitions: 0,
      lapses: 0,
      due_at: now.toISOString(),
      last_reviewed_at: null,
    });
  }
  if (fresh.length === 0) return { nextState: state, added: 0 };
  return {
    nextState: { ...state, savedWords: [...fresh, ...state.savedWords] },
    added: fresh.length,
  };
}

export function addCustomWordToDeck(
  state: LearnerState,
  pairKey: string,
  term: string,
  translation: string,
  now = new Date(),
): LearnerState {
  const cleanTerm = term.trim();
  const cleanTrans = translation.trim();
  if (!cleanTerm || !cleanTrans) return state;
  const record: SavedVocabRecord = {
    id: `custom:${pairKey}:${Date.now()}:${Math.random().toString(36).slice(2, 6)}`,
    pairKey,
    term: cleanTerm,
    translation: cleanTrans,
    transliteration: null,
    custom: true,
    ease_factor: 2.5,
    interval_days: 0,
    repetitions: 0,
    lapses: 0,
    due_at: now.toISOString(),
    last_reviewed_at: null,
  };
  return { ...state, savedWords: [record, ...state.savedWords] };
}

export function removeWordFromDeck(state: LearnerState, wordId: string): LearnerState {
  return { ...state, savedWords: state.savedWords.filter((w) => w.id !== wordId) };
}

export function applyCardReview(state: LearnerState, wordId: string, rating: Rating, now = new Date()): LearnerState {
  return {
    ...state,
    savedWords: state.savedWords.map((card) => {
      if (card.id !== wordId) return card;
      const updated = nextReview(
        {
          ease_factor: card.ease_factor,
          interval_days: card.interval_days,
          repetitions: card.repetitions,
          lapses: card.lapses,
        },
        rating,
        now,
      );
      return {
        ...card,
        ease_factor: updated.ease_factor,
        interval_days: updated.interval_days,
        repetitions: updated.repetitions,
        lapses: updated.lapses,
        due_at: updated.due_at.toISOString(),
        last_reviewed_at: now.toISOString(),
      };
    }),
  };
}
