import { leadership, staff, advisors, advisorExperience, interviews } from './people-data.js';
import { plus } from './buttons.js';

let selected = 0;
const groups = [...new Set(leadership.map(person => person.group))];
const esc = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

const anchor = ({ label, url }) =>
  `<a class="pg-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
const action = (kind, label) =>
  `<button class="pg-action" type="button" data-pg-open="${kind}" aria-haspopup="dialog">${label} ${plus}</button>`;

// Each successive layer follows the same contour at a slightly different angle.
// Reuse the path so a change of portrait turns one lightweight SVG.
function bloom() {
  const lobes = 8;
  const step = 2 * Math.PI / lobes;
  const point = (r, a) => [Math.cos(a) * r, Math.sin(a) * r].map(v => v.toFixed(2)).join(' ');
  let contour = 'M' + point(147, 0);
  for (let n = 0; n < lobes; n++) {
    const a = step * n;
    contour += ` C${point(162, a + .02)} ${point(214, a + .06)} ${point(214, a + step / 2)}`;
    contour += ` C${point(214, a + step - .06)} ${point(162, a + step - .02)} ${point(147, a + step)}`;
  }
  const layers = Array.from({length: 48}, (_, n) => {
    const scale = (1 - n / 88).toFixed(4);
    const opacity = (.52 + .27 * Math.cos(n * .29)).toFixed(3);
    return `<use href="#pg-contour" transform="rotate(${(n * .86).toFixed(2)}) scale(${scale})" opacity="${opacity}"/>`;
  }).join('');
  return `<svg class="pg-bloom" aria-hidden="true" viewBox="-218 -218 436 436">
    <defs>
      <linearGradient id="pg-silk" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop stop-color="var(--pg-bud)"/><stop offset=".52" stop-color="var(--pg-mid)"/><stop offset="1" stop-color="var(--pg-end)"/>
      </linearGradient>
      <path id="pg-contour" d="${contour}Z" fill="none" stroke="url(#pg-silk)" stroke-width="1.6"/>
    </defs>
    ${layers}
  </svg>`;
}

function detail(p) {
  return `<div class="pg-detail pg-full">
    <p class="pg-intro"><b>${esc(p.role)}</b> · ${p.group}</p>
    <p class="pg-intro">${esc(p.highlight)} ${esc(p.bio)}</p>
    ${p.note ? `<p class="pg-reference">${p.note}</p>` : ''}
    <div class="pg-links">${p.links.map(anchor).join('')}</div>
    ${p.id === 'culler' ? '<h3>Founder interviews</h3>' + interviewList() : ''}
  </div>`;
}

function profile(index) {
  const p = leadership[index];
  const degree = p.credentials ? `<span class="pg-degree">${p.credentials}</span>` : '';
  return `<div class="pg-identity">
      <span class="pg-kicker">${p.group} ${degree}</span>
      <h2 class="pg-name">${p.name}</h2>
      <p class="pg-role">${esc(p.role)}</p>
    </div>
    <div class="pg-story">
      <p class="pg-highlight">${esc(p.highlight)}</p>
      <p class="pg-bio">${esc(p.bio)}</p>
      ${p.note ? `<p class="pg-note">${p.note}</p>` : ''}
      <div class="pg-links">
        ${p.links.map(anchor).join('')}
        ${p.id === 'culler' ? action('interviews', '4 interviews') : ''}
      </div>
      <div class="pg-compact">
        ${action('profile', 'Full profile &amp; links')}
        ${action('team', 'Team &amp; advisors')}
      </div>
    </div>`;
}

function picker(group, n) {
  return `<div class="pg-group pg-group-${n}" role="group" aria-label="${group}">
    <p class="pg-label">${group}</p><div class="pg-picks">
      ${leadership.map((p, index) => {
        if (p.group !== group) return '';
        const [first, ...last] = p.name.split(' ');
        const label = [p.name, p.credentials, esc(p.role)].filter(Boolean).join(', ');
        return `<button type="button" class="pg-pick" aria-pressed="${index === selected}" aria-label="${label}" data-pg-person="${index}">
          <img src="${p.image}" alt="">
          <span>${first}<span class="pg-surname"> ${last.join(' ')}</span></span>
        </button>`;
      }).join('')}
    </div>
  </div>`;
}

function interviewList() {
  return `<div class="pg-detail">
    <p class="pg-intro">Stephanie Culler discusses her research, the origins of Persephone and the questions she hears from parents.</p>
    ${interviews.map(episode => `<div class="pg-episode">
      ${anchor({ label: episode.title, url: episode.url })}
      <span>${episode.date}</span>
      <p>${esc(episode.description)}</p></div>`).join('')}
  </div>`;
}

function teamGroup(group, people) {
  return `<section class="pg-directory">
    <h3>${esc(group)}</h3>
    <ul>${people.map(p => `<li>
      ${p.image ? `<img src="${p.image}" alt="">` : ''}
      <div>
        <strong>${p.name}</strong>
        ${p.role !== 'Advisor' ? `<span>${esc(p.role)}${p.fractional ? ' · Fractional' : ''}</span>` : ''}
        <small>${esc(p.bio)}</small>
      </div>
    </li>`).join('')}</ul>
  </section>`;
}

function teamDirectory() {
  const advisorGroups = [...new Set(advisors.map(p => p.group))];
  const bracken = leadership.find(p => p.id === 'bracken');
  return `<div class="pg-detail">
    <p class="pg-intro">The organizations below reflect people’s experience and affiliations as listed in November 2026.</p>
    ${teamGroup(staff[0].group, staff)}
    <p class="pg-reference">${bracken.note} ${anchor(bracken.links[1])}</p>
    ${teamGroup(advisorGroups[0], advisors.filter(p => p.group === advisorGroups[0]))}
    <p class="pg-reference">The advisors’ collective experience includes ${advisorExperience.slice(0,-1).join(', ')} and ${advisorExperience.at(-1)}.</p>
    ${teamGroup(advisorGroups[1], advisors.filter(p => p.group === advisorGroups[1]))}
  </div>`;
}

export function galleryScene() {
  const person = leadership[selected];
  return `<div class="pg-gallery" aria-label="The people behind Persephone" role="region">
    <div class="pg-feature" data-pg-group="${groups.indexOf(person.group)}">
      <div class="pg-flower" aria-hidden="true" style="--pg-rotation:${selected * 23 - 8}deg">
        ${bloom()}
        <img class="pg-portrait" src="${person.image}" alt="">
      </div>
      <div class="pg-copy" aria-live="polite" aria-atomic="true">${profile(selected)}</div>
    </div>
    <div class="pg-roster">${groups.map(picker).join('')}</div>
    <div class="pg-more">${action('team', 'Commercial team &amp; advisors')}</div>
  </div>`;
}

export function bindGallery(el, show) {
  const gallery = el.querySelector('.pg-gallery');
  if (!gallery) return;
  const feature = gallery.querySelector('.pg-feature');
  const bloom = gallery.querySelector('.pg-flower');
  const image = gallery.querySelector('.pg-portrait');
  const copy = gallery.querySelector('.pg-copy');
  const buttons = [...gallery.querySelectorAll('.pg-pick')];
  function choose(index) {
    if (selected === index || !leadership[index]) return;
    selected = index;
    const person = leadership[index];
    feature.dataset.pgGroup = String(groups.indexOf(person.group));
    bloom.style.setProperty('--pg-rotation', (index * 23 - 8) + 'deg');
    image.src = person.image;
    copy.innerHTML = profile(index);
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  }
  gallery.addEventListener('click', event => {
    const pick = event.target.closest('[data-pg-person]');
    if (pick) return choose(Number(pick.dataset.pgPerson));
    const action = event.target.closest('[data-pg-open]')?.dataset.pgOpen;
    if (action === 'team') show('Commercial team & advisors', teamDirectory());
    if (action === 'profile') {
      const p = leadership[selected];
      show([p.name, p.credentials].filter(Boolean).join(', '), detail(p));
    }
    if (action === 'interviews') show('Founder interviews', interviewList());
  });
  gallery.addEventListener('keydown', event => {
    if (event.shiftKey || event.metaKey || event.altKey || event.ctrlKey) return;
    const button = event.target.closest('[data-pg-person]');
    if (!button) return;
    const i = buttons.indexOf(button);
    const next = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: buttons.length - 1 }[event.key];
    if (next == null) return;
    event.preventDefault();
    const target = (next + buttons.length) % buttons.length;
    buttons[target].focus();
    choose(target);
  });
}
