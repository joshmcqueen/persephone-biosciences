import {detail} from './buttons.js'

// Each symbol is a percentage point, not a cell count or a micrograph.
// The two independent samples have different labels. There is no interpolated sample.
let sample = 0
const groups = [
  // Label, highlight, midtone, shadow, silhouette
  ['Clostridia', '#ffe8ce', '#ff8568', '#b52348', 'M-13 0 Q-5 -1 13 0'],
  ['<i>B. fragilis</i>', '#fff9d3', '#f5c052', '#b66529', 'M-8 -1 Q-1 -4 8 1'],
  ['Proteobacteria', '#ebffff', '#45d7c6', '#0f8899', 'M-12 -3 Q1 6 12 -3'],
  ['<i>B. longum</i>', '#f4f2ff', '#ab8aff', '#6c40df', 'M-13 0 Q-6 0 3 -1 L13 -7 M3 -1 L12 7'],
  ['Unspecified', '#f8f6ef', '#a3aecc', '#657395', 'M-4 0 L4 0'],
  ['<i>B. infantis</i>', '#eeffff', '#78b4ff', '#3355e4', 'M-14 0 Q-5 1 2 0 L12 -7 M2 0 L12 7'],
  ['<i>Bifidobacterium</i>', '#eedcff', '#ac87ff', '#7248dd', 'M-14 0 Q-5 1 2 0 L12 -7 M2 0 L12 7']
]
const baseline = [[0,41],[1,21],[2,17],[3,9],[4,12]]
const weekFour = [[6,90],[5,84],[4,10]]
const fixed = v => v.toFixed(2)

function specimens() {
  return groups.map(([,shine,paint,shade,path],id)=>{
    const width = [14,19,13,10,16,10,10][id]
    const spores = Array.from({length:15},(_,k)=>{
      const x = (k*13%19-11)*(id === 4 ? .55 : 1)
      const y = Math.sin(k*5.1)*3.1
      return `<circle cx="${x}" cy="${fixed(y)}" r="${k%4 ? .55 : 1.12}" fill="${k%3 ? shade : shine}" opacity=".66"/>`
    }).join('')
    return `<linearGradient id="lens-stain-${id}" gradientUnits="userSpaceOnUse" x1="-1" y1="${-width/2}" x2="0" y2="${width/2}">
      <stop stop-color="${shade}"/><stop offset=".18" stop-color="${paint}"/><stop offset=".34" stop-color="${shine}"/>
      <stop offset=".47" stop-color="${paint}"/><stop offset=".89" stop-color="${shade}"/><stop offset="1" stop-color="${paint}"/>
    </linearGradient>
    <g id="lens-cell-${id}" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="${path}" stroke="#01051f" stroke-width="${width+3}" transform="translate(1 3)" opacity=".35"/>
      <path d="${path}" stroke="${shine}" stroke-width="${width+1}" opacity=".8"/>
      <path d="${path}" stroke="url(#lens-stain-${id})" stroke-width="${width}"/>
      <path d="${path}" stroke="${paint}" stroke-width="${width*.62}" opacity=".5"/>
      <path d="${path}" stroke="${shine}" transform="translate(0 -2)" stroke-width="1.7" opacity=".56"/>
      ${spores}
    </g>`
  }).join('')
}
function optics() {
  const ticks=Array.from({length:120},(_,i)=>`<path d="M0 -247v${i%10 ? 4 : 9}" transform="rotate(${i*3})"/>`).join('')
  const motes=Array.from({length:235},(_,i)=>{
    const angle = 4.677*i, r = 226*Math.sqrt((i+.2)/235)
    return `<circle cx="${fixed(Math.sin(angle)*r)}" cy="${fixed(Math.cos(angle)*r)}" r="${i%5 ? 1 : 3}" opacity="${.1+(i%6)*.06}"/>`
  }).join('')
  return `<svg class="lens-glass" viewBox="-251 -251 502 502" aria-hidden="true">
   <defs>
    <radialGradient id="lens-field" cx=".42" cy=".39" r=".64">
     <stop stop-color="#334f89"/><stop offset=".48" stop-color="#243866"/><stop offset=".86" stop-color="#171a49"/><stop offset="1" stop-color="#090f38"/>
    </radialGradient>
    <linearGradient id="lens-bezel" x2=".64" y2="1">
      <stop stop-color="#abadcb"/><stop offset=".18" stop-color="#f0f2ff"/><stop offset=".58" stop-color="#9497b8"/><stop offset=".84" stop-color="#f8e3d8"/><stop offset="1" stop-color="#a294b8"/>
    </linearGradient>
    <linearGradient id="lens-glint" x2=".12" y2="1">
      <stop stop-color="#ffefd7" stop-opacity=".37"/><stop offset=".75" stop-color="#acd7ff" stop-opacity="0"/>
    </linearGradient>
    ${specimens()}
   </defs>
   <g stroke="#877086" opacity=".56">${ticks}</g>
   <circle r="235" fill="url(#lens-bezel)"/><circle r="231" fill="url(#lens-field)"/>
   <circle r="227" stroke="#abc8ff" stroke-width="2" fill="none" opacity=".3"/>
   <g fill="#d3edff">${motes}</g>
   <g class="lens-population"></g>
   <path d="M-211 43 A216 216 0 0 1 178 -125 Q-50 17 -211 43" fill="url(#lens-glint)" opacity=".6"/>
   <path d="M-186 -133 A229 229 0 0 1 -68 -218 M144 178 A229 229 0 0 1 192 125" stroke="#f5faff" fill="none" stroke-linecap="round" stroke-width="3" opacity=".7"/>
  </svg>`
}

