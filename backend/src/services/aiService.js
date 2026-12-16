import { env } from '../config/env.js';

const localRules = [
  [/plan|organize|priorit/i, 'Start by defining the outcome, then break it into three small steps. Block time for the first step and review progress at the end of the session.'],
  [/learn|study|explain/i, 'Try the active-recall loop: read one concept, close your notes, explain it in your own words, and check what you missed.'],
  [/idea|startup|business/i, 'Describe the customer, the problem they face, and the smallest test that could validate your solution this week.'],
  [/code|debug|function|program/i, 'Make the expected input, output, and edge cases explicit first. Then isolate the smallest failing example and test one change at a time.']
];

export async function replyToPrompt(prompt) {
  if (env.aiProvider === 'ollama') {
    const response = await fetch(`${env.ollamaBaseUrl}/api/generate`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ model: env.ollamaModel, prompt, stream: false }),
      signal: AbortSignal.timeout(30000)
    });
    if (!response.ok) throw new Error(`Ollama returned HTTP ${response.status}.`);
    const result = await response.json();
    if (typeof result.response !== 'string') throw new Error('Ollama returned an invalid response.');
    return result.response;
  }
  const match = localRules.find(([pattern]) => pattern.test(prompt));
  return match?.[1] || 'Tell me what you are trying to accomplish, what you have tried so far, and what a useful next step would look like.';
}
