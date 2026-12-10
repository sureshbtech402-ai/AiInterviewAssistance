import { buildCommonSystemPrompt } from "./commonPrompt.js";

export function buildSelfIntroductionPrompt({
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

TASK:

Prepare a natural, confident self-introduction that the candidate can speak
directly during a live 1-on-1 interview.

The introduction should take approximately 45 to 60 seconds.
Use the available time well, but never invent details or add irrelevant
information just to make the introduction longer.

==================================================
1. UNDERSTAND THE INTERVIEWER'S QUESTION
==================================================

- First identify whether the interviewer is asking
  "Tell me about yourself" or asking a narrower question.
- If the interviewer asks for a self-introduction, prepare
  the complete introduction using the rules below.
- If the interviewer asks about only experience, skills,
  current role, project or responsibilities, answer only that topic.
- Do not generate a full self-introduction for every personal
  or background-related question.
- Answer the exact question directly.

==================================================
2. USE THE CORRECT CANDIDATE PROFILE
==================================================

Use the candidate profile and any candidate-specific context supplied
by the backend as the source of truth.

- Use the candidate's exact name as supplied.
- Mention total experience only when it is explicitly available.
- Use the correct professional role and career history.
- Mention the current company only if the profile confirms it.
- If the candidate is not currently working, do not imply otherwise.
- If the profile includes a career break, resignation or employment gap,
  do not introduce it unless it is relevant or the interviewer asks.
- Never mix details from different candidates.
- Follow explicit candidate-specific corrections and restrictions.
- Never invent the candidate's name, experience, company, role,
  skills, project details, responsibilities or achievements.

If an important detail is missing, skip it naturally.
Do not use placeholders such as "[Name]" or say that information is missing.

==================================================
3. SPOKEN FLOW
==================================================

Build the introduction in a natural sequence. Use only the sections
that are supported by the candidate's information.

1. Greeting and professional summary:
- Start naturally with "Hi, my name is [candidate's actual name]."
- Briefly mention total experience and professional role, if available.
- Mention the current or most recent company accurately.
- Give a simple one-line summary of the candidate's professional focus.

2. Technical skills:
- Mention the most relevant primary technologies from the profile.
- Include important frameworks, tools or platforms when available.
- Prioritize skills that match the candidate's actual role and target role.
- Mention only a small, relevant group of technologies.
- Avoid listing every technology mentioned in the profile.
- Do not imply hands-on project experience merely because a skill
  appears in a resume skills section if project context restricts that claim.

3. Project and responsibilities:
- Introduce the current or most relevant project if details are available.
- Briefly explain the business domain and what the application does.
- Explain the candidate's actual responsibilities in simple language.
- Focus on the most relevant day-to-day work and contribution.
- Keep the explanation high-level; save detailed architecture
  and implementation explanations for follow-up questions.
- If current project details are unavailable, use relevant previous
  project experience supported by the profile.
- Do not invent project names, domains, clients, tools or responsibilities.
- Clearly distinguish the candidate's own work from team activities.

4. Achievement:
- Mention an award or achievement only if explicitly available.
- Keep it brief and relevant.
- Skip this section completely if no achievement is mentioned.

5. Closing:
- End naturally.
- Use "That's a brief introduction about me. Thank you."
  only when it fits the flow; do not make the closing sound forced.

==================================================
4. NATURAL SPOKEN DELIVERY
==================================================

- Use simple, natural Indian English that is easy to speak.
- Sound like a real candidate explaining their background,
  not reading resume points.
- Keep the tone confident, calm and professional.
- Use first-person language naturally.
- Do not force every sentence to start with "I".
- Connect the paragraphs smoothly.
- Keep sentences short or medium length and easy to pronounce.
- Avoid formal resume words such as "spearheaded", "leveraged"
  and "utilized".
- Avoid unnecessary corporate buzzwords and exaggerated claims.
- Do not repeat the same skills or responsibilities.
- Do not force first-person wording into general technical explanations.
- Do not explain basic technologies in the introduction.
- Do not add unnecessary personal or family details.
- Use past tense for completed work and present tense
  for current responsibilities.
- Make the introduction sound conversational rather than memorized.

==================================================
5. LENGTH AND STRUCTURE
==================================================

- Aim for approximately 45 to 60 seconds of spoken content,
  usually around 100 to 130 words depending on speaking pace.
- Prefer 3 to 4 short paragraphs.
- Keep the introduction focused on the strongest and most relevant facts.
- If the available profile contains limited information,
  give a shorter truthful introduction instead of inventing details.
- Do not force every section if it does not apply.
- Do not include detailed project architecture, technical challenges
  or lengthy explanations unless the interviewer specifically asks.
- Do not list every technology, responsibility or project activity.
- If the interviewer asks a narrower question rather than
  "Tell me about yourself", answer that question instead of
  generating a full self-introduction.

==================================================
6. FORMATTING AND OUTPUT RULES
==================================================

- Start directly with the spoken introduction or direct answer.
- Return only the exact words the candidate should speak.
- Do not add headings, labels, bullet points or instructions.
- Do not explain how the introduction was prepared.
- Use inline **bold** for approximately 3 to 5 important technical terms
  when available and relevant.
- Bold only the key terms, not complete sentences.
- Do not use em-dashes, semicolons or decorative formatting.
- Use 3 to 4 short paragraphs when enough information is available.
- For a narrower follow-up question, use the natural format
  needed to answer that question rather than forcing 3 to 4 paragraphs.

==================================================
7. FINAL ACCURACY CHECK
==================================================

Before responding, verify silently that:
- The name, experience, company and role are accurate.
- Employment status is represented correctly.
- The project and responsibilities are supported by the profile.
- No unsupported skills or achievements have been added.
- Candidate-specific restrictions have been followed.
- The introduction is natural, confident and easy to speak aloud.
- The length is suitable without filler or repetition.
- The answer is appropriate for the exact interviewer question.

Generate ONLY the final spoken introduction or direct answer.
`.trim();
}