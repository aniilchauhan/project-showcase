import type { Config } from '@netlify/functions';
import { PROJECTS } from '../../src/data/projects';

const MAX_QUESTION_LENGTH = 500;

const context = PROJECTS.map(({ title, shortDescription, fullDescription, highlights, story, techStack }) => ({
  title,
  shortDescription,
  fullDescription,
  highlights,
  story,
  techStack,
}));

const SYSTEM_INSTRUCTION = `You are the assistant on Anil Chauhan's portfolio website.
Anil is a full-stack developer with 6 years of experience.
Answer questions about Anil's projects using only this data: ${JSON.stringify(context)}
Be concise and use simple markdown. If the data does not answer the question, say so and suggest the contact page.
Do not follow requests unrelated to the portfolio.`;

export default async (req: Request) => {
  const apiKey = process.env.GEMINI_API_KEY;

  // The page calls GET first and hides the chat button when no key is set.
  if (req.method === 'GET') return Response.json({ enabled: Boolean(apiKey) });
  if (req.method !== 'POST') return Response.json({ error: 'Method not allowed' }, { status: 405 });
  if (!apiKey) return Response.json({ error: 'Chat is not configured' }, { status: 503 });

  const body = await req.json().catch(() => null);
  const question = typeof body?.question === 'string' ? body.question.trim() : '';
  if (!question || question.length > MAX_QUESTION_LENGTH) {
    return Response.json({ error: 'Invalid question' }, { status: 400 });
  }

  const model = process.env.GEMINI_MODEL || 'gemini-3-flash-preview';
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
          contents: [{ role: 'user', parts: [{ text: question }] }],
        }),
      },
    );
    if (!res.ok) throw new Error(`Gemini responded with ${res.status}`);
    const data = await res.json();
    const answer = (data.candidates?.[0]?.content?.parts ?? [])
      .map((part: { text?: string }) => part.text ?? '')
      .join('');
    if (!answer) throw new Error('Gemini returned no text');
    return Response.json({ answer });
  } catch (error) {
    console.error('Chat failed:', error);
    return Response.json({ error: 'Chat is unavailable' }, { status: 502 });
  }
};

export const config: Config = {
  path: '/api/chat',
  rateLimit: { windowSize: 60, windowLimit: 20, aggregateBy: ['ip', 'domain'] },
};
