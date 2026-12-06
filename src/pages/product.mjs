import { icon, badge, phase, ctaBand, plannerCard, lessonPlanCard, childCard, recapCard, noteCard, morningCard } from '../lib.mjs';

const feature = ({ id, status = 'dev', ph, title, does, users, benefit, visual }) => `
<article class="feature" id="${id}">
  <div class="f-copy">
    <div class="f-meta">${badge(status)}${ph ? phase(ph) : ''}</div>
    <h3>${title}</h3>
    ${does}
    <p class="small muted"><b>Used by:</b> ${users}</p>
    <div class="benefit"><b>What it changes:</b> ${benefit}</div>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

const controlsCard = (c) => `<div class="dcard" role="img" aria-label="Sample parent settings: daily time limit 12 minutes, lesson history, delete child data.">
  <div class="dcard-top"><span class="phase ph-evening">${icon('shield')}Parent settings</span><span class="tag">Sample</span></div>
  <p class="t">Zee, age 5</p>
  <ul class="recap-list"><li>Daily time limit: <b>12 minutes</b></li><li>Lesson history: every lesson and recap</li><li>Stored: nickname, age band, lesson progress</li></ul>
  <div class="act"><span class="fake-btn alt">${icon('timer')}Change limit</span><span class="fake-btn alt">${icon('trash')}Delete Zee's data</span></div>
</div>`;

export default (c) => ({
  path: '/product/',
  title: 'Product: Topic Planner, Lesson Builder, Child Mode and Evening Recap',
  crumb: 'Product',
  description: `Every part of ${c.name}: set a topic or photograph a workbook page, get an age-right 10 to 15 minute lesson, a voice-led Child Mode with big buttons, and a 5-minute evening recap.`,
  body: `
<section class="page-hero">
  <span class="blob b1" aria-hidden="true"></span>
  <div class="container">
    <span class="label">Product</span>
    <h1>Four parts, one daily loop.</h1>
    <p class="lede">${c.name} has a parent app and a Child Mode on the same phone or tablet. The parent sets the topic and reads the recap; the tutor does the first teaching in between.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/contact/">Request early access ${icon('arrow')}</a><a class="btn btn-line" href="/demo/">Explore the live demo</a></div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Brightnet modules and their stage</caption>
        <thead><tr><th scope="col">Module</th><th scope="col">What it does</th><th scope="col">Who uses it</th><th scope="col">Stage</th></tr></thead>
        <tbody>
          <tr><th scope="row"><a href="#topic-planner">Topic Planner</a></th><td>The parent types a topic, picks one from a ready list, or photographs a workbook page. ${c.name} confirms what it will teach before the lesson unlocks.</td><td>Parent</td><td>${badge('dev')}</td></tr>
          <tr><th scope="row"><a href="#lesson-builder">Lesson Builder</a></th><td>Turns the topic into a 10 to 15 minute lesson for the child's age: a spoken explanation, pictures, tracing, matching and 5 to 8 quiz items.</td><td>Automatic, approved by the parent</td><td>${badge('dev')}</td></tr>
          <tr><th scope="row"><a href="#child-mode">Child Mode</a></th><td>Voice-led lesson screen with big buttons and no text input. Repeats items the child misses, moves on from what they've mastered, and ends at the parent's time limit.</td><td>Child, aged 3 to 7</td><td>${badge('dev')}</td></tr>
          <tr><th scope="row"><a href="#evening-recap">Evening Recap</a></th><td>Topic, items right and wrong, letters or numbers to revisit, and 1 or 2 activities to do together. The parent can add a note for tomorrow.</td><td>Parent</td><td>${badge('dev')}</td></tr>
          <tr><th scope="row"><a href="/demo/">Interactive demo</a></th><td>The whole daily loop in your browser, on four sample lessons.</td><td>Anyone evaluating ${c.name}</td><td>${badge('now')}</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section">
  <div class="container features">
    ${feature({ id: 'topic-planner', ph: 'morning', title: 'Topic Planner', users: 'Parents, or a teacher for a whole class',
      does: `<p>Each morning, the parent sets the day's topic in one of three ways: type it (“letters b and d”), pick from a ready list for the child's age, or photograph a page from the school workbook.</p><p>${c.name} replies with exactly what it will teach and how long it will take, for example “Today: telling b and d apart, with 6 practice words. 12 minutes.” Nothing unlocks until the parent approves.</p>`,
      benefit: 'Lessons follow what the school is teaching this week, not an app\'s fixed path.', visual: plannerCard() })}
    ${feature({ id: 'lesson-builder', ph: 'morning', title: 'Lesson Builder', users: 'Runs automatically; the parent approves the plan',
      does: `<p>The topic becomes a 10 to 15 minute lesson pitched at the child's age: a short spoken explanation, pictures, tracing, matching and 5 to 8 quiz items.</p><p>Lessons are built from pre-checked templates, and everything generated passes a safety filter before the child sees it.</p>`,
      benefit: 'A complete, age-right lesson without the parent having to prepare one.', visual: lessonPlanCard() })}
    ${feature({ id: 'child-mode', ph: 'afternoon', title: 'Child Mode', users: 'Children aged 3 to 7, with a minder or older sibling nearby',
      does: `<p>The child taps their picture to open a voice-led lesson screen with big buttons and no text input. They trace, sort pictures and say words aloud.</p><p>Items the child misses come back with new pictures; items they've mastered are left behind. The session ends at the parent's time limit. There is no free chat, no web links, no ads and no purchases.</p>`,
      benefit: 'The first teaching happens in the afternoon, at the child\'s pace.', visual: childCard(0, 'b') })}
    ${feature({ id: 'evening-recap', ph: 'evening', title: 'Evening Recap', users: 'Parents',
      does: `<p>A five-minute read: the topic, items right and wrong, letters or numbers to revisit, and one or two activities to do together.</p><p>The recap reports what happened in the session. It doesn't grade or label the child.</p>`,
      benefit: 'Evening time goes on checking and encouraging, not starting from zero.', visual: recapCard() })}
    ${feature({ id: 'notes', ph: 'evening', title: 'Notes that shape tomorrow', users: 'Parents',
      does: `<p>After the recap, the parent can add a note such as “Tomorrow, revise b and d, then start p.” It goes into the next lesson plan, which the parent confirms in the morning.</p>`,
      benefit: 'The parent stays the teacher in charge, day after day.', visual: noteCard() })}
    ${feature({ id: 'controls', title: 'Parent controls', users: 'Parents',
      does: `<p>Parents set the daily time limit, can see every lesson and recap, and can delete the child's data at any time. Only a parent can create an account; the child never signs up.</p>`,
      benefit: 'Clear limits and full visibility over what your child does.', visual: controlsCard(c) })}
  </div>
</section>

${ctaBand('Try a sample lesson', 'Pick a topic, approve the plan, play the child\'s lesson, and read the recap, all in your browser on sample lessons.')}
`
});
