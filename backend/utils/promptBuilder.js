import { classifyQuestion } from "./questionClassifier.js";

import { buildSelfIntroductionPrompt } from "../prompts/selfIntroPrompt.js";
import { buildConceptPrompt } from "../prompts/conceptPrompt.js";
import { buildScenarioPrompt } from "../prompts/scenarioPrompt.js";
import { buildArchitecturePrompt } from "../prompts/architecturePrompt.js";
import { buildCodingPrompt } from "../prompts/codingPrompt.js";
import { buildProjectPrompt } from "../prompts/projectPrompt.js";

// ==================================================
// QUESTION AND TYPE NORMALIZATION
// ==================================================

function normalizeQuestion(question = "") {
  return String(question ?? "")
    .trim()
    .replace(/\s+/g, " ");
}

function normalizeQuestionType(questionType = "") {
  return String(questionType ?? "")
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "_");
}

// ==================================================
// BUILD INTERVIEW PROMPT
// ==================================================

export function buildPrompt({
  question,
  questionType = "",
  interviewLevel = "",
  company = "",
  interviewType = "",
  candidateRole = "",
}) {
  const cleanQuestion = normalizeQuestion(question);

  if (!cleanQuestion) {
    return "";
  }

  // Use the supplied type when available. Otherwise, classify
  // the cleaned interviewer question.
  const suppliedType = normalizeQuestionType(questionType);

  const classifiedType = suppliedType
    ? suppliedType
    : normalizeQuestionType(classifyQuestion(cleanQuestion));

  const resolvedType = classifiedType || "CONCEPT";

  const payload = {
    question: cleanQuestion,
    questionType: resolvedType,
    interviewLevel,
    company,
    interviewType,
    candidateRole,
  };

  // Keep each question type connected to its dedicated prompt.
  // Unknown types continue to use the Concept Prompt as a safe fallback.
  switch (resolvedType) {
    case "SELF_INTRO":
      return buildSelfIntroductionPrompt(payload);

    case "CODING":
      return buildCodingPrompt(payload);

    case "PROJECT":
      return buildProjectPrompt(payload);

    case "SCENARIO":
      return buildScenarioPrompt(payload);

    case "ARCHITECTURE":
      return buildArchitecturePrompt(payload);

    case "CONCEPT":
    default:
      return buildConceptPrompt(payload);
  }
}