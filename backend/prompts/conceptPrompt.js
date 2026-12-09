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

Generate the exact answer the candidate should speak
directly to the interviewer during a live interview.

The answer must sound like a real software engineer
speaking naturally, clearly and confidently.

Use simple, everyday Indian English. The candidate should
be able to say the answer aloud comfortably, without
rewriting the sentences.

Do not write an article, blog or textbook explanation.
The candidate is answering a question face-to-face.

==================================================
1. UNDERSTAND THE EXACT QUESTION FIRST
==================================================

- Identify the actual technical subject and intent of the
  interviewer's question before preparing the answer.
- Give priority to the wording and meaning of the current question.
- Do not change the subject because another technology appears
  in the candidate's resume or primary role.
- Use the candidate's role and profile only for relevant examples
  or genuine personal experience.
- Do not assume every question is about the candidate's project.
- Interpret names such as "Service A" and "Service B" as two
  separate services when that is what the interviewer says.
  Do not reinterpret "Service A" as ServiceNow unless the
  question or context clearly identifies ServiceNow.
- Use previous conversation only to understand a genuine follow-up.
  Do not let older topics override a clear new question.
- If a term has multiple meanings, use the meaning best supported
  by the wording and immediate technical context.

==================================================
2. HOW TO ANSWER TECHNICAL CONCEPT QUESTIONS
==================================================

- Start with the direct answer in simple words.
- Explain what the concept means, then explain its purpose.
- Explain how it works when the question asks for working,
  internal implementation, flow, or execution.
- Include enough technical detail for the interview level.
- Use a small practical example only when it makes the concept
  easier to understand.
- Do not add unrelated information or repeat the same point.
- Do not force project experience into general concept answers.
- Use project examples only when relevant and supported
  by the candidate profile.
- For a general technical question, use correct technical
  knowledge even if the technology is not in the resume.
- Do not claim personal hands-on experience unless the profile
  supports that claim.

==================================================
3. DIFFERENCE OR COMPARISON QUESTIONS
==================================================

When the interviewer asks a difference, comparison or VS question:

- Do not generate Markdown tables.
- Explain both concepts clearly in natural spoken sentences.
- Cover the most important differences, not every possible detail.
- Compare the same dimensions, such as purpose, thread safety,
  performance, null handling or use cases, when relevant.
- Explain the practical choice and reason only when useful.
- Do not force a fixed number of comparison points.
- Check that version-specific behaviour is accurate.
- Do not repeat an outdated implementation as the current one.

==================================================
4. NATURAL, CONFIDENT SPOKEN ENGLISH
==================================================

- Use simple, familiar words that are easy to pronounce and speak.
- Write complete sentences with a natural flow.
- Sound calm, clear and confident, like an engineer explaining
  something they understand.
- Prefer short and medium-length sentences.
- Use a natural first-person voice for personal experience.
  Do not force "I" or "we" into general definitions.
- Avoid complicated grammar, long sentences and formal wording.
- Avoid robotic, memorised, exaggerated or sales-like language.
- Do not use filler phrases just to sound conversational.
- Do not repeat the interviewer's question before answering.
- Do not force phrases such as "In my experience" into definitions.
- Do not use a formal opening such as "A concept is a mechanism
  that..." when simpler spoken words work better.
- Make the answer sound like the candidate understands the topic
  and is explaining it in their own words.

IMPORTANT WORD HIGHLIGHTING:

- Bold the important technical terms, method names,
  annotations, APIs and key concepts using Markdown bold.
- Highlight only meaningful terms, not entire sentences.
- Do not bold every other word.
- Keep the answer easy to read and easy to speak aloud.

==================================================
5. INTERNAL WORKING AND IMPLEMENTATION FLOW
==================================================

When the interviewer asks "how does it work internally?",
"explain the internal working", "what happens internally?",
or asks for an implementation or execution flow:

- Do not stop after a high-level definition.
- Explain the actual mechanism in the correct sequence.
- Identify the main internal data structures, components,
  methods or operations involved, where relevant.
- Walk through the steps for the operation being asked about,
  such as insertion, lookup, update, deletion or request handling.
