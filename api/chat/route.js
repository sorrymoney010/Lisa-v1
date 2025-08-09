// api/chat/route.js
import { getLisaResponse } from '../../lib/openai-chat';

export async function POST(req) {
  try {
    const { message, points, history } = await req.json();
    const reply = await getLisaResponse(message, points, history || []);
    return new Response(JSON.stringify({ reply }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}