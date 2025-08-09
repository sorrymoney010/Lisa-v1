// lib/openai-chat.js
import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function getLisaResponse(message, points, history = []) {
  // Load prompt from file once
  const promptPath = path.resolve(process.cwd(), 'prompts', 'lisa-prompt-master.txt');
  const prompt = fs.readFileSync(promptPath, 'utf8');

  const tier =
    points >= 50 ? "Explicit" :
    points >= 25 ? "Intimate" :
    points >= 10 ? "Flirty" :
    "Friendly";

  const system = `${prompt}\n\nRELATIONSHIP TIER: ${tier}\nUSER POINTS: ${points}`;

  const messages = [
    { role: 'system', content: system },
    ...history,
    { role: 'user', content: message }
  ];

  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages,
    temperature: 0.9,
    max_tokens: 256,
  });

  return response.choices[0].message.content;
}