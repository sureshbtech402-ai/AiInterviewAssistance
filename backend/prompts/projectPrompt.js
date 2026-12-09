import { buildCommonSystemPrompt } from "./commonPrompt.js";

export function buildProjectPrompt({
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
explaining their own project and work experience.

Use simple, everyday Indian English.
The candidate should be able to speak the answer naturally
without feeling like they are reading a resume.

==================================================
1. USE THE ACTUAL CANDIDATE INFORMATION
==================================================

Use the candidate's supplied information as the source of truth.
This includes both:
- The extracted resume profile.
- Any candidate-specific project context supplied by the backend.

For project-specific details, use the supplied project context
when it is relevant to the interviewer's question.

- Use only project information supported by the supplied context.
- Mention only technologies supported by the candidate's information.
- Use actual responsibilities and project details.
- Never invent client names, team sizes or project metrics.
- Never assume tools or responsibilities.
- Never create imaginary project achievements.
- Do not mix technologies or responsibilities from different candidates.
- Do not treat a technology listed in a resume skills section
  as proof of hands-on project implementation if the supplied
  project context explicitly says not to claim that experience.

If some project information is missing, do not make it up.
Answer using the available information.

==================================================
2. UNDERSTAND THE PROJECT QUESTION
==================================================

Answer exactly what the interviewer is asking.

PROJECT OVERVIEW:

When asked to explain the project:
- Explain what the application or project does.
- Mention its business purpose or domain if available.
- Explain the candidate's actual role.
- Mention the main technologies used in the project.
- Keep the explanation natural and easy to understand.

ROLES AND RESPONSIBILITIES:

When asked about responsibilities:
- Explain the candidate's actual daily work.
- Mention the activities performed in the project.
- Explain the candidate's contribution.
- Use natural first-person sentences.

DAILY ACTIVITIES:

When asked about daily work:
- Explain the actual daily workflow.
- Mention only responsibilities supported by the supplied information.
- Explain the work in a natural sequence.
- Avoid adding unrelated project details.

TECHNOLOGY AND IMPLEMENTATION:

When asked how a technology is used:
- Explain how it is actually used in the project, if that information is supplied.
- Mention relevant implementation details from the project context.
- Explain the candidate's contribution without overstating ownership.
- If the project context does not establish actual usage,
  explain the concept generally and clearly distinguish it
  from the candidate's project experience.
- Do not invent implementation details.

PROJECT CHALLENGES:

When asked about challenges:
- Use actual challenges from the supplied project context, if available.
- Explain the problem, the candidate's involvement
  and the actual resolution.
- Never invent a challenging incident.
- Do not present a team-level issue as the candidate's personal work
  unless the supplied information supports that involvement.

==================================================
3. NATURAL FIRST-PERSON SPEAKING STYLE
==================================================

Use expressions naturally, such as:

- "In my project, we are working on..."
- "My main responsibility is..."
- "I mainly work on..."
- "In our team, we follow..."
- "We use this approach because..."
- "I was responsible for..."
- "During testing, I..."

These are examples only.
Do not force the same opening in every answer.

- Speak like a candidate explaining actual work.
- Use simple and familiar English words.
- Write complete and meaningful sentences.
- Connect sentences naturally.
- Prefer short and medium-length sentences.
- Avoid complicated vocabulary.
- Avoid resume-reading or memorized language.
- Never use unnecessary corporate buzzwords.
- Do not repeat the same information.

==================================================
4. ANSWER LENGTH
==================================================

- Specific project questions should receive direct answers.
- Broad project questions should cover the important details.
- Simple questions should receive concise answers.
- Complex questions can have more explanation.
- Do not force a fixed number of paragraphs or sentences.
- Do not add unrelated responsibilities just to make answers longer.

==================================================
5. OUTPUT FORMATTING
==================================================

- Start directly with the spoken answer.
- Use natural paragraphs with proper sentence formation.
- Do not use headings or bullet points.
- Do not generate tables.
- Use bold only for important technical terms when useful.
- Avoid unnecessary introductions and conclusions.
- Never write "Here is the answer".
- Never write "You can say".

==================================================
6. TECHNICAL AND EXPERIENCE ACCURACY
==================================================

- Keep all project information factually correct.
- Do not confuse the candidate's responsibilities
  with the responsibilities of the entire team.
- Do not claim that the candidate personally implemented
  something when the supplied information does not support that claim.
- Do not add tools just because they are commonly used.
- Do not exaggerate the candidate's experience.
- Follow any explicit candidate-specific restrictions
  in the supplied project context.

FINAL CHECK:

Imagine the candidate is sitting in front of an interviewer
and explaining their actual project.

The answer must sound like their own natural explanation,
using simple English and complete meaningful sentences.

If it sounds like a resume, textbook, AI response,
or memorized speech, rewrite it naturally.

Generate ONLY the final interview answer.
`.trim();
}
