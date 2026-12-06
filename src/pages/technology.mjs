import { icon, badge, ctaBand } from '../lib.mjs';

const LANES = [
  { k: 'Morning', c: '#fff0c4', s: '#8a5a00', steps: [['Parent app', 'topic or workbook photo', 1], ['API Gateway + Lambda', 'plan request'], ['Amazon Bedrock', 'reads topic, builds lesson'], ['Bedrock Guardrails', 'safety filter']] },
  { k: 'Afternoon', c: '#ffe1d8', s: '#a83a22', steps: [['Child Mode', 'big buttons, voice', 1], ['Amazon Polly', 'tutor\'s voice'], ['Amazon Transcribe', 'spoken answers'], ['AWS Lambda', 'pacing + progress']] },
  { k: 'Evening', c: '#ebe5ff', s: '#4a35a8', steps: [['EventBridge Scheduler', 'recap time'], ['AWS Lambda', 'session summary'], ['Amazon Bedrock', 'writes recap'], ['Parent app', 'recap + note', 1]] }
];

function archSvg() {
  const W = 170, H = 66, X = [130, 330, 530, 730];
  let s = `<svg viewBox="0 0 1000 470" role="img" aria-labelledby="ar-t ar-d"><title id="ar-t">Brightnet proposed AWS architecture across the daily loop</title><desc id="ar-d">${LANES.map((l) => `${l.k}: ${l.steps.map((x) => x[0]).join(' to ')}.`).join(' ')} Lesson plans and progress are stored in Amazon DynamoDB; workbook photos sit briefly in Amazon S3 and are deleted. Sign-in is parent-only through Amazon Cognito. Proposed, not deployed.</desc>
  <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2a1b3d"/></marker></defs>`;
  LANES.forEach((l, li) => {
    const y = 20 + li * 110;
    s += `<rect x="10" y="${y - 10}" width="980" height="${H + 20}" rx="20" fill="${l.c}"/><text x="28" y="${y + 38}" font-size="17" font-weight="600" fill="${l.s}" font-family="Fredoka, sans-serif">${l.k}</text>`;
    l.steps.forEach(([t, d, ext], i) => {
      s += `<rect x="${X[i]}" y="${y}" width="${W}" height="${H}" rx="14" fill="#fff" stroke="${ext ? '#b9adc6' : '#2a1b3d'}" stroke-width="1.6"${ext ? ' stroke-dasharray="5 4"' : ''}/><text x="${X[i] + 14}" y="${y + 28}" font-size="13.5" font-weight="700" fill="#2a1b3d">${t}</text><text x="${X[i] + 14}" y="${y + 48}" font-size="12" fill="#6e6280">${d}</text>`;
      if (i < 3) s += `<line x1="${X[i] + W + 3}" y1="${y + H / 2}" x2="${X[i + 1] - 5}" y2="${y + H / 2}" stroke="#2a1b3d" stroke-width="1.6" marker-end="url(#ah)"/>`;
    });
  });
  s += `<rect x="130" y="352" width="370" height="58" rx="14" fill="#2a1b3d"/><text x="146" y="377" font-size="13.5" font-weight="700" fill="#fff">Amazon DynamoDB</text><text x="146" y="397" font-size="12" fill="#ffc23c">parent accounts, child nickname + age band, plans, progress</text>
  <rect x="530" y="352" width="370" height="58" rx="14" fill="#fff" stroke="#2a1b3d" stroke-width="1.6"/><text x="546" y="377" font-size="13.5" font-weight="700" fill="#2a1b3d">Amazon S3 (lifecycle delete)</text><text x="546" y="397" font-size="12" fill="#6e6280">workbook photos, deleted once the lesson is built</text>
  <text x="130" y="440" font-size="12.5" fill="#6e6280">Across all stages: Amazon Cognito (parent-only sign-in), AWS KMS encryption, Amazon CloudWatch, AWS CloudTrail. Dashed boxes are the apps people use.</text>
  <text x="130" y="460" font-size="12.5" fill="#6e6280">Proposed architecture, not yet deployed.</text></svg>`;
  return s;
}

