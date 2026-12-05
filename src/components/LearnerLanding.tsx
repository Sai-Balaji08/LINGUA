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

  const spokenWelcome = `${formatText(ui.welcomeUser, { username: user.username })}. ${ui.askNativeTitle} ${course.title}. ${
    nextLesson ? `${ui.upNextLabel}: ${nextLesson.title}.` : ""
  }`;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <AppHeader />

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-7 sm:px-6 sm:py-9">
        {/* 1. Native Language Picker — clean & immediate */}
        <section aria-labelledby="native-lang-heading" className="card p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-cobalt">
                {formatText(ui.welcomeUser, { username: user.username })}
              </p>
              <h1 id="native-lang-heading" className="mt-1 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                {ui.askNativeTitle}
              </h1>
            </div>

            {speechSupported && (
              <button
                type="button"
                onClick={() => toggleSpeak("landing-intro", spokenWelcome, nativeMeta.speechLocale)}
                className="btn-ghost shrink-0 whitespace-nowrap !px-3.5 !py-2 text-xs"
              >
                {speakingKey === "landing-intro" ? (
                  <>
                    <Square size={14} aria-hidden="true" />
                    <span>{ui.stopReading}</span>
                  </>
                ) : (
                  <>
                    <Volume2 size={15} className="text-cobalt" aria-hidden="true" />
                    <span>{ui.listenIntroBtn}</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div
            role="radiogroup"
            aria-labelledby="native-lang-heading"
            className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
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
                  className={`flex flex-col items-start rounded-2xl border-2 px-4 py-3.5 text-left transition ${
                    selected
                      ? "border-cobalt bg-cobalt-soft/70"
                      : isCurrentDisplay
                        ? "border-line bg-sunk/40 hover:border-cobalt/60 hover:bg-sunk"
                        : "border-line bg-surface hover:border-cobalt/60 hover:bg-sunk/60"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-script text-xl font-extrabold text-cobalt">{meta.sampleChar}</span>
                    {selected && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cobalt text-white">
                        <Check size={12} aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <span className="mt-2 font-script text-base font-bold text-ink">{meta.nativeName}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. Target Language Selector — single clean row */}
        <section aria-labelledby="target-lang-heading" className="space-y-3">
          <h2 id="target-lang-heading" className="font-display text-lg font-extrabold sm:text-xl">
            {ui.askTargetTitle}
          </h2>

          <div
            role="radiogroup"
            aria-labelledby="target-lang-heading"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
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
                  className={`flex items-center justify-between gap-2 rounded-2xl border-2 px-4 py-3 text-left transition ${
                    selected
                      ? "border-cobalt bg-cobalt text-white"
                      : "border-line bg-surface text-ink hover:border-cobalt/60 hover:bg-sunk/60"
                  }`}
                >
                  <span className="truncate font-script text-base font-bold">{localizedLabel}</span>
                  {selected && <Check size={16} className="shrink-0 text-white" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </section>

        {/* 3. Focal Course Banner & Next Lesson */}
        <section
          aria-label={course.title}
          className="rounded-3xl bg-cobalt px-6 py-6 text-white sm:px-8 sm:py-7"
        >
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <h2 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                {course.title}
              </h2>

              <div className="max-w-md space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-white/90 tabular-nums">
                  <span>{formatText(ui.lessonsCount, { done: completedCount, total: totalLessons })}</span>
                  <span>{pct}%</span>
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
              <div className="flex flex-col justify-between gap-4 rounded-2xl bg-white p-5 text-ink lg:col-span-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-cobalt">
                    {allComplete ? ui.reviewLesson : ui.upNextLabel}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-extrabold text-ink">
                    {nextLesson.title}
                  </h3>
                </div>
                <Link
                  href={`/learn/${nextLesson.id}`}
                  className="btn-primary w-full whitespace-nowrap !py-3"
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
              </div>
            )}
          </div>
        </section>

        {/* 4. Compact 6 Learning Categories */}
        <section aria-labelledby="categories-heading" className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 id="categories-heading" className="font-display text-xl font-extrabold sm:text-2xl">
              {ui.categoriesTitle}
            </h2>
            <Link
              href="/learn"
              className="inline-flex items-center gap-1 text-sm font-semibold text-cobalt hover:underline"
            >
              <span>{ui.viewAllLessons}</span>
              <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {course.categories.map((cat) => {
              const catDone = cat.lessons.filter((l) => progress[l.id]?.status === "completed").length;
              return (
                <div key={cat.id} className="card p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-mute tabular-nums">
                    <span>0{cat.position}</span>
                    <span>
                      {catDone}/{cat.lessons.length}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-extrabold text-ink">{cat.title}</h3>

                  <ul className="mt-3 divide-y divide-line border-t border-line pt-1">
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
                            <div className="flex min-w-0 items-center gap-2">
                              {done ? (
                                <CheckCircle2 size={16} className="shrink-0 text-mint" aria-hidden="true" />
                              ) : (
                                <BookOpen
                                  size={15}
                                  className={`shrink-0 ${isUpNext ? "text-cobalt" : "text-mute"}`}
                                  aria-hidden="true"
                                />
                              )}
                              <span className={`truncate font-semibold ${isUpNext ? "text-cobalt" : "text-ink"}`}>
                                {lesson.title}
                              </span>
                            </div>
                            <span className="shrink-0 text-xs font-medium text-mute tabular-nums">
                              {done ? `${rec.bestScore}%` : isUpNext ? ui.upNextLabel : ""}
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
      </main>
    </div>
  );
}
