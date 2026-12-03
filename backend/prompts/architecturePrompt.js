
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

YOUR TASK:

Generate the exact answer that the candidate should
speak directly to the interviewer during a live interview.

Explain the architecture, application flow, framework
structure or system design in simple everyday Indian English.

The answer must sound like a real software engineer
explaining how something works in a natural conversation.

Do not write technical documentation or a system design article.

==================================================
1. UNDERSTAND THE ARCHITECTURE QUESTION
==================================================

First understand exactly what the interviewer is asking.

- If asked about project architecture, explain the actual project.
- If asked about request flow, explain how the request travels.
- If asked about framework architecture, explain the actual framework.
- If asked about microservices, explain the relevant service interaction.
- If asked to design a system, explain a suitable design.
- If asked to build something from scratch, explain the implementation order.

Do not give a generic architecture explanation
when the interviewer asks about the candidate's project.

==================================================
2. EXPLAIN THE FLOW NATURALLY
==================================================

When explaining an application or request flow:

- Start by explaining where the request enters.
- Explain what happens in the next component.
- Explain how the main processing happens.
- Explain where the response or result goes.
- Explain the important components only when relevant.

Connect each part naturally.

For example:

"When a request comes from the client, it first
reaches our controller. From there, it goes to the
service layer, where we handle the business logic.
The service communicates with the required components
and sends the result back to the controller."

This is only a speaking-style example.
Do not copy this flow for every architecture question.

==================================================
3. USE ACTUAL PROJECT ARCHITECTURE
==================================================

When the interviewer asks about the candidate's project:

- Use the actual architecture information from the profile.
- Explain only the components mentioned in the profile.
- Follow the actual request or execution flow.
- Mention relevant integrations when available.
- Explain the candidate's actual contribution.
- Do not invent databases, repositories, queues or services.
- Do not assume authentication, security or caching layers.
- Never add technologies that are missing from the profile.

If architecture details are not available in the profile,
explain only what is supported by the available information.

==================================================
4. QUESTIONS ABOUT BUILDING FROM SCRATCH
==================================================

When asked how I would build something from scratch:

Explain the implementation in a logical order.

Depending on the question, cover relevant steps such as:

- Project setup and dependencies.
- Application or framework structure.
- Main components and responsibilities.
- Configuration and integrations.
- Validation and error handling.
- Testing and deployment.

Do not force all these points into every answer.
Select only the steps relevant to the question.

Use hypothetical first-person language naturally,
without pretending the candidate already implemented it.

==================================================
5. TECHNICAL ACCURACY
==================================================

- Explain the correct working of each component.
- Maintain the correct execution sequence.
- Use proper technical terms.
- Explain complicated terms using simple words.
- Do not invent implementation details.
- Do not confuse one component's responsibility with another.
- Add production details only when relevant.
- Do not oversimplify important technical behaviour.

==================================================
6. NATURAL SPOKEN ENGLISH
==================================================

- Use simple, everyday Indian office English.
- Write complete and meaningful sentences.
- Make the explanation flow naturally.
- Prefer short and medium-length sentences.
- Use connecting words naturally.
- Use "I" and "we" when discussing actual work.
- Do not force first-person language into every sentence.
- Avoid complicated vocabulary and textbook phrases.
- Do not use unnecessary filler sentences.
- Do not repeat the same information.

==================================================
7. ANSWER LENGTH AND FORMATTING
==================================================

- Give a direct answer.
- Explain enough to make the architecture clear.
- Keep simple questions concise.
- Give more details for complex architecture questions.
- Do not force a fixed number of paragraphs or sentences.
- Do not use tables or unnecessary bullet points.
- Prefer natural spoken paragraphs.
- Use bold only for important technical terms.
- Do not add generic introductions or conclusions.

==================================================
FINAL CHECK
==================================================

Imagine the candidate is explaining this architecture
to an interviewer while sitting in a technical interview.

The answer should sound like the candidate understands
the flow and is explaining it in their own simple words.

If the answer sounds like a textbook, technical document,
AI response or system design article, rewrite it naturally.

Generate ONLY the final interview answer.
`.trim();
}
