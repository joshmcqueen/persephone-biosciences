import {asset} from './asset.js'
// November 2026 presentation, slides 11–12. Preserve each speaker's own words.
const voices = [
  {
    label: 'Dr. Altmann', name: 'Dr. Tanya Altmann, MD',
    role: 'Pediatrician · Author · AAP leader',
    excerpt: 'Persephone’s synbiotic is designed to restore what nature intended every baby to have.',
    text: 'I recommend that babies receive infant-specific probiotics because the first months of life are when the gut microbiome and immune system are being ‘programmed’ for lifelong health. Persephone’s synbiotic is designed to restore what nature intended every baby to have.',
    image: 'altmann.png', alt: 'Dr. Tanya Altmann, left, with Dr. Stephanie Culler at the Persephone booth.',
    action: 'Read the endorsement'
  },
  {
    label: 'Eczema', name: 'Parent of an infant with moderate-to-severe eczema',
    excerpt: 'Results may be due to other variables too, but there’s been a huge improvement in skin look, skin feel, decreased fussiness, increased nighttime sleep and overall well-being.',
    text: 'My infant has ‘moderate to severe eczema’ and nothing seemed to help, including topical steroids. We’ve bought all the creams and lotions, tried other probiotics, eliminated fragrances, etc. and still nothing. He had been suffering for about 8 months of waking up every few hours, scratching deep bloody valleys into his skin. We started in October and about 1 week in, started seeing changes. We finally had some patches of that baby soft skin. We’re still shocked. Results may be due to other variables too, but there’s been a huge improvement in skin look, skin feel, decreased fussiness, increased nighttime sleep and overall well-being. Eczema sucks. Thank you for your product.',
    motif: 'blue'
  },
  {
    label: 'Digestion', name: 'Parent of a 3-month-old',
    excerpt: 'He was able to release gas much easier, he wasn’t colicky and was sleeping longer stretches, and his poop became more regular.',
    text: 'My little man is almost 3 months old and had a lot of issues with painful gas, colicky symptoms, and was dealing with constipation. I was about to change his formula when I found Persephone. It took less than a week of using it to see a huge difference in my baby’s behavior. He was able to release gas much easier, he wasn’t colicky and was sleeping longer stretches, and his poop became more regular.',
    motif: 'blue'
  },
  {
    label: 'Sleep & allergies', name: 'Parent of a toddler with food allergies',
    excerpt: 'We gave it to her yesterday and she had her longest sleep ever at night (13 hrs).',
    text: 'We gave it to her yesterday and she had her longest sleep ever at night (13 hrs). Additionally, she’s now tolerating quail eggs and even regular eggs fairly well and we have been able to include these in her regular diet, which is a fantastic development given her previous allergies.',
    motif: 'violet'
  },
  {
    label: 'Michaela', name: 'Michaela', role: 'Parent of a 6.5-month-old with severe eczema',
    title: 'Possibly ‘cured’ 7-month-old eczema?', source: 'Verified review · “1 month ago” in the original',
    excerpt: 'Nothing was really working to fix his eczema — this was the only thing introduced that actually correlates to his skin getting better.',
    text: 'My 6.5-month-old has been on it for 3 weeks straight, and his eczema has drastically improved. I’m no longer using hydrocortisone on him. Nothing was really working to fix his eczema — this was the only thing introduced that actually correlates to his skin getting better.',
    image: 'review-1.jpg', alt: 'Michaela’s photos of her infant’s cheek before use and after three weeks.',
    duration: '3 weeks'
  },
  {
    label: 'Kailey R.', name: 'Kailey R.', role: 'Parent of a 6-month-old with eczema',
    title: 'It works!!', source: 'Verified review · Amazon',
    excerpt: 'This has tremendously helped our 6-month-old’s eczema. We ordered the Tiny Health gut test and this was one of the suggested pre/probiotics. We’ve been using it for about 20 days.',
    text: 'This has tremendously helped our 6-month-old’s eczema. We ordered the Tiny Health gut test and this was one of the suggested pre/probiotics. We’ve been using it for about 20 days.',
    image: 'review-2.jpg', alt: 'Kailey’s photos of her infant’s cheek before use and after 20 days.',
    duration: '20 days'
  }
];

const photoIcon = '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.6"><path d="M2 6h4l1.5-2h5L14 6h4v10H2Z"/><circle cx="10" cy="10.8" r="3"/></svg>';
const action = v => v.action || (v.duration ? 'View the original review and photos' : 'Read the full review');

