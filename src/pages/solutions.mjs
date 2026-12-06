import { icon, ctaBand, recapCard, plannerCard, childCard } from '../lib.mjs';

const seg = ({ id, ic, title, who, problem, use, benefit, visual }) => `
<section class="seg" id="${id}" aria-labelledby="${id}-h">
  <div>
    <div class="ico">${icon(ic)}</div>
    <h2 id="${id}-h" style="font-size:clamp(1.7rem,2.8vw,2.3rem)">${title}</h2>
    <dl class="mt-2">
      <div><dt>Who they are</dt><dd>${who}</dd></div>
      <div><dt>The problem</dt><dd>${problem}</dd></div>
      <div><dt>How they would use Brightnet</dt><dd>${use}</dd></div>
      <div><dt>The benefit</dt><dd>${benefit}</dd></div>
    </dl>
  </div>
  <div class="reveal">${visual}</div>
</section>`;

const classCard = () => `<div class="dcard" role="img" aria-label="Sample class view: a teacher sets this week's topics for a nursery class and parents receive the evening recaps.">
  <div class="dcard-top"><span class="phase ph-morning">${icon('school')}Class planner</span><span class="tag">Sample</span></div>
  <p class="t">Nursery 2 · this week</p>
  <ul class="recap-list"><li>Mon: letters b and d</li><li>Tue: counting to 20</li><li>Wed: the “sh” sound</li><li>Thu: circles, squares and triangles</li><li>Fri: revision</li></ul>
  <p class="meta" style="margin-top:10px">Parents get the same evening recap for their own child.</p>
</div>`;

export default (c) => ({
  path: '/solutions/',
  title: 'For families, schools and after-school centres',
  crumb: 'Families & schools',
  description: `How ${c.name} serves working parents of children aged 3 to 7, private nursery and primary schools, and after-school centres and creches.`,
  body: `
<section class="page-hero">
  <span class="blob b1" aria-hidden="true"></span>
  <div class="container">
    <span class="label">Families &amp; schools</span>
    <h1>Built for families, with schools as a second door.</h1>
    <p class="lede">Parents pay a small monthly subscription. Private schools can bring in many families at once by setting the week's topics for a whole class.</p>
    <div class="btn-row"><a class="btn btn-line btn-sm" href="#parents">Working parents</a><a class="btn btn-line btn-sm" href="#schools">Private schools</a><a class="btn btn-line btn-sm" href="#centres">After-school centres</a></div>
  </div>
</section>

<div class="container">
  ${seg({ id: 'parents', ic: 'users', title: 'Working parents of children aged 3 to 7',
    who: 'Families where both parents work long hours and the child is home with a minder or older sibling after school. First families: Lagos and Abuja.',
    problem: 'Parents get home tired, unsure what the school covered, and end up teaching the topic from scratch late in the evening, or not at all.',
    use: 'Set the topic before work, often from the workbook page. The child does a short lesson in the afternoon. Read the recap in the evening, do one suggested activity, and leave a note for tomorrow.',
    benefit: 'Five focused minutes with your child instead of an hour starting from zero.', visual: recapCard() })}
  ${seg({ id: 'schools', ic: 'school', title: 'Private nursery and primary schools',
    who: 'Schools that want families to keep up with what is taught in class.',
    problem: 'Homework support at home is uneven, and teachers rarely know what happened after school.',
    use: 'A teacher sets the week\'s topics for a whole class. Every child gets lessons on the same topics, and every parent gets an evening recap for their own child. Schools can offer it as a paid add-on.',
    benefit: 'Home practice that matches the classroom, for every family in the class.', visual: classCard() })}
  ${seg({ id: 'centres', ic: 'tablet', title: 'After-school centres and creches',
    who: 'Centres where staff look after several children in the afternoon.',
    problem: 'Staff want structured learning time, but each child is at a different point and parents want to know what was done.',
    use: 'Staff run sessions for several children on shared tablets. Each child opens their own profile, does their own lesson, and their parent gets the recap.',
    benefit: 'Structured, individual learning time without extra staff.', visual: childCard(3, 'd') })}
</div>

<section class="section-tight">
  <div class="container"><p class="notice neutral">${icon('info')}<span>${c.name} is in development. These describe how each group is expected to use it during the first pilot with two private schools and about 50 families. <a class="text-link" href="/contact/?plan=schools">Schools can register interest now</a>.</span></p></div>
</section>

${ctaBand()}
`
});
