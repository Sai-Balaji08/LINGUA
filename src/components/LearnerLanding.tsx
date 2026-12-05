"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Check, CheckCircle2, ChevronRight, Square, Volume2 } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { useLearner } from "@/components/LearnerProvider";
import {
  getTargetOptions,
  LANGUAGES,
  languageNameIn,
  SUPPORTED_LANGUAGES,
  type LangCode,
} from "@/lib/i18n/languages";
import { formatText } from "@/lib/i18n/translations";

export function LearnerLanding() {
  const {
    user,
    hasChosenNative,
    nativeLang,
    targetLang,
    ui,
    course,
    progress,
    nextLesson,
    completedCount,
    speakingKey,
    speechSupported,
    toggleSpeak,
    selectNativeLang,
    selectTargetLang,
  } = useLearner();

  const nativeMeta = LANGUAGES[nativeLang];
  const targetOptions = getTargetOptions(nativeLang);
  const totalLessons = course.flatLessons.length;
  const pct = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;
  const allComplete = completedCount === totalLessons && totalLessons > 0;

  // Read the landing welcome, native-language confirmation, and active course title in the user's native language
  const spokenWelcome = `${formatText(ui.welcomeUser, { username: user.username })}. ${ui.askNativeTitle} ${course.title}. ${
    nextLesson ? `${ui.upNextLabel}: ${nextLesson.title}.` : ""
  }`;

  const upcomingLessons = course.flatLessons
    .filter((l) => progress[l.id]?.status !== "completed")
    .slice(0, 4);
  const previewLessons = upcomingLessons.length > 0 ? upcomingLessons : course.flatLessons.slice(0, 4);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <AppHeader />

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6 sm:py-10">
        {/* STEP 1: Native Language Question — always first on the landing page */}
        <section aria-labelledby="native-lang-heading" className="card p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-cobalt">
                {formatText(ui.welcomeUser, { username: user.username })}
              </p>
              <h1 id="native-lang-heading" className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
                {ui.askNativeTitle}
              </h1>
              <p className="text-sm leading-relaxed text-mute sm:text-base">
                {ui.askNativeSubtitle}
              </p>
            </div>

            {speechSupported && (
              <button
                type="button"
                onClick={() => toggleSpeak("landing-intro", spokenWelcome, nativeMeta.speechLocale)}
                className="btn-ghost shrink-0 whitespace-nowrap"
              >
                {speakingKey === "landing-intro" ? (
                  <>
                    <Square size={15} aria-hidden="true" />
                    <span>{ui.stopReading}</span>
                  </>
                ) : (
                  <>
                    <Volume2 size={16} className="text-cobalt" aria-hidden="true" />
                    <span>{ui.listenIntroBtn}</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div
            role="radiogroup"
            aria-labelledby="native-lang-heading"
            className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
          >
            {SUPPORTED_LANGUAGES.map((code: LangCode) => {
              const meta = LANGUAGES[code];
              const selected = hasChosenNative && nativeLang === code;
              const isCurrentDisplay = !hasChosenNative && code === "en";
              return (
                <button
                  key={code}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  data-native-lang={code}
                  onClick={() => selectNativeLang(code)}
                  className={`group relative flex flex-col items-start rounded-2xl border-2 p-4 text-left transition ${
                    selected
                      ? "border-cobalt bg-cobalt-soft/70"
                      : isCurrentDisplay
                        ? "border-line bg-sunk/40 hover:border-cobalt/60 hover:bg-sunk"
                        : "border-line bg-surface hover:border-cobalt/60 hover:bg-sunk/60"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-script text-2xl font-extrabold text-cobalt">{meta.sampleChar}</span>
                    {selected && (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cobalt text-white">
                        <Check size={14} aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <span className="mt-3 font-script text-base font-bold text-ink">{meta.nativeName}</span>
                  <span className="mt-0.5 text-xs text-mute">
                    {meta.greeting}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* STEP 2: Target Language Selector */}
        <section aria-labelledby="target-lang-heading" className="space-y-4">
          <div>
            <h2 id="target-lang-heading" className="font-display text-xl font-extrabold sm:text-2xl">
              {ui.askTargetTitle}
            </h2>
            <p className="mt-1 text-sm text-mute">{ui.askTargetSubtitle}</p>
          </div>

          <div
            role="radiogroup"
            aria-labelledby="target-lang-heading"
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
          >
            {targetOptions.map((meta) => {
              const selected = targetLang === meta.code;
              const localizedLabel = languageNameIn(meta.code, nativeLang);
              return (
                <button
                  key={meta.code}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  data-target-lang={meta.code}
                  onClick={() => selectTargetLang(meta.code)}
                  className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left transition ${
                    selected
                      ? "border-cobalt bg-cobalt text-white"
                      : "border-line bg-surface text-ink hover:border-cobalt/60 hover:bg-sunk/60"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate font-script text-base font-bold">{localizedLabel}</p>
                    <p className={`truncate text-xs ${selected ? "text-white/80" : "text-mute"}`}>
                      {meta.nativeName} · {meta.greeting}
                    </p>
                  </div>
                  {selected && <Check size={18} className="shrink-0 text-white" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </section>

        {/* STEP 3: Focal Course Anchor & Next Lesson CTA */}
        <section
          aria-label={course.title}
          className="rounded-3xl bg-cobalt px-6 py-7 text-white sm:px-9 sm:py-9"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-sm font-semibold text-white/80">
                {allComplete
                  ? ui.courseCompleteBanner
                  : completedCount > 0
                    ? ui.continueLearning
                    : ui.startHere}
              </p>
              <h2 className="font-display text-2xl font-extrabold leading-tight sm:text-4xl">
                {course.title}
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                {course.subtitle}
              </p>

              {/* Progress bar */}
              <div className="max-w-md space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-xs font-semibold text-white/90">
                  <span>{ui.courseProgressLabel}</span>
                  <span className="tabular-nums">
                    {formatText(ui.lessonsCount, { done: completedCount, total: totalLessons })} · {pct}%
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-saffron transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </div>

            {nextLesson && (
              <div className="rounded-2xl bg-white p-5 text-ink shadow-sm lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-wider text-cobalt">
                  {allComplete ? ui.reviewLesson : ui.upNextLabel}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-extrabold text-ink">
                  {nextLesson.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-mute">
                  {nextLesson.description}
                </p>
                <p className="mt-3 text-xs font-medium text-mute tabular-nums">
                  {formatText(ui.minutesShort, { n: nextLesson.estimatedMinutes })} ·{" "}
                  {formatText(ui.exercisesCount, { n: nextLesson.exercises.length })}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <Link
                    href={`/learn/${nextLesson.id}`}
                    className="btn-primary flex-1 whitespace-nowrap !py-3"
                  >
                    <span>
                      {allComplete
                        ? ui.reviewLesson
                        : completedCount > 0
                          ? ui.continueLesson
                          : ui.startLesson}
                    </span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/learn"
                    className="btn-ghost whitespace-nowrap !py-3 text-xs"
                  >
                    {ui.viewAllLessons}
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* STEP 4: 6 Learning Categories (100% localized in nativeLang) */}
        <section aria-labelledby="categories-heading" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="categories-heading" className="font-display text-2xl font-extrabold">
                {ui.categoriesTitle}
              </h2>
              <p className="mt-1 text-sm text-mute">{ui.categoriesSubtitle}</p>
            </div>
            <Link href="/learn" className="inline-flex items-center gap-1 text-sm font-semibold text-cobalt hover:underline">
              <span>{ui.viewAllLessons}</span>
              <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {course.categories.map((cat) => {
              const catDone = cat.lessons.filter((l) => progress[l.id]?.status === "completed").length;
              return (
                <div key={cat.id} className="card flex flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-mute tabular-nums">
                      <span>
                        0{cat.position} · {cat.levelCode}
                      </span>
                      <span>
                        {formatText(ui.lessonsCount, { done: catDone, total: cat.lessons.length })}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-extrabold text-ink">{cat.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-mute">{cat.description}</p>
                  </div>

                  <ul className="mt-4 divide-y divide-line border-t border-line pt-2">
                    {cat.lessons.map((lesson) => {
                      const rec = progress[lesson.id];
                      const done = rec?.status === "completed";
                      const isUpNext = !allComplete && nextLesson?.id === lesson.id;
                      return (
                        <li key={lesson.id}>
                          <Link
                            href={`/learn/${lesson.id}`}
                            className="flex items-center justify-between gap-3 py-2.5 text-sm transition hover:text-cobalt"
                          >
                            <div className="flex min-w-0 items-center gap-2.5">
                              {done ? (
                                <CheckCircle2 size={17} className="shrink-0 text-mint" aria-hidden="true" />
                              ) : (
                                <BookOpen
                                  size={16}
                                  className={`shrink-0 ${isUpNext ? "text-cobalt" : "text-mute"}`}
                                  aria-hidden="true"
                                />
                              )}
                              <span className={`truncate font-semibold ${isUpNext ? "text-cobalt" : "text-ink"}`}>
                                {lesson.title}
                              </span>
                            </div>
                            <span className="shrink-0 text-xs font-medium text-mute tabular-nums">
                              {done
                                ? `${rec.bestScore}%`
                                : isUpNext
                                  ? ui.upNextLabel
                                  : formatText(ui.minutesShort, { n: lesson.estimatedMinutes })}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* STEP 5: Upcoming Lessons Sequence */}
        <section aria-labelledby="upcoming-heading" className="space-y-4">
          <div>
            <h2 id="upcoming-heading" className="font-display text-2xl font-extrabold">
              {ui.upcomingTitle}
            </h2>
            <p className="mt-1 text-sm text-mute">{ui.upcomingSubtitle}</p>
          </div>

          <div className="card divide-y divide-line overflow-hidden">
            {previewLessons.map((lesson, idx) => {
              const rec = progress[lesson.id];
              const done = rec?.status === "completed";
              const isCurrent = nextLesson?.id === lesson.id;
              return (
                <Link
                  key={lesson.id}
                  href={`/learn/${lesson.id}`}
                  className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 transition hover:bg-sunk/60"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-mute">
                      <span className={isCurrent ? "text-cobalt" : done ? "text-mint" : "text-mute"}>
                        {done ? ui.completedLabel : idx === 0 && !allComplete ? ui.upNextLabel : ui.notStartedLabel}
                      </span>
                      <span>·</span>
                      <span className="tabular-nums">
                        {formatText(ui.minutesShort, { n: lesson.estimatedMinutes })}
                      </span>
                      <span>·</span>
                      <span className="tabular-nums">
                        {formatText(ui.exercisesCount, { n: lesson.exercises.length })}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-ink">{lesson.title}</h3>
                    <p className="text-sm text-mute">{lesson.description}</p>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap ${
                      isCurrent ? "bg-cobalt text-white" : "border border-line bg-surface text-ink"
                    }`}
                  >
                    <span>{done ? ui.reviewLesson : ui.startLesson}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
