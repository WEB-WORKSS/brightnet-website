import { icon, esc, ctaBand, founderCards } from '../lib.mjs';
import { STATS } from './shared.mjs';

export default (c) => ({
  path: '/about/',
  title: 'About the company, mission and team',
  crumb: 'About',
  description: `${c.name} was founded in ${c.foundedYear} to build a parent-led AI tutor for children aged 3 to 7, starting with working parents in Lagos and Abuja.`,
  body: `
<section class="page-hero">
  <span class="blob b1" aria-hidden="true"></span>
  <div class="container">
    <span class="label">About</span>
    <h1>The parent stays the teacher in charge.</h1>
    <p class="lede">${c.name} does the first teaching so a parent's limited evening time goes on checking and adding, not starting from zero.</p>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="container split" style="align-items:start">
    <div>
      <h2>Why we started</h2>
      <p>Reports from UNICEF Nigeria and the World Bank put the share of Nigerian children aged 7 to 14 with foundational reading skills at only about 26 to 27% (<a class="text-link" href="${STATS[0].url}" rel="noopener" target="_blank">AllAfrica</a>). The gap starts in the first year of school.</p>
      <p>Working parents want to help, but they get home tired and unsure what was covered that day. Lesson teachers cost money and need someone home to let them in. Free apps follow their own path, not what the school is teaching this week.</p>
      <p class="mb-0">Short, regular practice can help young children: in one small randomised trial, preschoolers averaging 13 minutes a day on a learning app made significant pre-literacy gains (<a class="text-link" href="${STATS[2].url}" rel="noopener" target="_blank">Khan Academy</a>). ${c.name} puts that practice on the topic the parent chooses, and gives the parent the recap.</p>
    </div>
    <div class="card reveal">
      <span class="label">Mission</span>
      <p class="lede" style="font-size:1.18rem">Give every working parent a head start on each day's learning, without taking the parent out of it.</p>
      <hr class="rule" style="margin:20px 0">
      <dl class="dl-facts">
        <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
        <div><dt>First families</dt><dd>${esc(c.firstMarket)}</dd></div>
        <div><dt>Stage</dt><dd>Building initial product</dd></div>
        <div><dt>Company type</dt><dd>Privately held</dd></div>
        ${c.legalName ? `<div><dt>Legal entity</dt><dd>${esc(c.legalName)}${c.registrationCountry ? `, ${esc(c.registrationCountry)}` : ''}</dd></div>` : ''}
        ${c.address ? `<div><dt>Address</dt><dd>${esc(c.address)}</dd></div>` : ''}
        <div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
        ${c.companyLinkedin ? `<div><dt>Company page</dt><dd><a href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} on LinkedIn</a></dd></div>` : ''}
      </dl>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's next</span><h2>Where we are, and the first milestone.</h2><p class="lede">Our plan may change based on what the pilot teaches us.</p></div>
    <ol class="roadmap reveal">
      <li><span class="when">Now</span><h3>Build</h3><p>Product design, child-safety design, sample lessons and the in-browser demo.</p></li>
      <li><span class="when">Next</span><h3>Pilot</h3><p>A pilot with two private schools and about 50 families in Lagos and Abuja.</p></li>
      <li><span class="when">Before launch</span><h3>Advice</h3><p>Legal advice on data-protection registration and children's data, and confirmed naira pricing.</p></li>
      <li><span class="when">Then</span><h3>Open to families</h3><p>Family and Family Plus plans, and Schools for whole classes.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>The people building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? `${founderCards(c)}<p class="mt-2 muted">To reach the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>` : `<p class="lede">To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>${c.companyLinkedin ? `<p><a class="arrow-link" href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} company page on LinkedIn</a></p>` : ''}`}
  </div>
</section>

<section class="section section-sun">
  <div class="container">
    <div class="head"><span class="label">What we hold ourselves to</span><h2>Three promises.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('user')}</div><h3>Parents decide</h3><p>The parent picks every topic, sets the time limit and sees every lesson.</p></div>
      <div class="card reveal"><div class="ico c">${icon('shield')}</div><h3>Safety before features</h3><p>No chat, links, ads or purchases in Child Mode. Ever.</p></div>
      <div class="card reveal"><div class="ico l">${icon('heart')}</div><h3>No labels</h3><p>We report what happened in a session. We never label a child.</p></div>
    </div>
  </div>
</section>

${ctaBand('Work with us', 'We are looking for families, two private schools for our pilot, and early-years teachers who want to help shape the lessons.')}
`
});
