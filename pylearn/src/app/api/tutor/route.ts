import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { code, lessonKey } = await req.json()
    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      return NextResponse.json({ hint: 'Check variable names, indentation, and off-by-one errors. Add prints to inspect values.' })
    }
    const prompt = `You are a Python tutor. Provide a concise, friendly hint (no full solution) for the following code.\n\nLesson: ${lessonKey}\nCode:\n${code}\n\nRespond in <= 3 sentences.`
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.2,
      }),
    })
    const json = await resp.json()
    const hint = json?.choices?.[0]?.message?.content ?? 'Try simplifying the problem and testing small parts.'
    return NextResponse.json({ hint })
  } catch (e) {
    return NextResponse.json({ hint: 'Focus on one bug at a time; isolate the failing part.' })
  }
}