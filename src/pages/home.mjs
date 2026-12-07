import { esc, icon, badge, phase, ctaBand, yes, no, part, morningCard, childCard, recapCard, founderCards } from '../lib.mjs';
import { STATS, SOURCE_NOTE } from './shared.mjs';

export default (c) => ({
  path: '/',
  title: `${c.name}: the parent picks the lesson, the AI teaches it, the parent gets the recap`,
  description: 'Brightnet is building a parent-led AI tutor for children aged 3 to 7. Set the topic in the morning, the child does a short voice-led lesson in the afternoon, and you read a 5-minute recap in the evening.',
  body: `
<section class="hero">
  <span class="blob b1" aria-hidden="true"></span><span class="blob b2" aria-hidden="true"></span>
  <div class="container hero-grid">
    <div>
      <span class="pill"><span class="dot" aria-hidden="true"></span>In development · first families wanted in Lagos and Abuja</span>
      <h1>You pick the lesson. <span class="mark">We teach it.</span> You get the recap.</h1>
      <p class="lede">${c.name} is a parent-led AI tutor for children aged 3 to 7. Set today's topic before work, your child does a 10 to 15 minute voice-led lesson in the afternoon, and you read a 5-minute recap in the evening, with one or two things to do together.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/">Request early access ${icon('arrow')}</a>
        <a class="btn btn-line" href="/demo/">${icon('play')} Explore the live demo</a>
      </div>
      <p class="hero-note">${c.name} is in development and not yet available. The cards on the right show a sample day. The demo runs in your browser on sample lessons.</p>
    </div>
    <div class="day reveal">${morningCard()}${childCard()}${recapCard()}</div>
  </div>
</section>

<section class="strip" aria-label="Who Brightnet is for">
  <div class="container strip-inner">
    <span class="strip-label">Built for</span>
    <span class="chipx">${icon('users')}Working parents</span>
    <span class="chipx">${icon('child')}Children aged 3 to 7</span>
    <span class="chipx">${icon('school')}Private nursery &amp; primary schools</span>
    <span class="chipx">${icon('home')}After-school centres &amp; creches</span>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="hls reveal">
      <div class="hl"><b>Your topic, not ours</b><p>Type it, pick it, or photograph this week's workbook page.</p></div>
      <div class="hl"><b>10 to 15 minutes</b><p>Voice-led, with pictures, tracing and small quizzes. Ends at your time limit.</p></div>
      <div class="hl"><b>A 5-minute recap</b><p>What was taught, what went well, what to revisit, and what to do together.</p></div>
      <div class="hl"><b>Safe by design</b><p>Only your approved topic. No free chat, links, ads or purchases.</p></div>
    </div>
  </div>
</section>

<section class="section" id="problem">
  <div class="container">
    <div class="head">
      <span class="label">The problem</span>
      <h2>Children fall behind early. Evenings are short.</h2>
      <p class="lede">Many Nigerian children fall behind on reading and numbers in the first years of school, and working parents get home with little time and energy to teach the day's topic from scratch.</p>
    </div>
    <div class="facts-grid reveal">
      ${STATS.map((s) => `<div class="fact"><b>${s.figure}</b><p>${s.text}</p><span class="src">Source: <a href="${s.url}" rel="noopener" target="_blank">${s.source}</a></span></div>`).join('')}
    </div>
    <p class="src-note">${SOURCE_NOTE}</p>

    <div class="split mt-4" style="align-items:start">
      <div>
        <h3>Why today's options fall short</h3>
        <p>Lesson teachers cost money and need someone at home to let them in. Free learning apps follow their own fixed path, not what the school is teaching this week.</p>
        <p class="mb-0">So parents get home tired, unsure what was covered, and end up teaching the topic from scratch late in the evening, or not at all.</p>
      </div>
      <div class="ba reveal" style="grid-template-columns:1fr">
        <div class="b"><h3>Most evenings today</h3><ul>
          <li>${icon('x')}<span>Not sure what the school covered this week.</span></li>
          <li>${icon('x')}<span>Starting the topic from zero at 8 pm.</span></li>
          <li>${icon('x')}<span>Apps that teach something else entirely.</span></li></ul></div>
        <div class="a"><h3>With ${c.name}</h3><ul>
          <li>${icon('check')}<span>You choose the topic in the morning, from the workbook if you like.</span></li>
          <li>${icon('check')}<span>The first teaching happens in the afternoon.</span></li>
          <li>${icon('check')}<span>Your evening goes on checking, encouraging and adding one or two things.</span></li></ul></div>
      </div>
    </div>
  </div>
</section>

<section class="section section-white" id="loop">
  <div class="container">
    <div class="head center"><span class="label">The daily loop</span><h2>Three moments a day. You stay the teacher in charge.</h2></div>
    <div class="loop">
      <div class="stage s1 reveal">${phase('morning')}<h3>Set today's topic</h3><p>“Letters b and d”, “counting to 20”, or a photo of a workbook page. ${c.name} tells you what it will teach and for how long, and you approve it.</p></div>
      <div class="stage s2 reveal">${phase('afternoon')}<h3>A short voice-led lesson</h3><p>10 to 15 minutes with pictures, letter tracing and small quizzes. It repeats what your child misses and ends at your time limit.</p></div>
      <div class="stage s3 reveal">${phase('evening')}<h3>Read the recap</h3><p>What was taught, what went well, where they struggled, and 1 or 2 things to do together. Add a note to shape tomorrow.</p></div>
    </div>
    <p class="center mt-3"><a class="arrow-link" href="/how-it-works/">Follow a sample day, hour by hour</a></p>
  </div>
</section>

<section class="section" id="product">
  <div class="container">
    <div class="head"><span class="label">The product</span><h2>A parent app and a Child Mode, on the same phone or tablet.</h2><p class="lede">Four parts run the daily loop. All four are in development.</p></div>
    <div class="grid g-4">
      <a class="card card-link reveal" href="/product/#topic-planner"><div class="ico">${icon('book')}</div>${badge('dev')}<h3 class="mt-1">Topic Planner</h3><p>Type a topic, pick from a ready list, or photograph a workbook page. ${c.name} confirms the plan before the lesson unlocks.</p><span class="arrow-link">Topic Planner</span></a>
      <a class="card card-link reveal" href="/product/#lesson-builder"><div class="ico c">${icon('spark')}</div>${badge('dev')}<h3 class="mt-1">Lesson Builder</h3><p>Turns the topic into a lesson for your child's age: explanation, pictures, tracing, matching and 5 to 8 quiz items.</p><span class="arrow-link">Lesson Builder</span></a>
      <a class="card card-link reveal" href="/product/#child-mode"><div class="ico l">${icon('child')}</div>${badge('dev')}<h3 class="mt-1">Child Mode</h3><p>Big buttons, no typing. Repeats what's missed, moves on from what's mastered, stops at your time limit.</p><span class="arrow-link">Child Mode</span></a>
      <a class="card card-link reveal" href="/product/#evening-recap"><div class="ico t">${icon('moon')}</div>${badge('dev')}<h3 class="mt-1">Evening Recap</h3><p>Topic, items right and wrong, what to revisit, and 1 or 2 activities. Add a note for tomorrow.</p><span class="arrow-link">Evening Recap</span></a>
    </div>
  </div>
</section>

<section class="section section-sun" id="ai">
  <div class="container ai-grid">
    <div>
      <span class="label">How the AI is used</span>
      <h2>It teaches your topic. Nothing else.</h2>
      <p class="lede">The AI has a few narrow jobs. Everything it does stays inside the lesson you approved.</p>
      <div class="dd mt-2">
        <div class="card"><h3>${icon('check')} What it does</h3><ul><li>Turns your topic into age-right lesson content.</li><li>Listens to your child's spoken answers.</li><li>Adjusts the pace: repeats misses, moves on from what's mastered.</li><li>Writes the evening recap.</li></ul></div>
        <div class="card"><h3>${icon('x')} What it never does</h3><ul><li>Chat freely with your child or answer open questions.</li><li>Teach anything outside your topic.</li><li>Grade or label your child. The recap reports what happened in the session, not judgements about ability.</li></ul></div>
      </div>
      <p class="mt-2"><a class="arrow-link" href="/demo/">Try a sample lesson</a></p>
    </div>
    <div class="reveal" style="display:grid;gap:14px">${recapCard()}<p class="mock-caption">Sample recap from an example day. Not live AI output.</p></div>
  </div>
</section>

<section class="section" id="safety">
  <div class="container">
    <div class="head"><span class="label">Child safety</span><h2>Built for young children from the first line.</h2><p class="lede">Safety rules are part of the product design, not an add-on. These are design commitments, not certifications.</p></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('user')}</div><h3>Parent consent first</h3><p>Only a parent can create an account. The child never signs up.</p></div>
      <div class="card reveal"><div class="ico c">${icon('shield')}</div><h3>Bounded AI</h3><p>Only the approved topic, pre-checked lesson templates and a safety filter on everything generated.</p></div>
      <div class="card reveal"><div class="ico l">${icon('noads')}</div><h3>No chat, links, ads or purchases</h3><p>Child Mode has nowhere else to go.</p></div>
      <div class="card reveal"><div class="ico t">${icon('lock')}</div><h3>Minimal data</h3><p>First name or nickname, age band and lesson progress. Spoken answers are checked, then deleted.</p></div>
      <div class="card reveal"><div class="ico">${icon('timer')}</div><h3>Parent control</h3><p>You set the daily time limit, can see every lesson, and can delete your child's data at any time.</p></div>
      <div class="card reveal"><div class="ico c">${icon('camera')}</div><h3>Photos deleted</h3><p>Workbook photos are used only to read the topic and are deleted once the lesson is built.</p></div>
    </div>
    <p class="mt-3"><a class="arrow-link" href="/security/">Read the child-safety details</a></p>
  </div>
</section>

<section class="section section-white" id="compare">
  <div class="container">
    <div class="head"><span class="label">Compared with today</span><h2>How the first teaching gets done.</h2></div>
    <div class="table-wrap reveal">
      <table>
        <caption class="sr-only">How Brightnet compares with current options</caption>
        <thead><tr><th scope="col">What you need</th><th scope="col">Lesson teacher at home</th><th scope="col">Free learning apps</th><th scope="col">Parent alone, after work</th><th scope="col" class="col-us">${c.name}</th></tr></thead>
        <tbody>
          <tr><th scope="row">Teaches this week's school topic</th><td>${yes()}</td><td>${no('Own fixed path')}</td><td>${yes()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Happens while you're at work</th><td>${part('Needs someone home')}</td><td>${yes()}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Adapts to what your child misses</th><td>${yes()}</td><td>${part('Varies')}</td><td>${yes()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Tells you what happened</th><td>${part('If you ask')}</td><td>${part('Varies')}</td><td>-</td><td class="col-us">${yes('5-minute recap')}</td></tr>
          <tr><th scope="row">You set the topic and time limit</th><td>${part('Partly')}</td><td>${no()}</td><td>${yes()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Low monthly cost</th><td>${no()}</td><td>${yes('Free')}</td><td>${yes('Free')}</td><td class="col-us">${yes('From $5 (proposed)')}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">${c.name} is in development. The comparison is with ways of doing it, not named products.</p>
  </div>
</section>

<section class="section" id="who">
  <div class="container">
    <div class="head"><span class="label">Who it's for</span><h2>Families first, with schools as a second door.</h2></div>
    <div class="grid g-3">
      <a class="card card-link reveal" href="/solutions/#parents"><div class="ico">${icon('users')}</div><h3>Working parents</h3><p>Both parents work long hours; the child is home with a minder or older sibling after school.</p><span class="arrow-link">For parents</span></a>
      <a class="card card-link reveal" href="/solutions/#schools"><div class="ico c">${icon('school')}</div><h3>Private nursery &amp; primary schools</h3><p>A teacher sets the week's topics for a class, and parents get the same evening recaps.</p><span class="arrow-link">For schools</span></a>
      <a class="card card-link reveal" href="/solutions/#centres"><div class="ico l">${icon('tablet')}</div><h3>After-school centres &amp; creches</h3><p>Staff run sessions for several children on shared tablets.</p><span class="arrow-link">For centres</span></a>
    </div>
  </div>
</section>

<section class="section section-white" id="architecture">
  <div class="container split">
    <div>
      <span class="label">Technology</span>
      <h2>Designed to run on AWS.</h2>
      <p class="lede">Our proposed architecture uses Amazon Bedrock to build lessons and write recaps, with Amazon Bedrock Guardrails as the safety filter, Amazon Polly for the tutor's voice and Amazon Transcribe to check spoken answers, which are then deleted.</p>
      <p class="muted">These services are proposed and not yet deployed.</p>
      <a class="arrow-link" href="/technology/">See the full architecture</a>
    </div>
    <div class="grid g-2 reveal">
      ${[['spark', 'Amazon Bedrock', 'Lesson content and recaps'], ['shield', 'Bedrock Guardrails', 'Safety filter on generated content'], ['speaker', 'Amazon Polly', 'The tutor\'s voice'], ['mic', 'Amazon Transcribe', 'Checks spoken answers, then deleted'], ['database', 'DynamoDB + S3', 'Progress; photos auto-deleted'], ['lock', 'Amazon Cognito', 'Parent-only sign-in']].map(([i, t, d]) => `<div class="card" style="padding:18px"><div class="ico" style="margin-bottom:12px">${icon(i)}</div><h4 style="margin-bottom:4px">${t}</h4><p class="small muted">${d}</p>${badge('proposed')}</div>`).join('')}
    </div>
  </div>
</section>

<section class="section" id="pricing">
  <div class="container">
    <div class="head center"><span class="label">Pricing</span><h2>A small monthly subscription.</h2><p class="lede">Proposed prices in USD, excluding taxes. Not yet confirmed; local naira pricing to follow.</p></div>
    <div class="plans">
      <div class="plan reveal"><h3>Family</h3><p class="muted mb-0">One child.</p><div class="price"><b>$5</b><span>/ month</span></div>${badge('proposed')}<ul><li>${icon('check')}1 child</li><li>${icon('check')}Daily lessons</li><li>${icon('check')}Evening recap</li></ul><a class="btn btn-line" href="/contact/?plan=family">Ask about Family</a></div>
      <div class="plan featured reveal"><span class="ribbon">Siblings</span><h3>Family Plus</h3><p class="muted mb-0">Up to three children.</p><div class="price"><b>$9</b><span>/ month</span></div>${badge('proposed')}<ul><li>${icon('check')}Up to 3 children</li><li>${icon('check')}Workbook photo upload</li><li>${icon('check')}Weekly progress report</li></ul><a class="btn btn-primary" href="/contact/?plan=family-plus">Ask about Family Plus</a></div>
      <div class="plan reveal"><h3>Schools</h3><p class="muted mb-0">Whole classes.</p><div class="price"><b>Custom</b></div>${badge('proposed')}<ul><li>${icon('check')}Per-class pricing</li><li>${icon('check')}Teacher topic planner</li><li>${icon('check')}Class recap</li></ul><a class="btn btn-line" href="/contact/?plan=schools">Talk to us</a></div>
    </div>
    <p class="center mt-2"><a class="arrow-link" href="/pricing/">Compare plans</a></p>
  </div>
</section>

<section class="section section-lilac" id="company">
  <div class="container split">
    <div>
      <span class="label">Company</span>
      <h2>Starting with families in Lagos and Abuja.</h2>
      <p class="lede">${c.name} was founded in ${c.foundedYear} to give working parents a head start on each day's learning. We are building our first version and planning a pilot with two private schools and about 50 families.</p>
      <div class="btn-row"><a class="btn btn-line" href="/about/">About ${c.name}</a><a class="arrow-link" href="/about/#team">Meet the team</a></div>
    </div>
    <dl class="dl-facts reveal">
      <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
      <div><dt>First families</dt><dd>${c.firstMarket}</dd></div>
      <div><dt>Stage</dt><dd>Building initial product</dd></div>
      <div><dt>Ages</dt><dd>3 to 7</dd></div>
      ${c.founders.length ? `<div><dt>${c.founders[0].title}</dt><dd>${c.founders[0].name}</dd></div>` : ''}
      <div><dt>Contact</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      ${c.companyLinkedin ? `<div><dt>Company page</dt><dd><a href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} on LinkedIn</a></dd></div>` : ''}
    </dl>
  </div>
</section>

${c.founders.length ? `<section class="section" id="team"><div class="container split"><div><span class="label">Team</span><h2>Who is building ${c.name}.</h2><p class="lede">${c.name} is led by ${c.founders.map((f) => `${f.name}, ${f.title}`).join(', and ')}.</p><div class="btn-row"><a class="btn btn-line" href="/about/#team">Meet the team</a></div></div><div class="reveal">${founderCards(c)}</div></div></section>` : ''}

${ctaBand()}
`
});
