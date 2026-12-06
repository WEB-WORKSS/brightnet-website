// Brightnet demo lessons. SAMPLE DATA ONLY.
// Four hand-written sample lesson templates. In the demo nothing is generated
// by AI: lessons, pacing and recaps come from these templates and simple rules
// in the browser. Shared by the demo (/demo) and the build (product visuals).

export const CHILD = { name: 'Zee', age: 5, note: 'Fictional sample child' };

export const TIME_LIMITS = [10, 12, 15];
export const INTRO_MINUTES = 2; // explanation before practice
export const ITEM_MINUTES = 1;  // simulated minutes per practice item

export const TOPICS = {
  bd: {
    title: 'Letters b and d', area: 'Letters', ages: '4–6',
    plan: 'Telling b and d apart, with 6 practice words',
    explain: [
      { pic: '🏏⚾', text: 'b is a bat and a ball. The bat stands up first, then the ball.' },
      { pic: '🥁🥢', text: 'd is a drum and a stick. The drum comes first, then the stick.' }
    ],
    kind: 'choice', options: ['b', 'd'],
    prompt: (it) => `Does “${it.word}” start with b or d?`,
    items: [
      { word: 'ball', pic: '🏐', ans: 'b' }, { word: 'dog', pic: '🐕', ans: 'd' }, { word: 'bed', pic: '🛏️', ans: 'b' },
      { word: 'duck', pic: '🦆', ans: 'd' }, { word: 'bat', pic: '🏏', ans: 'b' }, { word: 'drum', pic: '🥁', ans: 'd' }
    ],
    spares: { b: [{ word: 'bus', pic: '🚌' }, { word: 'banana', pic: '🍌' }, { word: 'bee', pic: '🐝' }], d: [{ word: 'door', pic: '🚪' }, { word: 'dinosaur', pic: '🦕' }, { word: 'deer', pic: '🦌' }] },
    activities: ['Draw a bat and a drum side by side and say “b-bat, d-drum” together.', 'Find three things at home that start with b and three that start with d.'],
    next: 'Revise b and d, then start p'
  },
  count: {
    title: 'Counting to 20', area: 'Numbers', ages: '4–7',
    plan: 'Counting groups of objects up to 20, with 6 practice groups',
    explain: [
      { pic: '👆⭐', text: 'Touch each thing once as you count it. Don\'t skip any, and don\'t count any twice.' },
      { pic: '🔟➕', text: 'After 10 come 11, 12, 13… all the way to 20.' }
    ],
    kind: 'count',
    prompt: () => 'How many can you count?',
    items: [{ n: 7, pic: '🍊' }, { n: 12, pic: '⭐' }, { n: 9, pic: '🍎' }, { n: 15, pic: '🐟' }, { n: 11, pic: '🌸' }, { n: 18, pic: '⭐' }],
    spares: { any: [{ n: 13, pic: '🍊' }, { n: 16, pic: '🍎' }, { n: 14, pic: '🌸' }] },
    activities: ['Count the stairs together, out loud, every time you go up today.', 'Lay out 15 spoons or bottle caps and count them, touching each one.'],
    next: 'Revise counting 11 to 20, then start counting back from 10'
  },
  sh: {
    title: 'The “sh” sound', area: 'Phonics', ages: '5–7',
    plan: 'Hearing the “sh” sound at the start and end of words, with 6 practice words',
    explain: [
      { pic: '🤫', text: '“sh” is the quiet sound, like when we ask someone to be quiet: shhh.' },
      { pic: '🚢🐟', text: 'You can hear it at the start of “ship” and at the end of “fish”.' }
    ],
    kind: 'choice', options: ['Yes', 'No'],
    prompt: (it) => `Can you hear “sh” in “${it.word}”?`,
    items: [
      { word: 'ship', pic: '🚢', ans: 'Yes' }, { word: 'sun', pic: '☀️', ans: 'No' }, { word: 'shoe', pic: '👟', ans: 'Yes' },
      { word: 'fish', pic: '🐟', ans: 'Yes' }, { word: 'sock', pic: '🧦', ans: 'No' }, { word: 'shell', pic: '🐚', ans: 'Yes' }
    ],
    spares: { Yes: [{ word: 'sheep', pic: '🐑' }, { word: 'brush', pic: '🪥' }], No: [{ word: 'seal', pic: '🦭' }, { word: 'star', pic: '⭐' }] },
    activities: ['Play “I spy” with things that have “sh”: shoe, brush, fish…', 'Whisper “shhh” together and think of one more “sh” word each.'],
    next: 'Revise “sh”, then start “ch”'
  },
  shapes: {
    title: 'Circles, squares and triangles', area: 'Shapes', ages: '3–5',
    plan: 'Naming three shapes and spotting them in everyday things, with 6 practice items',
    explain: [
      { pic: '⚪', text: 'A circle is round all the way, with no corners.' },
      { pic: '🟥🔺', text: 'A square has 4 straight sides that are all the same. A triangle has 3 sides and 3 corners.' }
    ],
    kind: 'choice', options: ['Circle', 'Square', 'Triangle'],
    prompt: () => 'What shape is this?',
    items: [
      { word: 'circle', shape: 'circle', ans: 'Circle' }, { word: 'triangle', shape: 'triangle', ans: 'Triangle' }, { word: 'square', shape: 'square', ans: 'Square' },
      { word: 'clock', pic: '🕒', ans: 'Circle' }, { word: 'slice of pizza', pic: '🍕', ans: 'Triangle' }, { word: 'window', pic: '🪟', ans: 'Square' }
    ],
    spares: { Circle: [{ word: 'coin', pic: '🪙' }], Square: [{ word: 'square', shape: 'square' }], Triangle: [{ word: 'triangle', shape: 'triangle' }] },
    activities: ['Go on a shape hunt: find a circle, a square and a triangle in the kitchen.', 'Draw the three shapes together and colour each one a different colour.'],
    next: 'Revise triangles, then start rectangles'
  }
};

