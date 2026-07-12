import { describe, expect, it } from "vitest";
import { validateCourseRequest } from "../course-request";

describe("validateCourseRequest", () => {
  it("accepts a valid request and trims the topic", () => {
    const r = validateCourseRequest({ topic: "  React Hooks  ", numberOfLessons: 5, difficulty: "intermediate" });
    expect(r).toEqual({ ok: true, value: { topic: "React Hooks", numberOfLessons: 5, difficulty: "intermediate" } });
  });

  it("rejects a missing topic", () => {
    expect(validateCourseRequest({}).ok).toBe(false);
    expect(validateCourseRequest({ topic: "" }).ok).toBe(false);
  });

  it("rejects a non-string or over-long topic", () => {
    expect(validateCourseRequest({ topic: 42 }).ok).toBe(false);
    expect(validateCourseRequest({ topic: "x".repeat(501) }).ok).toBe(false);
  });

  it("defaults lessons to 4 and difficulty to beginner", () => {
    const r = validateCourseRequest({ topic: "Pointers" });
    expect(r.ok && r.value.numberOfLessons).toBe(4);
    expect(r.ok && r.value.difficulty).toBe("beginner");
  });

  it("clamps lesson count into [1, 12]", () => {
    expect((validateCourseRequest({ topic: "x", numberOfLessons: 99 }) as { value: { numberOfLessons: number } }).value.numberOfLessons).toBe(12);
    expect((validateCourseRequest({ topic: "x", numberOfLessons: 0 }) as { value: { numberOfLessons: number } }).value.numberOfLessons).toBe(1);
  });

  it("falls back to beginner for unknown difficulty and normalizes case", () => {
    expect((validateCourseRequest({ topic: "x", difficulty: "wizard" }) as { value: { difficulty: string } }).value.difficulty).toBe("beginner");
    expect((validateCourseRequest({ topic: "x", difficulty: "ADVANCED" }) as { value: { difficulty: string } }).value.difficulty).toBe("advanced");
  });
});
