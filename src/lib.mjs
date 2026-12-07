// Shared layout, icons and product visuals for the Brightnet site build.
import { TOPICS, CHILD } from './assets/js/lessons.js';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- Icons ---------------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  minus: '<path d="M5 12h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  sunset: '<path d="M12 10V2M4.9 10.9 6.3 12.3M2 18h2M20 18h2M17.7 12.3l1.4-1.4M22 22H2M16 18a4 4 0 0 0-8 0"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5V21h16"/>',
  camera: '<path d="M14.5 4h-5L7.5 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3.5z"/><circle cx="12" cy="13" r="3.5"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/>',
  speaker: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  child: '<circle cx="12" cy="6" r="3"/><path d="M8 22v-6l-2-5h12l-2 5v6M9 22h6"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  school: '<path d="M2 10 12 4l10 6-10 6z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  home: '<path d="M3 11 12 3l9 8v10H3z"/><path d="M9 21v-6h6v6"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
  noads: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
  cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
  tablet: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M11 18h2"/>'
};
export const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;

/* ---------------- Logo: a bright sun with a gentle smile ---------------- */
export function logoMark(size = 34) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" aria-hidden="true" focusable="false"><g stroke="#e5553a" stroke-width="2.6" stroke-linecap="round"><path d="M18 2.5v3.2M6.9 7l2.2 2.3M29.1 7l-2.2 2.3M2.5 18h3.2M30.3 18h3.2"/></g><circle cx="18" cy="20" r="11" fill="#ffc23c"/><path d="M13 21.5c1.4 2.4 8.6 2.4 10 0" fill="none" stroke="#2a1b3d" stroke-width="2.4" stroke-linecap="round"/><circle cx="14.2" cy="17.2" r="1.4" fill="#2a1b3d"/><circle cx="21.8" cy="17.2" r="1.4" fill="#2a1b3d"/></svg>`;
}

/* ---------------- Badges ---------------- */
const B = { now: ['badge-now', 'Available now'], dev: ['badge-dev', 'In development'], roadmap: ['badge-roadmap', 'Roadmap'], proposed: ['badge-proposed', 'Proposed'], sample: ['badge-sample', 'Sample data'] };
export const badge = (k, t) => `<span class="badge ${B[k][0]}">${t || B[k][1]}</span>`;
export const phase = (k) => ({ morning: `<span class="phase ph-morning">${icon('sun')}Morning · parent</span>`, afternoon: `<span class="phase ph-afternoon">${icon('sunset')}Afternoon · child</span>`, evening: `<span class="phase ph-evening">${icon('moon')}Evening · parent</span>` }[k]);
export const yes = (t = 'Yes') => `<span class="yes">${icon('check')}${t}</span>`;
export const no = (t = 'No') => `<span class="no">${icon('minus')}${t}</span>`;
export const part = (t) => `<span class="part">${icon('clock')}${t}</span>`;

/* ---------------- Navigation & layout ---------------- */
export const NAV = [['/product/', 'Product'], ['/how-it-works/', 'How it works'], ['/solutions/', 'Families & schools'], ['/security/', 'Child safety'], ['/technology/', 'Technology'], ['/pricing/', 'Pricing'], ['/about/', 'About'], ['/about/#team', 'Team']];

export const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export function founderCards(c) {
  return `<div class="team">${c.founders.map((f) => `
    <article class="person">
      ${f.photo ? `<img src="${esc(f.photo)}" alt="${esc(f.name)}" width="84" height="84" loading="lazy">` : `<span class="initials" aria-hidden="true">${esc(initials(f.name))}</span>`}
      <h3>${esc(f.name)}</h3>
      <span class="role">${esc(f.title)}, ${esc(c.name)}</span>
      ${f.bio ? `<p>${esc(f.bio)}</p>` : ''}
      ${f.linkedin ? `<a class="arrow-link" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}
    </article>`).join('')}</div>${c.companyLinkedin ? `<p class="mt-1 mb-0"><a class="arrow-link" href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} company page on LinkedIn</a></p>` : ''}`;
}

export function header(c, p) {
  return `<header class="site-header" data-header>
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}<span class="wordmark">${esc(c.name)}</span></a>
    <nav class="nav" aria-label="Main">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">${icon('menu', 'i-open')}${icon('x', 'i-close')}</button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">${NAV.map(([h, l]) => `<li><a href="${h}"${p.path === h ? ' aria-current="page"' : ''}>${l}</a></li>`).join('')}</ul>
        <div class="nav-actions">
          <a class="nav-demo" href="/demo/"${p.path === '/demo/' ? ' aria-current="page"' : ''}>${icon('play')}Live demo</a>
          <a class="btn btn-primary btn-sm" href="/contact/">Request early access</a>
        </div>
      </div>
    </nav>
  </div>
