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

// ==================================================
// LATEST QUESTION SEGMENT
// ==================================================

function getLatestQuestionSegment(rawQuestion = "") {
  const cleaned = String(rawQuestion ?? "").trim();

  if (!cleaned) {
    return "";
  }

  // The transcription may contain more than one sentence.
  // Classify the latest one or two segments to avoid old topics
  // dominating the current interviewer question.
  const parts = cleaned
    .split(/(?<=[?.!\n])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length <= 2) {
    return normalizeQuestion(cleaned);
  }

  return normalizeQuestion(parts.slice(-2).join(" "));
}

// ==================================================
// PATTERN MATCHING
// ==================================================

function escapeRegex(value = "") {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function containsAny(question, patterns = []) {
  if (!question) {
    return false;
  }

  return patterns.some((pattern) => {
    const normalizedPattern = normalizeQuestion(pattern);

    if (!normalizedPattern) {
      return false;
    }

    // Match complete words/phrases. This avoids accidental matches
    // inside unrelated words while still supporting multi-word phrases.
    const regex = new RegExp(
      `(?:^|\\s)${escapeRegex(normalizedPattern)}(?:\\s|$)`,
      "i"
    );

    return regex.test(question);
  });
}

// ==================================================
// QUESTION CLASSIFICATION
// ==================================================

export function classifyQuestion(question = "") {
  // Classification depends only on the interviewer's question.
  // Candidate resume/role must not change the question category.
  const fullQ = normalizeQuestion(question);

  if (!fullQ) {
    return "CONCEPT";
  }

  const latestQ = getLatestQuestionSegment(question) || fullQ;

  // 1. SELF INTRODUCTION

  const selfIntroPatterns = [
    "tell me about yourself",
    "tell me about your self",
    "tell us about yourself",
    "introduce yourself",
    "introduce your self",
    "can you introduce yourself",
    "could you introduce yourself",
    "please introduce yourself",
    "your introduction",
    "give me your introduction",
    "give your introduction",
    "self introduction",
    "self-introduction",
    "about yourself",
    "about your self",
    "walk me through your resume",
    "walk me through your cv",
    "walk me through your profile",
    "walk me through your background",
    "tell me about your background",
    "give a brief about yourself",
    "give a quick intro",
    "brief about yourself",
  ];

  if (containsAny(latestQ, selfIntroPatterns)) {
    return "SELF_INTRO";
  }

  // 2. CODING QUESTIONS
  // Prefer an explicit coding action or implementation request.
  // A bare concept name such as "palindrome" should remain CONCEPT.

  const codingPatterns = [
    "write code",
    "write the code",
    "give me code",
    "give me the code",
    "show me code",
    "show me the code",
    "code snippet",
    "write a program",
    "write program",
    "write one program",
    "write a method",
    "write the method",
    "write a function",
    "write the function",
    "create a method",
    "create a function",
    "can you code",
    "could you code",
    "can you write a program",
    "can you write a method",
    "can you write a function",
    "can you write logic",
    "can you write sql",
    "can you write a query",
    "how will you write code",
    "coding question",
    "coding problem",
    "solve this problem",
    "solve the problem",
    "solve this using",
    "implement this in",
    "implement the code",
    "implementation code",
    "implement binary search",
    "implement linear search",
    "implement palindrome",
    "give me the syntax",
    "show me the syntax",
    "write syntax",
    "give syntax",
    "write logic",
    "reverse string",
    "reverse a string",
    "reverse linked list",
    "reverse array",
    "find duplicate",
    "find duplicates",
    "duplicate characters",
    "duplicates in string",
    "remove duplicate",
    "remove duplicates",
    "check palindrome",
    "check whether palindrome",
    "check anagram",
    "check whether anagram",
    "find fibonacci",
    "print fibonacci",
    "fibonacci series",
    "find factorial",
    "calculate factorial",
    "check prime number",
    "find prime numbers",
    "print prime numbers",
    "binary search in",
    "linear search in",
    "sort an array",
    "sort the array",
    "sort array",
    "merge arrays",
    "find maximum",
    "find minimum",
    "second largest",
    "second highest",
    "nth highest",
    "count characters",
    "count frequency",
    "frequency of characters",
    "first non repeating",
    "first non-repeating",
    "longest substring",
    "balanced parentheses",
    "find missing number",
    "two sum",
    "using streams",
    "using java 8",
    "java code",
    "python code",
    "javascript code",
    "sql query",
    "write sql",
    "write a query",
    "write query",
    "query to find",
    "sql to find",
    "select query",
    "git command",
    "shell script",
    "bash script",
  ];

  if (containsAny(latestQ, codingPatterns)) {
    return "CODING";
  }

  // 3. ARCHITECTURE QUESTIONS
  // Check explicit design/architecture intent before broad scenario phrases.
  // This helps "How would you design a system?" route to ARCHITECTURE.

  const architecturePatterns = [
    "from scratch",
    "step by step setup",
    "step by step architecture",
    "how do you build from scratch",
    "how to build from scratch",
    "how to create from scratch",
    "explain from scratch",
    "how you created from scratch",
    "start from scratch",
    "end to end setup",
    "how to setup",
    "how to set up",
    "how do you setup",
    "how do you set up",
    "how to develop from scratch",
    "system design",
    "high level design",
    "low level design",
    "hld",
    "lld",
    "system architecture",
    "application architecture",
    "software architecture",
    "project architecture",
    "framework architecture",
    "architecture of your project",
    "explain the architecture",
    "explain your architecture",
    "how is your application designed",
    "framework design",
    "selenium framework",
    "bdd framework",
    "request flow",
    "request-response flow",
    "application flow",
    "api flow",
    "end to end flow",
    "service communication",
    "microservice communication",
    "how microservices communicate",
    "how do services communicate",
    "how do two services communicate",
    "how do service a and service b communicate",
    "service a and service b communicate",
    "communication between services",
    "communication between two services",
    "communication between service a and service b",
    "service to service communication",
    "service-to-service communication",
    "inter service communication",
    "inter-service communication",
    "design a system",
    "design the system",
    "how would you design",
    "how will you design",
    "design an application",
    "design an architecture",
    "propose an architecture",
    "application design",
  ];

  if (containsAny(latestQ, architecturePatterns)) {
    return "ARCHITECTURE";
  }

  // 4. SCENARIO QUESTIONS

  const scenarioPatterns = [
    "if any bug",
    "how your resolving",
    "how you resolve",
    "how do you resolve",
    "how you are resolving",
    "how you fix",
    "how do you fix",
    "how did you fix",
    "how did you resolve",
    "resolving bugs",
    "resolve bugs",
    "fix bugs",
    "fixing bugs",
    "defect resolution",
    "bug resolution",
    "challenging bug",
    "challenging defect",
    "difficult bug",
    "complex defect",
    "production issue",
    "production bug",
    "production incident",
    "production outage",
    "critical issue",
    "critical bug",
    "production problem",
    "tell me about a time",
    "tell me about an incident",
    "tell me about a situation",
    "did you ever face",
    "what did you do when",
    "what would you do",
    "what will you do",
    "how would you handle",
    "how will you handle",
    "how would you approach",
    "how would you troubleshoot",
    "how do you troubleshoot",
    "how do you debug",
    "troubleshoot this",
    "debug this issue",
    "troubleshoot the issue",
    "what happens if",
    "what will happen if",
    "what happens when",
    "what if",
    "suppose",
    "imagine that",
    "assume that",
    "service is down",
    "service is not working",
    "api is failing",
    "application is not responding",
    "server is down",
    "database is down",
    "request is failing",
    "how do you handle failure",
    "how do you handle errors",
  ];

  if (containsAny(latestQ, scenarioPatterns)) {
    return "SCENARIO";
  }

  // 5. PROJECT QUESTIONS

  const projectPatterns = [
    "explain your project",
    "explain the project",
    "explain your current project",
    "tell me about your project",
    "tell me about the project",
    "what is your project",
    "what is the project you are working on",
    "what project are you working on",
    "current project",
    "describe your project",
    "walk me through your project",
    "in your project",
    "in your current project",
    "in your team",
    "tech stack in your project",
    "roles and responsibilities",
    "your responsibilities",
    "what are your responsibilities",
    "what is your role in the project",
    "what do you do in your project",
    "what exactly do you do",
    "what is your contribution",
    "contribution to deployment",
    "daily work",
    "daily basis",
    "day to day work",
    "day-to-day",
    "daily activities",
    "what do you do on a daily basis",
    "what do you do daily",
    "what is your daily work",
    "what are you working on",
    "development methodology",
    "agile methodology",
    "deployment process",
    "ci cd pipeline",
    "cicd pipeline",
    "inv and ter",
    "client service",
    "inv service",
    "mainframe integration",
    "legacy parity",
    "parity with legacy",
  ];

  if (containsAny(latestQ, projectPatterns)) {
    return "PROJECT";
  }

  return "CONCEPT";
}