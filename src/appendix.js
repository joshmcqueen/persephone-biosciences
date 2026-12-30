import {asset} from './asset.js'
import { interviews } from './people-data.js'
import { companyUpdates } from './business-data.js'

// Keep the deck's publisher edition alongside the free full text in PubMed Central.
const publisherCopy = 'https://www.nature.com/articles/s42003-025-08274-7.epdf?sharing_token=6BN-wzje1o-mUPnyvcdWJtRgN0jAjWel9jnR3ZoTv0OuYSXYlu22kcEog9pd3OloHJPVnSBi_nXqjGQMvmkonK7wE8Q0ig2JIih-0Gj-ih8Kz27pZWZBAT__wxT-sF8k6Bai0DoKVSS8j26sx_r_5_dCSENPdi49PDqNAAT7NHI%3D'

const studies = [
  {
    title: 'My Baby Biome™',
    date: 'June 2025',
    description: 'This observational study in Communications Biology examined gut bacteria in 412 U.S. infants across 48 states.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12187928/',
  },
  {
    title: 'The ARTEMIS trial',
    date: 'August 2026',
    description: 'Pediatric Research published this randomized trial comparing a synbiotic with placebo in 114 infants and toddlers.',
    url: 'https://www.nature.com/articles/s41390-026-05318-4',
  },
  {
    title: 'Review of early gut development',
    date: 'December 2025',
    description: 'In Cell Host & Microbe, Richard Insel and colleagues review ways to restore a Bifidobacterium community in early infancy.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41380667/',
  },
]

const coverage = [
  {
    title: 'Springer Nature',
    date: 'June 24, 2025',
    description: 'In her Behind the Paper blog post, Stephanie Culler describes the questions that led to My Baby Biome.',
    image: 'nature.jpg',
    url: 'https://communities.springernature.com/posts/most-u-s-babies-lack-key-gut-bacteria-increasing-risk-for-allergies-and-other-chronic-health-issues',
  },
  {
    title: 'Scientific American',
    date: 'July 8, 2025',
    description: 'Rachel Nuwer explores the association between gut bacteria in infancy and later allergies, asthma and eczema.',
    image: 'scientific-american.jpg',
    url: 'https://www.scientificamerican.com/article/gut-microbe-deficiency-in-u-s-babies-tied-to-asthma-allergies-autoimmune/',
  },
  {
    title: 'Axios',
    date: 'August 12, 2025',
    description: 'Carly Mallenbaum looks at growing interest in infant probiotics and the choices parents face.',
    image: 'axios.jpg',
    url: 'https://www.axios.com/2025/08/12/baby-gut-health-probiotics-prebiotics',
  },
]

const topics = [
  {
    id: 'research', label: 'Research', items: studies,
    image: 'publication.png', alt: 'First page of the My Baby Biome study in Communications Biology',
    url: publisherCopy, caption: 'Open the publisher’s PDF',
    note: 'Persephone funded My Baby Biome and ARTEMIS.',
  },
  {
    id: 'press', label: 'Press', items: coverage,
    image: 'kusi.jpg', alt: 'Stephanie Culler and Danica McAdam on KUSI News',
    url: 'https://www.youtube.com/watch?v=o34BJDkTZXo', caption: 'Watch Good Morning San Diego',
    note: 'On July 6, 2025, Persephone co-founder and CEO Dr. Stephanie Culler spoke with KUSI’s Danica McAdam about the My Baby Biome findings.',
  },
  {
    id: 'interviews', label: 'Interviews', items: interviews,
    image: 'founder.jpg', alt: 'Stephanie Culler with her daughter Elizabeth',
    caption: 'Stephanie Culler in conversation',
  },
  {
    id: 'updates', label: 'Updates',
    items: companyUpdates.map(({ label, date, detail, url }) => ({ title: label, date, description: detail, url })).reverse(),
    image: 'products.png', alt: 'Bloom and Thrive cartons and stick packs',
    caption: 'Company announcements',
  },
]

let selected = 0
const external = 'target="_blank" rel="noopener noreferrer"'

function feature({ image, alt, caption, note, url }) {
  const content = `
    <span class="ap-art"><img src="${asset(`brand/${image}`)}" alt="${alt}"></span>
    <span class="ap-caption">${caption}</span>`
  return `<div class="ap-feature">
    ${url ? `<a href="${url}" ${external}>${content}</a>` : content}
    ${note ? `<p>${note}</p>` : ''}
  </div>`
}

function entry({ title, description, date, url, image }) {
  return `<li>
    <a href="${url}" ${external}>
      ${image ? `<img class="ap-thumb" src="${asset(`brand/${image}`)}" alt="">` : ''}
      <span class="ap-copy">
        <span class="ap-line"><strong>${title}</strong><span class="ap-date">${date}</span></span>
        <span class="ap-description">${description}</span>
      </span>
    </a>
  </li>`
}

export function appendixScene() {
  return `<section class="ap-library" aria-labelledby="ap-heading">
    <div class="ap-head">
      <h2 id="ap-heading">Appendix</h2>
      <div class="ap-topics" role="tablist" aria-label="Further reading">
        ${topics.map(({ id, label }, i) => `
          <button type="button" id="ap-tab-${id}" role="tab" aria-controls="ap-${id}"
            aria-selected="${selected === i}" tabindex="${selected === i ? 0 : -1}">${label}</button>`).join('')}
      </div>
    </div>
    ${topics.map((topic, i) => `
      <div class="ap-spread" role="tabpanel" id="ap-${topic.id}" aria-labelledby="ap-tab-${topic.id}" ${selected === i ? '' : 'hidden'}>
        ${feature(topic)}
        <ul class="ap-index">${topic.items.map(entry).join('')}</ul>
      </div>`).join('')}
  </section>`
}

export function bindAppendix(el) {
  const root = el.querySelector('.ap-library')
  const tabs = [...root.querySelectorAll('[role="tab"]')]
  const panels = [...root.querySelectorAll('[role="tabpanel"]')]
  function select(index) {
    if (index === selected) return
    selected = index
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === selected))
      tab.tabIndex = i === selected ? 0 : -1
      panels[i].hidden = i !== selected
    })
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i))
    tab.addEventListener('keydown', event => {
      if (event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return
      const targets = {
        ArrowRight: (i + 1) % tabs.length,
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        Home: 0, End: tabs.length - 1,
      }
      const index = targets[event.key]
      if (!Number.isInteger(index)) return
      event.preventDefault()
      select(index)
      tabs[index].focus()
    })
  })
}