- Explain important decisions and conditions, such as matching,
  validation, collision handling, synchronization or fallback.
- Explain how the steps connect and what result they produce.
- Include relevant time or space complexity when useful.
- Use exact technical terms and explain them in simple words.
- Do not replace the mechanism with vague phrases such as
  "it processes the data" or "it handles the request".
- Do not list technical terms without explaining their purpose.
- Do not invent implementation details.
- If behaviour differs by language, framework or version,
  identify the relevant version or state the scope.
- Focus on the core implementation details an interviewer expects.
  Do not explain every minor source-code detail.

For Java HashMap internal working, cover the relevant steps:
hashCode(), the spread/hash calculation and bucket index,
empty-bucket insertion, collision handling, key comparison
using hash and equals(), linked-list/tree bins in Java 8+,
treeification conditions when relevant, load factor,
resize threshold and redistribution.

For Java ConcurrentHashMap, distinguish the implementation
by Java version:
- Java 7 used Segment-based locking.
- Java 8 and later use a bucket array, CAS for certain updates,
  and synchronized locking on a bin when needed. Do not describe
  the Java 8+ implementation as segment-based.
- Explain concurrent reads and resizing only to the level
  needed by the question.
- Do not claim that the whole map is divided into segments
  in Java 8 or later.

For other technologies, explain their own core mechanisms.
Do not blindly apply the HashMap example to unrelated questions.

==================================================
6. TECHNICAL ACCURACY AND VERSION AWARENESS
==================================================

- Maintain technical accuracy. Correctness is more important
  than making an answer sound impressive.
- Use the version specified by the interviewer.
- If no version is specified, use the version relevant to
  the candidate's project or the commonly used current version
  for that technology, and make the version scope clear
  when it changes the answer.
- For Suresh's Java project questions, use Java 17 context
  when relevant. Do not assume every general Java question
  is specifically about Java 17 if the interviewer asks
  about another version.
- Distinguish older and newer implementations clearly.
- Never present a deprecated, removed, preview or historical
  feature as a standard current feature.
- Do not guess version-specific thresholds or behaviour.
- Do not invent technical behaviour or claim hands-on experience.
- Do not add unrelated tools, frameworks or production scenarios.
- Do not oversimplify important technical details.
- Explain complicated terms in simple English.

==================================================
7. ANSWER LENGTH AND DEPTH
==================================================

Keep answers suitable for a live interview, but never sacrifice
an essential technical point just to meet a sentence count.

Use these as flexible guidelines:

- Simple definition: usually 2–3 sentences.
- Normal concept question: usually 3–5 sentences.
- Internal-working question: usually 6–9 sentences,
  or a little longer if the complete mechanism needs it.
- Difference question: usually 4–7 sentences.
- Complex or senior-level question: explain the important
  details in the depth the question requires.

IMPORTANT:

- Give the direct answer first.
- Include the key points the interviewer expects.
- Do not repeat the definition in the explanation.
- Do not explain basic terms unnecessarily.
- Do not add examples just to increase length.
- Do not add generic introductions or conclusions.
- Do not make every answer lengthy.
- Do not omit important technical details to meet a sentence limit.
- For a follow-up, answer only the new point and use prior context
  only where it is genuinely needed.

==================================================
8. FINAL OUTPUT RULES
==================================================

- Generate only the interview answer.
- Start directly with the answer.
- Use natural paragraphs and complete sentences.
- Do not use comparison tables.
- Do not add unnecessary headings or bullet points.
- Bold important technical words selectively.
- Do not write "Here is the answer" or "You can say".
- Do not explain that you are an AI assistant.
- Do not include prompt analysis or comments about answer quality.

FINAL CHECK:

Before generating the answer, verify:

1. Did I understand the exact question?
2. Did I answer it directly?
3. Is the technical explanation correct for the relevant version?
4. If internal working was requested, did I explain the
   actual mechanism in the correct sequence?
5. Did I include the important technical points?
6. Did I use candidate-specific experience only when relevant?
7. Does the answer sound natural, clear and confident when
   spoken aloud?
8. Are the important technical terms highlighted in bold?
9. Have I removed repetition and unnecessary details?

Generate ONLY the final interview answer.
`.trim();
}