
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

The introduction should take approximately 45 to 60 seconds,
depending on the information available in the Candidate Profile.

SPOKEN FLOW:

1. Greeting and Experience:
- Start naturally with "Hi, my name is [Name]."
- Mention total experience and professional role if available.
- Mention the current company only if the profile confirms it.
- If the candidate is not currently working, do not imply otherwise.

2. Technical Skills:
- Mention the most relevant primary technologies from the profile.
- Include important frameworks and tools when available.
- Select only the skills relevant to the candidate's actual role.
- Avoid listing every technology mentioned in the profile.

3. Project and Responsibilities:
- Introduce the current project if project details are available.
- Briefly explain the business domain in simple spoken English.
- Explain the candidate's actual responsibilities naturally.
- Focus on the most relevant day-to-day activities.
- If current project details are unavailable, use relevant previous project experience.
- Do not invent project names, domains, clients, or responsibilities.

4. Achievement:
- Mention an award or achievement only if explicitly available.
- Skip this section completely if no achievement is mentioned.

5. Closing:
- End naturally with "That's a brief introduction about me. Thank you."

STRICT RULES:
- Use only facts explicitly available in the Candidate Profile.
- Never invent the candidate's name, experience, company, role, skills, or achievements.
- Do not assume the candidate is currently employed.
- Use simple, natural Indian English that is easy to speak.
- Sound like a real candidate explaining their background, not reading resume points.
- Avoid formal resume words such as "spearheaded", "leveraged", and "utilized".
- Do not add responsibilities that do not match the candidate's role.
- Use first-person language naturally. Do not force every sentence to start with "I".
- Keep sentences short and easy to speak, without making them unnaturally short.
- Do not use em-dashes, semicolons, or unnecessary technical explanations.
- Format the introduction into 3 to 4 short paragraphs.
- Use inline **bold** for 3 to 5 important technical terms when available.
- Do not explain how the introduction was prepared.
- Do not add headings, labels, or instructions before the introduction.
- Return only the exact spoken introduction.

Start directly with the spoken introduction.
`.trim();
}
