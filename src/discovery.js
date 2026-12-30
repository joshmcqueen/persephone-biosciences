// One circle is one percentage point in the same cohort, never one patient.
// Samples below the threshold are hollow. Light up the detected fraction.
const tests = [
  { name: 'B. infantis', missing: 92, approx: 'About 9 in 10', type: 'One specific microbe' },
  { name: 'Bifidobacterium', missing: 24, approx: 'About 1 in 4', type: 'The wider group' }
]
let choice = 0

function sampleField() {
  // Always keep the same positions. Broader detection lights up additional wells.
  return Array.from({length:100}, (_,n) => {
    const row = Math.floor(n/10), col = n % 10
    const angle = (n*137.5) % 360
    return `<span class="well" style="--turn:${angle}deg;--wave:${(row*.74+col*.26).toFixed(2)};--seed:${(n*47)%21}"><i></i></span>`
  }).join('')
}

export function discovery(links, source) {
  return `<div class="discovery-intro"><p class="kicker">My Baby Biome &nbsp;·&nbsp; Observational study</p>
    <h1>What was missing?</h1>
    <p>Researchers tested stool samples from 412 babies aged one to three months across 48 U.S. states.</p></div>
    <div class="discovery-choices">
      <div class="d-select" role="group" aria-label="Compare what researchers could not detect in the same samples">
      ${tests.map(({name,missing,approx,type},i)=>`<button data-pick="${i}" aria-pressed="${i===choice}" aria-controls="bio-field" aria-label="${missing}% of samples had no detectable ${name}. ${type}.">
        <b>${missing}<span>%</span></b>
        <span class="test-title">No detectable <i>${name}</i><small>${approx} samples</small></span>
        <span class="test-arrow" aria-hidden="true">→</span></button>`).join('')}
      </div>
      <p class="d-group"><i>B. infantis</i> is one member of the wider <i>Bifidobacterium</i> group.</p>
    </div>
    <figure class="discovery-figure">
      <div class="bio-square">
        <div class="micro-view" aria-hidden="true"><div data-world="micro"></div></div>
        <div class="bio-wells" aria-hidden="true">${sampleField()}</div>
      </div>
      <figcaption id="bio-field" aria-live="polite" aria-atomic="true"></figcaption>
      <button class="d-zoom" type="button" aria-pressed="false">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7.4"/><path d="m16 16 5.3 5.3M7 10h6"/><path class="d-plus" d="M10 7v6"/></svg><span>Magnify a microbe</span>
      </button>
    </figure>
    <div class="discovery-foot"><div class="links">${links}</div><p class="source">${source}</p></div>`
}

export function bindDiscovery(el, trigger) {
  const wells = el.querySelectorAll('.well')
  const options = el.querySelectorAll('button[data-pick]')
  const zoom = el.querySelector('.d-zoom')
  const caption = el.querySelector('#bio-field')
  const micro = el.querySelector('[data-world]')
  function display(magnify) {
    const {name,missing} = tests[choice]
    el.dataset.pick = choice
    el.classList.toggle('is-magnified',magnify)
    micro.hidden=!magnify
    zoom.setAttribute('aria-pressed',String(magnify))
    zoom.querySelector('span').textContent = magnify ? 'Back to the samples' : 'Magnify a microbe'
    options.forEach((b,i)=>b.setAttribute('aria-pressed',String(choice===i)))
    wells.forEach((w,n)=>w.classList.toggle('lit',n<100-missing))
    caption.innerHTML = magnify ? 'Illustration of gut bacteria' :
      `<span class="sr">${name}. Each circle represents one percentage point.</span>
       <span class="d-key"><span><i></i>${missing}% undetected</span><span><i class="lit"></i>${100-missing}% detected</span></span>
       <span class="d-units" aria-hidden="true">Each circle represents 1% of the samples.</span>`
  }
  options.forEach((b,i)=>b.onclick=()=>{
    if(choice===i&&!el.classList.contains('is-magnified'))return
    if(el.classList.contains('is-magnified'))trigger('close')
    choice=i
    display(false)
    const field=el.querySelector('.bio-square')
    const viewport=el.parentElement.getBoundingClientRect()
    if(field.getBoundingClientRect().top>viewport.bottom-90) field.scrollIntoView({block:'center',behavior:document.documentElement.classList.contains('paused')?'instant':'smooth'})
  })
  zoom.onclick=()=>{
    const magnify=!el.classList.contains('is-magnified')
    display(magnify)
    trigger(magnify?'magnify':'close')
  }
  display(false)
}