</header>`;
}

export function footer(c) {
  const legal = c.legalName ? `${esc(c.legalName)}${c.registrationCountry ? `, registered in ${esc(c.registrationCountry)}` : ''}.` : '';
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}<span class="wordmark">${esc(c.name)}</span></a>
        <p>A parent-led AI tutor for children aged 3 to 7. The parent picks the lesson, the tutor teaches it, the parent gets the recap. First families: ${esc(c.firstMarket)}.</p>
        ${c.founders.length ? `<p>Founded in ${c.foundedYear} by ${c.founders.map((f) => `<a href="/about/#team">${esc(f.name)}</a>${f.title && f.title !== 'Founder' ? `, ${esc(f.title)}` : ''}`).join('; ')}.</p>` : ''}
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p>${esc(c.address)}</p>` : ''}
        ${c.companyLinkedin ? `<p><a href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} company page on LinkedIn</a></p>` : ''}
      </div>
      <div><h2>Product</h2><ul>
        <li><a href="/product/#topic-planner">Topic Planner</a></li><li><a href="/product/#lesson-builder">Lesson Builder</a></li><li><a href="/product/#child-mode">Child Mode</a></li><li><a href="/product/#evening-recap">Evening Recap</a></li><li><a href="/demo/">Live demo</a></li></ul></div>
      <div><h2>For</h2><ul>
        <li><a href="/solutions/#parents">Working parents</a></li><li><a href="/solutions/#schools">Private schools</a></li><li><a href="/solutions/#centres">After-school centres</a></li><li><a href="/pricing/">Pricing</a></li></ul></div>
      <div><h2>Company</h2><ul>
        <li><a href="/about/">About</a></li><li><a href="/about/#team">Team</a></li><li><a href="/security/">Child safety</a></li><li><a href="/technology/">Technology</a></li><li><a href="/contact/">Contact</a></li></ul></div>
    </div>
    <div class="footer-status">
      <p>${esc(c.name)} is in development and not yet available to families. Child-safety measures described on this site are design commitments, not certifications. The demo runs on fictional sample data.</p>
      <p>© ${c.foundedYear} ${esc(c.name)}. ${legal} <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></p>
    </div>
  </div>
</footer>`;
}

export function layout(c, p) {
  const site = `https://www.${c.domain}`;
  const url = site + p.path;
  const title = p.path === '/' ? p.title : `${p.title} | ${c.name}`;
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: c.name,
    ...(c.legalName ? { legalName: c.legalName } : {}),
    url: site + '/', logo: site + '/assets/img/logo-mark.svg', email: c.email, foundingDate: String(c.foundedYear),
    description: 'Brightnet is building a parent-led AI tutor for children aged 3 to 7, starting with working parents in Lagos and Abuja.',
    ...(c.founders.length ? { founder: c.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.title, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
    ...(c.address ? { address: c.address } : {}),
    ...(c.companyLinkedin ? { sameAs: [c.companyLinkedin] } : {}),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', email: c.email }]
  };
  const ld = [org];
  if (p.path === '/') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: c.name, url: site + '/' });
  if (p.path !== '/' && !p.noindex) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' }, { '@type': 'ListItem', position: 2, name: p.crumb || p.title, item: url }] });
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(c.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#2a1b3d">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Figtree:wght@400;600;700&family=DM+Mono:wght@500&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
${p.styles || ''}
<script>document.documentElement.classList.remove('no-js')</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(c, p)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer(c)}
<script src="/assets/js/site.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;
}

export function ctaBand(title = 'Join the first families', text = 'We are looking for working parents in Lagos and Abuja, and two private schools, to try Brightnet first. Tell us about your child and your evenings.') {
  return `<section class="section-tight"><div class="container">
  <div class="cta reveal">
    <div><h2>${title}</h2><p>${text}</p></div>
    <div class="btn-row"><a class="btn btn-sun" href="/contact/">Request early access ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/demo/">Explore the live demo</a></div>
  </div>
</div></section>`;
}

