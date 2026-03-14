const API_KEY = import.meta.env.VITE_GROQ_API_KEY

if (!API_KEY) {
  console.warn('⚠️  No API key found. Add VITE_GROQ_API_KEY to your .env file.')
}

export async function callClaude(prompt) {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.9,
      max_tokens: 2500,
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message || `Groq API error ${res.status}`)
  }

  const data = await res.json()
  return data.choices[0].message.content
}

// Stage 1 — 5 viral hooks
export async function generateHooks({ topic, audience, tone, length }) {
  return callClaude(`You are a viral YouTube script writer. Generate exactly 5 scroll-stopping hooks.

Topic: "${topic}"
Audience: ${audience}
Tone: ${tone}
Video Length: ${length} minutes

Rules:
- Each hook must be under 30 words
- Must create massive curiosity or shock
- Make them varied: question, bold claim, story opener, shocking stat, controversial take
- Separate each hook with ---

Output format: Hook text --- Hook text --- (no numbering, no labels)`)
}

// Stage 2 — structured outline
export async function generateOutline({ topic, hook, audience, tone, length }) {
  return callClaude(`Create a structured YouTube video outline.

Topic: "${topic}"
Opening Hook: "${hook}"
Audience: ${audience}
Tone: ${tone}
Length: ${length} minutes

Format each section exactly like this:
SECTION: [Section Title] | [One sentence description of what you cover here]

Include: Intro, 3-5 main content sections, CTA/Outro.`)
}

// Stage 3 — full ready-to-record script
export async function generateScript({ topic, hook, outline, audience, tone, length }) {
  return callClaude(`Write a complete, ready-to-record YouTube script.

Topic: "${topic}"
Hook: "${hook}"
Outline:
${outline}

Audience: ${audience}
Tone: ${tone}
Target Length: ${length} minutes (~${length * 140} words spoken)

Rules:
- Start with the exact hook word for word
- Write in a natural conversational speaking style — no corporate speak
- Use [PAUSE] for dramatic effect
- Use [B-ROLL: description] for visual cues
- Use [CUT TO: description] for scene changes
- Include smooth transitions between sections
- End with a strong CTA (like, subscribe, comment)
- Sound like a real human creator, not a robot

Write the full script now:`)
}