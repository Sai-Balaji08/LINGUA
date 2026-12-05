"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  Check,
  CheckCircle2,
  RotateCcw,
  Square,
  Volume2,
  X,
  XCircle,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { ExerciseInput, speak } from "@/components/exercise/ExerciseInput";
import { useLearner } from "@/components/LearnerProvider";
import { PASS_MARK, validateAnswer, xpForScore, type Response, type Verdict } from "@/lib/exercises/validate";
import type { LocalizedLesson } from "@/lib/i18n/curriculum";
import { languageNameIn } from "@/lib/i18n/languages";
import { formatText, type UIText } from "@/lib/i18n/translations";
import { getNextLessonAfter, getPairProgress } from "@/lib/learner-store";
import type { Exercise, Skill } from "@/lib/types";

interface CompletedSummary {
  score: number;
  correct: number;
  total: number;
  passed: boolean;
  xp: number;
  firstCompletion: boolean;
  bySkill: { skill: Skill; correct: number; total: number }[];
  nextLesson: LocalizedLesson | null;
}

function localizedFeedbackMessage(ex: Exercise, verdict: Verdict, ui: UIText): string {
  if (ex.type === "matching") {
    const total = ex.exercise_options?.length ?? 0;
    const right = Math.round(verdict.score * total);
    return verdict.correct ? ui.fbAllPairs : formatText(ui.fbSomePairs, { right, total });
  }
  if (ex.type === "word_arrangement") {
    return verdict.correct ? ui.fbCorrect : ui.fbWordOrder;
  }
  if (ex.type === "speaking") {
    if (!verdict.measured) return ui.fbSpeechSelf;
    return verdict.correct ? ui.fbSpeechClear : ui.fbNotQuite;
  }
  if (verdict.score > 0 && !verdict.correct) {
    return ui.fbAccentCheck;
  }
  return verdict.correct ? ui.fbCorrect : ui.fbNotQuite;
}

