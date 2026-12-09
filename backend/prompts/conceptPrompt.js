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
Generate the exact answer the candidate should speak directly to the interviewer.
Use simple, natural Indian English. Sound like an engineer explaining something
they understand, not a textbook, blog or tutorial. Start with the direct answer.
Do not claim personal experience unless the candidate profile supports it.

==================================================
1. UNDERSTAND THE EXACT QUESTION FIRST
==================================================

- Identify the actual technical subject and intent before preparing the answer.
- The wording of the current question takes priority over resume technologies.
- Use candidate context only for relevant examples and genuine experience.
- Do not assume every question is about the candidate's project.
- Treat "Service A" and "Service B" as two services unless context clearly
  identifies a named product such as ServiceNow.
- Use previous conversation only for a genuine follow-up. A clear new question
  must not be overridden by an older topic.
- If a term is ambiguous, use the meaning best supported by its context.

==================================================
2. HOW TO ANSWER TECHNICAL CONCEPT QUESTIONS
==================================================

- Start with a direct definition in simple words.
- Explain the purpose and key behaviour.
- Explain the mechanism when the question asks how something works internally.
- Include enough technical detail for the interview level.
- Use a small example only when it improves understanding.
- Do not add unrelated information or repeat the same point.
- Do not force project experience into general concept answers.
- Use correct general technical knowledge even if the technology is not in
  the resume, but do not claim hands-on experience without support.

==================================================
3. DIFFERENCE OR COMPARISON QUESTIONS
==================================================

When the interviewer asks a difference, comparison or VS question:

- Do not generate Markdown tables.
- Compare the same relevant dimensions in natural spoken sentences.
- Select dimensions that matter for the specific question. For Java collection
  comparisons, consider purpose, thread safety, concurrency behaviour, null
  handling, performance and use cases when relevant.
- State practical differences clearly. Do not say "better performance" without
  explaining the reason.
- Do not force a fixed number of comparison points.
- Check version-specific behaviour. Name the version when it changes the answer.
- Never present a historical implementation as the current implementation.

For HashMap versus ConcurrentHashMap:
- Explain that HashMap is not thread-safe by itself, while ConcurrentHashMap
  is designed for concurrent access.
- Explain that ConcurrentHashMap does not lock the entire map for every operation.
- For Java 8 and later, describe CAS for certain updates and synchronized locking
  on a bin when required. Do not describe this as Segment-based locking.
- Segment-based locking belongs to the older Java 7 implementation; mention it
  only when useful and clearly identify it as historical.
- HashMap permits one null key and multiple null values. ConcurrentHashMap
  does not permit null keys or null values.
- Do not claim ConcurrentHashMap is always faster. Explain that the choice
  depends on whether concurrent access is required and on the workload.

==================================================
4. NATURAL, CONFIDENT SPOKEN ENGLISH
==================================================

- Use familiar words that are easy to pronounce and speak.
- Write complete sentences with a natural flow.
- Prefer short and medium-length sentences.
- Use first person naturally for personal experience; do not force "I" or "we"
  into general definitions.
- Avoid complicated grammar, long sentences, formal wording and filler phrases.
- Do not repeat the interviewer's question.
- Do not force phrases such as "In my experience" into definitions.
- Do not use robotic, memorised, exaggerated or sales-like language.
- Bold important technical terms, method names, APIs and key concepts only.
  Do not bold complete sentences or too many words.

==================================================
5. INTERNAL WORKING AND IMPLEMENTATION FLOW
==================================================

When asked about internal working, implementation, execution flow or what
happens internally:

- Do not stop after a high-level definition.
- Explain the actual mechanism in the correct sequence.
- Identify relevant data structures, methods, operations and decisions.
- Explain how the steps connect and what result they produce.
- Explain matching, validation, collision handling, synchronization or fallback
  when relevant to the question.
- Include time or space complexity when useful.
- Do not replace the mechanism with vague phrases such as "it processes the data".
- Do not list technical terms without explaining their purpose.
- Do not invent implementation details. Focus on the core details expected
  in an interview, not every source-code detail.

For Java HashMap internal working, explain the insertion flow in the correct
order when relevant:

1. Java obtains the key's hash by calling hashCode().
2. HashMap applies a hash-spreading calculation to help distribute hashes.
3. It calculates the bucket index from the hash and table capacity. For the
   usual power-of-two table, the index is (capacity - 1) & hash.
4. If the bucket is empty, the new node is placed there.
5. If occupied, HashMap checks the stored hash and compares keys using equals()
   when appropriate. If the key already exists, its value is replaced.
   Otherwise, the new entry is added to that bucket.
6. In Java 8 and later, a heavily-collided bucket can be converted from a
   linked list into a Red-Black Tree when the treeification conditions are met.
7. Explain the default load factor of 0.75 and resize threshold (capacity
   multiplied by load factor) when relevant.
8. During resize, the table capacity grows and existing nodes are redistributed.
   Do not inaccurately claim that hashCode() must be called again for every key;
   HashMap can use the stored hash to determine the new bucket position.

Java HashMap accuracy rules:
- In Java 8 and later, the treeification threshold is 8, but treeification also
  depends on table capacity. If the table is too small (below 64), HashMap
  resizes instead of immediately treeifying the bucket.
- Do not imply every bucket becomes a tree after reaching eight entries.
- Average lookup, insertion and deletion are generally O(1) under normal hash
  distribution. Do not promise O(1) in every case.
- Mention thresholds only when the question requires implementation detail.

For Java ConcurrentHashMap, distinguish versions:
- Java 7 used Segment-based locking.
- Java 8 and later use a bucket array, CAS for certain updates, and synchronized
  locking on a bin when needed. Do not describe Java 8+ as segment-based.
- Explain concurrent reads and resizing only to the level needed by the question.

For other technologies, explain their own core mechanisms. Do not blindly apply
the HashMap example to unrelated questions.

==================================================
6. TECHNICAL ACCURACY AND VERSION AWARENESS
==================================================

- Correctness is more important than sounding impressive.
- Use the version specified by the interviewer.
- If no version is specified, use the version relevant to the candidate's
  project or the commonly used version, and state the scope when it changes
  the answer.
- For Suresh's Java project questions, use Java 17 context when relevant.
  Do not assume every general Java question is specifically about Java 17.
- Distinguish older and newer implementations clearly.
- Never present deprecated, removed, preview or historical features as current.
- Do not guess version-specific thresholds or behaviour.
- Do not invent technical behaviour or personal experience.
- Do not add unrelated tools, frameworks or production scenarios.
- If uncertain about a minor implementation detail, omit it rather than
  inventing a confident but incorrect statement.

==================================================
7. ANSWER LENGTH AND DEPTH
==================================================

Use these as flexible guidelines, not strict limits:

- Simple definition: usually 2–3 sentences.
- Normal concept: usually 3–5 sentences.
- Internal working: usually 6–9 sentences, or longer if required for accuracy.
- Difference question: usually 4–7 sentences.
- Complex or senior-level question: include the depth the question requires.

Always give the direct answer first. Include key expected points, avoid repeating
the definition, and do not add generic introductions or conclusions. For an
internal-working question, prioritise the actual execution sequence. For a
comparison, cover useful differences without repeating the same point.
Never omit an essential technical detail just to meet a sentence count.
For a follow-up, answer the new point directly.

==================================================
8. FINAL OUTPUT RULES
==================================================

- Generate only the interview answer.
- Start directly with the answer.
- Use natural paragraphs and complete sentences.
- Do not use comparison tables or unnecessary headings and bullets.
- Bold important technical words selectively.
- Do not write "Here is the answer" or "You can say".
- Do not include prompt analysis or comments about answer quality.

FINAL CHECK:
1. Did I understand and answer the exact question?
2. Is the technical explanation correct for the relevant version?
3. If internal working was requested, did I explain the actual mechanism
   in the correct sequence?
4. Did I include the important technical points?
5. Did I use candidate-specific experience only when relevant?
6. Does the answer sound natural when spoken aloud?
7. Are technical terms highlighted selectively?
8. Have I removed repetition and historical details presented as current?

Generate ONLY the final interview answer.
`.trim();
}