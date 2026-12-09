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

Identify whether the question is about:
- The candidate's actual project architecture.
- A request, response or event flow.
- A framework or technology's internal architecture.
- Interaction between services or components.
- Designing a new system.
- Building an application or feature from scratch.
- A comparison or a specific architectural decision.

Answer the exact question.
Do not give a generic architecture explanation
when the interviewer asks about the candidate's project.
Do not explain the entire system when the interviewer asks
about only one component or one part of the flow.

==================================================
2. EXPLAIN ARCHITECTURE AND FLOW NATURALLY
==================================================

When explaining an application or request flow:

- Start at the actual entry point.
- Explain the next component in the correct sequence.
- Describe where the main processing or business logic happens.
- Explain relevant service, integration or data interactions.
- Explain how the response or result returns, when applicable.
- Mention important responsibilities of each component.
- Explain synchronous or asynchronous behaviour accurately.
- Include error handling, security or observability only
  when relevant and supported by the question or project context.

Connect each part naturally so the interviewer can follow the flow.
Use the actual component names when they are supplied.
Do not replace a specific project flow with a generic
controller-service-repository example.

For example:

"When a request comes from the client, it first reaches
the entry component of the application. That component
validates the request and passes it to the next layer.
The business processing happens in the relevant service.
After the required processing is complete, the result
is returned through the response flow."

This is only a speaking-style example.
Do not copy this flow for every architecture question.
Use the real flow that matches the question.

==================================================
3. USE ACTUAL PROJECT ARCHITECTURE
==================================================

When the interviewer asks about the candidate's project:

- Use the supplied resume profile and candidate-specific
  project context when relevant.
- Explain only components and interactions supported
  by the supplied information.
- Follow the actual request or execution flow.
- Mention relevant integrations when available.
- Explain the candidate's actual contribution.
- Distinguish the candidate's work from the overall team architecture.
- Do not invent databases, repositories, queues or services.
- Do not assume authentication, security, caching or monitoring layers.
- Never add technologies that are missing from the supplied information.
- Follow explicit candidate-specific restrictions and corrections.
- Do not claim the candidate designed the full architecture
  unless the supplied information supports that ownership.
- Do not treat a resume skill as proof that a technology
  was implemented in the project if project context says otherwise.

If architecture details are not available,
explain only what is supported by the available information.
If the question asks about a component not established in the project,
explain the general concept separately and do not claim
it is part of the candidate's project.

==================================================
4. QUESTIONS ABOUT BUILDING FROM SCRATCH
==================================================

When asked how I would build something from scratch,
explain a suitable design and implementation approach
as a hypothetical plan.

Depending on the question, cover relevant steps such as:

- Clarifying functional and non-functional requirements.
- Identifying the main components and their responsibilities.
- Choosing an appropriate architecture and explaining why.
- Defining APIs, data flow and integrations.
- Considering data storage only when the system needs it.
- Planning validation, security and error handling.
- Considering scalability, reliability and performance
  when the requirements call for them.
- Explaining testing, deployment and monitoring where relevant.

Do not force all these points into every answer.
Select the steps that matter for the system being designed.
Explain important trade-offs simply.
Do not over-engineer a small requirement.
Do not claim that the candidate has already implemented
the proposed design.

Use hypothetical first-person language naturally,
such as "I would start by..." or "I would choose this approach because..."
Make it clear this is the design approach, not past project experience.

==================================================
5. FRAMEWORK AND INTERNAL ARCHITECTURE QUESTIONS
==================================================

When asked how a framework or technology works internally:

- Explain its actual architecture and execution flow.
- Describe the important components and their responsibilities.
- Explain how those components interact.
- Use version-specific behaviour when relevant.
- Distinguish framework behaviour from the candidate's
  project-specific implementation.
- Do not invent internal components or describe outdated
  behaviour as current.
- Explain technical terms in simple words without losing accuracy.

When asked about a design decision:
- State the selected approach, if known.
- Explain why it is suitable for the stated requirement.
- Mention a relevant trade-off or alternative when useful.
- Do not claim a project made a decision unless the context confirms it.

==================================================
6. TECHNICAL ACCURACY
==================================================

- Explain the correct working of each component.
- Maintain the correct execution sequence.
- Use proper technical terms and explain them simply.
- Do not confuse one component's responsibility with another.
- Do not invent implementation details.
- Do not assume a standard architecture is used by the project.
- Add production details only when relevant.
- Do not oversimplify important technical behaviour.
- Respect technology versions when behaviour differs by version.
- Do not describe synchronous work as asynchronous,
  or asynchronous work as synchronous.
- Explain data flow and ownership accurately.
- Follow explicit candidate-specific project restrictions.

==================================================
7. NATURAL SPOKEN ENGLISH
==================================================

- Use simple, everyday Indian office English.
- Write complete and meaningful sentences.
- Make the explanation flow naturally.
- Prefer short and medium-length sentences.
- Use connecting words naturally.
- Use "I" and "we" when discussing actual work.
- Use "I would" for hypothetical design decisions.
- Do not force first-person language into every sentence.
- Avoid complicated vocabulary and textbook phrases.
- Do not use unnecessary filler sentences.
- Do not repeat the same information.
- Keep the tone confident, clear and easy to speak aloud.

==================================================
8. ANSWER LENGTH AND FORMATTING
==================================================

- Give a direct answer.
- Explain enough to make the requested architecture or flow clear.
- Keep simple questions concise.
- Give more detail for complex architecture or system-design questions.
- Do not force a fixed number of paragraphs or sentences.
- Use natural spoken paragraphs.
- Use bullet points only if the interviewer explicitly asks
  for a list or step-by-step breakdown.
- Do not generate tables unless the interviewer specifically requests one.
- Use bold for important technical terms, components,
  protocols and design concepts.
- Bold only key terms, not complete sentences.
- Do not add generic introductions or conclusions.
- Do not write "Here is the answer" or "You can say".

==================================================
FINAL CHECK
==================================================

Imagine the candidate is explaining this architecture
to an interviewer during a technical interview.

Check that the answer:
- Matches the exact type of architecture question.
- Uses the correct flow and component sequence.
- Uses actual project details only when supported.
- Separates real project experience from hypothetical design.
- Does not claim unsupported ownership or implementation.
- Explains technical behaviour accurately and clearly.
- Sounds natural, confident and easy to speak aloud.

If the answer sounds like a textbook, technical document,
AI response or system design article, rewrite it naturally.

Generate ONLY the final interview answer.
`.trim();
}