// The sample workbook page "reads" as this topic in the demo.
export const WORKBOOK_SAMPLE = { topic: 'bd', caption: 'Sample workbook page: “Letters b and d”' };

/** Very small keyword matcher for typed topics. Returns a topic key or null. */
export function matchTopic(text) {
  const t = (text || '').toLowerCase();
  if (/\bb\b.*\bd\b|\bd\b.*\bb\b|b and d|b & d/.test(t)) return 'bd';
  if (/count|number|20|twenty/.test(t)) return 'count';
  if (/\bsh\b|“sh”|"sh"/.test(t)) return 'sh';
  if (/shape|circle|square|triangle/.test(t)) return 'shapes';
  return null;
}

export function estimateMinutes(topicKey, limit) {
  const n = TOPICS[topicKey].items.length;
  return Math.min(limit, INTRO_MINUTES + n * ITEM_MINUTES + 2);
}

export function countOptions(n) {
  const opts = new Set([n]);
  const near = [n - 2, n + 1, n - 1, n + 2, n + 3];
  for (const x of near) { if (opts.size >= 3) break; if (x > 0 && x <= 20) opts.add(x); }
  return [...opts].sort((a, b) => a - b);
}

export const answerOf = (topic, it) => (topic.kind === 'count' ? String(it.n) : it.ans);
export const labelOf = (it) => (it.word ? it.word : `${it.n} ${it.pic}`);

/** Build an evening recap from a finished session. Reports what happened, never labels the child. */
export function recapFor(topicKey, session) {
  const t = TOPICS[topicKey];
  const missed = [...new Set(session.results.filter((r) => !r.ok).map((r) => r.label))];
  const right = session.results.filter((r) => r.ok).length;
  const total = session.results.length;
  return {
    topic: t.title,
    line: `Practised ${t.title.toLowerCase()}. ${right} of ${total} right in ${session.minutes} minutes.`,
    revisit: missed.length ? `Still mixed up: ${missed.join(', ')}.` : 'Every item was answered correctly by the end.',
    activities: t.activities,
    next: t.next,
    right, total, missed
  };
}

export function shapeSvg(shape, size = 120) {
  const s = size;
  if (shape === 'circle') return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="#6cc3f5" stroke="#2a1b3d" stroke-width="4"/></svg>`;
  if (shape === 'square') return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><rect x="12" y="12" width="76" height="76" fill="#ffc23c" stroke="#2a1b3d" stroke-width="4"/></svg>`;
  return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 10 92 88H8z" fill="#ff8a6b" stroke="#2a1b3d" stroke-width="4" stroke-linejoin="round"/></svg>`;
}