function illustration(v) {
  if (v.motif) return `<div class="pv-motif" aria-hidden="true"><img src="${asset(`brand/${v.motif}.png`)}" alt=""></div>`;
  const img = `<img src="${asset(`brand/${v.image}`)}" alt="${v.alt}">`;
  if (v.duration) return `<figure class="pv-photos">
    <button type="button" data-voice-view aria-label="${action(v)} from ${v.name}" aria-haspopup="dialog">${img}</button>
    <figcaption>Family photos · Before and after ${v.duration.replace(' ', '&nbsp;')}</figcaption>
  </figure>`;
  return `<figure class="pv-portrait">
    <img class="pv-petal" src="${asset('brand/blue.png')}" alt="">
    ${img}
    <figcaption>Dr. Altmann with Dr. Stephanie Culler</figcaption>
  </figure>`;
}

function account(i) {
  const v = voices[i];
  return `<div class="pv-letter" data-voice-index="${i}">
    <div class="pv-words">
      <blockquote>${v.excerpt}<span aria-hidden="true">”</span></blockquote>
      <div class="pv-signature"><strong>${v.name}</strong>${v.role ? `<span>${v.role}</span>` : ''}</div>
      <button class="pv-read" data-voice-view type="button" aria-haspopup="dialog">${action(v)}</button>
    </div>
    ${illustration(v)}
  </div>`;
}

function detail(i) {
  const v = voices[i];
  return `<div class="pv-detail">
    ${v.role ? `<p>${v.role}</p>` : ''}
    ${v.title ? `<p class="pv-source">Five stars · ${v.source}</p><h3>“${v.title}”</h3>` : ''}
    <blockquote>“${v.text}”</blockquote>
    ${v.image ? `<img src="${asset(`brand/${v.image}`)}" alt="${v.alt}">` : ''}
    ${v.duration ? '<p>Persephone describes two unsolicited five-star reviews from parents whose infants had moderate-to-severe eczema despite creams, steroids and elimination diets. Both parents reported visible changes in the first month.</p>' : ''}
    <p class="pv-source">${i === 0 ? 'Pediatrician endorsement' : 'Personal experience'} · Persephone Biosciences, November 2026, slide ${v.duration ? '12' : '11'}. These accounts cannot establish what caused a change.</p>
  </div>`;
}

export function voicesScene() {
  return `<section class="pv-voices" aria-labelledby="pv-heading">
    <div class="pv-intro">
      <h2 id="pv-heading">In their own words.</h2>
      <p>A pediatrician and five families share their experiences. These accounts can’t establish cause and effect.</p>
    </div>
    <div class="pv-tabs" role="tablist" aria-label="Endorsement and family reviews">
      ${voices.map((v, i) => `<button type="button" role="tab" id="pv-tab-${i}" data-voice="${i}"
        aria-controls="pv-voice" aria-selected="${!i}" tabindex="${i ? -1 : 0}"
        ${v.duration ? `aria-label="${v.name}, review with photos"` : ''}>${v.duration ? photoIcon : ''}${v.label}</button>`).join('')}
    </div>
    <div id="pv-voice" role="tabpanel" aria-labelledby="pv-tab-0">${account(0)}</div>
  </section>`;
}

export function bindVoices(el, show) {
  const root = el.querySelector('.pv-voices');
  const tabs = [...root.querySelectorAll('[data-voice]')];
  const panel = root.querySelector('#pv-voice');
  let index = 0;
  function select(i) {
    if (i === index) return;
    tabs[index].setAttribute('aria-selected', 'false');
    tabs[index].tabIndex = -1;
    tabs[i].setAttribute('aria-selected', 'true');
    tabs[i].tabIndex = 0;
    panel.setAttribute('aria-labelledby', tabs[i].id);
    panel.innerHTML = account(i);
    index = i;
  }
  root.addEventListener('click', event => {
    const tab = event.target.closest('[data-voice]');
    if (tab) select(Number(tab.dataset.voice));
    if (event.target.closest('[data-voice-view]')) show(voices[index].name, detail(index));
  });
  root.addEventListener('keydown', event => {
    const tab = event.target.closest('[data-voice]');
    if (!tab || event.altKey || event.ctrlKey || event.metaKey) return;
    const keys = {ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1};
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    select(keys[event.key]);
    tabs[index].focus();
  });
}
