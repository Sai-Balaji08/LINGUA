import { describe, expect, it } from "vitest";
import { buildCourse, getPronunciationHint, pairKeyOf } from "./curriculum";
import { LESSON_BLUEPRINTS } from "./curriculum-data";
import { SUPPORTED_LANGUAGES } from "./languages";
import { TRANSLATIONS } from "./translations";
import { validateAnswer, type Response } from "@/lib/exercises/validate";
import {
  applyCardReview,
  countCompletedLessons,
  createInitialLearnerState,
  getNextLesson,
  getNextLessonAfter,
  getPairProgress,
  recordLessonAttempt,
  saveWordsToDeck,
  setNativeLanguage,
  setTargetLanguage,
} from "@/lib/learner-store";
import type { Exercise } from "@/lib/types";

function expectedResponseFor(ex: Exercise): Response {
  switch (ex.type) {
    case "multiple_choice":
    case "listening":
    case "reading":
    case "grammar": {
      const right = ex.exercise_options?.find((o) => o.is_correct);
      if (!right) throw new Error(`Missing correct option for ${ex.id}`);
      return { kind: "choice", optionId: right.id };
    }
    case "matching": {
      const pairs: Record<string, string> = {};
      for (const o of ex.exercise_options ?? []) {
        pairs[o.text] = o.match_text ?? "";
      }
      return { kind: "pairs", pairs };
    }
    case "word_arrangement": {
      const answer = ex.content.answer as string[];
      return { kind: "order", tokens: [...answer] };
    }
    case "translation":
    case "fill_blank": {
      const accepted = ex.content.accepted as string[];
      return { kind: "text", text: accepted[0] };
    }
    case "speaking": {
      const target = ex.content.target as string;
      return { kind: "speech", mode: "recognized", transcript: target };
    }
    case "writing": {
      const sample = (ex.content.sample as string) ?? "hello world";
      return { kind: "text", text: sample };
    }
  }
}

describe("multilingual UI translations", () => {
  it("provides non-empty UI strings for every supported language", () => {
    for (const lang of SUPPORTED_LANGUAGES) {
      const ui = TRANSLATIONS[lang];
      expect(ui.askNativeTitle.trim().length).toBeGreaterThan(0);
      expect(ui.askTargetTitle.trim().length).toBeGreaterThan(0);
      expect(ui.startLesson.trim().length).toBeGreaterThan(0);
      expect(ui.lessonCompleteTitle.trim().length).toBeGreaterThan(0);
    }
  });

  it("renders Telugu UI copy using Telugu script", () => {
    const te = TRANSLATIONS.te;
    const teluguScript = /[\u0C00-\u0C7F]/;
    expect(te.askNativeTitle).toMatch(teluguScript);
    expect(te.askTargetTitle).toMatch(teluguScript);
    expect(te.categoriesTitle).toMatch(teluguScript);
    expect(te.upcomingTitle).toMatch(teluguScript);
    expect(te.navLessons).toMatch(teluguScript);
    expect(te.lessonCompleteTitle).toMatch(teluguScript);
  });
});

describe("concept-driven course engine", () => {
  const pairs = [
    ["te", "en"],
    ["en", "te"],
    ["hi", "en"],
    ["ta", "en"],
    ["te", "hi"],
  ] as const;

  it.each(pairs)("builds 6 categories and 12 lessons with 6 exercises for %s -> %s", (nativeLang, targetLang) => {
    const course = buildCourse(nativeLang, targetLang);
    expect(course.categories).toHaveLength(6);
    expect(course.flatLessons).toHaveLength(12);
    for (const lesson of course.flatLessons) {
      expect(lesson.exercises).toHaveLength(6);
      expect(lesson.vocabulary.length).toBeGreaterThanOrEqual(5);
      expect(lesson.title.trim().length).toBeGreaterThan(0);
      expect(lesson.grammarNote.trim().length).toBeGreaterThan(0);
    }
  });

  it("teaches English in Telugu with Telugu prompts, Telugu titles, and Telugu pronunciation guides", () => {
    const course = buildCourse("te", "en");
    const teluguScript = /[\u0C00-\u0C7F]/;
    expect(course.title).toMatch(teluguScript);
    expect(course.nativeLocale).toBe("te-IN");
    expect(course.targetLocale).toBe("en-US");

    const lesson1 = course.flatLessons[0];
    expect(lesson1.id).toBe("greetings-1");
    expect(lesson1.title).toMatch(teluguScript);
    expect(lesson1.grammarNote).toMatch(teluguScript);

    // Every English phrase in greetings-1 has a Telugu pronunciation hint
    for (const w of lesson1.vocabulary) {
      expect(w.term).toMatch(/[A-Za-z]/);
      expect(w.translation).toMatch(teluguScript);
      expect(w.transliteration).toMatch(teluguScript);
    }

    // Direct helper check
    const firstPhrase = LESSON_BLUEPRINTS[0].phrases[0];
    expect(getPronunciationHint(firstPhrase, "te", "en")).toMatch(teluguScript);
  });

  it("validates every generated exercise cleanly for te->en and en->te", () => {
    for (const [nativeLang, targetLang] of [
      ["te", "en"],
      ["en", "te"],
    ] as const) {
      const course = buildCourse(nativeLang, targetLang);
      for (const lesson of course.flatLessons) {
        for (const ex of lesson.exercises) {
          const response = expectedResponseFor(ex);
          const verdict = validateAnswer(ex, response);
          expect(verdict.correct, `${nativeLang}->${targetLang} ${ex.id}`).toBe(true);
          expect(verdict.score, `${nativeLang}->${targetLang} ${ex.id}`).toBe(1);
        }
      }
    }
  });
});

