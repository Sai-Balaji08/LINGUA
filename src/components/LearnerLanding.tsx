"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, ChevronRight, SlidersHorizontal, Square, Volume2 } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { useLearner } from "@/components/LearnerProvider";
import { OnboardingFlow } from "@/components/OnboardingFlow";
import { LANGUAGES, languageNameIn } from "@/lib/i18n/languages";
import { formatText } from "@/lib/i18n/translations";

export function LearnerLanding() {
  const {
    user,
    hydrated,
    onboardingCompleted,
    nativeLang,
    targetLang,
    dailyMinutes,
    learningLevel,
    ui,
    onboardingUi,
    course,
    progress,
    nextLesson,
    completedCount,
    speakingKey,
    speechSupported,
    toggleSpeak,
    startReonboarding,
  } = useLearner();

  // Wait for client hydration before choosing between onboarding and Home so there is zero screen flash
  if (!hydrated) {
    return <div className="min-h-screen bg-paper" />;
  }

  // First-time setup: 4-step native-language onboarding flow before showing Home
  if (!onboardingCompleted) {
    return <OnboardingFlow />;
  }

  const nativeMeta = LANGUAGES[nativeLang];
  const targetName = languageNameIn(targetLang, nativeLang);
  const totalLessons = course.flatLessons.length;
  const pct = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;
  const allComplete = completedCount === totalLessons && totalLessons > 0;

  const spokenHome = `${formatText(ui.welcomeUser, { username: user.username })}. ${course.title}. ${
    nextLesson ? `${ui.upNextLabel}: ${nextLesson.title}.` : ""
  }`;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <AppHeader />

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-7 sm:px-6 sm:py-9">
        {/* Compact Plan Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-ink">
              {formatText(ui.welcomeUser, { username: user.username })}
            </p>
            <p className="mt-0.5 text-xs font-medium text-mute tabular-nums">
              {nativeMeta.nativeName} → {targetName} · {onboardingUi.timeLabels[dailyMinutes].label} ·{" "}
              {onboardingUi.levelLabels[learningLevel]}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {speechSupported && (
              <button
                type="button"
                onClick={() => toggleSpeak("home-summary", spokenHome, nativeMeta.speechLocale)}
                className="btn-ghost whitespace-nowrap !px-3 !py-1.5 text-xs"
              >
                {speakingKey === "home-summary" ? (
                  <>
                    <Square size={13} aria-hidden="true" />
                    <span>{ui.stopReading}</span>
                  </>
                ) : (
                  <>
                    <Volume2 size={14} className="text-cobalt" aria-hidden="true" />
                    <span>{ui.listenIntroBtn}</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={startReonboarding}
              className="btn-ghost whitespace-nowrap !px-3 !py-1.5 text-xs"
            >
              <SlidersHorizontal size={13} aria-hidden="true" />
              <span>{onboardingUi.changeSetupBtn}</span>
            </button>
          </div>
        </div>

        {/* Focal Course Banner & Next Lesson */}
        <section
          aria-label={course.title}
          className="rounded-3xl bg-cobalt px-6 py-6 text-white sm:px-8 sm:py-8"
        >
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <h1 className="font-display text-2xl font-extrabold leading-tight sm:text-4xl">
                {course.title}
              </h1>

              <div className="max-w-md space-y-1.5 pt-1">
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
                  <h2 className="mt-1 font-display text-lg font-extrabold text-ink">
                    {nextLesson.title}
                  </h2>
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

        {/* 6 Learning Categories */}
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
