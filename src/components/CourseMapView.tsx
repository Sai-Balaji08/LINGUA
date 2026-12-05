"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { useLearner } from "@/components/LearnerProvider";
import { getTargetOptions, languageNameIn } from "@/lib/i18n/languages";
import { formatText } from "@/lib/i18n/translations";

export function CourseMapView() {
  const {
    nativeLang,
    targetLang,
    ui,
    course,
    progress,
    nextLesson,
    completedCount,
    selectTargetLang,
  } = useLearner();

  const targetOptions = getTargetOptions(nativeLang);
  const totalLessons = course.flatLessons.length;
  const pct = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <AppHeader />
      <main className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
        <header className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight">{course.title}</h1>
              <p className="mt-1 text-sm text-mute sm:text-base">{course.subtitle}</p>
            </div>
            <div className="text-right text-sm font-semibold text-cobalt tabular-nums">
              {formatText(ui.lessonsCount, { done: completedCount, total: totalLessons })} · {pct}%
            </div>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-sunk">
            <div
              className="h-full rounded-full bg-cobalt transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>

          {/* Target language quick switcher */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {targetOptions.map((meta) => {
              const selected = targetLang === meta.code;
              return (
                <button
                  key={meta.code}
                  type="button"
                  onClick={() => selectTargetLang(meta.code)}
                  className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition ${
                    selected
                      ? "border-cobalt bg-cobalt text-white"
                      : "border-line bg-surface text-ink hover:bg-sunk"
                  }`}
                >
                  {languageNameIn(meta.code, nativeLang)}
                </button>
              );
            })}
          </div>
        </header>

        <div className="space-y-6">
          {course.categories.map((cat) => {
            const catDone = cat.lessons.filter((l) => progress[l.id]?.status === "completed").length;
            return (
              <section key={cat.id} className="card overflow-hidden">
                <div className="border-b border-line bg-sunk/40 px-5 py-4 sm:px-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-mute tabular-nums">
                    <span>
                      0{cat.position} · {cat.levelCode}
                    </span>
                    <span>
                      {formatText(ui.lessonsCount, { done: catDone, total: cat.lessons.length })}
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-xl font-extrabold text-ink">{cat.title}</h2>
                  <p className="mt-0.5 text-sm text-mute">{cat.description}</p>
                </div>

                <ul className="divide-y divide-line">
                  {cat.lessons.map((lesson) => {
                    const rec = progress[lesson.id];
                    const done = rec?.status === "completed";
                    const isUpNext = nextLesson?.id === lesson.id && completedCount < totalLessons;
                    return (
                      <li key={lesson.id}>
                        <Link
                          href={`/learn/${lesson.id}`}
                          className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 transition hover:bg-sunk/50 sm:px-6"
                        >
                          <div className="flex min-w-0 flex-1 items-start gap-3">
                            <div className="mt-0.5 shrink-0">
                              {done ? (
                                <CheckCircle2 size={20} className="text-mint" aria-hidden="true" />
                              ) : (
                                <BookOpen
                                  size={20}
                                  className={isUpNext ? "text-cobalt" : "text-mute"}
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                            <div className="min-w-0">
                              <h3 className="font-display text-base font-bold text-ink">{lesson.title}</h3>
                              <p className="mt-0.5 text-sm text-mute">{lesson.description}</p>
                              <p className="mt-1.5 text-xs font-medium text-mute tabular-nums">
                                <span className={done ? "text-mint" : isUpNext ? "text-cobalt" : ""}>
                                  {done ? ui.completedLabel : isUpNext ? ui.upNextLabel : ui.notStartedLabel}
                                </span>
                                {done && ` · ${formatText(ui.bestScoreLabel, { score: rec.bestScore })}`}
                                {" · "}
                                {formatText(ui.minutesShort, { n: lesson.estimatedMinutes })}
                                {" · "}
                                {formatText(ui.exercisesCount, { n: lesson.exercises.length })}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap ${
                              isUpNext ? "bg-cobalt text-white" : "border border-line bg-surface text-ink"
                            }`}
                          >
                            <span>{done ? ui.reviewLesson : ui.startLesson}</span>
                            <ArrowRight size={15} aria-hidden="true" />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