export function LocalizedLessonPlayer({ lessonId }: { lessonId: string }) {
  const {
    nativeLang,
    targetLang,
    ui,
    course,
    speakingKey,
    speechSupported,
    toggleSpeak,
    stopSpeech,
    completeLesson,
    saveLessonVocab,
  } = useLearner();

  const lesson = useMemo(
    () => course.flatLessons.find((l) => l.id === lessonId) ?? null,
    [course.flatLessons, lessonId],
  );
  const category = useMemo(
    () => (lesson ? course.categories.find((c) => c.id === lesson.categoryId) ?? null : null),
    [course.categories, lesson],
  );
  const targetName = languageNameIn(targetLang, nativeLang);

  const [stage, setStage] = useState<"intro" | "exercise" | "summary">("intro");
  const [index, setIndex] = useState(0);
  const [response, setResponse] = useState<Response | null>(null);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [results, setResults] = useState<{ exercise: Exercise; verdict: Verdict }[]>([]);
  const [summary, setSummary] = useState<CompletedSummary | null>(null);
  const [confirmLeave, setConfirmLeave] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const startedAt = useRef<number>(Date.now());

  // Reset player cleanly when navigating to a different lessonId
  useEffect(() => {
    stopSpeech();
    setStage("intro");
    setIndex(0);
    setResponse(null);
    setVerdict(null);
    setResults([]);
    setSummary(null);
    setConfirmLeave(false);
    setSavedNotice(null);
    startedAt.current = Date.now();
  }, [lessonId, stopSpeech]);

  const exercises = lesson?.exercises ?? [];
  const current = exercises[index];
  const isLast = index === exercises.length - 1;

  const canCheck = useMemo(() => {
    if (!response) return false;
    switch (response.kind) {
      case "choice":
        return Boolean(response.optionId);
      case "text":
        return response.text.trim().length > 0;
      case "order":
        return response.tokens.length > 0;
      case "pairs":
        return Object.keys(response.pairs).length === (current?.exercise_options?.length ?? 0);
      case "speech":
        return response.mode === "self" ? Boolean(response.rating) : response.transcript.trim().length > 0;
    }
  }, [response, current]);

  const handleCheck = useCallback(() => {
    if (!current || !canCheck || verdict) return;
    stopSpeech();
    const v = validateAnswer(current, response);
    setVerdict(v);
    setResults((prev) => [...prev, { exercise: current, verdict: v }]);
  }, [current, canCheck, verdict, response, stopSpeech]);

  const handleNext = useCallback(() => {
    if (!lesson || !verdict) return;
    stopSpeech();
    if (!isLast) {
      setIndex((i) => i + 1);
      setResponse(null);
      setVerdict(null);
      return;
    }

    // Aggregate final score and record attempt
    const total = results.length;
    const scoreSum = results.reduce((acc, r) => acc + r.verdict.score, 0);
    const correctCount = results.filter((r) => r.verdict.correct).length;
    const avg = total > 0 ? scoreSum / total : 0;
    const scorePct = Math.round(avg * 100);
    const passed = scorePct >= PASS_MARK;
    const xp = xpForScore(avg, total);
    const durationSeconds = Math.max(5, Math.round((Date.now() - startedAt.current) / 1000));

    const skillMap = new Map<Skill, { correct: number; total: number }>();
    for (const r of results) {
      if (!r.verdict.measured) continue;
      const entry = skillMap.get(r.exercise.skill) ?? { correct: 0, total: 0 };
      entry.total += 1;
      if (r.verdict.correct) entry.correct += 1;
      skillMap.set(r.exercise.skill, entry);
    }
    const bySkill = [...skillMap.entries()].map(([skill, val]) => ({ skill, ...val }));

    const outcome = completeLesson({
      lessonId: lesson.id,
      score: scorePct,
      correct: correctCount,
      total,
      passed,
      xp,
      durationSeconds,
      bySkill,
    });

    const freshProgress = getPairProgress(outcome.nextState, nativeLang, targetLang);
    const afterLesson = getNextLessonAfter(course.flatLessons, lesson.id, freshProgress);

    setSummary({
      score: scorePct,
      correct: correctCount,
      total,
      passed,
      xp,
      firstCompletion: outcome.firstCompletion,
      bySkill,
      nextLesson: afterLesson,
    });
    setStage("summary");
  }, [lesson, verdict, isLast, results, completeLesson, nativeLang, targetLang, course.flatLessons, stopSpeech]);

  // Keyboard support: Enter to check or continue
  useEffect(() => {
    if (stage !== "exercise") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Enter") return;
      if (e.target instanceof HTMLTextAreaElement) return;
      if (verdict) {
        e.preventDefault();
        handleNext();
      } else if (canCheck) {
        e.preventDefault();
        handleCheck();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stage, verdict, canCheck, handleCheck, handleNext]);

  function restartLesson() {
    stopSpeech();
    setStage("exercise");
    setIndex(0);
    setResponse(null);
    setVerdict(null);
    setResults([]);
    setSummary(null);
    setSavedNotice(null);
    startedAt.current = Date.now();
  }

  function handleSaveVocab() {
    if (!lesson) return;
    const added = saveLessonVocab(lesson.vocabulary);
    setSavedNotice(
      added > 0
        ? formatText(ui.wordsAddedMsg, { count: added })
        : ui.wordsAlreadySavedMsg,
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen bg-paper text-ink">
        <AppHeader />
        <main className="mx-auto max-w-2xl px-4 py-16 text-center">
          <p className="text-lg font-bold">{ui.backToCourse}</p>
          <Link href="/learn" className="btn-primary mt-4">
            {ui.backToCourse}
          </Link>
        </main>
      </div>
    );
  }

  /* ------------------------------ INTRO STAGE ------------------------------ */
  if (stage === "intro") {
    const introSpeech = `${lesson.title}. ${lesson.description}. ${lesson.grammarNote}`;
    return (
      <div className="min-h-screen bg-paper text-ink">
        <AppHeader />
        <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
          <Link
            href="/learn"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-mute hover:text-ink"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{ui.backToCourse}</span>
          </Link>

          <header className="space-y-2">
            {category && (
              <p className="text-xs font-semibold uppercase tracking-wider text-cobalt">
                {category.title} · {category.levelCode}
              </p>
            )}
            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {lesson.title}
            </h1>
            <p className="text-base text-mute">{lesson.description}</p>
            <p className="text-xs font-medium text-mute tabular-nums">
              {formatText(ui.minutesShort, { n: lesson.estimatedMinutes })} ·{" "}
              {formatText(ui.exercisesCount, { n: lesson.exercises.length })}
            </p>
          </header>

          {/* Grammar & Cultural Note in Native Language + Native Audio */}
          <section className="card p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-base font-bold text-ink">{ui.beforeYouStart}</h2>
              {speechSupported && (
                <button
                  type="button"
                  onClick={() => toggleSpeak("lesson-intro", introSpeech, course.nativeLocale)}
                  className="btn-ghost !px-3.5 !py-1.5 text-xs whitespace-nowrap"
                >
                  {speakingKey === "lesson-intro" ? (
                    <>
                      <Square size={14} aria-hidden="true" />
                      <span>{ui.stopReading}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 size={15} className="text-cobalt" aria-hidden="true" />
                      <span>{ui.listenInNative}</span>
                    </>
                  )}
                </button>
              )}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">{lesson.grammarNote}</p>
          </section>

          {/* Vocabulary Preview with Target & Native Audio + Native Phonetic Guide */}
          <section className="space-y-3">
            <h2 className="font-display text-lg font-extrabold">{ui.wordsInLesson}</h2>
            <ul className="card divide-y divide-line overflow-hidden">
              {lesson.vocabulary.map((word) => (
                <li key={word.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-script text-lg font-bold text-ink" lang={course.targetLocale}>
                        {word.term}
                      </span>
                      {word.transliteration && (
                        <span className="text-sm font-semibold text-cobalt">
                          ({word.transliteration})
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-mute">{word.translation}</p>
                  </div>

                  {speechSupported && (
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speak(word.term, course.targetLocale)}
                        className="btn-ghost !px-3 !py-1.5 text-xs whitespace-nowrap"
                        aria-label={formatText(ui.hearWord, { word: word.term })}
                      >
                        <Volume2 size={14} className="text-cobalt" aria-hidden="true" />
                        <span>{targetName}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => speak(word.translation, course.nativeLocale)}
                        className="btn-quiet !px-2.5 !py-1.5 text-xs whitespace-nowrap"
                        aria-label={formatText(ui.hearWord, { word: word.translation })}
                      >
                        <Volume2 size={14} aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                stopSpeech();
                startedAt.current = Date.now();
                setStage("exercise");
              }}
              className="btn-primary w-full !py-3.5 text-base sm:w-auto sm:!px-8"
            >
              <span>{ui.startLesson}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </main>
      </div>
    );
  }

  /* ------------------------------ SUMMARY STAGE ------------------------------ */
  if (stage === "summary" && summary) {
    const headline = summary.passed
      ? summary.firstCompletion
        ? ui.lessonCompleteTitle
        : ui.niceReviewTitle
      : ui.almostThereTitle;

    return (
      <div className="min-h-screen bg-paper text-ink">
        <AppHeader />
        <main className="mx-auto max-w-2xl space-y-6 px-4 py-10 sm:px-6">
          <div className="card p-6 text-center sm:p-9">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cobalt-soft text-cobalt">
              {summary.passed ? <CheckCircle2 size={34} /> : <RotateCcw size={30} />}
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold">{headline}</h1>
            <p className="mt-2 text-base text-mute">
              {formatText(ui.scoreSummary, {
                correct: summary.correct,
                total: summary.total,
                score: summary.score,
              })}
            </p>
            {!summary.passed && (
              <p className="mt-2 text-sm font-medium text-coral">{ui.aimForPass}</p>
            )}
            <p className="mt-2 text-sm font-semibold text-cobalt tabular-nums">
              {formatText(ui.xpNote, { xp: summary.xp })}
            </p>

            {/* Skill accuracy breakdown */}
            {summary.bySkill.length > 0 && (
              <div className="mt-6 rounded-2xl border border-line bg-sunk/60 p-4 text-left">
                <h2 className="text-xs font-bold uppercase tracking-wider text-mute">{ui.bySkillTitle}</h2>
                <div className="mt-3 space-y-2.5">
                  {summary.bySkill.map((row) => {
                    const pct = Math.round((row.correct / row.total) * 100);
                    return (
                      <div key={row.skill} className="space-y-1">
                        <div className="flex items-center justify-between text-sm font-semibold">
                          <span>{ui.skillLabels[row.skill]}</span>
                          <span className="tabular-nums text-mute">
                            {row.correct}/{row.total} · {pct}%
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-line">
                          <div
                            className={`h-full rounded-full ${pct >= 70 ? "bg-mint" : "bg-saffron"}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Save lesson words to flashcard deck */}
            <div className="mt-6">
              {savedNotice ? (
                <p className="text-sm font-semibold text-mint">{savedNotice}</p>
              ) : (
                <button
                  type="button"
                  onClick={handleSaveVocab}
                  className="btn-ghost w-full sm:w-auto"
                >
                  <BookmarkPlus size={16} aria-hidden="true" />
                  <span>{formatText(ui.addWordsToDeck, { count: lesson.vocabulary.length })}</span>
                </button>
              )}
            </div>

            {/* Primary next-lesson & navigation actions */}
            <div className="mt-7 space-y-3">
              {summary.passed && summary.nextLesson && summary.nextLesson.id !== lesson.id ? (
                <Link
                  href={`/learn/${summary.nextLesson.id}`}
                  className="btn-primary w-full !py-3.5 text-base"
                >
                  <span>{formatText(ui.nextLessonBtn, { title: summary.nextLesson.title })}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              ) : (
                <button type="button" onClick={restartLesson} className="btn-primary w-full !py-3.5 text-base">
                  <RotateCcw size={17} aria-hidden="true" />
                  <span>{ui.practiseAgainBtn}</span>
                </button>
              )}

              <div className="grid gap-2.5 sm:grid-cols-2">
                {summary.passed && (
                  <button type="button" onClick={restartLesson} className="btn-ghost w-full !py-3 whitespace-nowrap">
                    <RotateCcw size={16} aria-hidden="true" />
                    <span>{ui.practiseAgainBtn}</span>
                  </button>
                )}

                <Link
                  href="/"
                  className={`btn-ghost w-full !py-3 whitespace-nowrap ${!summary.passed ? "sm:col-span-2" : ""}`}
                >
                  {ui.allDoneCourseBtn}
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  /* ------------------------------ EXERCISE STAGE ------------------------------ */
  const progressPct = Math.round(((index + (verdict ? 1 : 0)) / exercises.length) * 100);
  const verdictMsg = verdict && current ? localizedFeedbackMessage(current, verdict, ui) : "";

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Focused lesson top bar */}
      <header className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-3xl items-center gap-4 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setConfirmLeave(true)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink hover:bg-sunk"
            aria-label={ui.exitLesson}
          >
            <X size={18} />
          </button>

          <div className="flex-1">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-sunk">
              <div
                className="h-full rounded-full bg-cobalt transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <span className="shrink-0 text-xs font-bold text-mute tabular-nums">
            {index + 1} / {exercises.length}
          </span>
        </div>

        {confirmLeave && (
          <div className="border-t border-line bg-surface px-4 py-3">
            <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-medium text-ink">{ui.leavePrompt}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmLeave(false)}
                  className="btn-ghost !px-3.5 !py-1.5 text-xs"
                >
                  {ui.stayBtn}
                </button>
                <Link href="/" className="btn !bg-coral !px-3.5 !py-1.5 text-xs text-white">
                  {ui.leaveConfirm}
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        {current && (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-cobalt">
                  {ui.exTypeLabels[current.type]} · {ui.skillLabels[current.skill]}
                </p>
                {speechSupported && (
                  <button
                    type="button"
                    onClick={() =>
                      toggleSpeak(
                        `ex-${current.id}`,
                        `${current.prompt}. ${current.instructions ?? ""}`,
                        course.nativeLocale,
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-cobalt hover:bg-cobalt-soft/60"
                  >
                    {speakingKey === `ex-${current.id}` ? (
                      <>
                        <Square size={13} aria-hidden="true" />
                        <span>{ui.stopReading}</span>
                      </>
                    ) : (
                      <>
                        <Volume2 size={14} aria-hidden="true" />
                        <span>{ui.listenInNative}</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              <h1 className="font-display text-2xl font-extrabold leading-snug text-ink sm:text-3xl">
                {current.prompt}
              </h1>
              {current.instructions && (
                <p className="text-sm text-mute">{current.instructions}</p>
              )}
            </div>

            <ExerciseInput
              key={current.id}
              exercise={current}
              response={response}
              onChange={setResponse}
              locked={Boolean(verdict)}
              locale={course.targetLocale}
              verdict={verdict}
              ui={ui}
              targetName={targetName}
            />

            {/* Localized Verdict Feedback Panel */}
            {verdict && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-2xl border-2 p-5 ${
                  verdict.correct
                    ? "border-mint bg-mint-soft"
                    : verdict.score > 0
                      ? "border-saffron bg-saffron-soft"
                      : "border-coral bg-coral-soft"
                }`}
              >
                <div className="flex items-start gap-3">
                  {verdict.correct ? (
                    <Check size={20} className="mt-0.5 shrink-0 text-mint" />
                  ) : (
                    <XCircle size={20} className="mt-0.5 shrink-0 text-coral" />
                  )}
                  <div className="space-y-1.5 text-sm">
                    <p className="font-display text-base font-extrabold text-ink">
                      {verdict.correct
                        ? ui.correctHeading
                        : verdict.score > 0
                          ? ui.partlyRightHeading
                          : ui.notQuiteHeading}
                    </p>
                    <p className="text-ink">{verdictMsg}</p>
                    {!verdict.correct && verdict.expected && (
                      <p className="text-ink">
                        <span className="font-bold">{ui.goodAnswerLabel}</span> {verdict.expected}
                      </p>
                    )}
                    {current.explanation && (
                      <p className="text-mute">
                        <span className="font-semibold text-ink">{ui.whyLabel}</span> {current.explanation}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Action footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
              <p className="hidden text-xs text-mute sm:block">
                {verdict ? ui.pressEnterContinue : ui.pressEnterCheck}
              </p>

              {!verdict ? (
                <button
                  type="button"
                  disabled={!canCheck}
                  onClick={handleCheck}
                  className="btn-primary ml-auto w-full !py-3 text-base sm:w-auto sm:!px-8"
                >
                  {ui.checkAnswer}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-primary ml-auto w-full !py-3 text-base sm:w-auto sm:!px-8"
                >
                  <span>{isLast ? ui.finishLesson : ui.continueBtn}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
