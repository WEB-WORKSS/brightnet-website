// Brightnet interactive demo. SAMPLE LESSONS ONLY: runs entirely in the browser.
// No AI is used here: lessons come from hand-written templates in lessons.js.
import { CHILD, TIME_LIMITS, INTRO_MINUTES, ITEM_MINUTES, TOPICS, WORKBOOK_SAMPLE, matchTopic, estimateMinutes, countOptions, answerOf, labelOf, recapFor, shapeSvg } from './lessons.js';

const KEY = 'brightnet-demo-v1';
const app = document.getElementById('demo-app');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fresh = () => ({ day: 1, topic: null, limit: 12, source: null, approved: false, session: null, recap: null, note: '', carry: '', history: [] });
let state = load();
let msg = null;

function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s.day === 'number') return { ...fresh(), ...s }; } catch (e) { /* storage unavailable */ } return fresh(); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }
const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
function toast(m) { let t = document.querySelector('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); } t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400); }
function speak(text) {
  if (!('speechSynthesis' in window)) { toast('Your browser has no built-in voice. In the product, the tutor speaks every line.'); return; }
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.rate = 0.9; speechSynthesis.speak(u);
}
const I = {
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2"/></svg>',
  set: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 10V2M2 18h20M16 18a4 4 0 0 0-8 0M22 22H2"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>'
};

/* ---------------- Shell ---------------- */
function shell(route, inner) {
  const tab = (h, l, k, cls, ic) => `<a class="${cls}" href="${h}"${route === k ? ' aria-current="page"' : ''}>${ic}${l}</a>`;
  return `<div class="app-top"><span class="tag">Demo · Day ${state.day}</span><nav class="app-tabs" aria-label="Times of day">${tab('#/morning', 'Morning', 'morning', 'm', I.sun)}${tab('#/afternoon', 'Afternoon', 'afternoon', 'a', I.set)}${tab('#/evening', 'Evening', 'evening', 'e', I.moon)}</nav><button class="app-reset" type="button" data-reset>Reset demo</button></div><div class="app-body">${inner}</div>`;
}

/* ---------------- Morning: Topic Planner ---------------- */
function morningView() {
  const t = state.topic && TOPICS[state.topic];
  return `<div class="app-h"><h2 tabindex="-1" data-focus>Morning · set today's topic</h2><span class="small muted">You are the parent. ${CHILD.name} is ${CHILD.age} (sample child).</span></div>
    ${state.carry ? `<div class="msg info"><b>From last night's note:</b> “${esc(state.carry)}”. Pick the topic to revise below.</div>` : ''}
    <div class="cols mt-1">
      <div>
        <div class="panel"><h3>Pick from the ready list</h3>
          <div class="topic-grid">${Object.entries(TOPICS).map(([k, x]) => `<button type="button" class="topic-btn" data-topic="${k}" aria-pressed="${state.topic === k}"><b>${esc(x.title)}</b><span>${x.area} · ages ${x.ages}</span></button>`).join('')}</div>
        </div>
        <div class="panel"><h3>Or type it, or use a workbook photo</h3>
          <form class="row-inline" data-typed><label class="sr-only" for="typed">Type a topic</label><input id="typed" placeholder="e.g. letters b and d" autocomplete="off"><button class="btn btn-line btn-sm" type="submit">Use this topic</button></form>
          <div class="row-inline"><button class="btn btn-line btn-sm" type="button" data-photo>📷 Use the sample workbook page</button></div>
          ${msg ? `<div class="msg ${msg.kind}">${msg.text}</div>` : ''}
        </div>
        <div class="panel"><h3>Daily time limit</h3><div class="chips-pick" role="group" aria-label="Daily time limit">${TIME_LIMITS.map((m) => `<button type="button" data-limit="${m}" aria-pressed="${state.limit === m}">${m} minutes</button>`).join('')}</div></div>
      </div>
      <div>
        <div class="panel">
          <h3>${t ? 'Brightnet will teach' : 'Today\'s plan'}</h3>
          ${t ? `<div class="plan-card"><p class="t">Today: ${esc(t.plan.charAt(0).toLowerCase() + t.plan.slice(1))}.</p><p class="small muted mb-0">About ${estimateMinutes(state.topic, state.limit)} minutes · limit ${state.limit} minutes${state.source === 'photo' ? ' · from a workbook photo (deleted once the lesson is built)' : ''}</p>
            <ol><li>Spoken explanation with pictures</li><li>${t.kind === 'count' ? 'Counting practice' : 'Picture practice'}: ${t.items.map((i) => esc(labelOf(i).split(' ')[0])).join(', ')}</li><li>Repeats anything missed with new pictures</li></ol></div>
            <div class="btn-row mt-2">${state.approved ? `<span class="msg ok" style="margin:0">Approved. The lesson is unlocked for the afternoon.</span><a class="btn btn-primary btn-sm" href="#/afternoon">Go to the afternoon</a>` : '<button class="btn btn-primary" type="button" data-approve>Approve</button>'}</div>`
            : '<p class="muted mb-0">Choose a topic on the left. Nothing unlocks until you approve the plan.</p>'}
        </div>
      </div>
    </div>`;
}
function setTopic(k, source) { state.topic = k; state.source = source; state.approved = false; state.session = null; state.recap = null; save(); }

/* ---------------- Afternoon: Child Mode ---------------- */
function newSession() {
  const t = TOPICS[state.topic];
  return { step: 'intro', slide: 0, queue: t.items.map((it) => ({ ...it })), used: {}, results: [], minutes: INTRO_MINUTES, answered: null, done: false, reason: '' };
}
function afternoonView() {
  if (!state.approved) return `<div class="app-h"><h2 tabindex="-1" data-focus>Afternoon · Child Mode</h2></div><div class="msg warn">No lesson is unlocked yet. A parent has to approve today's topic in the morning first.</div><p class="mt-2"><a class="btn btn-primary btn-sm" href="#/morning">Go to the morning</a></p>`;
  if (!state.session) { state.session = newSession(); save(); }
  return `<div class="app-h"><h2 tabindex="-1" data-focus>Afternoon · Child Mode</h2><span class="small muted">You are ${CHILD.name}. Tap the big buttons.</span></div><div class="child" id="child"></div>`;
}
function renderChild() {
  const box = document.getElementById('child'); if (!box) return;
  const t = TOPICS[state.topic], s = state.session;
  const pct = Math.min(100, Math.round((s.minutes / state.limit) * 100));
  const bar = `<div class="bar"><span>${esc(t.title)}</span><span class="progress" aria-hidden="true"><i style="width:${pct}%"></i></span><span>${s.minutes} / ${state.limit} min</span></div>`;
  if (s.step === 'intro') {
    const sl = t.explain[s.slide];
    box.innerHTML = `${bar}<div class="pic" aria-hidden="true">${sl.pic}</div><p class="say">${esc(sl.text)}</p><div><button type="button" class="hear" data-hear="${esc(sl.text)}">${I.speaker}Hear it</button></div><div class="next"><button class="btn btn-primary" type="button" data-intro>${s.slide < t.explain.length - 1 ? 'Next' : 'Let\'s practise!'}</button></div>`;
    return;
  }
  if (s.step === 'done') {
    box.innerHTML = `${bar}<div class="pic" aria-hidden="true">🌟</div><p class="say">${s.reason === 'limit' ? 'That\'s today\'s time. Well done for practising!' : 'All done for today. Well done!'}</p><p class="small muted">The lesson ended ${s.reason === 'limit' ? `at the ${state.limit}-minute limit` : 'when every item was practised'}. The recap is ready for the parent.</p><div class="next"><a class="btn btn-primary" href="#/evening">See the evening recap</a></div>`;
    return;
  }
  const it = s.queue[0];
  const q = t.prompt(it);
  let pic;
  if (t.kind === 'count') pic = `<div class="count-grid" aria-label="${it.n} pictures">${Array.from({ length: it.n }, () => `<span aria-hidden="true">${it.pic}</span>`).join('')}</div>`;
  else pic = `<div class="pic" aria-hidden="true">${it.shape ? shapeSvg(it.shape, 120) : it.pic}</div><div class="word">${esc(it.word)}</div>`;
  const opts = t.kind === 'count' ? countOptions(it.n).map(String) : t.options;
  const ans = answerOf(t, it);
  box.innerHTML = `${bar}<p class="say">${esc(q)}</p><div><button type="button" class="hear" data-hear="${esc(q)}">${I.speaker}Hear it</button></div>${pic}
    <div class="answers" role="group" aria-label="Answers">${opts.map((o) => `<button type="button" data-ans="${esc(o)}"${s.answered ? ' disabled' : ''} class="${s.answered ? (o === ans ? 'right' : o === s.answered ? 'wrong' : '') : ''}">${esc(o)}</button>`).join('')}</div>
    <div class="feedback" aria-live="polite">${s.answered ? (s.answered === ans ? `Yes! ${t.kind === 'count' ? `There are ${it.n}.` : 'Great listening.'}` : `Let's look again: ${t.kind === 'count' ? `there are ${it.n}.` : `the answer is ${esc(ans)}.`} We'll try another one later.`) : ''}</div>
    ${s.answered ? '<div class="next"><button class="btn btn-primary" type="button" data-next>Next</button></div>' : ''}`;
}
function answer(o) {
  const t = TOPICS[state.topic], s = state.session, it = s.queue[0];
  const ans = answerOf(t, it); const ok = o === ans;
  s.answered = o; s.results.push({ label: labelOf(it), ok }); s.minutes += ITEM_MINUTES;
  if (!ok) {
    const key = t.kind === 'count' ? 'any' : ans;
    const pool = (t.spares[key] || []).filter((x) => !s.used[labelOf(x)]);
    if (pool.length) { const sp = { ...pool[0], ...(t.kind === 'count' ? {} : { ans }) }; s.used[labelOf(sp)] = true; s.queue.push(sp); }
  }
  save(); renderChild();
}
function next() {
  const s = state.session; s.queue.shift(); s.answered = null;
  if (s.minutes >= state.limit) { s.step = 'done'; s.reason = 'limit'; }
  else if (!s.queue.length) { s.step = 'done'; s.reason = 'complete'; }
  if (s.step === 'done') { state.recap = recapFor(state.topic, s); }
  save(); renderChild();
}

/* ---------------- Evening: Recap ---------------- */
function eveningView() {
  if (!state.recap) return `<div class="app-h"><h2 tabindex="-1" data-focus>Evening · recap</h2></div><div class="msg warn">There's no recap yet. ${state.approved ? 'Finish the afternoon lesson first.' : 'Approve a topic in the morning, then do the afternoon lesson.'}</div><p class="mt-2"><a class="btn btn-primary btn-sm" href="${state.approved ? '#/afternoon' : '#/morning'}">${state.approved ? 'Go to the afternoon' : 'Go to the morning'}</a></p>`;
  const r = state.recap;
  return `<div class="app-h"><h2 tabindex="-1" data-focus>Evening · ${CHILD.name}'s recap</h2><span class="small muted">You are the parent again. About a 5-minute read.</span></div>
    <div class="cols">
      <div class="panel recap">
        <h3>${esc(r.topic)}</h3>
        <div class="scoreline"><b>${r.right} of ${r.total}</b><span class="muted">right · ${state.session ? state.session.minutes : ''} minutes</span></div>
        <div class="dots" aria-hidden="true">${state.session ? state.session.results.map((x) => `<i class="${x.ok ? '' : 'x'}"></i>`).join('') : ''}</div>
        <ul><li>${esc(r.line)}</li><li>${esc(r.revisit)}</li></ul>
        <h3 class="mt-2">Try together tonight</h3>
        <ul>${r.activities.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
        <p class="small muted mt-1">The recap reports what happened in the session. It never grades or labels your child.</p>
      </div>
      <div>
        <div class="panel"><h3>Add a note for tomorrow</h3>
          <label class="sr-only" for="note">Note for tomorrow</label>
          <textarea id="note" class="note-box">${esc(state.note || r.next)}</textarea>
          <div class="btn-row mt-1"><button class="btn btn-primary btn-sm" type="button" data-savenote>Save note</button><button class="btn btn-line btn-sm" type="button" data-tomorrow>Start tomorrow</button></div>
          ${state.note ? `<div class="msg ok">Saved. “${esc(state.note)}” goes into tomorrow's lesson plan, which you confirm in the morning.</div>` : ''}
        </div>
        ${state.history.length ? `<div class="panel"><h3>Earlier days</h3><ul class="history">${state.history.slice().reverse().map((h) => `<li><b>Day ${h.day}:</b> ${esc(h.topic)} · ${h.right} of ${h.total} right${h.note ? ` · note: “${esc(h.note)}”` : ''}</li>`).join('')}</ul></div>` : ''}
      </div>
    </div>`;
}

/* ---------------- Router & events ---------------- */
let first = true;
function route() { const h = location.hash.replace(/^#\/?/, ''); return ['afternoon', 'evening'].includes(h) ? h : 'morning'; }
function render() {
  const r = route();
  app.innerHTML = shell(r, r === 'afternoon' ? afternoonView() : r === 'evening' ? eveningView() : morningView());
  if (r === 'afternoon' && state.approved) renderChild();
  if (!first || location.hash) { const f = app.querySelector('[data-focus]'); if (f) f.focus({ preventScroll: true }); if (first) app.scrollIntoView({ block: 'start' }); }
  first = false;
}

app.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.topic) { msg = null; setTopic(b.dataset.topic, 'list'); render(); return; }
  if ('photo' in b.dataset) { setTopic(WORKBOOK_SAMPLE.topic, 'photo'); msg = { kind: 'ok', text: `${WORKBOOK_SAMPLE.caption} read as “${TOPICS[WORKBOOK_SAMPLE.topic].title}”. In the product, the photo is deleted once the lesson is built.` }; render(); return; }
  if (b.dataset.limit) { state.limit = Number(b.dataset.limit); if (state.session && !state.recap) state.session = null; save(); render(); return; }
  if ('approve' in b.dataset) { state.approved = true; state.session = null; state.recap = null; state.note = ''; save(); render(); toast('Approved. The lesson unlocks for the afternoon.'); return; }
  if (b.dataset.hear) { speak(b.dataset.hear); return; }
  if ('intro' in b.dataset) { const s = state.session, t = TOPICS[state.topic]; if (s.slide < t.explain.length - 1) s.slide++; else s.step = 'items'; save(); renderChild(); return; }
  if (b.dataset.ans && !state.session.answered) { answer(b.dataset.ans); return; }
  if ('next' in b.dataset) { next(); return; }
  if ('savenote' in b.dataset) { state.note = (document.getElementById('note').value || '').trim().slice(0, 200); save(); render(); toast('Note saved for tomorrow.'); return; }
  if ('tomorrow' in b.dataset) {
    const r = state.recap; state.history.push({ day: state.day, topic: r.topic, right: r.right, total: r.total, note: state.note });
    state.carry = state.note || ''; state.day += 1; state.approved = false; state.session = null; state.recap = null; state.note = ''; msg = null; save();
    location.hash = '#/morning'; render(); toast(`Day ${state.day}. Your note is waiting in the morning.`); return;
  }
  if ('reset' in b.dataset) { if (!window.confirm('Reset the demo? This clears the sample lessons, recaps and notes saved in this browser.')) return; state = fresh(); msg = null; save(); if (location.hash && location.hash !== '#/morning') location.hash = '#/morning'; else render(); toast('Demo reset.'); }
});
app.addEventListener('submit', (e) => {
  if (!e.target.matches('[data-typed]')) return; e.preventDefault();
  const text = document.getElementById('typed').value.trim(); if (!text) return;
  const k = matchTopic(text);
  if (k) { setTopic(k, 'typed'); msg = { kind: 'ok', text: `Understood “${esc(text)}” as “${TOPICS[k].title}”.` }; }
  else msg = { kind: 'warn', text: `The demo only has four sample lessons, so it can't teach “${esc(text)}”. Pick one from the ready list. (Brightnet never teaches outside the topic you approve.)` };
  render();
});
window.addEventListener('hashchange', () => { msg = null; render(); });
render();