function cellField() {
  // The 84 points are a subset of the 90, never a second stack.
  const parts = sample ? [[5,84],[6,90-84],[4,10]] : baseline
  const types = parts.flatMap(([id,n])=>Array(n).fill(id))
  return Array.from({length:100},(_,i)=>{
    const a = i*2.39996323 + sample * .47
    const r = 206 * Math.sqrt((i+.5)/100)
    const theta = 137*Math.sin(i*7.13+sample)
    const scale = .81+.08*Math.cos(5.37*i)
    const id = types[(i*37)%100]
    return `<g class="lens-unit" data-type="${id}" transform="translate(${fixed(r*Math.cos(a))} ${fixed(r*Math.sin(a))}) rotate(${fixed(theta)})">
      <g style="--delay:${i*3}ms"><use href="#lens-cell-${id}" transform="scale(${fixed(scale)})"/></g>
    </g>`
  }).join('')
}

export function infant() {
  return `<div class="copy lens-copy">
    <p class="kicker">Individual example &nbsp;·&nbsp; One child</p>
    <h1>One infant,<br><em>four weeks.</em></h1>
    <p>Persephone shared two samples from one 2.3-month-old baby, born vaginally and fed both breast milk and formula.</p>
    <div class="choose" role="group" aria-label="Inspect each sample">
      <button data-pick="0" aria-pressed="${!sample}">Baseline</button>
      <button data-pick="1" aria-pressed="${!!sample}">After four weeks</button>
    </div>
  </div>
  <figure class="lens-view">
    ${optics()}
    <figcaption>Illustration &nbsp;·&nbsp; Each symbol represents 1% of the sample.</figcaption>
  </figure>
  <div class="lens-key">
    <h2>Sample composition</h2>
    <p class="lens-hint">Select a group to highlight it.</p>
    <div class="lens-list" role="group" aria-label="Relative abundance"></div>
    <p class="lens-note" aria-live="polite" aria-atomic="true"></p>
  </div>
  <div class="lens-credit">
    <p class="source">One child’s results cannot establish a typical response or a health benefit.</p>
    <div class="links">${detail('originals','Original sample charts')}</div>
  </div>`
}

export function bindInfant(el,trigger) {
  const population = el.querySelector('.lens-population')
  const list = el.querySelector('.lens-list')
  const note = el.querySelector('.lens-note')
  function display() {
    el.dataset.pick = sample
    for (const b of el.querySelectorAll('.choose button')) b.setAttribute('aria-pressed',String(+b.dataset.pick === sample))
    population.innerHTML = cellField()
    list.innerHTML = (sample ? weekFour : baseline).map(([id,n])=>
      `<button data-isolate="${id}" aria-pressed="false">
        <svg viewBox="-23 -23 46 46" aria-hidden="true">${id===6
          ? '<use href="#lens-cell-6" transform="translate(-6 -6) rotate(-40) scale(.79)"/><use href="#lens-cell-5" transform="translate(6 6) rotate(-40) scale(.79)"/>'
          : `<use href="#lens-cell-${id}" transform="rotate(-40)"/>`}</svg>
        <span>${id===5 ? '<span class="lens-within">including </span>' : ''}${groups[id][0]}</span><b>${n}%</b>
      </button>`
    ).join('')
    note.textContent = sample ? 'At four weeks, the 84% is part of the 90%. Both figures refer to the whole sample.' : 'The four named groups account for 88% of the baseline sample.'
  }
  display()
  el.addEventListener('click', e=>{
    const pick=e.target.closest('button[data-pick]')
    if(pick && sample!==+pick.dataset.pick) {
      sample=+pick.dataset.pick
      display()
      trigger('sample')
      return
    }
    const row=e.target.closest('button[data-isolate]')
    if(!row) return
    const selected=row.getAttribute('aria-pressed') === 'true' ? null : row
    for(const b of list.children) b.setAttribute('aria-pressed', String(selected===b))
    const id=+row.dataset.isolate
    for(const cell of population.children) {
      const member = +cell.dataset.type===id || (id===6 && +cell.dataset.type===5)
      cell.classList.toggle('lens-dim', !!selected && !member)
    }
    const stage=el.parentElement.getBoundingClientRect()
    const lens=el.querySelector('.lens-glass')
    if(lens.getBoundingClientRect().bottom<stage.top+lens.clientHeight*.65)
      lens.scrollIntoView({block:'center',behavior:document.documentElement.classList.contains('paused')?'instant':'smooth'})
  })
}
