import {asset} from './asset.js'
import {traction} from './business-data.js'
import {detail} from './buttons.js'

let selection = 0
const labels = [
  'people joined the waitlist before launch',
  'of first-time buyers chose a monthly subscription',
  'of subscribers were still active at three months',
]

// Each percentage gets a fresh scale. There is no assumption here about
// what share of the prelaunch waitlist converted into buyers.
function scale(percent) {
  return `<div class="tr-units">${Array.from({length:100},(_,i)=>
    `<i${i<percent ? ` class="tr-lit" style="--lag:${i*7}ms"` : ''}></i>`
  ).join('')}</div>`
}

function vignette(index) {
  if (!index) return `<div class="tr-launch">
    <img src="${asset('images/hand.webp')}" alt="An infant holding a parent’s finger">
    <span>Direct sales began in September 2025.</span></div>`

  const pct = traction[index].value
  const plot = scale(parseInt(pct,10))
  if (index===1) return `<div class="tr-stage tr-shop" aria-hidden="true">
    <div class="tr-paper">
      <img src="${asset('brand/logo.png')}" alt="">
      <div class="tr-stub">First purchase</div>
      <b>${pct}</b><span>chose a monthly subscription</span>
      ${plot}
      <div class="tr-barcode"></div>
    </div>
  </div>`

  return `<div class="tr-stage tr-retention" aria-hidden="true">
    <div class="tr-calendar">
      <div class="tr-band">Month three</div>
      <div class="tr-page"><b>${pct}</b>
        <span>of subscribers still active</span>${plot}
      </div>
      <div class="tr-flip"></div>
      <div class="tr-loops">${'<i></i>'.repeat(8)}</div>
    </div>
  </div>`
}

export function demand() {
  return `<div class="tr-intro">
      <p class="kicker">First six months &nbsp;·&nbsp; Direct sales</p>
      <h1>Do families<br><em>come back?</em></h1>
      <div class="tr-list" role="group" aria-label="Explore customer milestones">
        ${traction.map((d,i)=>`<button type="button" data-pick="${i}" aria-pressed="${i===selection}" aria-controls="tr-visual">
          <b>${d.value}</b><span>${labels[i]}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>
        </button>`).join('')}
      </div>
    </div>
    <div id="tr-visual" aria-live="polite" aria-atomic="true">${vignette(selection)}
      <span class="sr">${traction[selection].detail}</span>
    </div>
    <div class="tr-info">
      <div class="links">${detail('momentum','Production, press &amp; growth')}</div>
      <p class="source">Persephone reported manufacturing more than 1.5 million doses in its first year. Sales volume was undisclosed.</p>
    </div>`
}

export function bindDemand(el,trigger) {
  const all = el.querySelectorAll('.tr-list button')
  const stage = el.querySelector('#tr-visual')
  el.dataset.pick = selection
  all.forEach((button,index) => button.addEventListener('click',()=>{
    if (index === selection) return
    selection=index
    el.dataset.pick=index
    all.forEach((item,i)=>item.setAttribute('aria-pressed',String(i===index)))
    stage.innerHTML=vignette(index)+`<span class="sr">${traction[index].detail}</span>`
    trigger(['close','receipt','calendar'][index])
  }))
}
