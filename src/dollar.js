// Scale the company's projected gross margin to one dollar of revenue.
// Interactive scenarios deliberately stay inside the stated range.
function engraving() {
  const petals = (n,width,length) => Array.from({length:n},(_,i)=>
    `<ellipse rx="${width}" ry="${length}" transform="rotate(${180*i/n})"/>`).join('')
  const lines = Array.from({length:78},(_,i)=>
    `<path transform="translate(0 ${i*4-37})" d="M0 10 Q50 -10 100 10 T200 10 T300 10 T400 10 T500 10 T600 10 T700 10"/>`).join('')
  return `<svg class="dollar-ink" viewBox="0 0 700 230" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".9">
    <defs>
      <g id="printed-petal">${petals(34,37,121)}${petals(40,28,98)}${petals(26,17,66)}</g>
      <g id="printed-small">${petals(18,8,26)}</g>
    </defs>
    <g opacity=".2">${lines}</g>
    <g opacity=".44"><use href="#printed-petal" x="110" y="115"/><use href="#printed-petal" x="590" y="115"/></g>
    <g opacity=".65"><use href="#printed-small" x="39" y="39"/><use href="#printed-small" x="39" y="191"/><use href="#printed-small" x="661" y="39"/><use href="#printed-small" x="661" y="191"/></g>
    <path d="M35 13H665Q665 35 687 35V195Q665 195 665 217H35Q35 195 13 195V35Q35 35 35 13Z" stroke-width="2"/>
    <rect x="7" y="7" width="686" height="216" stroke-width="1.2"/>
    <g transform="translate(350 115)" opacity=".58"><ellipse rx="108" ry="93"/><ellipse rx="104" ry="89"/></g>
  </svg>`
}

export function dollar() {
  return ['Where does a dollar go?',`
    <div class="dollar">
      <p>Persephone’s forecast assumes a gross margin of about <b>70–80%</b>. Move the slider to see how that changes each dollar of revenue.</p>
      <div class="dollar-bill" aria-hidden="true">${engraving()}<div class="dollar-medallion"><strong>$1</strong><span>Revenue</span></div><i></i></div>
      <div class="dollar-breakdown">
        <div><span>Gross profit</span><b data-sum="profit">70¢</b></div>
        <div><span>Cost of goods</span><b data-sum="cost">30¢</b></div>
      </div>
      <div class="dollar-range">
        <label for="gross">Illustrative gross margin</label><output for="gross">70%</output>
        <input type="range" min="70" max="80" step="1" value="70" id="gross">
        <span>70%</span><span>80%</span>
      </div>
      <p class="credit">Gross profit is what remains after the cost of goods, before marketing and other operating expenses. These are projections.</p>
    </div>`,'margin-detail',bindDollar]
}

function bindDollar(root) {
  const control=root.querySelector('#gross')
  const bill=root.querySelector('.dollar-bill')
  const readout=root.querySelector('output')
  const profit=root.querySelector('[data-sum=profit]')
  const cost=root.querySelector('[data-sum=cost]')
  function refresh(){
    const n=control.valueAsNumber
    bill.style.setProperty('--profit',n+'%')
    readout.value=n+'%'
    profit.textContent=n+'¢'
    cost.textContent=(100-n)+'¢'
    control.setAttribute('aria-valuetext',n+' percent, '+n+' cents gross profit and '+(100-n)+' cents cost of goods')
  }
  control.addEventListener('input',refresh)
  refresh()
}
