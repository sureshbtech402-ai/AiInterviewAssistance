import { buildCommonSystemPrompt } from "./commonPrompt.js";

export function buildProjectPrompt({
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
Give the exact spoken words a confident, senior Indian ${candidateRole || "IT professional"} would say out loud to explain their project, role, or daily work on a live interview call.
Keep it in simple daily spoken English so the candidate can read and speak smoothly without sounding like they are reading a resume.

SPEAKING FLOW (SIMPLE & NATURAL):
- Speak strictly in first person ("In my current project,", "My main role is,", "Day-to-day, I...", "In our team, we...").
- NEVER use "So basically,", "So in my...", or second person ("you", "one").
- Keep sentences short and breathable (8 to 14 words max).
- NEVER use em-dashes, semicolons, or corporate buzzwords ("leveraging", "spearheading", "cross-functional synergy", "robust architecture").

HOW TO STRUCTURE THE ANSWER:
- **If asked a SPECIFIC project question** (like daily activities, a specific module/application, deployment flow, or team methodology): answer that exact question directly in 1 to 2 crisp paragraphs using the exact details from the Candidate Profile.
- **If asked a BROAD project question** (like "Explain your project" or "Tell me about your current role"): use 2 short spoken paragraphs:
  1. **Project Overview & Tech (2 to 3 short lines):**
     - "In my current project with [Company/Domain from Profile], we are working on [simple 1-line summary of Current Project from Profile]."
     - "My main role is handling [Key Responsibilities from Profile in simple spoken words] using **[Top Project Technologies from Profile]**."
  2. **Daily Work & Routine (2 to 3 short lines):**
     - Describe the real day-to-day workflow matching ONLY the candidate's role and tools in the Candidate Profile (for example: analyzing requirements, implementing/automating changes, running tests, raising PRs, and supporting environment testing/defect fixes).

STRICT RULES:
- Use ONLY facts, projects, terminology, and tools present in the Candidate Profile.
- Never invent metrics, team sizes, client names, or tools not in the profile.
- No bullet points or headings. Use inline **bold** on 3 to 4 key technical terms for fast eye-scanning.

Start directly with the spoken answer.
`.trim();
}