const stopWords = new Set([
  "about", "after", "again", "also", "and", "are", "around", "because", "been", "being", "both", "but", "can", "company", "could", "each", "from", "have", "help", "into", "join", "looking", "more", "must", "needs", "our", "role", "that", "the", "their", "this", "through", "using", "will", "with", "work", "you", "your",
]);

function keywords(text: string) {
  return [...new Set((text.toLowerCase().match(/[a-z][a-z+#.]{2,}/g) ?? []).filter((word) => !stopWords.has(word)))];
}

export type TailoringResult = {
  score: number;
  matched: string[];
  missing: string[];
  recommendations: string[];
};

/** Deterministic, privacy-friendly first-pass analysis; designed to be replaceable by an LLM provider. */
export function analyzeTailoring(resume: string, jobDescription: string): TailoringResult {
  const resumeWords = new Set(keywords(resume));
  const jobWords = keywords(jobDescription);
  const required = jobWords.filter((word) => word.length >= 4).slice(0, 80);
  const matched = required.filter((word) => resumeWords.has(word));
  const missing = required.filter((word) => !resumeWords.has(word));
  const score = required.length === 0 ? 0 : Math.round((matched.length / required.length) * 100);

  return {
    score,
    matched: matched.slice(0, 12),
    missing: missing.slice(0, 12),
    recommendations: [
      missing.length ? `Evidence ${missing.slice(0, 3).join(", ")} in your experience where truthful.` : "Your resume covers the main job-language signals.",
      "Lead the summary with the role's highest-value outcome, not a generic objective.",
      "Quantify one accomplishment in each relevant experience bullet.",
    ],
  };
}
