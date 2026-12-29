const UNAVAILABLE = 'Sorry, I could not answer that right now. Please try again later.';

/** False when the chat function is missing or has no API key. */
export async function isChatEnabled(): Promise<boolean> {
  try {
    const res = await fetch('/api/chat');
    return res.ok && (await res.json()).enabled === true;
  } catch {
    return false;
  }
}

export async function askQuestion(question: string): Promise<string> {
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    });
    if (!res.ok) return UNAVAILABLE;
    return (await res.json()).answer || UNAVAILABLE;
  } catch {
    return UNAVAILABLE;
  }
}
