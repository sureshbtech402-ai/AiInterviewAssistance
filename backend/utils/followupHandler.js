
 // ==================================================
 // QUESTION NORMALIZATION
 // ==================================================

function normalizeQuestion(question = "") {
  return String(question || "")
    .toLowerCase()
    .replace(/['’]s\b/g, " is")
    .replace(/['’]re\b/g, " are")
    .replace(/['’]ve\b/g, " have")
    .replace(/n['’]t\b/g, " not")
    .replace(/[^\w\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripLeadingFillers(normalized = "") {
  return normalized
    .replace(
      /^(okay|ok|alright|all right|got it|fine|right|sure|yeah|yes|hmm|so|and)\s+/,
      ""
    )
    .trim();
}

// ==================================================
// FOLLOW-UP DETECTION
// ==================================================

const SHORT_FOLLOW_UPS = new Set([
  "why",
  "how",
  "then",
  "next",
  "what next",
  "and then",
  "why is that",
  "why so",
  "how so",
  "what about that",
  "what do you mean",
  "can you explain",
  "can you elaborate",
  "and why",
  "and how",
  "give an example",
  "give example",
  "can you give an example",
  "any alternative",
  "what is the alternative",
  "what else",
  "is it thread safe",
  "is it thread-safe",
  "why not",
  "what about collisions",
  "can you optimize",
  "can we optimize this",
  "any other way",
  "what if",
  "and then what",
  "why do we use that",
  "how to handle that",
  "what happens internally",
  "which one is better",
  "which one do you prefer",
  "difference between them",
  "compare both",
]);

const FOLLOW_UP_PATTERNS = [
  "what about",
  "how about",
  "what if",
  "then how",
  "then what",
  "then why",
  "tell me more",
  "tell me more about",
  "go on",
  "continue",
  "after that",
  "why is that",
  "why is it",
  "why was that",
  "what do you mean by",
  "can you explain that",
  "can you elaborate on",
  "elaborate on",
  "walk me through",
  "in that case",
  "for example",
  "how it handles",
  "how does it handle",
  "what happens if",
  "what happens when",
  "how does it work internally",
  "why we need that",
  "why do we need it",
  "any issue with that",
  "any drawbacks",
  "what are the drawbacks",
  "can you explain with code",
  "write code for",
  "can you optimize",
  "where did you use",
  "did you use",
  "have you used",
  "how do you test",
  "how did you fix",
  "how did you handle",
  "difference between them",
  "which one is better",
];

const CONTEXT_PRONOUN_REGEX =
  /\b(it|this|that|them|those|both|there|same)\b/;

// ==================================================
// FOLLOW-UP QUESTION CHECK
// ==================================================

export function isFollowUpQuestion(question = "", history = null) {
  const q = stripLeadingFillers(normalizeQuestion(question));

  if (!q) {
    return false;
  }

  const hasContext = Array.isArray(history)
    ? hasEnoughFollowUpContext(history)
    : true;

  if (SHORT_FOLLOW_UPS.has(q)) {
    return hasContext;
  }

  const matchesPattern = FOLLOW_UP_PATTERNS.some(
    (pattern) =>
      q === pattern ||
      q.startsWith(`${pattern} `) ||
      q.includes(` ${pattern} `) ||
      q.endsWith(` ${pattern}`)
  );

  if (matchesPattern) {
    return hasContext;
  }

  const words = q.split(" ");

  if (
    hasContext &&
    words.length <= 8 &&
    CONTEXT_PRONOUN_REGEX.test(q)
  ) {
    return true;
  }

  return false;
}

// ==================================================
// SHORT INTERVIEW QUESTION
// ==================================================

export function isShortInterviewQuestion(question = "") {
  const q = normalizeQuestion(question);

  if (!q) {
    return false;
  }

  return q.split(" ").length <= 8;
}

// ==================================================
// RECENT HISTORY
// ==================================================

export function getRecentConversationHistory(history = [], limit = 4) {
  if (!Array.isArray(history)) {
    return [];
  }

  const safeLimit = Math.max(1, Number(limit) || 4);

  return history
    .filter(
      (item) =>
        item &&
        typeof item === "object" &&
        String(item.content || "").trim()
    )
    .slice(-safeLimit);
}

// ==================================================
// BUILD SIMPLE CONVERSATION HISTORY
// ==================================================

export function buildConversationHistory(history = [], limit = 4) {
  const recentHistory = getRecentConversationHistory(history, limit);

  if (!recentHistory.length) {
    return "";
  }

  return recentHistory
    .map((item) => {
      const content = String(item.content || "").trim();

      if (!content) {
        return "";
      }

      const role =
        item.role === "assistant" || item.role === "candidate"
          ? "Candidate"
          : "Interviewer";

      return `${role}: ${content}`;
    })
    .filter(Boolean)
    .join("\n");
}

// ==================================================
// INTERVIEW CONTEXT
// ==================================================

export function buildInterviewContext(history = []) {
  const recentHistory = getRecentConversationHistory(history, 4);

  if (!recentHistory.length) {
    return {
      previousQuestion: "",
      previousAnswer: "",
      historyText: "",
      questionAnswerCount: 0,
    };
  }

  let previousQuestion = "";
  let previousAnswer = "";

  for (let i = recentHistory.length - 1; i >= 0; i--) {
    const item = recentHistory[i];

    if (!item || !item.content) {
      continue;
    }

    const content = String(item.content).trim();

    if (
      !previousAnswer &&
      (item.role === "assistant" || item.role === "candidate")
    ) {
      previousAnswer = content;
      continue;
    }

    if (!previousQuestion && item.role === "user") {
      previousQuestion = content;
    }

    if (previousQuestion && previousAnswer) {
      break;
    }
  }

  return {
    previousQuestion,
    previousAnswer,
    historyText: buildConversationHistory(recentHistory, 4),
    questionAnswerCount: countQuestionAnswerPairs(recentHistory),
  };
}

// ==================================================
// COUNT QUESTION / ANSWER PAIRS
// ==================================================

function countQuestionAnswerPairs(history = []) {
  if (!Array.isArray(history)) {
    return 0;
  }

  let questions = 0;
  let answers = 0;

  for (const item of history) {
    if (!item) {
      continue;
    }

    if (item.role === "user") {
      questions++;
    }

    if (item.role === "assistant" || item.role === "candidate") {
      answers++;
    }
  }

  return Math.min(questions, answers);
}

// ==================================================
// CHECK WHETHER FOLLOW-UP CONTEXT EXISTS
// ==================================================

export function hasEnoughFollowUpContext(history = []) {
  return (
    countQuestionAnswerPairs(
      getRecentConversationHistory(history, 4)
    ) >= 1
  );
}
