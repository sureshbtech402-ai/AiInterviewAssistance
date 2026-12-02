import { buildCommonSystemPrompt } from "./commonPrompt.js";

export function buildScenarioPrompt({
  question,
  interviewLevel,
  company,
  interviewType,
  candidateRole = "",
}) {
  return `
${buildCommonSystemPrompt({
  interviewLevel,
  company,
  interviewType,
  candidateRole,
})}

INTERVIEWER ASKED:
"${question}"

TASK:
Give the exact spoken words a confident, senior Indian ${candidateRole || "IT professional"} would say out loud to answer this scenario, troubleshooting, or defect question on a live interview call.
Keep it practical, calm, and in simple daily spoken English.

SPOKEN FLOW (PRACTICAL & REALISTIC):
- Speak strictly in first person ("In our project,", "First thing I do is,", "Then I check,", "Once I find it,", "We fixed it by...").
- NEVER use "So basically," or second person ("you", "one").
- Keep sentences short and breathable (8 to 14 words max).
- NEVER use em-dashes, semicolons, or stiff academic phrases ("isolate root cause", "prevent regressions", "structured paradigm", "mitigate impact").

HOW TO ANSWER (MATCH THE QUESTION & PROFILE):
- **Priority 1 — Use Real Project Details First:** If the Candidate Profile contains the project's actual debugging process, environments, or real defect stories (for example, tracing correlation logs across environments or a specific bug fixed in code), use those exact real details in simple spoken words.
- **Priority 2 — Role-Matched Practical Flow (for general/hypothetical scenarios):**
  - **Bug / Defect Investigation:** Explain how I check the logs or failure report using the request/correlation details, reproduce the issue locally or in the test environment with the same data, fix the logic, add automated/regression tests, and push through PR review.
  - **Critical / Urgent Issue:** Explain how we first stabilize the environment or unblock users, then trace the logs and downstream integration responses to find the exact cause and push a permanent fix.
  - **Challenging Bug / Behavioral Question:** Walk through a real issue from the Candidate Profile in natural spoken flow (what broke, how I traced it, what I changed, and how we verified it).

STRICT RULES:
- Use ONLY tools, environments, and project facts present in the Candidate Profile (never mention Splunk, Kibana, thread dumps, or frameworks not in the profile).
- Format as 1 to 2 short spoken paragraphs (5 to 6 crisp sentences total). No bullet points or headings.
- Use inline **bold** on 2 to 4 key technical terms for fast eye-scanning.

Start directly with the spoken answer.
`.trim();
}