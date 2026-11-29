import { describe, expect, it } from "vitest";
import { findNextLessonAfter, pickNextLesson, type FlatLesson } from "@/lib/data/courses";
import type { UserProgress } from "@/lib/types";

const flat = ["a", "b", "c", "d"].map((id) => ({ lesson: { id }, unit: {}, level: {} }) as unknown as FlatLesson);
const done = (...ids: string[]) =>
  new Map(ids.map((id) => [id, { lesson_id: id, status: "completed" } as UserProgress]));

describe("pickNextLesson", () => {
  it("returns the first lesson for a new learner", () => {
    expect(pickNextLesson(flat, new Map())?.lesson.id).toBe("a");
  });
  it("skips completed lessons", () => {
    expect(pickNextLesson(flat, done("a", "b"))?.lesson.id).toBe("c");
  });
  it("starts from the placement marker", () => {
    expect(pickNextLesson(flat, new Map(), "c")?.lesson.id).toBe("c");
  });
  it("wraps to earlier unfinished lessons when everything after the marker is done", () => {
    expect(pickNextLesson(flat, done("c", "d"), "c")?.lesson.id).toBe("a");
  });
  it("falls back to the first lesson when the course is finished", () => {
    expect(pickNextLesson(flat, done("a", "b", "c", "d"))?.lesson.id).toBe("a");
  });
  it("returns null for an empty course", () => {
    expect(pickNextLesson([], new Map())).toBeNull();
  });
});

describe("findNextLessonAfter", () => {
  it("advances to the next lesson right after completing the first lesson", () => {
    expect(findNextLessonAfter(flat, "a", done("a"))?.lesson.id).toBe("b");
  });
  it("skips already-completed lessons after the current lesson", () => {
    expect(findNextLessonAfter(flat, "a", done("a", "b"))?.lesson.id).toBe("c");
  });
  it("wraps to an earlier unfinished lesson when finishing the last lesson", () => {
    expect(findNextLessonAfter(flat, "d", done("a", "c", "d"))?.lesson.id).toBe("b");
  });
  it("returns null after finishing the final lesson when every lesson is complete", () => {
    expect(findNextLessonAfter(flat, "d", done("a", "b", "c", "d"))).toBeNull();
  });
});
