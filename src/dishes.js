import {detail} from './buttons.js'

// The arc length represents the rate in each eligible age group. Decorative
// reflections and air bubbles along the glass edge have no numerical meaning.
function dish(label, rate) {
  const id = 'art-' + label.toLowerCase()
  const paint = key => `url(#${id}-${key})`
  const bubbles = [[-26,-112,2.4],[-32,-110,1.1],[-98,-62,1.5],[-97,-58,2.2],
    [-95,64,1.7],[-78,83,3.2],[-74,88,1.4],[34,109,1.1],[40,108,2.3],
    [85,78,1.7],[113,-11,3.4],[116,-18,1.4],[94,-66,2],[72,-89,1.2]]
  const glass = paint('glass')
  return `<div class="art-dish">
    <svg viewBox="-144 -144 288 288" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${id}-glass" x1="15%" y1="0" x2="90%" y2="100%">
          <stop stop-color="#889cf6"/>
          <stop offset=".12" stop-color="#f3fbff"/>
          <stop offset=".18" stop-color="#8293ee"/>
          <stop offset=".32" stop-color="#546aba"/>
          <stop offset=".52" stop-color="#e7efff"/>
          <stop offset=".61" stop-color="#7186d8"/>
          <stop offset=".75" stop-color="#354486"/>
          <stop offset=".9" stop-color="#e9edff"/>
          <stop offset="1" stop-color="#8392e3"/>
        </linearGradient>
        <radialGradient id="${id}-fluid" cx=".46" cy=".4" r=".61">
          <stop stop-color="#22377c"/>
          <stop offset=".53" stop-color="#213377"/>
          <stop offset=".78" stop-color="#354fa2"/>
          <stop offset=".9" stop-color="#586cc4"/>
          <stop offset=".98" stop-color="#859cef"/>
          <stop offset="1" stop-color="#364686"/>
        </radialGradient>
        <radialGradient id="${id}-coral" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="106">
          <stop offset=".72" stop-color="#e84d65"/>
          <stop offset=".78" stop-color="#ff827f"/>
          <stop offset=".9" stop-color="#ffab8e"/>
          <stop offset=".965" stop-color="#ffdfbf"/>
          <stop offset="1" stop-color="#ff8572"/>
        </radialGradient>
        <linearGradient id="${id}-reflection" x1="0" y1="0" x2="75%" y2="90%">
          <stop stop-color="#fff" stop-opacity=".53"/>
          <stop offset=".32" stop-color="#a9ceff" stop-opacity="0"/>
          <stop offset=".86" stop-color="#fff" stop-opacity="0"/>
          <stop offset="1" stop-color="#ffdacc" stop-opacity=".17"/>
        </linearGradient>
      </defs>
      <circle cy="5" r="134" fill="#0c1649" stroke="${glass}" stroke-width="2.2"/>
      <circle r="134" fill="#151f5b" stroke="${glass}" stroke-width="3.2"/>
      <circle r="129" fill="${paint('fluid')}" stroke="${glass}" stroke-width="6" stroke-opacity=".65"/>
      <circle r="123" fill="none" stroke="#1b295c" stroke-width="4" opacity=".7"/>
      <circle r="120" fill="none" stroke="${glass}" stroke-width="1.8"/>
      <g fill="none" transform="rotate(-90)">
        <circle r="92" stroke="#d7dfff" stroke-width="28" stroke-opacity=".16"/>
        <circle class="art-sweep" r="92" pathLength="100" stroke="${paint('coral')}"
          stroke-width="28" stroke-dasharray="${rate} 100"/>
        <circle r="77.5" stroke="#c2ceff" opacity=".44"/>
        <circle r="106.5" stroke="#edebff" opacity=".53"/>
      </g>
      <g transform="rotate(${label === 'Infants' ? 0 : 119})" fill="#313f88" stroke="#f2f6ff" stroke-width=".8" opacity=".68">
        ${bubbles.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}
      </g>
      <circle r="122" fill="${paint('reflection')}"/>
      <g class="art-glint" fill="none" stroke="#fff" stroke-linecap="round">
        <path d="M-126 -39 A132 132 0 0 1 -54 -120" stroke-width="3.4" opacity=".86"/>
        <path d="M-108 -56 A122 122 0 0 1 -66 -103 M75 100 A125 125 0 0 0 114 51"
          stroke-width="1.9" opacity=".72"/>
        <path d="M-45 -118 A126 126 0 0 1 28 -123" stroke-width="2.5" opacity=".6"/>
      </g>
    </svg>
    <div class="art-reading"><strong>${rate}%</strong><span>${label}</span></div>
  </div>`
}

export function artemis() {
  return `<div class="art-intro">
    <p class="kicker">Randomized clinical trial &nbsp;·&nbsp; 2026</p>
    <h1>What did <br><em>ARTEMIS</em> find?</h1>
    <p>Of the 114 children aged 2–24 months who enrolled, 91 completed the four-week, double-blind trial.</p>
  </div>
  <figure class="art-data">
    <h2>Strain detection during treatment</h2>
    <div class="art-pair">${dish('Infants',72)}${dish('Toddlers',67)}</div>
    <figcaption>Researchers detected at least one supplied strain in <b>about 7 in 10</b> children in each age group.</figcaption>
    <p class="art-group">This analysis included only children who took the synbiotic and lacked the relevant strain at the start.</p>
  </figure>
  <div class="art-outcome">
    <h2>Digestive symptoms &amp; safety</h2>
    <p>Researchers found no statistically significant difference in digestive symptoms or adverse events compared with placebo. The toddler sleep finding was exploratory.</p>
    <div class="links">
      ${detail('trial','Trial design &amp; endpoints')}
      <a href="https://www.nature.com/articles/s41390-026-05318-4" target="_blank" rel="noopener noreferrer">Read the paper</a>
    </div>
    <p class="source">Persephone funded the study. &nbsp;·&nbsp; NCT06746285</p>
  </div>`
}
