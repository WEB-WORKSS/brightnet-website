import { icon, ctaBand, morningCard, childCard, recapCard, noteCard, lessonPlanCard } from '../lib.mjs';

const step = (time, when, title, intro, bullets, visual) => `
<div class="flow-step reveal">
  <div class="flow-time">${time}<small>${when}</small></div>
  <div><h3>${title}</h3><p>${intro}</p><ul>${bullets.map((b) => `<li>${b}</li>`).join('')}</ul></div>
  <div class="flow-visual">${visual}</div>
</div>`;

export default (c) => ({
  path: '/how-it-works/',
  title: 'How it works: a day with Brightnet',
  crumb: 'How it works',
  description: `A sample day with ${c.name}: the parent sets the topic at 7:15 am, the child does a 12-minute lesson at 4:30 pm, and the parent reads the recap and adds a note at 6:45 pm.`,
  body: `
<section class="page-hero">
  <span class="blob b1" aria-hidden="true"></span>
  <div class="container">
    <span class="label">How it works</span>
    <h1>A day with ${c.name}.</h1>
    <p class="lede">One example day for a parent and a 5-year-old. This is a sample scenario, not a real family.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/demo/">Play this day in the demo ${icon('arrow')}</a></div>
  </div>
</section>

<section class="section-tight" style="padding-top:0">
  <div class="container flow">
    ${step('7:15 am', 'Parent · morning', 'Set the topic', 'Mum photographs the workbook page: “Letters b and d”.', [
      `${c.name} replies: “Today: telling b and d apart, with 6 practice words. 12 minutes.”`,
      'She taps Approve. The lesson unlocks for the afternoon.',
      'The workbook photo is used only to read the topic, then deleted.'
    ], morningCard())}
    ${step('7:16 am', 'Automatic', 'The lesson is built', 'The Lesson Builder turns the topic into a 12-minute lesson for a 5-year-old.', [
      'A short spoken explanation with pictures.',
      'Tracing, picture sorting and a handful of quiz items.',
      'Everything generated passes a safety filter first.'
    ], lessonPlanCard())}
    ${step('4:30 pm', 'Child · afternoon', 'The child starts the lesson', 'At home with a minder or older sibling, the child taps their picture to open Child Mode.', [
      'The tutor explains the “bat and ball” trick for b and the “drum and stick” trick for d.',
      'Big buttons, no typing, no chat, no links.'
    ], childCard(1, 'd'))}
    ${step('4:35 pm', 'Child · afternoon', 'The lesson adapts', 'The child traces both letters, sorts pictures (ball, dog, bed, duck) and says each word aloud.', [
      'They mix up b and d twice, so the tutor repeats that part with new pictures.',
      'The session ends at 12 minutes, the limit Mum set.'
    ], childCard(2, 'b'))}
    ${step('6:45 pm', 'Parent · evening', 'Read the recap', '“Practised b and d. 9 of 12 right. Still mixes them up at the start of words (bed, dog).”', [
      'Suggested activity: draw a bat and a drum together and say “b-bat, d-drum”.',
      'No grades, no labels. Just what happened in the session.'
    ], recapCard())}
    ${step('6:55 pm', 'Parent · evening', 'Add to it', 'Mum spends 5 minutes on the suggested activity, then adds a note.', [
      '“Tomorrow, revise b and d, then start p.”',
      'The note goes into tomorrow\'s lesson plan, which she confirms in the morning.'
    ], noteCard())}
  </div>
</section>

<section class="section section-sun">
  <div class="container center narrow">
    <h2>The parent's job shrinks from teaching the topic to checking, encouraging and adding one or two things.</h2>
    <p class="lede" style="margin:0 auto">${c.name} does the first teaching so your limited evening time goes where it matters most.</p>
  </div>
</section>

${ctaBand()}
`
});