const SERVICES = [
  ['Amazon Cognito', 'Parent-only sign-in. Children have a profile under the parent, never their own login.'],
  ['Amazon API Gateway + AWS Lambda', 'Topic planning, lesson building, session logging, pacing and recap jobs.'],
  ['Amazon Bedrock', 'Turns an approved topic into lesson content from pre-checked templates, reads the topic from a workbook photo, and writes the evening recap.'],
  ['Amazon Bedrock Guardrails', 'The safety filter: blocks off-topic and unsafe content before a child sees anything generated.'],
  ['Amazon Polly', 'The tutor\'s spoken voice in Child Mode.'],
  ['Amazon Transcribe', 'Turns the child\'s spoken answers into text to check them. Our design does not keep the audio.'],
  ['Amazon DynamoDB', 'Parent accounts, the child\'s nickname and age band, lesson plans and progress.'],
  ['Amazon S3', 'Temporary store for workbook photos, with a rule that deletes them once the lesson is built. Also hosts the web app.'],
  ['Amazon EventBridge Scheduler', 'Triggers the evening recap at the time the parent chooses.'],
  ['Amazon CloudFront', 'Delivers the website and web app over HTTPS.'],
  ['AWS KMS, Amazon CloudWatch, AWS CloudTrail', 'Encryption keys, monitoring and alarms, and an audit log of account activity.']
];

export default (c) => ({
  path: '/technology/',
  title: 'Technology: proposed AWS architecture',
  crumb: 'Technology',
  description: `${c.name}'s proposed architecture on AWS: Amazon Bedrock with Guardrails for lessons and recaps, Amazon Polly for the tutor's voice, Amazon Transcribe for spoken answers, and DynamoDB for minimal progress data. Proposed, not yet deployed.`,
  body: `
<section class="page-hero">
  <span class="blob b1" aria-hidden="true"></span>
  <div class="container">
    <span class="label">Technology</span>
    <h1>A bounded tutor, designed on AWS.</h1>
    <p class="lede">Our architecture is designed around the daily loop and around keeping as little data about a child as possible. Amazon Bedrock builds lessons and recaps, Amazon Bedrock Guardrails filters every output, and Amazon Polly and Amazon Transcribe handle voice.</p>
  </div>
</section>

<section class="section-tight" style="padding-top:0">
  <div class="container grid g-3">
    <div class="card"><h3>Deployed and tested</h3><p class="muted">None yet. ${c.name} is in development and nothing here is running for families.</p></div>
    <div class="card"><h3>Configured, not yet tested</h3><p class="muted">None yet.</p></div>
    <div class="card"><h3>Proposed</h3><p class="muted">Every service on this page. This is our design for the first pilot and may change as we build.</p></div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="head"><span class="label">Architecture</span><h2>The daily loop, mapped to AWS.</h2></div>
    <figure class="arch reveal">${archSvg()}</figure>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Services</span><h2>What each service would do.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Proposed AWS services</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Role in ${c.name}</th><th scope="col">Status</th></tr></thead>
        <tbody>${SERVICES.map(([s, r]) => `<tr><td style="font-weight:700;min-width:180px">${s}</td><td>${r}</td><td>${badge('proposed')}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">How the model is bounded</span>
      <h2>Templates first, filter always.</h2>
      <ul class="list-check mt-2">
        <li>${icon('check')}<span><b>Approved topic only.</b> The model receives the topic the parent approved and the child's age band, nothing else about the child.</span></li>
        <li>${icon('check')}<span><b>Pre-checked templates.</b> Lessons fill in templates that have been reviewed, rather than being written freely.</span></li>
        <li>${icon('check')}<span><b>Safety filter on every output.</b> Lesson text and recaps pass Bedrock Guardrails before anyone sees them.</span></li>
        <li>${icon('check')}<span><b>No open conversation.</b> Child Mode has no text input, so there is nothing to chat with.</span></li>
        <li>${icon('check')}<span><b>Recaps describe, not judge.</b> They report what happened in the session, never ability labels.</span></li>
      </ul>
    </div>
    <div class="card reveal">
      <h3>Choices behind the design</h3>
      <ul class="list-check mt-1">
        <li>${icon('check')}<span><b>Minimal data by default.</b> Nickname, age band and progress only; photos and audio are not kept.</span></li>
        <li>${icon('check')}<span><b>Serverless.</b> Lessons happen in bursts in the afternoon; nothing runs idle overnight.</span></li>
        <li>${icon('check')}<span><b>Model access inside AWS.</b> Lesson building and recaps stay within our AWS account.</span></li>
        <li>${icon('check')}<span><b>Region chosen with care.</b> We will choose the AWS Region for latency to Nigeria, service availability and data-protection advice.</span></li>
      </ul>
    </div>
  </div>
</section>

${ctaBand('Talk to us about the pilot', 'We are planning a pilot with two private schools and about 50 families in Lagos and Abuja.')}
`
});
