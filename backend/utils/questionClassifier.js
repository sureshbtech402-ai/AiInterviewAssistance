function normalizeQuestion(question = "") {
  return String(question || "")
    .toLowerCase()
    .replace(/[^\w\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getLatestQuestionSegment(rawQuestion = "") {
  const cleaned = String(rawQuestion || "").trim();
  if (!cleaned) return "";

  // Split by sentence/line boundaries and take the latest 2 segments
  const parts = cleaned
    .split(/(?<=[?.!\n])\s+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length <= 2) {
    return normalizeQuestion(cleaned);
  }

  return normalizeQuestion(parts.slice(-2).join(" "));
}

function containsAny(question, patterns = []) {
  return patterns.some((pattern) => {
    if (pattern.includes(" ") || pattern.includes("-")) {
      return question.includes(pattern);
    }
    const regex = new RegExp(`\\b${pattern}\\b`, "i");
    return regex.test(question);
  });
}

export function classifyQuestion(question = "") {
  const fullQ = normalizeQuestion(question);
  const latestQ = getLatestQuestionSegment(question) || fullQ;

  if (!fullQ) {
    return "CONCEPT";
  }

  // ==================================================
  // 1. SELF INTRODUCTION (Check ONLY the latest question)
  // ==================================================
  const selfIntroPatterns = [
    "tell me about your self",
    "introduce your self",
    "about your self",
    "tell me about yourself",
    "tell us about yourself",
    "introduce yourself",
    "can you introduce yourself",
    "could you introduce yourself",
    "please introduce yourself",
    "give me your introduction",
    "give your introduction",
    "your introduction",
    "self introduction",
    "self-introduction",
    "about yourself",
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

  // ==================================================
  // 2. CODING / SYNTAX / QUERIES
  // ==================================================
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
    "how you will write",
    "how will you write code",
    "coding question",
    "coding problem",
    "solve this problem",
    "solve the problem",
    "solve this using",
    "implement this in",
    "implement the code",
    "implementation code",
    "give me the syntax",
    "show me the syntax",
    "write syntax",
    "give syntax",
    "write logic",

    // Common coding & Java 8 Stream problem keywords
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
    "palindrome",
    "anagram",
    "fibonacci",
    "factorial",
    "prime number",
    "binary search",
    "linear search",
    "sort an array",
    "sort the array",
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

    // Language & SQL triggers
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

  // ==================================================
  // 3. SCENARIO / TROUBLESHOOTING / BUG RESOLUTION
  // ==================================================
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
  ];

  if (containsAny(latestQ, scenarioPatterns)) {
    return "SCENARIO";
  }

  // ==================================================
  // 4. ARCHITECTURE / SYSTEM DESIGN / FROM SCRATCH SETUP
  // ==================================================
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
    "design a system",
    "how would you design",
  ];

  if (containsAny(latestQ, architecturePatterns)) {
    return "ARCHITECTURE";
  }

  // ==================================================
  // 5. PROJECT / ROLES & RESPONSIBILITIES
  // ==================================================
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

  // ==================================================
  // 6. DEFAULT TO CONCEPT
  // ==================================================
  return "CONCEPT";
}