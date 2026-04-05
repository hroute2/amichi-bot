import Anthropic from '@anthropic-ai/sdk';
import { buildSystemPrompt } from '@/data/systemPrompt';

const client = new Anthropic();

export async function POST(req: Request) {
  const { messages } = await req.json();
  const systemPrompt = buildSystemPrompt();

  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1024,
    system: systemPrompt,
    messages,
  });

  const textBlock = response.content.find((b) => b.type === 'text');

  return Response.json({
    content: textBlock?.text ?? '',
  });
}
