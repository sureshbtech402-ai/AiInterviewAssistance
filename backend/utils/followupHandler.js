// ==================================================
// QUESTION NORMALIZATION
// ==================================================

function normalizeQuestion(question = "") {
  return String(question ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/['’]s\b/g, " is")
    .replace(/['’]re\b/g, " are")
    .replace(/['’]ve\b/g, " have")
    .replace(/['’]ll\b/g, " will")
    .replace(/['’]d\b/g, " would")
    .replace(/n['’]t\b/g, " not")
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripLeadingFillers(normalized = "") {
  return normalized
    .replace(
      /^(?:(?:okay|ok|alright|all right|got it|fine|right|sure|yeah|yes|hmm|so|and)\s+)+/,
      ""
    )
    .trim();
}

function isCandidateMessage(item) {
  return (
    item?.role === "assistant" ||
    item?.role === "candidate"
  );
}

function isInterviewerMessage(item) {
  return item?.role === "user" ||
    item?.role === "interviewer";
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

function matchesFollowUpPattern(question, pattern) {
  return (
    question === pattern ||
    question.startsWith(`${pattern} `) ||
    question.includes(` ${pattern} `) ||
    question.endsWith(` ${pattern}`)
  );
}

// ==================================================
// FOLLOW-UP QUESTION CHECK
// ==================================================

export function isFollowUpQuestion(question = "", history = null) {
  const q = stripLeadingFillers(normalizeQuestion(question));

  if (!q) {
    return false;
  }

  // A missing history argument is treated as unknown context.
  // This preserves detection of explicit follow-up phrases when
  // callers have not yet started passing conversation history.
  const historyProvided = Array.isArray(history);
  const hasContext = historyProvided
    ? hasEnoughFollowUpContext(history)
    : true;

  if (SHORT_FOLLOW_UPS.has(q)) {
    return hasContext;
  }

  const matchesPattern = FOLLOW_UP_PATTERNS.some((pattern) =>
    matchesFollowUpPattern(q, pattern)
  );

  if (matchesPattern) {
    return hasContext;
  }

  // Pronoun-based questions are only considered follow-ups when
  // actual conversation context is available.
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

  const parsedLimit = Number(limit);
  const safeLimit = Number.isFinite(parsedLimit)
    ? Math.max(1, Math.floor(parsedLimit))
    : 4;

  return history
    .filter(
      (item) =>
        item &&
        typeof item === "object" &&
        typeof item.content === "string" &&
        item.content.trim() &&
        (isInterviewerMessage(item) || isCandidateMessage(item))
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

      const role = isCandidateMessage(item)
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

  // Find the most recent completed interviewer-question /
  // candidate-answer pair, rather than pairing unrelated messages.
  for (let i = recentHistory.length - 1; i >= 0; i--) {
    const answerItem = recentHistory[i];

    if (!isCandidateMessage(answerItem)) {
      continue;
    }

    for (let j = i - 1; j >= 0; j--) {
      const questionItem = recentHistory[j];

      if (isInterviewerMessage(questionItem)) {
        previousQuestion = String(questionItem.content || "").trim();
        previousAnswer = String(answerItem.content || "").trim();
        break;
      }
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

  let completedPairs = 0;
  let hasUnansweredQuestion = false;

  for (const item of history) {
    if (!item) {
      continue;
    }

    if (isInterviewerMessage(item)) {
      // One or more consecutive interviewer messages form
      // a pending question until the candidate responds.
      hasUnansweredQuestion = true;
      continue;
    }

    if (isCandidateMessage(item) && hasUnansweredQuestion) {
      completedPairs++;
      hasUnansweredQuestion = false;
    }
  }

  return completedPairs;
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