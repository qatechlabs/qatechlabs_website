/**
 * AI assistant endpoint. Runs on Vercel as a serverless function.
 * Needs ANTHROPIC_API_KEY in the Vercel project environment.
 *
 * The assistant answers from the site's own content (courses, batches,
 * resources, FAQ) and hands off to the contact page or WhatsApp when it
 * cannot help. Nothing is stored.
 */
import type { APIRoute } from 'astro';
import Anthropic from '@anthropic-ai/sdk';
import { buildSystem } from '../../lib/knowledge';

export const prerender = false;

const MODEL = 'claude-opus-5-5';
const MAX_TURNS = 20;
const MAX_CHARS = 2000;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export const POST: APIRoute = async ({ request }) => {
  const apiKey = import.meta.env.ANTHROPIC_API_KEY ?? process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return json({ error: 'The assistant is not configured yet. Please use the contact page.' }, 503);

  let body: { messages?: Anthropic.MessageParam[] };
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }

  const messages = (body.messages ?? [])
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: String(m.content).slice(0, MAX_CHARS) })) as Anthropic.MessageParam[];

  if (!messages.length || messages[0].role !== 'user') return json({ error: 'Say something first.' }, 400);

  const client = new Anthropic({ apiKey });
  const system = await buildSystem();

  try {
    const stream = client.messages.stream({
      model: MODEL,
      max_tokens: 1024,
      output_config: { effort: 'low' },
      system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }],
      messages,
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
              controller.enqueue(encoder.encode(event.delta.text));
            }
          }
          const final = await stream.finalMessage();
          if (final.stop_reason === 'refusal') {
            controller.enqueue(encoder.encode('\n\nI can’t help with that one. For anything else, message us on /contact.'));
          }
        } catch (err) {
          controller.enqueue(encoder.encode('\n\nSomething went wrong on my side. Please try again or use /contact.'));
        } finally {
          controller.close();
        }
      },
    });
    return new Response(readable, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) return json({ error: 'Busy right now, please try again in a moment.' }, 429);
    if (err instanceof Anthropic.AuthenticationError) return json({ error: 'The assistant is misconfigured. Please use the contact page.' }, 503);
    if (err instanceof Anthropic.APIError) return json({ error: 'The assistant is unavailable. Please use the contact page.' }, 502);
    return json({ error: 'Unexpected error.' }, 500);
  }
};
