import { icon, ctaBand, yes, no } from '../lib.mjs';

export default (c) => ({
  path: '/pricing/',
  title: 'Pricing: proposed family and school plans',
  crumb: 'Pricing',
  description: `${c.name}'s proposed pricing: Family at $5 a month for one child, Family Plus at $9 a month for up to three children, and custom per-class pricing for schools. Not yet confirmed.`,
  body: `
<section class="page-hero">
  <span class="blob b1" aria-hidden="true"></span>
  <div class="container">
    <span class="label">Pricing</span>
    <h1>Less than a single lesson-teacher visit a month.</h1>
    <p class="lede">Parents pay a small monthly subscription. Private schools can add ${c.name} for whole classes.</p>
  </div>
</section>

<section class="section-tight" style="padding-top:0">
  <div class="container"><p class="notice">${icon('info')}<span><b>Proposed pricing, not yet confirmed.</b> Prices are in US dollars and exclude taxes. We expect to show naira prices for Nigerian families once local pricing is confirmed. ${c.name} is in development and not yet sold.</span></p></div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="plans">
      <div class="plan"><h3>Family</h3><p class="muted mb-0">One child.</p><div class="price"><b>$5</b><span>/ month</span></div><ul>
        <li>${icon('check')}1 child</li><li>${icon('check')}Daily lessons</li><li>${icon('check')}Evening recap</li></ul>
        <a class="btn btn-line" href="/contact/?plan=family">Ask about Family</a></div>
      <div class="plan featured"><span class="ribbon">Siblings</span><h3>Family Plus</h3><p class="muted mb-0">Up to three children.</p><div class="price"><b>$9</b><span>/ month</span></div><ul>
        <li>${icon('check')}Up to 3 children</li><li>${icon('check')}Daily lessons and evening recaps</li><li>${icon('check')}Workbook photo upload</li><li>${icon('check')}Weekly progress report</li></ul>
        <a class="btn btn-primary" href="/contact/?plan=family-plus">Ask about Family Plus</a></div>
      <div class="plan"><h3>Schools</h3><p class="muted mb-0">Nursery and primary classes.</p><div class="price"><b>Custom</b></div><ul>
        <li>${icon('check')}Per-class pricing</li><li>${icon('check')}Teacher topic planner</li><li>${icon('check')}Class recap</li></ul>
        <a class="btn btn-line" href="/contact/?plan=schools">Talk to us</a></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Compare plans</span><h2>What each plan includes.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Plan comparison</caption>
        <thead><tr><th scope="col">Feature</th><th scope="col">Family</th><th scope="col">Family Plus</th><th scope="col">Schools</th></tr></thead>
        <tbody>
          <tr><th scope="row">Price (proposed)</th><td>$5 / month</td><td>$9 / month</td><td>Custom, per class</td></tr>
          <tr><th scope="row">Children</th><td>1</td><td>Up to 3</td><td>Whole class</td></tr>
          <tr><th scope="row">Daily lessons</th><td>${yes()}</td><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Evening recap</th><td>${yes()}</td><td>${yes()}</td><td>${yes('For each parent')}</td></tr>
          <tr><th scope="row">Workbook photo upload</th><td>${no()}</td><td>${yes()}</td><td>Not specified</td></tr>
          <tr><th scope="row">Weekly progress report</th><td>${no()}</td><td>${yes()}</td><td>Not specified</td></tr>
          <tr><th scope="row">Teacher topic planner</th><td>${no()}</td><td>${no()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Class recap for the teacher</th><td>${no()}</td><td>${no()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Parent controls and data deletion</th><td>${yes()}</td><td>${yes()}</td><td>${yes()}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">All features are in development. "Not specified" means it hasn't been decided for that plan yet.</p>
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">Questions</span>
      <h2>Before you ask.</h2>
    </div>
    <div>
      <div class="card"><h3 style="font-size:1.12rem">Can we use it now?</h3><p class="muted">Not yet. We are planning a first pilot with two private schools and about 50 families. <a class="text-link" href="/contact/">Request early access</a>.</p></div>
      <div class="card mt-1"><h3 style="font-size:1.12rem">Are there ads or in-app purchases?</h3><p class="muted">No. Child Mode has no ads, no purchases and no links out.</p></div>
      <div class="card mt-1"><h3 style="font-size:1.12rem">Will prices be in naira?</h3><p class="muted mb-0">We expect to show naira prices for Nigerian families once local pricing is confirmed.</p></div>
    </div>
  </div>
</section>

${ctaBand()}
`
});
