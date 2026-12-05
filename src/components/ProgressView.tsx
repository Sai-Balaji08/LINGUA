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
    {
      id: "first",
      title: ui.milestoneFirstLesson,
      desc: ui.milestoneFirstLessonDesc,
      earned: completedCount >= 1,
    },
    {
      id: "three",
      title: ui.milestoneThreeLessons,
      desc: ui.milestoneThreeLessonsDesc,
      earned: completedCount >= 3,
    },
    {
      id: "perfect",
      title: ui.milestonePerfect,
      desc: ui.milestonePerfectDesc,
      earned: hasPerfect,
    },
    {
      id: "words",
      title: ui.milestoneTenWords,
      desc: ui.milestoneTenWordsDesc,
      earned: pairSavedWords.length >= 10,
    },
  ];

  return (
    <div className="min-h-screen bg-paper text-ink">
      <AppHeader />
      <main className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6">
        <header>
          <p className="text-xs font-bold uppercase tracking-wider text-cobalt">{course.title}</p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight">{ui.progressTitle}</h1>
          <p className="mt-1 text-sm text-mute sm:text-base">{ui.progressSubtitle}</p>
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
              <p className="mt-1.5 font-display text-2xl font-extrabold text-ink tabular-nums">
                {stat.value}
              </p>
            </div>
          ))}
        </section>

        {/* Honest Skill Accuracy */}
        <section className="card p-6">
          <h2 className="font-display text-xl font-extrabold">{ui.skillsSectionTitle}</h2>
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

        {/* Milestones */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-extrabold">{ui.milestonesTitle}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m) => (
              <div
                key={m.id}
                className={`card p-4 ${m.earned ? "border-mint/60 bg-mint-soft/30" : "opacity-65"}`}
              >
                <div className="flex items-center justify-between">
                  <Award size={20} className={m.earned ? "text-mint" : "text-mute"} aria-hidden="true" />
                  {m.earned && <CheckCircle2 size={17} className="text-mint" aria-hidden="true" />}
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-ink">{m.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-mute">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Lesson Attempts */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-extrabold">{ui.recentLessonsTitle}</h2>
          {pairAttempts.length === 0 ? (
            <div className="card p-8 text-center">
              <p className="font-display text-lg font-bold text-ink">{ui.noActivityTitle}</p>
              <p className="mt-1 text-sm text-mute">{ui.noActivityBody}</p>
              <Link href="/learn" className="btn-primary mt-5">
                {ui.startLesson}
              </Link>
            </div>
          ) : (
            <ul className="card divide-y divide-line overflow-hidden">
              {pairAttempts.slice(0, 12).map((att) => {
                const lesson = lessonById.get(att.lessonId);
                return (
                  <li key={att.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
                    <div>
                      <Link
                        href={`/learn/${att.lessonId}`}
                        className="font-display text-base font-bold text-ink hover:text-cobalt"
                      >
                        {lesson?.title ?? att.lessonId}
                      </Link>
                      <p className="text-xs text-mute tabular-nums">
                        {att.correct}/{att.total} · +{att.xp} XP
                      </p>
                    </div>
                    <span
                      className={`text-sm font-extrabold tabular-nums ${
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
