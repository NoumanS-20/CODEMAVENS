const OPENAI_API_URL = '/api/chat'

export const generateChatGptResponse = async (
  prompt: string,
  userContext?: Record<string, unknown>
): Promise<string> => {
  // API key handled server-side via Vite dev middleware proxy

  const systemPrompt = `You are Maddie, an AI career coach for a learning platform called KNOWMAD. You help users with their career development, learning roadmaps, and provide personalized guidance.

User context: ${userContext ? JSON.stringify(userContext) : 'No specific context'}

Respond in a helpful, encouraging, and professional tone. Keep responses concise but informative. You can help with:
- Modifying learning roadmaps
- Providing study strategies and tips
- Answering career-related questions
- Offering motivation and encouragement
- Suggesting resources and projects

Respond as Maddie:`

  const body = {
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: prompt },
    ],
    temperature: 0.7,
  }

  const response = await fetch(OPENAI_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    const text = await response.text().catch(() => '')
    // Surface a concise, user-friendly message while logging details in proxy
    throw new Error(text || `OpenAI API error: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()
  const content: string | undefined = data?.choices?.[0]?.message?.content
  if (!content) {
    throw new Error('No response generated from OpenAI API')
  }
  return content
}

