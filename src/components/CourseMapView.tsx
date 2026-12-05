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
      <main className="mx-auto max-w-4xl space-y-7 px-4 py-8 sm:px-6">
        <header className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{course.title}</h1>
            <span className="text-sm font-semibold text-cobalt tabular-nums">
              {formatText(ui.lessonsCount, { done: completedCount, total: totalLessons })} · {pct}%
            </span>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-sunk">
            <div
              className="h-full rounded-full bg-cobalt transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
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

        <div className="space-y-4">
          {course.categories.map((cat) => {
            const catDone = cat.lessons.filter((l) => progress[l.id]?.status === "completed").length;
            return (
              <section key={cat.id} className="card overflow-hidden">
                <div className="flex items-center justify-between gap-3 border-b border-line bg-sunk/40 px-5 py-3.5">
                  <h2 className="font-display text-base font-extrabold text-ink sm:text-lg">
                    <span className="mr-2 text-xs font-bold text-mute tabular-nums">0{cat.position}</span>
                    {cat.title}
                  </h2>
                  <span className="text-xs font-semibold text-mute tabular-nums">
                    {catDone}/{cat.lessons.length}
                  </span>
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
                          className="flex items-center justify-between gap-4 px-5 py-3.5 transition hover:bg-sunk/50"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            {done ? (
                              <CheckCircle2 size={18} className="shrink-0 text-mint" aria-hidden="true" />
                            ) : (
                              <BookOpen
                                size={18}
                                className={`shrink-0 ${isUpNext ? "text-cobalt" : "text-mute"}`}
                                aria-hidden="true"
                              />
                            )}
                            <div className="min-w-0">
                              <h3 className="truncate font-display text-base font-bold text-ink">{lesson.title}</h3>
                              {(done || isUpNext) && (
                                <p className="text-xs font-medium text-mute tabular-nums">
                                  <span className={done ? "text-mint" : "text-cobalt"}>
                                    {done ? `${ui.completedLabel} · ${rec.bestScore}%` : ui.upNextLabel}
                                  </span>
                                </p>
                              )}
                            </div>
                          </div>

                          <span
                            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap sm:text-sm ${
                              isUpNext ? "bg-cobalt text-white" : "border border-line bg-surface text-ink"
                            }`}
                          >
                            <span>{done ? ui.reviewLesson : ui.startLesson}</span>
                            <ArrowRight size={14} aria-hidden="true" />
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
