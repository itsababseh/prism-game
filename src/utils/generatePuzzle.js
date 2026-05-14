export async function generatePuzzle() {
  const schema = `{"core":"WORD","lenses":[{"theme":"string","words":["W1","W2","W3","W4"]},{"theme":"string","words":["W1","W2","W3","W4"]},{"theme":"string","words":["W1","W2","W3","W4"]}],"twinWord":null}`;
  const prompt = `Create a PRISM word puzzle. A "core" word has three completely different meanings ("lenses"), each with 4 related words. Rules: core must be 4-8 letters uppercase; 12 surrounding words must NOT include the core; words 4-14 letters uppercase; lenses must have no overlap; optionally set twinWord to one word fitting two lenses. Return ONLY valid JSON: ${schema}`;

  const resp = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': process.env.REACT_APP_ANTHROPIC_API_KEY || '',
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 512,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!resp.ok) throw new Error('API error');
  const data = await resp.json();
  const text = data.content?.[0]?.text || '';
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) throw new Error('No JSON in response');
  const puzzle = JSON.parse(match[0]);

  if (!puzzle.core || !Array.isArray(puzzle.lenses) || puzzle.lenses.length !== 3) throw new Error('Invalid shape');
  for (const lens of puzzle.lenses) {
    if (!lens.theme || !Array.isArray(lens.words) || lens.words.length !== 4) throw new Error('Bad lens');
  }
  puzzle.id = 'api-' + Date.now();
  puzzle.flavor = 'A fresh puzzle, just for you.';
  return puzzle;
}
