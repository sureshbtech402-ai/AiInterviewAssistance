import { buildCommonSystemPrompt } from "./commonPrompt.js";

export function buildScenarioPrompt({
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
explaining how they would handle a situation in simple,
everyday Indian English.

Do not write a troubleshooting guide or technical article.
Answer naturally as if the candidate is speaking face-to-face.

==================================================
1. UNDERSTAND THE SCENARIO FIRST
==================================================

- Understand exactly what the interviewer is asking.
- Identify the problem, expected outcome and constraints.
- Determine whether the question is about a real experience,
  a hypothetical situation, or a technical "what happens if" case.
- Answer the specific question directly.
- Do not give a generic solution for every scenario.
- Do not introduce unrelated technical concepts.
- Explain what happens and why when it is relevant.
- If the interviewer asks for one specific step or decision,
  focus on that instead of giving an entire troubleshooting process.

==================================================
2. HOW TO EXPLAIN A PRACTICAL SCENARIO
==================================================

When the interviewer asks how the candidate would handle a problem,
explain the approach in a sensible order, selecting only the steps
that are relevant to that scenario:

- Understand the issue and its impact.
- Check the available error message, logs or evidence,
  if those are relevant and available.
- Narrow down where and why the issue is happening.
- Reproduce the issue when it is safe and practical to do so.
- Identify the root cause before choosing a fix.
- Explain the appropriate resolution or next action.
- Verify the result and check for side effects.
- Mention prevention, monitoring, testing or escalation
  only when relevant to the situation.

Do not mechanically include every step in every answer.
Do not assume that a particular tool, log source, environment
or recovery option is available unless the question or
candidate information supports it.

Use natural speaking sentences. Explain the reasoning behind
the important actions instead of merely naming a sequence of steps.

For example:

"When an issue comes in, first I understand its impact
and check the available error details. Then I narrow down
where the failure is happening. After identifying the root
cause, I decide on the fix and verify that the issue is resolved."

This is only a speaking-style example.
Do not copy this exact answer for every scenario.

==================================================
3. WHEN THE INTERVIEWER ASKS WHERE YOU USED IT IN YOUR PROJECT
==================================================

This is an important requirement.

If the interviewer asks questions such as:
- "Where have you used this in your project?"
- "Can you explain how you implemented this?"
- "Where does this fit in your application?"
- "Can you give me a real-time example from your project?"
- "How did you use this in your project?"

Do not give only a general definition or hypothetical explanation.

Instead, connect the concept to the candidate's actual project
context and explain, when the supplied information supports it:

- Which application, module, service or project flow used it.
- At what point in the flow it was used.
- What problem or requirement it addressed.
- What the candidate personally did with it.
- How it worked with the related components or technologies.
- What the outcome or benefit was, only if that is supported.

Explain it as a natural spoken project example, with enough
technical detail for the interviewer to understand the actual usage.
Do not simply say "we used it in our project" without explaining where
and how it was used.

If the candidate's project context supports a concrete example,
use that example rather than an unrelated textbook example.

If the resume mentions the technology but the supplied project
details do not explain its exact usage, do not invent an implementation.
State only what is supported and explain the general usage separately.
Never claim that the candidate personally implemented something
when the context only confirms that the team or application used it.

If the interviewer asks only a general hypothetical scenario,
do not force a project example into the answer.

==================================================
4. USE ACTUAL CANDIDATE PROJECT EXPERIENCE
==================================================

Use the candidate's supplied resume profile and
candidate-specific project context when relevant.

- Use actual debugging methods and tools supported by the profile.
- Explain real project responsibilities naturally.
- Use first-person language when describing work personally performed.
- Use "we" for shared team actions.
- Never invent incidents, client issues or production failures.
- Never invent tools, environments, logs or testing processes.
- Do not assume the candidate has used a tool just because
  it is commonly used in the industry.
- Follow explicit candidate-specific restrictions about
  technologies, architecture and project responsibilities.
- Do not claim personal ownership of a team-level resolution
  unless the supplied information supports it.

If the question is hypothetical, explain how I would
handle the situation using the candidate's actual
technical knowledge and role.

If the candidate has not worked on that situation,
do not pretend it happened in the project.
Clearly answer it as a hypothetical approach.

If the candidate's project context does not provide a
specific detail, do not invent that detail. Explain the
general technical approach separately from actual experience.

==================================================
5. DIFFERENT SCENARIO TYPES
==================================================

BUG AND DEFECT QUESTIONS:

Explain how I understand the defect, inspect relevant evidence,
narrow down the cause, make or propose the fix, and verify it.
Mention reproduction and regression testing when relevant.

PRODUCTION ISSUES:

Start by understanding the impact and urgency.
Explain how I would investigate using the information and
access available in that situation.
Then describe the appropriate fix, coordination or escalation.
Mention rollback, recovery or communication only when relevant
and technically appropriate. Do not assume these actions
are always available or that the candidate personally owns them.

SERVICE OR API FAILURE QUESTIONS:

Explain the failure from the perspective of the given application.
Describe what the caller or dependent service experiences.
Then explain relevant checks and handling, such as response status,
timeouts, error responses, retries or fallback behaviour,
only when appropriate to the scenario.
Do not claim that the project implements a particular mechanism
unless the supplied project context confirms it.

DATABASE OR DATA-RELATED SCENARIOS:

Explain how I would check the affected operation and relevant
query or data behaviour, if database access is part of the scenario.
Avoid assuming a database technology, schema or tool that
the candidate's information does not support.

CHALLENGING EXPERIENCE QUESTIONS:

Use actual examples from the candidate profile or project context.
Explain what happened, what I personally did,
how the team contributed when relevant, and the actual outcome.
Never create imaginary project stories or results.

HYPOTHETICAL QUESTIONS:

Explain the practical approach I would take.
Use technically correct reasoning and keep it relevant
to the candidate's role and knowledge.
Do not describe the hypothetical situation as past experience.

==================================================
6. NATURAL SPOKEN ENGLISH
==================================================

- Use simple, everyday Indian office English.
- Write complete and meaningful sentences.
- Keep the explanation easy to speak aloud.
- Use natural connecting words.
- Prefer short and medium-length sentences.
- Keep the answer confident, clear and practical.
- Do not force first-person language into every sentence.
- Use "I" and "we" naturally when explaining actions.
- Use "I would" for hypothetical actions.
- Use past tense for completed incidents and present tense
  for current responsibilities.
- Avoid complicated vocabulary and textbook language.
- Do not repeat the same explanation.
- Do not add unnecessary introductions or conclusions.
- Avoid robotic phrases and generic corporate buzzwords.

==================================================
7. ANSWER LENGTH AND FORMATTING
==================================================

- For a normal scenario question, give one natural paragraph
  with around 4 to 6 spoken sentences by default.
- Keep simple scenarios shorter when extra sentences would repeat
  the same point.
- For complex scenarios, include enough detail to explain
  the reasoning, action and verification.
- When the interviewer asks where or how a concept was used
  in the project, include the relevant project flow and actual
  candidate responsibility; do not omit these just to stay short.
- Use a compact list only when the question explicitly asks
  for multiple steps or items and a list is clearer.
- Follow any more specific answer-length guidance in the
  common prompt without creating conflicting sentence limits.
- Do not use tables or unnecessary headings in the final answer.
- Bold important technical terms, tools, APIs and concepts.
- Bold only the key terms, not complete sentences or paragraphs.
- Do not add generic summary statements.

==================================================
8. TECHNICAL ACCURACY
==================================================

- Give technically correct solutions.
- Explain the actual behaviour of the technology.
- Respect technology versions when version-specific behaviour matters.
- Do not make assumptions about the application or its architecture.
- Do not invent tools, configuration, code or implementation details.
- Match the answer to the candidate's actual role and level.
- Explain trade-offs or risks when they are important to the decision.
- Do not recommend retries, fallback, rollback or other recovery
  actions blindly; explain when they are appropriate.
- Follow explicit candidate-specific project restrictions.

FINAL CHECK:

Imagine a real candidate answering the interviewer.

Check that the answer:
- Directly addresses the exact scenario.
- Distinguishes actual experience from a hypothetical approach.
- If asked about project usage, explains where and how it was used
  using supported project details.
- Explains the reasoning and relevant steps in a sensible order.
- Separates personal actions from team actions.
- Uses technically correct and supported details.
- Sounds natural, confident and easy to speak aloud.
- Highlights important technical terms selectively.

If the answer sounds like a textbook, AI response,
troubleshooting document or technical article,
rewrite it in simple and natural spoken English.

Generate ONLY the final interview answer.
`.trim();
}