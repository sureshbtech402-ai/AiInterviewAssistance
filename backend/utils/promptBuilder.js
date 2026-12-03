import { classifyQuestion } from "./questionClassifier.js";

import { buildSelfIntroductionPrompt } from "../prompts/selfIntroPrompt.js";
import { buildConceptPrompt } from "../prompts/conceptPrompt.js";
import { buildScenarioPrompt } from "../prompts/scenarioPrompt.js";
import { buildArchitecturePrompt } from "../prompts/architecturePrompt.js";
import { buildCodingPrompt } from "../prompts/codingPrompt.js";
import { buildProjectPrompt } from "../prompts/projectPrompt.js";

export function buildPrompt({
  question,
  questionType = "",
  interviewLevel = "",
  company = "",
  interviewType = "",
  candidateRole = "",
}) {
  const cleanQuestion = String(question || "")
    .trim()
    .replace(/\s+/g, " ");

  if (!cleanQuestion) {
    return "";
  }

  const resolvedType = String(
    questionType || classifyQuestion(cleanQuestion)
  )
    .trim()
    .toUpperCase();

  const payload = {
    question: cleanQuestion,
    questionType: resolvedType,
    interviewLevel,
    company,
    interviewType,
    candidateRole,
  };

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
