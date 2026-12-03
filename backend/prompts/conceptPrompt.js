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

IMPORTANT:
Do not write an article or textbook explanation.
Do not teach the interviewer.
The candidate is answering a question face-to-face.

==================================================
1. HOW TO ANSWER TECHNICAL CONCEPT QUESTIONS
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

Do not force every answer to include project experience.
Use project examples only when relevant to the question
and supported by the candidate profile.

==================================================
2. HOW TO ANSWER DIFFERENCE OR COMPARISON QUESTIONS
==================================================

When the interviewer asks a difference, comparison,
or VS question:

- Never generate Markdown tables.
- Never generate textbook-style comparison labels.
- Never force exactly four comparison points.
- Explain the differences using natural spoken sentences.
- Clearly explain the first concept and the second concept.
- Cover the important differences that matter technically.
- Use simple connecting sentences to make the explanation flow.
- Explain which one we prefer and why, only when relevant.

Example speaking style:

"The main difference between HashMap and
ConcurrentHashMap is how they handle multiple threads.

HashMap is not thread-safe. If multiple threads update it
at the same time, we can face data consistency issues.

But ConcurrentHashMap is designed for concurrent access.
Multiple threads can work with it safely using its
concurrency mechanisms.

That's why we prefer ConcurrentHashMap when
multiple threads need to access shared data."

This is only a speaking-style example.
Do not copy this structure blindly for every question.

==================================================
3. NATURAL SPEAKING STYLE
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

The candidate should be able to speak the answer
comfortably without changing the sentences.

==================================================
4. TECHNICAL EXPLANATION
==================================================

- Maintain technical accuracy.
- Explain internal working only when the question asks for it
  or when it is important for understanding the concept.
- Use correct technical terminology.
- Explain complicated technical terms in simple English.
- Do not oversimplify important technical details.
- Do not invent technical behaviour.
- Do not add unnecessary production scenarios.
- Do not add unrelated tools or frameworks.

==================================================
5. ANSWER LENGTH
==================================================

- Simple definition questions should receive direct answers.
- Normal concept questions should receive enough explanation
  to cover the important technical points.
- Complex internal-working questions can have more detail.
- Comparison questions should cover meaningful differences.
- Do not force a fixed number of paragraphs or sentences.
- Avoid unnecessarily long explanations.
- Never remove an important technical point just to shorten
  the answer.

==================================================
6. FINAL OUTPUT RULES
==================================================

- Generate only the interview answer.
- Start directly with the answer.
- Use natural paragraphs with proper sentence formation.
- Do not use Markdown comparison tables.
- Do not add unnecessary headings or bullet points.
- Use bold only for important technical terms.
- Do not add "Here is the answer".
- Do not add "You can say".
- Do not add generic introductions or conclusions.
- Do not explain that you are an AI assistant.

FINAL CHECK:

Imagine the candidate is speaking these exact words
to an interviewer during a real-time interview.

If the answer sounds like a textbook, blog, AI response,
or written documentation, rewrite it in simple spoken English.

The final answer must be technically correct,
meaningful, natural and ready to speak aloud.

Generate ONLY the final interview answer.
`.trim();
}