/* ---------------- Visuals: the sample day from the concept ---------------- */
const bd = TOPICS.bd;

export function morningCard() {
  return `<div class="dcard" role="img" aria-label="Sample: the parent photographs a workbook page about letters b and d; Brightnet confirms a 12-minute lesson with 6 practice words.">
    <div class="dcard-top">${phase('morning')}<span class="tag">Sample</span></div>
    <p class="t">Today: telling b and d apart</p>
    <p class="meta">From a workbook photo · 6 practice words · 12 minutes · for ${CHILD.name}, age ${CHILD.age}</p>
    <div class="act"><span class="fake-btn">${icon('check')}Approve</span><span class="fake-btn alt">Change topic</span></div>
  </div>`;
}

export function childCard(itemIndex = 1, chosen = 'd') {
  const it = bd.items[itemIndex];
  return `<div class="dcard" role="img" aria-label="Sample Child Mode screen: a picture of a ${it.word} and two big buttons, b and d.">
    <div class="dcard-top">${phase('afternoon')}<span class="tag">Sample</span></div>
    <div class="child-screen">
      <div class="small muted">${icon('speaker')} ${bd.prompt(it)}</div>
      <div class="big-pic" aria-hidden="true">${it.pic}</div>
      <div class="q">${it.word}</div>
      <div class="big-choices">${bd.options.map((o) => `<span class="${o === chosen ? 'on' : ''}">${o}</span>`).join('')}</div>
    </div>
  </div>`;
}

export function recapCard() {
  return `<div class="dcard" role="img" aria-label="Sample evening recap: practised b and d, 9 of 12 right, still mixes them up at the start of words, with an activity to try together.">
    <div class="dcard-top">${phase('evening')}<span class="tag">Sample</span></div>
    <div class="scoreline"><b>9 of 12</b><span class="muted">right · 12 minutes</span></div>
    <div class="dots" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i class="${[2, 6, 9].includes(i) ? 'x' : ''}"></i>`).join('')}</div>
    <ul class="recap-list"><li>Practised b and d.</li><li>Still mixes them up at the start of words (bed, dog).</li><li>Try: draw a bat and a drum together and say “b-bat, d-drum”.</li></ul>
    <div class="act"><span class="fake-btn alt">${icon('pen')}Add a note for tomorrow</span></div>
  </div>`;
}

export function noteCard() {
  return `<div class="dcard" role="img" aria-label="Sample: the parent adds a note, revise b and d then start p, which goes into tomorrow's plan.">
    <div class="dcard-top">${phase('evening')}<span class="tag">Sample</span></div>
    <p class="meta">Note for tomorrow</p>
    <p class="t">“Revise b and d, then start p.”</p>
    <p class="meta">Added to tomorrow's lesson plan. You'll confirm it in the morning.</p>
  </div>`;
}

export function plannerCard() {
  return `<div class="dcard" role="img" aria-label="Sample Topic Planner with three ways to set a topic: type it, pick from a list, or photograph a workbook page.">
    <div class="dcard-top">${phase('morning')}<span class="tag">Sample</span></div>
    <p class="t">What should ${CHILD.name} learn today?</p>
    <div class="act"><span class="fake-btn alt">${icon('pen')}Type a topic</span><span class="fake-btn alt">${icon('book')}Ready list</span><span class="fake-btn">${icon('camera')}Workbook photo</span></div>
    <p class="meta" style="margin-top:12px">Ready list: ${Object.values(TOPICS).map((t) => t.title).join(' · ')}</p>
  </div>`;
}

export function lessonPlanCard() {
  return `<div class="dcard" role="img" aria-label="Sample lesson plan for letters b and d: explanation, tracing, sorting pictures and 6 quiz items, 12 minutes.">
    <div class="dcard-top"><span class="phase ph-morning">${icon('spark')}Lesson plan</span><span class="tag">Sample</span></div>
    <p class="t">${bd.title} · 12 minutes</p>
    <ol class="recap-list"><li>Spoken explanation: ${bd.explain.map((e) => e.text.split('.')[0].toLowerCase()).join('; ')}</li><li>Trace b and d</li><li>Sort pictures: ball, dog, bed, duck</li><li>${bd.items.length} quiz items: ${bd.items.map((i) => i.word).join(', ')}</li></ol>
    <div class="act"><span class="fake-btn">${icon('check')}Approve lesson</span></div>
  </div>`;
}
