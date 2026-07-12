// Validation for the course-generation request body. Extracted from the API
// route so it can be unit-tested (Next.js route files should export handlers
// only). Behaviour matches the original inline checks exactly.

export interface CourseRequest {
  topic: string;
  numberOfLessons: number;
  difficulty: "beginner" | "intermediate" | "advanced";
}

export type ValidationResult =
  | { ok: true; value: CourseRequest }
  | { ok: false; error: string };

const MAX_TOPIC_LENGTH = 500;
const MIN_LESSONS = 1;
const MAX_LESSONS = 12;
const DIFFICULTIES = ["beginner", "intermediate", "advanced"] as const;

export function validateCourseRequest(body: unknown): ValidationResult {
  const b = (body ?? {}) as Record<string, unknown>;
  const topic = b.topic;

  if (!topic) {
    return { ok: false, error: "Topic is required" };
  }
  if (typeof topic !== "string" || topic.length > MAX_TOPIC_LENGTH) {
    return { ok: false, error: "Topic must be a string under 500 characters" };
  }

  // Coerce + clamp lessons; default to 4 when absent or non-numeric.
  const rawLessons = b.numberOfLessons;
  let numberOfLessons = typeof rawLessons === "number" ? Math.floor(rawLessons) : 4;
  if (!Number.isFinite(numberOfLessons)) numberOfLessons = 4;
  numberOfLessons = Math.min(MAX_LESSONS, Math.max(MIN_LESSONS, numberOfLessons));

  const rawDifficulty = typeof b.difficulty === "string" ? b.difficulty.toLowerCase() : "beginner";
  const difficulty = (DIFFICULTIES as readonly string[]).includes(rawDifficulty)
    ? (rawDifficulty as CourseRequest["difficulty"])
    : "beginner";

  return { ok: true, value: { topic: topic.trim(), numberOfLessons, difficulty } };
}
