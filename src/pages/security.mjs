import { icon, badge, ctaBand } from '../lib.mjs';
import { CONSENT } from './shared.mjs';

export default (c) => ({
  path: '/security/',
  title: 'Child safety and data protection',
  crumb: 'Child safety',
  description: `How ${c.name} is designed for young children: parent consent first, a bounded AI tutor with no chat, links, ads or purchases, minimal data, and full parent control.`,
  body: `
<section class="page-hero">
  <span class="blob b1" aria-hidden="true"></span>
  <div class="container">
    <span class="label">Child safety</span>
    <h1>Built for young children, from the first line.</h1>
    <p class="lede">${c.name} is for children aged 3 to 7, so safety rules are part of the product design, not an add-on.</p>
  </div>
</section>

<section class="section-tight" style="padding-top:0">
  <div class="container"><p class="notice">${icon('info')}<span><b>Where things stand.</b> ${c.name} is in development and processes no children's data yet. This website only collects what a parent or school sends through the contact form, and the demo keeps its sample lessons in your own browser. Everything below is a design commitment, not a certification. Before launch we will take legal advice on registration with the Nigeria Data Protection Commission and on children's data.</span></p></div>
</section>

<section class="section">
  <div class="container grid g-2">
    <div class="card reveal"><div class="ico">${icon('user')}</div><h3>Parent consent first</h3><p>${CONSENT.text} (<a class="text-link" href="${CONSENT.url}" rel="noopener" target="_blank">source</a>)</p><p>Only a parent can create an account. The child never signs up and has no login of their own.</p></div>
    <div class="card reveal"><div class="ico c">${icon('shield')}</div><h3>Bounded AI</h3><p>The tutor only teaches the topic the parent approved, using pre-checked lesson templates. All generated content passes a safety filter before the child sees it.</p><p>No free chat, no answers to open questions, no web links, no ads and no purchases.</p></div>
    <div class="card reveal"><div class="ico l">${icon('lock')}</div><h3>Minimal data</h3><p>We store only the child's first name or nickname, age band and lesson progress.</p><p>Spoken answers are processed to check pronunciation and then deleted, not kept.</p></div>
    <div class="card reveal"><div class="ico t">${icon('timer')}</div><h3>Parent control</h3><p>Parents set the daily time limit, can see every lesson and recap, and can delete the child's data at any time.</p></div>
    <div class="card reveal"><div class="ico">${icon('camera')}</div><h3>Picture uploads</h3><p>Workbook photos are used only to read the topic and are deleted once the lesson is built.</p></div>
    <div class="card reveal"><div class="ico c">${icon('heart')}</div><h3>No labels</h3><p>The tutor doesn't grade or label a child. Recaps report what happened in the session, not judgements about ability.</p></div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What we store</span><h2>Data, item by item.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Planned data handling</caption>
        <thead><tr><th scope="col">Data</th><th scope="col">Why</th><th scope="col">Kept?</th></tr></thead>
        <tbody>
          <tr><th scope="row">Parent name, email, phone</th><td>Account, consent and recaps</td><td>While the account is open</td></tr>
          <tr><th scope="row">Child's first name or nickname, age band</th><td>Pitching lessons at the right level</td><td>Until the parent deletes it</td></tr>
          <tr><th scope="row">Lesson plans, answers right and wrong, recaps</th><td>Pacing and the evening recap</td><td>Until the parent deletes it</td></tr>
          <tr><th scope="row">Child's spoken answers (audio)</th><td>Checking pronunciation</td><td>No: deleted after processing</td></tr>
          <tr><th scope="row">Workbook photos</th><td>Reading the topic</td><td>No: deleted once the lesson is built</td></tr>
          <tr><th scope="row">Child's photo, surname, location</th><td>Not needed</td><td>Not collected</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Planned for the pilot. Data is encrypted in transit and at rest, and is never sold or used for advertising.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Honest status</span><h2>What is and isn't built yet.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Status of components</caption>
        <thead><tr><th scope="col">Item</th><th scope="col">Status</th></tr></thead>
        <tbody>
          <tr><td>This website and its contact form</td><td>${badge('now', 'Live')}</td></tr>
          <tr><td>In-browser demo on sample lessons (no data leaves your browser)</td><td>${badge('now')}</td></tr>
          <tr><td>Topic Planner, Lesson Builder, Child Mode, Evening Recap</td><td>${badge('dev')}</td></tr>
          <tr><td>Parent consent flow, safety filter, data deletion</td><td>${badge('dev', 'Designed, in development')}</td></tr>
          <tr><td>Registration with the Nigeria Data Protection Commission</td><td>${badge('proposed', 'To be advised before launch')}</td></tr>
          <tr><td>Independent safety or privacy certification</td><td>${badge('proposed', 'None yet')}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Questions or a safety concern: <a href="mailto:${c.email}">${c.email}</a>.</p>
  </div>
</section>

${ctaBand()}
`
});
