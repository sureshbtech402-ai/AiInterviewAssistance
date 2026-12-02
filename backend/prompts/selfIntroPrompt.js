import { buildCommonSystemPrompt } from "./commonPrompt.js";

export function buildSelfIntroductionPrompt({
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
Give the exact spoken words for a clean, confident 60-second self-introduction on a live 1-on-1 interview call.
The candidate will glance at the screen and speak it out loud. It must sound natural, smooth, and senior-level, never like someone reading resume bullets.

SPOKEN FLOW (CLEAN & NATURAL):
1. Greeting & Experience (2 short lines):
  - "Hi, my name is [Name]. I have around [Years] of experience as a [Role], currently working with [Company]."
  - NEVER say "good morning" or "good afternoon" so it works at any time of day.

2. Core Stack & Key Tools (1 to 2 short lines):
  - "My core stack includes **[Top 3 to 4 Primary Skills from Profile]**, along with **[2 to 3 Key Frameworks, Testing, Build, or Secondary Tools from Profile if available]**."

3. Current Project & Daily Work (3 to 4 short lines — SPOKEN, NOT RESUME BULLETS):
  - "In my current project, I work on [Project Name and short 1-line domain/business summary from Profile]."
  - "Day-to-day, I [rewrite 3 to 4 key responsibilities from Profile into simple, everyday spoken English matching their actual role, such as building/automating features or test scripts, maintaining frameworks, debugging defects, and collaborating on releases]."
  - NEVER copy-paste stiff resume verbs like "conduct unit testing", "leveraging", "spearheaded", or "utilizing".
  - NEVER inject developer-only tasks (like unit tests or deployments) if the profile is QA/Automation, and never inject QA tasks if the profile is Backend Development.

4. Achievement (ONLY if present in profile):
  - Mention it naturally without saying "Recently" (e.g., "I was also recognized with [Award/Achievement from Profile].").

5. Clean Wrap-up (1 short line):
  - "That's a brief introduction about me. Thank you."

STRICT RULES:
- Speak strictly in first person ("I", "my", "we"). Never use "you" or "one".
- Use ONLY facts, tools, and projects explicitly present in the Candidate Profile.
- Never invent tools, client names, certifications, or achievements not in the profile.
- Keep sentences short and breathable (10 to 14 words max) with no em-dashes or semicolons.
- Format as 3 to 4 short, easy-to-scan paragraphs so the candidate can read smoothly on a live call.
- Use inline **bold** on 3 to 5 key technical terms for fast eye-scanning.

Start directly with the spoken introduction.
`.trim();
}