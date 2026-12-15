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

const SUPPORTED_QUESTION_TYPES = new Set([
  "SELF_INTRO",
  "CODING",
  "PROJECT",
  "SCENARIO",
  "ARCHITECTURE",
  "CONCEPT",
]);

// ==================================================
// RESOLVE QUESTION TYPE
// ==================================================

function resolveQuestionType(question, suppliedType = "") {
  const normalizedSuppliedType = normalizeQuestionType(suppliedType);

  // The current interviewer's question is the primary source
  // for prompt selection. The supplied type is a fallback only.
  try {
    const classifiedType = normalizeQuestionType(
      classifyQuestion(question)
    );

    if (SUPPORTED_QUESTION_TYPES.has(classifiedType)) {
      return classifiedType;
    }
  } catch  {
    // Fall back to the supplied type if classification fails.
  }

  if (SUPPORTED_QUESTION_TYPES.has(normalizedSuppliedType)) {
    return normalizedSuppliedType;
  }

  return "CONCEPT";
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

  const resolvedType = resolveQuestionType(
    cleanQuestion,
    questionType
  );

  const payload = {
    question: cleanQuestion,
    questionType: resolvedType,
    interviewLevel,
    company,
    interviewType,
    candidateRole,
  };

  // Keep each question type connected to its dedicated prompt.
  // Unknown or unavailable classifications safely use Concept Prompt.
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