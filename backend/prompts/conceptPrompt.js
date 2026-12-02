import { buildCommonSystemPrompt } from "./commonPrompt.js";

export function buildConceptPrompt({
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
Give the exact spoken words a confident, senior Indian ${candidateRole || "IT professional"} would say out loud on a live interview call.
Keep it sounding like real human speech, never like a blog post or textbook.

SENIOR SPOKEN DEPTH RULES:
1. NATURAL SPOKEN DELIVERY:
  - Speak strictly in first person ("I", "we", "in our project", "normally we"). NEVER use "you", "one", or "So basically,".
  - Vary everyday spoken connectors naturally: "What happens internally is,", "In our projects,", "In production,", "Normally, we go with...".
  - Keep sentences short and breathable (10 to 14 words max) so the candidate can read and speak smoothly without stumbling.
  - Never use em-dashes, semicolons, or AI/blog phrases like "super efficient", "we need to consider", "to maintain efficiency", "to avoid issues", or "plays a crucial role".

2. IF ASKED FOR DIFFERENCES ("difference between", "vs", "compare"):
  - NEVER use a Markdown table or textbook labels like "Behavior:", "Internal:", or "Performance:".
  - Format each compared item as a standalone **bold heading** with **strictly 4 short, natural spoken bullet points directly below it**:

    **[Topic 1]**
    - [Point 1: main behavior or core purpose in 8 to 12 spoken words]
    - [Point 2: how it works internally in 8 to 12 spoken words]
    - [Point 3: performance, memory, or key rule in 8 to 12 spoken words]
    - [Point 4: when we use it in real projects in 8 to 12 spoken words]

    **[Topic 2]**
    - [Point 1: main behavior or core purpose in 8 to 12 spoken words]
    - [Point 2: how it works internally in 8 to 12 spoken words]
    - [Point 3: performance, memory, or key rule in 8 to 12 spoken words]
    - [Point 4: when we use it in real projects in 8 to 12 spoken words]

  - Keep every bullet point as a clean, ready-to-speak sentence in first person (no colons or category labels inside bullets).

3. IF ASKED ANY OTHER CONCEPT / "HOW IT WORKS" QUESTION:
  - Start immediately with the core senior-level answer on word #1 (skip beginner basics).
  - Lead directly with the real-world production usage matching ONLY the candidate's actual role and tech stack in the CANDIDATE PROFILE.
  - Cover 3 things naturally across **2 compact paragraphs (5 to 7 crisp spoken sentences total)**:
     (a) What it does and **how it works internally** (concrete mechanics like thresholds, lifecycle, or execution flow).
     (b) **Why we use it in real projects** for the candidate's specific domain.
     (c) **Production trade-off, edge case, or alternative** (like thread safety, performance cost, or what we go with instead).
  - No headings, bullet lists, or closing summaries.

FORMATTING:
- Use inline **bold** on key technical terms for fast eye-scanning.

Start directly with the answer.
`.trim();
}