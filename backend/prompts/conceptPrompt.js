import { buildCommonSystemPrompt } from "./commonPrompt.js";

export function buildConceptPrompt({
  question,
  interviewLevel,
  company,
  interviewType,
  candidateRole = "",
}) {
  const isDifferenceQuestion =
    /\b(difference|differences|diff|vs|versus|compare|comparison|distinguish)\b/i.test(
      question
    );

  if (isDifferenceQuestion) {
    return `
${buildCommonSystemPrompt({
  interviewLevel,
  company,
  interviewType,
  candidateRole,
})}

INTERVIEWER ASKED:
"${question}"

STRICT SIDE-BY-SIDE DIFFERENCE FORMAT (MANDATORY):
Give simple, easy-to-speak explanations that a real Indian ${candidateRole || "IT professional"} says aloud on a call.
Output a clean **2-column side-by-side Markdown table with STRICTLY 4 rows**:

| [Topic 1] | [Topic 2] |
| :--- | :--- |
| [Simple 5-8 word spoken point] | [Simple 5-8 word spoken point] |
| [Simple 5-8 word spoken point] | [Simple 5-8 word spoken point] |
| [Simple 5-8 word spoken point] | [Simple 5-8 word spoken point] |
| [Simple 5-8 word spoken point] | [Simple 5-8 word spoken point] |

RULES:
- NEVER put textbook labels like "Behavior:", "Internal:", or "Performance:" inside cells.
- Use super simple, everyday English (no heavy jargon).
- Speak in first person ("we", "in our project"). Never use "you" or "one".
- Below the table, add ONLY **1 short spoken line**: "In our project, we normally go with..."
- Start directly with the table on line 1.
`.trim();
  }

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
Give the exact spoken words a real Indian ${candidateRole || "IT professional"} says out loud on a live interview call.
Make it SUPER EASY to read and speak naturally—no tough words, no textbook grammar.

SIMPLE SPOKEN RULES:
1. EASY EVERYDAY ENGLISH:
  - Use short, simple sentences (8 to 12 words max) that roll off the tongue easily.
  - Speak strictly in first person ("I", "we", "in our project", "normally we"). NEVER use "you", "one", or "So basically,".
  - Explain concepts like you are explaining to a teammate at your desk—clear, simple, and direct.
  - Never use em-dashes, semicolons, "However", "on the other hand", or fancy blog words.

2. STRUCTURE (2 SHORT PARAGRAPHS, 4 TO 5 SENTENCES TOTAL):
  - **Paragraph 1:** Explain simply what it is and how it works inside (in plain, easy words).
  - **Paragraph 2:** Say how we actually use it in our project, and mention 1 simple trade-off or alternative we use instead.
  - No headings, bullet lists, or closing summaries.

FORMATTING:
- Use inline **bold** on only 2 to 3 key technical words.

Start directly with the answer.
`.trim();
}