describe("learner progress and next-lesson advancement", () => {
  it("advances to the next lesson immediately on pass (>= 70%) and stays on fail (< 70%)", () => {
    const course = buildCourse("te", "en");
    let state = createInitialLearnerState();
    state = setNativeLanguage(state, "te");
    state = setTargetLanguage(state, "en");

    expect(getNextLesson(course.flatLessons, getPairProgress(state, "te", "en"))?.id).toBe("greetings-1");

    // Failed attempt keeps greetings-1 as next lesson
    const failed = recordLessonAttempt(state, {
      nativeLang: "te",
      targetLang: "en",
      lessonId: "greetings-1",
      score: 50,
      correct: 3,
      total: 6,
      passed: false,
      xp: 12,
      durationSeconds: 45,
      bySkill: [{ skill: "vocabulary", correct: 1, total: 2 }],
    });
    state = failed.nextState;
    expect(failed.firstCompletion).toBe(false);
    expect(countCompletedLessons(course.flatLessons, getPairProgress(state, "te", "en"))).toBe(0);
    expect(getNextLesson(course.flatLessons, getPairProgress(state, "te", "en"))?.id).toBe("greetings-1");

    // Passing greetings-1 advances nextLesson to greetings-2
    const passed1 = recordLessonAttempt(state, {
      nativeLang: "te",
      targetLang: "en",
      lessonId: "greetings-1",
      score: 83,
      correct: 5,
      total: 6,
      passed: true,
      xp: 27,
      durationSeconds: 60,
      bySkill: [{ skill: "vocabulary", correct: 2, total: 2 }],
    });
    state = passed1.nextState;
    expect(passed1.firstCompletion).toBe(true);
    const prog1 = getPairProgress(state, "te", "en");
    expect(countCompletedLessons(course.flatLessons, prog1)).toBe(1);
    expect(getNextLesson(course.flatLessons, prog1)?.id).toBe("greetings-2");
    expect(getNextLessonAfter(course.flatLessons, "greetings-1", prog1)?.id).toBe("greetings-2");

    // Passing greetings-2 advances to intro-1
    const passed2 = recordLessonAttempt(state, {
      nativeLang: "te",
      targetLang: "en",
      lessonId: "greetings-2",
      score: 100,
      correct: 6,
      total: 6,
      passed: true,
      xp: 30,
      durationSeconds: 50,
      bySkill: [{ skill: "listening", correct: 1, total: 1 }],
    });
    state = passed2.nextState;
    const prog2 = getPairProgress(state, "te", "en");
    expect(countCompletedLessons(course.flatLessons, prog2)).toBe(2);
    expect(getNextLesson(course.flatLessons, prog2)?.id).toBe("intro-1");
    expect(getNextLessonAfter(course.flatLessons, "greetings-2", prog2)?.id).toBe("intro-1");
  });

  it("saves lesson vocabulary and updates SM-2 intervals on review", () => {
    const course = buildCourse("te", "en");
    let state = createInitialLearnerState();
    const pairKey = pairKeyOf("te", "en");
    const words = course.flatLessons[0].vocabulary;

    const { nextState, added } = saveWordsToDeck(state, pairKey, words, new Date("2026-01-01T00:00:00Z"));
    expect(added).toBe(words.length);
    state = nextState;

    // Duplicate save adds 0
    const dup = saveWordsToDeck(state, pairKey, words);
    expect(dup.added).toBe(0);

    // Reviewing a card with "good" (2) schedules a future interval
    const reviewed = applyCardReview(state, words[0].id, 2, new Date("2026-01-01T10:00:00Z"));
    const card = reviewed.savedWords.find((w) => w.id === words[0].id);
    expect(card?.repetitions).toBe(1);
    expect(card?.interval_days).toBeGreaterThanOrEqual(1);
  });

  it("personalizes the starting lesson based on selected learning level", () => {
    const course = buildCourse("te", "en");
    const emptyProgress = {};
    expect(getNextLesson(course.flatLessons, emptyProgress, "beginner")?.id).toBe("greetings-1");
    expect(getNextLesson(course.flatLessons, emptyProgress, "anything")?.id).toBe("greetings-1");
    expect(getNextLesson(course.flatLessons, emptyProgress, "intermediate")?.id).toBe("food-1");
    expect(getNextLesson(course.flatLessons, emptyProgress, "advanced")?.id).toBe("work-1");
  });
});
