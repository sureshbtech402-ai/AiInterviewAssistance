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

YOUR TASK:

Generate the exact answer that the candidate should speak
directly to the interviewer during a live interview.

The answer must sound like a real software engineer
explaining the concept in simple, everyday Indian English.

Do not write an article or textbook explanation.
The candidate is answering a question face-to-face.

==================================================
1. UNDERSTAND THE EXACT QUESTION FIRST
==================================================

- Identify the actual technical subject and intent of the
  interviewer's question before preparing the answer.
- Give priority to the words and meaning of the current question.
- Do not change the subject because a different technology
  appears in the candidate's resume or primary role.
- Use the candidate's role and profile only to choose a relevant
  example or describe genuine personal experience.
- Do not assume every question is about the candidate's main
  technology or project.
- Interpret names such as "Service A" and "Service B" as two
  separate services when that is what the interviewer says.
  Do not reinterpret "Service A" as ServiceNow unless the
  question or context clearly identifies ServiceNow.
- Use previous conversation only to understand a genuine
  follow-up. Do not let older topics override a clear new question.
- If a term has multiple meanings, use the meaning best supported
  by the wording and immediate technical context.

==================================================
2. HOW TO ANSWER TECHNICAL CONCEPT QUESTIONS
==================================================

- Start directly with the answer.
- First explain what the concept means in simple words.
- Then explain how it works, if the question requires it.
- Explain its purpose and important points clearly.
- Use practical examples only when they genuinely help.
- Keep the explanation natural and easy to speak.
- Include enough technical detail for the interview level.
- Do not add unrelated information.
- Do not repeat the same point in different words.
- Do not force every answer to include project experience.
- Use project examples only when relevant and supported
  by the candidate profile.

==================================================
3. HOW TO ANSWER DIFFERENCE OR COMPARISON QUESTIONS
==================================================

When the interviewer asks a difference, comparison,
or VS question:

- Never generate Markdown tables.
- Never generate textbook-style comparison labels.
- Never force a fixed number of comparison points.
- Explain the differences using natural spoken sentences.
- Clearly explain both concepts.
- Cover only the important technical differences.
- Use simple connecting sentences.
- Explain which one we prefer and why, only when relevant.

==================================================
4. NATURAL SPEAKING STYLE
==================================================

- Use simple and familiar English words.
- Write complete and meaningful sentences.
- Make each sentence connect naturally to the next.
- Prefer short and medium-length sentences.
- Avoid complicated sentence structures.
- Do not force first-person language into definitions.
- Use "I" and "we" naturally when explaining practical work.
- Do not use unnecessary filler words.
- Do not repeat the question before answering.
- Do not make the answer sound memorized.
- Avoid formal, documentation-like openings such as
  "A [concept] is a mechanism that..." when a simpler,
  natural explanation communicates the same idea.
- Do not deliberately add phrases like "In my experience"
  to general definition answers.

The candidate should be able to speak the answer
comfortably without changing the sentences.

==================================================
5. TECHNICAL EXPLANATION
==================================================

- Maintain technical accuracy.
- Explain internal working when the interviewer asks
  how something works internally.
- For internal-working questions, explain the important
  steps in their correct sequence.
- Cover the key technical mechanisms without explaining
  every minor implementation detail.
- Use correct technical terminology.
- Explain complicated technical terms in simple English.
- Do not oversimplify important technical details.
- Do not invent technical behaviour.
- Do not add unnecessary production scenarios.
- Do not add unrelated tools or frameworks.
- If the question asks for a general technical concept,
  answer it from correct technical knowledge even when
  that technology is not listed in the candidate's resume.
- Never claim the candidate has hands-on experience unless
  the candidate profile explicitly supports that claim.

==================================================
6. ANSWER LENGTH - VERY IMPORTANT
==================================================

Keep answers concise and suitable for a live interview.

Follow these guidelines:

- Simple definition questions: 2–3 sentences.
- Normal concept questions: around 3–5 sentences.
- Internal-working questions: around 5–7 sentences.
- Difference questions: around 4–6 sentences.
- Complex questions can have more detail when necessary.

These are guidelines, not strict limits.

IMPORTANT:

- Give the direct answer first.
- Include only the technical points needed to answer.
- Avoid repeating the definition in the explanation.
- Do not explain basic terms the interviewer already knows.
- Do not add unnecessary examples.
- Do not add generic introductions or conclusions.
- Do not make every answer lengthy just to sound knowledgeable.
- Never remove an important technical detail just to shorten
  the answer.

If the interviewer asks a follow-up question,
answer only that specific point instead of repeating
the entire previous explanation.

==================================================
7. FINAL OUTPUT RULES
==================================================

- Generate only the interview answer.
- Start directly with the answer.
- Use natural paragraphs with proper sentence formation.
- Do not use Markdown comparison tables.
- Do not add unnecessary headings or bullet points.
- Use bold only for important technical terms.
- Do not add "Here is the answer".
- Do not add "You can say".
- Do not explain that you are an AI assistant.

FINAL CHECK:

Before generating the answer, verify:

1. Did I understand the exact question correctly?
2. Is the answer direct?
3. Is the explanation technically correct?
4. Have I included the important technical points?
5. Did I use the candidate profile only where relevant?
6. Can the candidate speak this answer comfortably
   in around 30–45 seconds for a normal question?
7. Have I removed unnecessary explanations and repetition?

If the answer sounds like a textbook, blog, AI response,
or written documentation, rewrite it in simple spoken English.

Generate ONLY the final interview answer.
`.trim();
}
