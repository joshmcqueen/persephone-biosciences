import { assumptions, forecast, markets, marketSources } from './business-data.js'
import { plus } from './buttons.js'

// Keep the last comparison in place if the reader leaves and revisits a scene.
const selections = { forecast: forecast.length - 1, markets: markets.length - 1 }
const escape = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

function yearPlot() {
  const maximum = Math.max(...forecast.map(d => d.value ?? d.upperBound))
  const axis = [0, 25, 50, 75, 100].map(tick =>
    `<span class="ic-rule" style="bottom:${tick}%" aria-hidden="true"><span>$${tick}${tick ? 'M' : ''}</span></span>`
  ).join('')
  const bars = forecast.map(({ year, value, upperBound, label }, i) => `
    <button type="button" class="ic-point" data-ic-index="${i}" aria-pressed="${i === selections.forecast}"
      aria-label="${year}, ${value == null ? 'under ' : ''}${value ?? upperBound} million dollars"
      style="--ic-proportion:${100 * (value ?? upperBound) / maximum}%">
      <span class="ic-bar${value == null ? ' ic-bound' : ''}">
        <span class="ic-value">${escape(label)}</span>
      </span>
      <span class="ic-period">${year}</span>
    </button>`).join('')
  return `<div class="ic-year-plot"><div class="ic-bars" role="group" aria-label="Annual revenue in US dollars">${axis}${bars}</div></div>`
}

// One repeatable petal engraving. All blooms have the same silhouette, with
// diameters scaled by the square root of TAM so that their areas are comparable.
function bloomPlot() {
  const maximum = Math.max(...markets.map(d => d.value))
  const whorl = (n, offset, scale) => Array.from({ length: n }, (_, i) =>
    `<use href="#ic-petal" transform="rotate(${(i * 360/n + offset).toFixed(2)}) scale(${scale})"/>`
  ).join('')
  const definitions = `<svg class="ic-definition" aria-hidden="true" width="0" height="0">
    <defs>
      <linearGradient id="ic-silk" gradientUnits="userSpaceOnUse" x1="0" y1="-24" x2="-29" y2="-194">
        <stop stop-color="#370f48" stop-opacity=".91"/>
        <stop offset=".69" stop-color="#370f48" stop-opacity=".13"/>
        <stop offset=".91" stop-color="#ffe9d6" stop-opacity=".18"/>
        <stop offset="1" stop-color="#ffe9d6" stop-opacity=".58"/>
      </linearGradient>
      <g id="ic-petal" stroke="currentColor" stroke-width="1.1">
        <path fill="currentColor" d="M0 0 Q-69 -111 -23 -188 Q-12 -197 0 -200 Q12 -197 23 -188 Q69 -111 0 0"/>
        <path fill="url(#ic-silk)" d="M0 0 Q-69 -111 -23 -188 Q-12 -197 0 -200 Q12 -197 23 -188 Q69 -111 0 0"/>
        <path fill="none" opacity=".48" stroke="#ffe4d2" stroke-width=".85"
          d="M0 0 Q-58 -126 -20 -189 M0 0 Q-40 -130 -14 -194 M0 0 Q-17 -158 -7 -197 M0 0 L0 -199 M0 0 Q17 -158 7 -197 M0 0 Q40 -130 14 -194 M0 0 Q58 -126 20 -189"/>
      </g>
      <g id="ic-flower">${whorl(16, 0, 1)}${whorl(16, 11.25, 0.74)}${whorl(16, 0, 0.51)}
        <g fill="#fff8ee">${Array.from({ length: 68 }, (_, i) =>
          `<circle transform="rotate(${(137.5*i).toFixed(1)})" cy="${(Math.sqrt(i)*5).toFixed(1)}" r="${(1.2 + i/50).toFixed(1)}"/>`
        ).join('')}</g>
      </g>
    </defs>
  </svg>`
  return `${definitions}<div class="ic-blooms" role="group" aria-label="Estimated total addressable market in US dollars">
    ${markets.map(({ period, label, value }, i) => `
      <button class="ic-point" type="button" data-ic-index="${i}" aria-pressed="${i === selections.markets}"
        aria-label="${period}, ${value} billion dollars" style="--ic-size:${Math.sqrt(value / maximum)}">
        <svg viewBox="-202 -202 404 404" aria-hidden="true"><use href="#ic-flower"/></svg>
        <span class="ic-value">${label}</span>
        <span class="ic-period">${period}</span>
      </button>`).join('')}
  </div>`
}

function description(id) {
  const revenue = id === 'forecast'
  const d = (revenue ? forecast : markets)[selections[id]]
  const milestone = ['Direct launch', 'Amazon', 'Retail entry', 'New markets', 'New products']
  return `<h3 class="ic-picked"><span>${d.period ?? d.year}</span> ${revenue ? milestone[selections[id]] : d.label}</h3>
    <p class="ic-detail">${escape(d.detail)}</p>
    ${revenue ? '' : `<h4 class="ic-key">Synbiotic categories in this estimate</h4>
      <ul class="ic-types">${d.categories.map(name => `<li>${escape(name)}</li>`).join('')}</ul>`}`
}

function modelInputs() {
  return `<h4 class="ic-key">Assumptions across all years</h4>
    <dl class="ic-inputs">${assumptions.map(a => `
      <div><dt title="${escape(a.detail)}" aria-label="${escape(a.detail)}">${escape(a.label)}</dt>
      <dd>${a.label === 'Gross margin' ? `<button data-detail="dollar" aria-haspopup="dialog" aria-label="Gross margin, approximately 70 to 80 percent. Explore a dollar of revenue.">${escape(a.value)}${plus}</button>` : escape(a.value)}</dd></div>`).join('')}
    </dl>`
}

function marketReferences() {
  return `<p class="ic-references">Sources · ${marketSources.map(({ label, source, url }) =>
    `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer" title="${source}">${label} (${source})</a>`
  ).join('&nbsp;· ')}</p>`
}

export function chartScene(id) {
  const revenue = id === 'forecast'
  return `<section class="ic-wrap ic-${id}" aria-labelledby="ic-heading">
    <div>
      <p class="ic-eyebrow">${revenue ? 'Company revenue forecast' : 'Total addressable market'} · <span>November 2026</span></p>
      <h2 id="ic-heading">${revenue ? 'The path to <em>$100M</em> in revenue by 2029.' : 'A potential <em>$100B</em> market from 2032.'}</h2>
    </div>
    <div class="ic-body">
      <figure class="ic-visual">
        ${revenue ? yearPlot() : bloomPlot()}
        <figcaption>${revenue ? 'Select a year to see what drives the forecast. The 2025 bar marks an upper limit.' : 'Select a period to explore categories. Flower area represents estimated market size.'}</figcaption>
      </figure>
      <div class="ic-data">
        <div class="ic-description" aria-live="polite" aria-atomic="true">${description(id)}</div>
        ${revenue ? modelInputs() : ''}
      </div>
    </div>
    ${revenue ? '' : marketReferences()}
  </section>`
}

export function bindChart(el, id) {
  const buttons = el.querySelectorAll('.ic-point')
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const next = Number(button.dataset.icIndex)
      if (selections[id] === next) return
      selections[id] = next
      for (const b of buttons) b.setAttribute('aria-pressed', String(b === button))
      el.querySelector('.ic-description').innerHTML = description(id)
    })
  }
}
