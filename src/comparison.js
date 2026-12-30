import {asset} from './asset.js'
// Persephone's November 2026 comparison (slide 7), limited to the products shown.
const brands = ['Persephone', 'BioGaia', 'Culturelle', 'Lovebug', 'Seed', 'Evivo', 'Kendamil']
const criteria = [
  ['All three bacteria', 'Four strains', [1, 0, 0, 0, 0, 0, 0]],
  ['Clinical research', 'My Baby Biome & ARTEMIS', [1, 1, 1, 0, 1, 1, 0]],
  ['Matched prebiotics', 'Matched HMOs', [1, 0, 0, 0, 0, 0, 0]],
  ['Vitamin D', '100% DV in Bloom', [1, 1, 1, 0, 0, 0, 0]],
  ['Clean Label certified', 'First 1,000 Days', [1, 0, 0, 0, 0, 1, 1]],
]
const ages = ['0–36 months', '0+ months', '12+ months', '0–4 years', '3–17 years', '0+ months', '0+ months']

function mark(yes) {
  return `<svg aria-hidden="true" class="cmp-mark ${yes ? 'cmp-yes' : 'cmp-no'}" viewBox="0 0 24 24">
    <path d="${yes ? 'M7 12l4 5 6-10' : 'M7 12h10'}"/>
  </svg>`
}

export function comparison() {
  const header = brands.map(brand =>
    `<th scope="col"><img src="${asset(`brand/${brand.toLowerCase()}.png`)}" width="84" height="62" alt="">${brand}</th>`
  ).join('')
  const rows = criteria.map(([criterion, note, values], row) =>
    `<tr><th scope="row">${criterion}</th>${values.map((yes, i) => {
      const older = row === 0 && [3, 5].includes(i)
      const detail = i === 0 ? note : older ? 'Older strain*' : ''
      return `<td><span class="sr">${yes ? 'Yes' : 'No'}</span>${mark(yes)}${detail ? `<small>${detail}</small>` : ''}</td>`
    }).join('')}</tr>`
  ).join('')
  return `<div class="cmp">
    <div class="cmp-key">
      <strong>Persephone’s assessment · November 2026</strong>
      <span>${mark(true)} Meets criterion</span><span>${mark(false)} Does not meet</span>
    </div>
    <div class="cmp-cue">Scroll sideways to compare all seven brands <span aria-hidden="true">↔</span></div>
    <div class="cmp-scroll" role="region" tabindex="0" aria-label="Compare seven products by ingredient, research, certification and age" data-noswipe>
      <table aria-describedby="cmp-notes">
        <colgroup><col class="cmp-criteria"><col class="cmp-featured"><col span="6"></colgroup>
        <thead><tr><th scope="col">Product</th>${header}</tr></thead>
        <tbody>${rows}
          <tr><th scope="row">Age range</th>${ages.map(age => `<td>${age}</td>`).join('')}</tr>
        </tbody>
      </table>
    </div>
    <div id="cmp-notes">
      <p>Persephone checks for <i>B. infantis</i>, <i>B. breve</i> and <i>B. longum</i> together. Its four strains include two of <i>B. infantis</i>. The prebiotic row checks for nutrients matched to those bacteria, such as human milk oligosaccharides (HMOs).</p>
      <p><b>*</b> Persephone describes the <i>B. infantis</i> strains in Lovebug and Evivo as older. It says many competitors use strains isolated over 60 years ago. The comparison gives no isolation dates for individual products.</p>
      <p>The table covers only the products shown. The research row records whether Persephone cites clinical research for each brand. The products have no head-to-head results in this comparison.</p>
    </div>
  </div>`
}
