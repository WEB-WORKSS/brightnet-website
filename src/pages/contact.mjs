import { esc } from '../lib.mjs';

export default (c) => ({
  path: '/contact/',
  title: 'Request early access',
  crumb: 'Contact',
  description: `Request early access to ${c.name} for your family, or ask about a school or after-school centre pilot in Lagos or Abuja.`,
  body: `
<section class="page-hero">
  <span class="blob b1" aria-hidden="true"></span>
  <div class="container">
    <span class="label">Contact</span>
    <h1>Request early access.</h1>
    <p class="lede">Tell us a little about your family or school. Please don't include your child's full name or any details about them here; we'll only ask for what we need, with your consent, if you join the pilot.</p>
  </div>
</section>

<section class="section-tight" style="padding-top:0">
  <div class="container contact-grid">
    <form class="card" id="contact-form" novalidate data-email="${esc(c.email)}" data-endpoint="${esc(c.formEndpoint)}" aria-describedby="form-intro">
      <p id="form-intro" class="small muted" style="margin-bottom:22px">Fields marked * are required. We use your details only to reply to you. See our <a href="/privacy/">Privacy Policy</a>.</p>
      <div class="form-grid">
        <div class="field"><label for="f-name">Your name *</label><input id="f-name" name="name" autocomplete="name" required data-err="Please enter your name."><span class="err" id="f-name-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-email">Email *</label><input id="f-email" name="email" type="email" autocomplete="email" required data-err="Please enter a valid email address."><span class="err" id="f-email-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-company">City *</label><input id="f-company" name="company" required data-err="Please enter your city." placeholder="e.g. Lagos or Abuja"><span class="err" id="f-company-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-role">School or centre name <span class="hint">(if applicable)</span></label><input id="f-role" name="role" autocomplete="organization"></div>
        <div class="field"><label for="f-segment">I am a</label>
          <select id="f-segment" name="segment"><option value="">Choose one</option><option>Parent or guardian</option><option>Private nursery or primary school</option><option>After-school centre or creche</option><option>Teacher</option><option>Investor or partner</option><option>Other</option></select></div>
        <div class="field"><label for="f-plan">Interested in</label>
          <select id="f-plan" name="plan"><option value="family">Family plan (proposed)</option><option value="family-plus">Family Plus plan (proposed)</option><option value="schools">Schools</option><option value="other">Something else</option></select></div>
        <div class="field"><label for="f-sites">Number of children aged 3 to 7 <span class="hint">(or pupils, for schools)</span></label><input id="f-sites" name="sites" inputmode="numeric"></div>
        <div class="field full"><label for="f-message">Anything you'd like us to know? <span class="hint">Optional, e.g. what you'd like help with</span></label><textarea id="f-message" name="message"></textarea></div>
        <div class="hp" aria-hidden="true"><label for="f-hp">Leave this empty</label><input id="f-hp" name="company_website" tabindex="-1" autocomplete="off"></div>
        <div class="field full"><label class="check"><input type="checkbox" id="f-consent" name="consent" value="yes" required data-err="Please agree so we can reply to you."><span>I agree that ${esc(c.name)} may use these details to reply to my request, as described in the <a href="/privacy/">Privacy Policy</a>. *</span></label><span class="err" id="f-consent-err" aria-live="polite"></span></div>
      </div>
      <div class="btn-row mt-2"><button class="btn btn-primary" type="submit">Send request</button></div>
      <div class="form-status" id="form-status" role="status" tabindex="-1"></div>
    </form>
    <aside>
      <div class="card">
        <h2 style="font-size:1.35rem">Email us directly</h2>
        <p><a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.companyLinkedin ? `<p class="small muted" style="margin-top:10px">Company page: <a class="text-link" href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} on LinkedIn</a></p>` : ''}
        ${c.address ? `<p class="muted">${esc(c.address)}</p>` : ''}
        <hr class="rule" style="margin:20px 0">
        <h3 style="font-size:1.08rem">What happens next</h3>
        <ol style="padding-left:1.2em;color:var(--ink-2);margin:0">
          <li style="margin-bottom:8px">We reply by email.</li>
          <li style="margin-bottom:8px">When the pilot opens, we invite you and explain exactly what data we use.</li>
          <li>You give consent as the parent before your child uses ${esc(c.name)}.</li>
        </ol>
      </div>
      <div class="card mt-2"><h3 style="font-size:1.08rem">Not ready to talk?</h3><p class="muted">Play a sample day first.</p><a class="arrow-link" href="/demo/">Explore the live demo</a></div>
    </aside>
  </div>
</section>
`
});
