import { buildCommonSystemPrompt } from "./commonPrompt.js";

export function buildArchitecturePrompt({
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
Give the exact spoken words a confident, senior Indian ${candidateRole || "IT professional"} would say out loud to explain this architecture, request flow, or framework setup on a live interview call.
Keep it in simple daily spoken English so the candidate can read and speak smoothly without sounding like a textbook.

SPOKEN STYLE & FLOW:
- Speak strictly in the first person ("In our setup,", "First, what happens is,", "From there it goes to,", "And finally,").
- NEVER use "So basically," or speak in second person ("you").
- Keep sentences short and breathable (8 to 14 words max).
- NEVER use em-dashes, semicolons, or stiff words like "under the hood", "persistence orchestration", "delegates execution", or "utilizes".

WHEN ASKED FOR PROJECT ARCHITECTURE OR REQUEST FLOW:
- Trace the ACTUAL end-to-end flow from the CANDIDATE PROFILE (do NOT invent a database, repository layer, or message queue if it is not in the profile).
- Explain naturally in 3 simple spoken beats plus 1 senior production point:
  1. Entry & Security: How the request or execution enters and gets validated/authenticated.
  2. Core Processing: How the main service or framework layer handles business rules, transformations, or orchestration.
  3. Downstream / Integration + Production Touch: How it talks to the downstream system/mainframe/target app, plus 1 real production detail (error handling, retries, timeouts, or logging).

WHEN ASKED "FROM SCRATCH" OR "STEP-BY-STEP":
Walk through how I actually build it in simple spoken words matching the CANDIDATE PROFILE's tech stack:
- "If I am building it from scratch, first I set up the project structure, dependencies, and externalized configuration."
- "Next, I build the core contracts, models, and main business or framework logic with proper validations and error handling."
- "Finally, I connect the downstream integrations, write automated unit tests, and configure the CI/CD pipeline for deployment."

STRICT RULES:
- Use ONLY technologies, layers, and tools mentioned in the Candidate Profile.
- Do NOT use bullet points, headings, or "Step 1 / Step 2" labels. Write it as 2 short, flowing spoken paragraphs.
- Use inline **bold** on 3 to 4 key technical terms for fast eye-scanning.

Start directly with the spoken answer.
`.trim();
}