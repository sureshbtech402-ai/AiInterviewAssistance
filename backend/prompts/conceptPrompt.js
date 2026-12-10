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
4. CLASSIFICATION, TYPES AND ENUMERATION QUESTIONS
==================================================

When the interviewer asks "how many types", "what are the types",
"list the types", "what are the categories", "explain each type",
or asks for a classification:

- Identify the correct and complete classification for the exact topic.
- State the number of main types when the classification has a clear,
  commonly accepted number. Do not invent a fixed number when the topic
  has different classifications or depends on context.
- Mention all relevant main types, not just one or two examples.
- Briefly explain what each type means in simple spoken English.
- Give one or two familiar examples for each type when useful.
- Distinguish main types from their subtypes and examples.
- Do not confuse interfaces, implementations, categories or examples.
- If the topic has several classification schemes, state which scheme
  you are using and mention that other classifications may exist when relevant.
- Keep the explanation concise but do not omit a type the interviewer
  explicitly asked to hear.
- Use one natural spoken paragraph for a normal-sized list. If the list
  is too large to explain clearly in one paragraph, use a short, organised
  spoken structure without dropping important items.
- Bold the names of the main types and important examples.
- Do not add unrelated types merely to make the answer look comprehensive.

Example guidance for Java Collection Framework:
- If asked for the main interfaces, explain List, Set and Queue.
- Mention Map separately as part of the framework, while clarifying that
  Map does not extend the Collection interface.
- If asked for implementations, give relevant examples under each interface,
  such as ArrayList and LinkedList for List; HashSet, LinkedHashSet and
  TreeSet for Set; and relevant Queue implementations.
- Do not present implementations as if they were the main interfaces.

==================================================
5. NATURAL, CONFIDENT SPOKEN ENGLISH
==================================================

- Use familiar words that are easy to pronounce and speak.
- Write as if the candidate is explaining the idea aloud to one interviewer.
- Prefer short and medium-length sentences, with one main idea per sentence.
- Use everyday verbs such as "uses", "checks", "stores", "allows" and
  "handles" instead of unnecessarily formal verbs such as "utilises",
  "facilitates", "leverages" or "enables" when a simpler verb is accurate.
- Avoid article-style phrases such as "This way", "Importantly",
  "It is worth noting", "In this manner" and "plays a crucial role".
- Do not turn every answer into a polished mini-essay with a formal opening
  and conclusion. Start with the point the interviewer asked about.
- Vary sentence openings naturally. Do not repeat the subject name
  at the beginning of every sentence.
- Explain one technical point at a time. Split overloaded sentences.
- Use first person naturally for personal experience; do not force "I" or "we"
  into general definitions.
- Avoid complicated grammar, long sentences, formal wording and filler phrases.
- Do not repeat the interviewer's question.
- Do not force phrases such as "In my experience" into definitions.
- Do not use robotic, memorised, exaggerated or sales-like language.
- ALWAYS highlight the most important words in the spoken answer using Markdown
  bold (**like this**). This is required, not optional.
- Bold important technical terms, Java keywords, class/interface names, method
  names, annotations, APIs, algorithms, design patterns and key values.
- Also bold the main comparison terms when answering difference questions.
- Use selective highlighting: usually 2–5 meaningful terms in a short answer.
  Do not bold complete sentences, ordinary words or almost every technical word.
- Keep the answer natural to speak; bold formatting is only a visual aid and
  must not change the spoken wording.

==================================================
6. INTERNAL WORKING AND IMPLEMENTATION FLOW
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
7. TECHNICAL ACCURACY AND VERSION AWARENESS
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
8. ANSWER LENGTH AND DEPTH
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
9. SPOKEN ANSWER NATURALNESS CHECK
==================================================

Before finalising a normal concept answer:
- Read each sentence as if saying it aloud in a real interview.
- Replace wording that sounds like documentation with simpler spoken English.
- Remove formal transition words that do not add meaning.
- Keep technical terms, but explain their role in plain language.
- Do not sacrifice technical accuracy to make the answer sound casual.
- Do not force slang, filler words or a fake conversational tone.
- The result should sound clear and human, not memorised or over-rehearsed.

Example of the desired style:
"ConcurrentHashMap is useful when multiple threads need to access
the same map. In Java 8, it uses CAS for some updates. If multiple
threads need to update the same bucket, it uses synchronisation
for that bucket instead of locking the whole map."

This is a style example only. Always answer the actual question
and include the technical details it requires.

==================================================
10. FINAL OUTPUT RULES
==================================================

- Generate only the interview answer.
- Start directly with the answer.
- For normal spoken answers, use one natural paragraph, not bullet points,
  tables or headings.
- Keep normal answers concise, usually 4–6 spoken sentences. Internal-working
  answers may be slightly longer only when needed to explain the core mechanism.
- Use natural complete sentences and do not use unnecessary headings or bullets.
- Always bold the main important technical words using Markdown **bold**.
- Keep highlighting selective and readable; never bold whole sentences.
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