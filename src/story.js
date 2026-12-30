import {asset} from './asset.js'
import {strainNetwork,selectNetwork} from './illustrations.js'
import {interviews} from './people-data.js'
import {artemis} from './dishes.js'
import {infant,bindInfant} from './lens.js'
import {demand,bindDemand} from './traction.js'
import {discovery,bindDiscovery} from './discovery.js'
import {channels} from './business-data.js'
import {detail} from './buttons.js'
const ext=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`
const interview=i=>ext(interviews[i].url,interviews[i].title)
const label=text=>`<p class="kicker">${text}</p>`
const controls=(title,list,selected=0)=>`<div class="choose" role="group" aria-label="${title}">${list.map((name,i)=>`<button data-pick="${i}" aria-pressed="${selected===i}">${name}</button>`).join('')}</div>`
const essay=(id,html)=>`<section class="essay e-${id}">${html}</section>`
const plusFlower=`<svg aria-hidden="true" viewBox="0 0 32 32">${Array.from({length:8},(_,i)=>`<ellipse cx="16" cy="9" rx="3.4" ry="7.4" transform="rotate(${45*i} 16 16)"/>`).join('')}</svg>`
const species=[
 ['B. infantis','Two strains','PB-01 & PB-02','These bacteria can use complex sugars in human milk. They were undetectable in most samples in My Baby Biome.'],
 ['B. longum','One strain','PB-03','Persephone selected this strain in part for its potential to limit the growth of <i>C. perfringens</i>, a bacterium that can cause illness.'],
 ['B. breve','One strain','PB-04','Persephone is studying how this microbe works with <i>B. longum</i> and how the compounds they make might support immune development.']
]
const memory={channels:2}
const renderers={
 opening:()=>`<div class="copy">${label('Seed extension &nbsp;·&nbsp; November 2026')}<h1>Bringing the gut<br>microbiome back<br><em>into bloom.</em></h1><p class="lead">A daily blend of probiotics and prebiotics for the first three years of life.</p><button class="primary" data-step="1">${plusFlower}Begin the story</button></div>`,
 founders:()=>`<div class="copy">${label('San Diego &nbsp;·&nbsp; Founded in 2017')}<h1>Driven by science,<br>guided by <em>motherhood.</em></h1>
 <p>Stephanie Culler lost both grandmothers to cancer as a teenager. She and fellow chemical engineer Stephen Van Dien spent Persephone’s first five years studying cancer. Then a pediatrician’s question drew her attention to the very start of life.</p>
 <div class="figures"><div><strong>$24M</strong>raised by November 2026</div><div><strong>18</strong>patents and applications</div></div>
 <div class="links">${detail('company','Founders & backers')}${interview(0)}</div></div>
 <figure class="editorial"><img src="${asset('brand/founder-wide.jpg')}" alt="Stephanie and Elizabeth smiling outdoors"><figcaption>Co-founder and CEO Stephanie Culler with her daughter, Elizabeth.</figcaption></figure>`,
 biome:()=>discovery(detail('cohort','Follow-up & sources')+detail('category','Probiotics market'),
   `Persephone funded the ${ext('https://pmc.ncbi.nlm.nih.gov/articles/PMC12187928/','2025 study')}. &nbsp;·&nbsp; Founder interview on ${interview(2)}`),
 platform:()=>`<div class="copy">${label('Persephone’s research platform')}<h1>From 50 terabytes<br>to <em>four strains.</em></h1>
 <p>Persephone’s AI models sifted through microbial data to identify thousands of possible combinations. Lab testing on a chip helped narrow the field to a handful.</p>
 <div class="links">${detail('network','Screening & network analysis')}</div>
 <p class="source">Hear Culler explain the models on ${interview(1)} at 29:37.</p></div>
 <div class="network"><div class="network-graphic">${strainNetwork()}</div><div class="net-key">Solid lines show positive associations. Dashed lines show negative ones. <button data-detail="networkImage" aria-haspopup="dialog">View full network</button></div>
 ${controls('Select a strain group',species.map(s=>`<i>${s[0]}</i>`))}<div class="response" aria-live="polite"></div></div>`,
 products:()=>`<div class="copy">${label('Daily synbiotics &nbsp;·&nbsp; Birth to 36 months')}<h1>Bloom <em>&amp;</em> Thrive</h1>
 <p>A synbiotic pairs live bacteria with nutrients they can use. Both formulas combine four strains with sugars found in human milk.</p>
 ${controls('Compare formulas',['Bloom','Thrive'])}<div class="response" aria-live="polite"></div>
 <div class="links">${detail('formulas','Ingredients & certification')}${detail('comparison','Compare 7 brands')}</div></div>
 <div class="cartons"><img src="${asset('brand/bloom.svg')}" alt="Bloom infant carton with its blue flower"><img src="${asset('brand/thrive.svg')}" alt="Thrive toddler carton with its violet flower"></div>`,
 packet:()=>`<div class="copy">${label('The daily serving')}<h1>Inside the <br><em>packet.</em></h1>
 <p>Four strains of live bacteria feed on four types of sugar found in human milk.</p>
 <div class="links">${detail('contents','How it works')}
 <button data-tear class="replay"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 4v6h6M4.6 9.3a8 8 0 1 1-.25 5.5"/></svg><span>Replay</span><span>Show packet</span><span>See inside</span></button></div></div>
 <figure class="packet-view" aria-label="An illustration of the synbiotic blend">
   <img class="packet-brand" hidden src="${asset('brand/blue.png')}" alt="">
   <div data-world="powder" aria-hidden="true"></div>
   <figcaption class="packet-key">
      <svg viewBox="0 0 1000 1000" aria-hidden="true">
        <path d="M35 177H212L361 347"/><circle cx="361" cy="347" r="6"/>
        <path d="M965 823H795L697 651"/><circle cx="697" cy="651" r="6"/>
      </svg>
      <span>Probiotics</span><span>Prebiotics</span>
   </figcaption>
   <span class="sr">Powder pours from a Bloom packet. In the magnified view, the blue and violet bacteria are probiotics. The golden chains are prebiotic sugars that the bacteria can break down for food.</span>
 </figure>`,
 artemis, infant,
 survey:()=>`<div class="copy">${label('Company survey &nbsp;·&nbsp; 70 parents')}
   <h1><em>About 7 in 10</em><br> parents reported better digestion.</h1>
   <div class="survey-meter"><div class="survey-flowers" aria-hidden="true">${Array.from({length:10},(_,j)=>`<span style="--j:${j}">${plusFlower}</span>`).join('')}</div><b>72%</b></div>
   <p>Persephone asked parents of infants and toddlers what they noticed after one month of use. This survey had no placebo group.</p>
   <div class="links">${detail('surveyResults','All 8 survey results')}${detail('claims','Company claims')}</div>
   <p class="source">Culler discusses newborn gut health on ${interview(3)}.</p></div>
   <div class="survey-family">
    <svg viewBox="-250 -250 500 500" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".92">${Array.from({length:32},(_,i)=>`<ellipse cx="0" cy="0" rx="112" ry="244" transform="rotate(${i*5.625})"/>`).join('')}</svg>
    <img src="${asset('brand/parent.png')}" alt="A mother kissing her infant, from the company presentation">
   </div>`,
 demand,
 channels:()=>`<div class="copy">${label('Business model &nbsp;·&nbsp; November 2026')}<h1>Three sources<br>of <em>revenue.</em></h1>
 <div class="routes">${channels.map((c,i)=>`<button data-pick="${i}"><span>${c.label}</span><small>${c.status}</small></button>`).join('')}</div></div>
 <div class="channelView"><div class="response" aria-live="polite"></div><div class="links">${detail('outreach','Pediatric outreach')}${detail('partners','Research partners')}</div></div>`,
 contact:()=>`<div class="copy">${label('Persephone Biosciences')}<h1>A healthier<br>generation<br><em>starts here.</em></h1>
 <p><b>Stephanie Culler, PhD</b><br>CEO and co-founder</p>
 <p><a href="mailto:sculler@persephonebiome.com">sculler@persephonebiome.com</a><br>${ext('https://www.instagram.com/persephone.bio/','@persephone.bio')}</p>
 <div class="links"><button class="primary" data-go="appendix">Explore the appendix</button></div></div>`
}
export const story=id=>essay(id,renderers[id]())
const plates={opening:'flower-wide',contact:'violet-wide',biome:'biome'}
export function bindStory(el,id,canvas,trigger){
 if(plates[id])canvas.innerHTML=`<div class="plate"><img src="${asset(`images/${plates[id]}.webp`)}" alt=""></div>`
 if(id==='biome')return bindDiscovery(el,trigger)
 if(id==='infant')return bindInfant(el,trigger)
 if(id==='demand')return bindDemand(el,trigger)
 if(id==='packet'){
   const layer=el.querySelector('[data-world]')
   const replay=el.querySelector('[data-tear]')
   replay.onclick=()=>{
     const still=document.documentElement.classList.contains('paused') || !layer.classList.contains('ready')
     const showPack=still && !el.classList.contains('show-pack')
     el.classList.toggle('show-pack',showPack)
     trigger(still?(showPack?'pack':'blend'):'open')
   }
   return
 }
 const response=el.querySelector('.response')
 if(!response)return
 const change=i=>{
   memory[id]=i
   el.dataset.pick=i
   for(const b of el.querySelectorAll('[data-pick]'))b.setAttribute('aria-pressed',String(+b.dataset.pick===i))
   if(id==='platform'){
     selectNetwork(el,i)
     const [,count,code,copy]=species[i]
     response.innerHTML=`<h2>${count} &nbsp;·&nbsp; ${code}</h2><p>${copy}</p>`
   }
   if(id==='products'){
    el.querySelectorAll('.cartons img').forEach((img,j)=>img.setAttribute('aria-hidden',String(i!==j)))
    response.innerHTML=`<h2>${i?'Toddlers · 12–36 months':'Infants · 0–12 months'}</h2><p>${i?'5 billion':'1 billion'} AFU of live bacteria, 1 g of prebiotics and 400 IU of vitamin D3. ${i?'':'That’s 100% of the infant daily value for vitamin D.'}</p>`
   }
   if(id==='channels'){
     const c=channels[i]
     response.innerHTML=`<h2>${['15%','14 days','$10M+'][i]}</h2>${c.points.map(s=>`<p>${s}</p>`).join('')}`
   }
 }
 change(memory[id]??0)
 el.addEventListener('click',e=>{
   const pick=e.target.closest('[data-pick]')
   if(pick&&pick!==el)change(+pick.dataset.pick)
 })
}
