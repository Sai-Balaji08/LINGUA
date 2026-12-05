"use client";

import Link from "next/link";
import { Award, CheckCircle2 } from "lucide-react";
import { useMemo } from "react";
import { AppHeader } from "@/components/AppHeader";
import { useLearner } from "@/components/LearnerProvider";
import { formatText } from "@/lib/i18n/translations";
import type { Skill } from "@/lib/types";

const SKILLS: Skill[] = ["vocabulary", "listening", "writing", "speaking", "reading", "grammar"];

export function ProgressView() {
  const { ui, course, completedCount, pairAttempts, pairSavedWords } = useLearner();

  const totalLessons = course.flatLessons.length;
  const lessonById = useMemo(
    () => new Map(course.flatLessons.map((l) => [l.id, l])),
    [course.flatLessons],
  );

  const totalXp = useMemo(() => pairAttempts.reduce((acc, a) => acc + a.xp, 0), [pairAttempts]);
  const totalMinutes = useMemo(
    () => Math.round(pairAttempts.reduce((acc, a) => acc + a.durationSeconds, 0) / 60),
    [pairAttempts],
  );
  const activeDays = useMemo(
    () => new Set(pairAttempts.map((a) => a.completedAt.slice(0, 10))).size,
    [pairAttempts],
  );
  const hasPerfect = useMemo(() => pairAttempts.some((a) => a.score === 100), [pairAttempts]);

  const skillStats = useMemo(() => {
    const totals = new Map<Skill, { correct: number; total: number }>();
    for (const att of pairAttempts) {
      for (const s of att.bySkill) {
        const cur = totals.get(s.skill) ?? { correct: 0, total: 0 };
        cur.correct += s.correct;
        cur.total += s.total;
        totals.set(s.skill, cur);
      }
    }
    return SKILLS.map((skill) => {
      const entry = totals.get(skill);
      if (!entry || entry.total === 0) return { skill, pct: null as number | null, total: 0 };
      return { skill, pct: Math.round((entry.correct / entry.total) * 100), total: entry.total };
    });
  }, [pairAttempts]);

  const hasSkillData = skillStats.some((s) => s.pct !== null);

  const milestones = [
    { id: "first", title: ui.milestoneFirstLesson, earned: completedCount >= 1 },
    { id: "three", title: ui.milestoneThreeLessons, earned: completedCount >= 3 },
    { id: "perfect", title: ui.milestonePerfect, earned: hasPerfect },
    { id: "words", title: ui.milestoneTenWords, earned: pairSavedWords.length >= 10 },
  ];

  return (
    <div className="min-h-screen bg-paper text-ink">
      <AppHeader />
      <main className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
        <header>
          <p className="text-xs font-bold uppercase tracking-wider text-cobalt">{course.title}</p>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{ui.progressTitle}</h1>
        </header>

        {/* Key Stats */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {[
            { label: ui.lessonsCompletedStat, value: `${completedCount}/${totalLessons}` },
            { label: ui.timeLearningStat, value: formatText(ui.minutesShort, { n: totalMinutes }) },
            { label: ui.wordsMasteredStat, value: String(pairSavedWords.length) },
            { label: ui.streakDaysStat, value: String(activeDays) },
            { label: ui.xpStat, value: String(totalXp) },
          ].map((stat) => (
            <div key={stat.label} className="card p-4">
              <p className="text-xs font-semibold text-mute">{stat.label}</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-ink tabular-nums">
                {stat.value}
              </p>
            </div>
          ))}
        </section>

        {/* Skill Accuracy */}
        <section className="card p-5 sm:p-6">
          <h2 className="font-display text-lg font-extrabold">{ui.skillsSectionTitle}</h2>
          {!hasSkillData ? (
            <p className="mt-2 text-sm text-mute">{ui.skillsEmptyNote}</p>
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {skillStats
                .filter((s) => s.pct !== null)
                .map((s) => (
                  <div key={s.skill} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm font-semibold">
                      <span>{ui.skillLabels[s.skill]}</span>
                      <span className="tabular-nums text-mute">{s.pct}%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-sunk">
                      <div
                        className={`h-full rounded-full ${(s.pct ?? 0) >= 70 ? "bg-mint" : "bg-saffron"}`}
                        style={{ width: `${s.pct ?? 0}%` }}
                      />
                    </div>
                  </div>
                ))}
            </div>
          )}
        </section>

        {/* Compact Milestones */}
        <section className="space-y-3">
          <h2 className="font-display text-lg font-extrabold">{ui.milestonesTitle}</h2>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {milestones.map((m) => (
              <div
                key={m.id}
                className={`card flex items-center justify-between gap-2 p-4 ${
                  m.earned ? "border-mint/60 bg-mint-soft/30" : "opacity-60"
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <Award size={18} className={m.earned ? "shrink-0 text-mint" : "shrink-0 text-mute"} aria-hidden="true" />
                  <span className="truncate font-display text-sm font-bold text-ink">{m.title}</span>
                </div>
                {m.earned && <CheckCircle2 size={16} className="shrink-0 text-mint" aria-hidden="true" />}
              </div>
            ))}
          </div>
        </section>

        {/* Recent Lesson Attempts */}
        <section className="space-y-3">
          <h2 className="font-display text-lg font-extrabold">{ui.recentLessonsTitle}</h2>
          {pairAttempts.length === 0 ? (
            <div className="card p-7 text-center">
              <p className="font-display text-base font-bold text-ink">{ui.noActivityTitle}</p>
              <Link href="/learn" className="btn-primary mt-4">
                {ui.startLesson}
              </Link>
            </div>
          ) : (
            <ul className="card divide-y divide-line overflow-hidden">
              {pairAttempts.slice(0, 12).map((att) => {
                const lesson = lessonById.get(att.lessonId);
                return (
                  <li key={att.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                    <Link
                      href={`/learn/${att.lessonId}`}
                      className="truncate font-display text-sm font-bold text-ink hover:text-cobalt sm:text-base"
                    >
                      {lesson?.title ?? att.lessonId}
                    </Link>
                    <span
                      className={`shrink-0 text-sm font-extrabold tabular-nums ${
                        att.passed ? "text-mint" : "text-coral"
                      }`}
                    >
                      {att.score}%
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
