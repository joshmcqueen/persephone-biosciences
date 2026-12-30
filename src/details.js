import {asset} from './asset.js'
import {comparison} from './comparison.js'
import {dollar} from './dollar.js'
import {scienceDetails} from './scienceDetails.js'
import {pediatricOutreach, companyUpdates, probiotics,categoryContext as market} from './business-data.js'
const link=(url,text)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`
const update=i=>{const o=companyUpdates[i];return `<p>${link(o.url,o.label+' · '+o.date)}<br>${o.detail}</p>`}
const logos=['yc','brightedge','pioneer','y50','mesa','ocampo','susa','first-bight','capita3']
const aml='https://clinicaltrials.gov/study/NCT04638751'
const partnerCopy=`<p>Persephone’s multiyear research partnerships include Johnson &amp; Johnson in oncology, Kroger Health in food as medicine and Ginkgo Bioworks. The company reports more than $10 million in contracted recurring business revenue.</p>`
export const details={
 ...scienceDetails,
 dollar,
 originals:()=>['One infant’s original sample charts',`<div class="sampleCharts"><div><h3>Baseline</h3><img src="${asset('brand/baseline.png')}" alt="Sample before supplementation"><p>41% Clostridia, 21% <i>B. fragilis</i>, 17% Proteobacteria and 9% <i>B. longum</i>.</p></div><div><h3>After four weeks</h3><img src="${asset('brand/followup.png')}" alt="Sample after supplementation"><p>90% <i>Bifidobacterium</i> (84% <i>B. infantis</i>).</p></div></div><p class="credit">Persephone’s November 2026 presentation, slide 9. The two sets of labels describe different bacterial groups. They do not measure a change from 9% to 90% in the same organism.</p>`],
 networkImage:()=>['Microbes and metabolites',`<img class="large-network" src="${asset('brand/interactions.png')}" alt="Network from Persephone’s November 2026 presentation"><p class="credit">Blue points indicate bifidobacteria, purple points indicate other microbes and gray points indicate metabolites. Pinch to zoom on a touch screen.</p>`,'network-zoom'],
 company:()=>['The founders and their backers',`
 <div class="duo"><img src="${asset('people/culler.webp')}" alt=""><div><b>Stephanie Culler, PhD</b> · CEO and co-founder<br>A Caltech-trained chemical engineer with 20+ publications and patents in synthetic biology and microbial technology.</div></div>
 <div class="duo"><img src="${asset('people/van-dien.webp')}" alt=""><div><b>Stephen Van Dien, PhD</b> · CTO and co-founder<br>A UC Berkeley-trained chemical engineer with 30+ publications and patents in systems biology and metabolic engineering.</div></div>
 <h3>From oncology to early life</h3>${partnerCopy}
 <p>The company counts 18 granted patents and applications combined. They cover bacterial strains, synbiotic formulations, AI and bioinformatics.</p>
 <h3>$24 million raised by November 2026</h3>
 <p>First Bight Ventures and Propel Bio Partners co-led the ${link('https://persephone.bio/pages/press-persephone-biosciences-closes-15m-seed-financing-round','2022 seed round of $15 million')}. Persephone’s backers span technology, life sciences and consumer products.</p>
 <div class="logoStrip">${logos.map(l=>`<img src="${asset(`brand/${l}.png`)}" alt="">`).join('')}</div>
 <p class="credit">Y Combinator, American Cancer Society BrightEdge, Pioneer Fund, Fifty Years, Mesa Verde Venture Partners, Ocampo Capital, Susa Ventures, First Bight Ventures and Capita3.</p>`],
 category:()=>['The wider probiotics market',`<p>${market.demand} ${link(market.url,'McKinsey, 2024')}</p><h3>From $85 billion to a projected $188 billion</h3>
 <div class="generalMarket">${probiotics.map(d=>`<div><b>${d.label}</b><i style="height:${d.value/1.2}px"></i>${d.year}</div>`).join('')}</div>
 <p>${market.estimate} This global estimate spans the whole category. Persephone models its own addressable markets separately.</p>
 <p class="credit">${market.report} Figures in U.S. dollars, reproduced from the November 2026 presentation.</p><h3>Where the company sees an opening</h3><p>${market.thesis} Persephone argues that older products often have limited clinical research relevant to today’s infants.</p>
 <p class="credit">My Baby Biome, ${link('https://clinicaltrials.gov/study/NCT05472688','NCT05472688')}, appeared in ${link('https://pmc.ncbi.nlm.nih.gov/articles/PMC12187928/','Communications Biology in 2025')} after manuscript submission.</p>`],
 formulas:()=>['The two daily formulas',`
 <img src="${asset('brand/products.png')}" class="boxPhoto" alt="Original Bloom and Thrive cartons stacked beside coral sachets">
 <p>Each 30-day carton contains single-serving sticks. Persephone calls these its first precision synbiotics for early life, developed from My Baby Biome and studied in ARTEMIS.</p>
 <h3>${link('https://persephone.bio/products/bloom','Bloom')} · 0–12 months</h3><p>One billion active fluorescent units (AFU) of bacteria. The 400 IU of vitamin D3 provide 100% of the infant daily value.</p>
 <h3>${link('https://persephone.bio/products/thrive','Thrive')} · 12–36 months</h3><p>Five billion AFU of bacteria and 400 IU of vitamin D3. AFU measures the amount of active bacteria.</p>
 <h3>In both formulas</h3><p>Each stick includes 1 g of human milk oligosaccharides (HMOs), four probiotic strains and vitamin D3. The four prebiotics are 2′-fucosyllactose, lacto-N-tetraose, 6′-sialyllactose and 3′-sialyllactose.</p>
 <div class="duo"><img src="${asset('brand/clean-label.png')}" alt="First 1,000 Day Promise"><div><b>Clean Label Project</b><br>Persephone reports First 1,000 Days certification. The cartons also carry the company’s “Our science. Our strains.” seal.</div></div>
 <p class="credit">The retail range spans birth to 36 months. ARTEMIS enrolled children aged 2–24 months.</p>`],
 comparison:()=>['How the seven formulas compare',comparison(),'matrix'],
 momentum:()=>['Production, press and growth',`<div class="mediaRow"><img src="${asset('brand/aap.jpg')}" alt="Persephone exhibiting at the AAP Experience"><img src="${asset('brand/interview.jpg')}" alt="Stephanie Culler speaking on a podcast"><img src="${asset('brand/axios.jpg')}" alt="Axios coverage of baby probiotics"></div>
 <p>Persephone reports rising monthly direct sales, 8,000+ social followers and a positive response at the American Academy of Pediatrics meeting. Fifteen percent of customers bought for more than one child.</p>
 <p>Coverage includes <i>Scientific American</i>, ${link('https://www.axios.com/2025/08/12/baby-gut-health-probiotics-prebiotics','Axios')} and interviews available on Apple Podcasts and Spotify. The appendix collects articles, broadcasts and founder interviews.</p>
 <h3>Company announcements</h3>${update(0)}${update(2)}${update(3)}
 <p class="credit">The waitlist, first-time buyers and subscribers represent different populations. These rates cannot establish how many people on the waitlist stayed subscribed.</p>`],
 outreach:()=>['From pediatricians to retail',`<p>The company measures physician recommendations separately from the number of sites that distribute samples.</p>
 ${pediatricOutreach.map(o=>`<h3>${o.value} &nbsp;·&nbsp; ${o.label}</h3><p>${o.detail}</p>`).join('')}
 <h3>Samples and retail plans</h3>${update(4)}
 <p>The proposed 14-day entry pack would accompany a first national retail launch in early 2027. The company has not confirmed a retail award in the materials here.</p>`],
 partners:()=>['Research contracts and prospects',`${partnerCopy}<p>A further $6 million or more in potential contracts remains under discussion with infant formula companies and global nutrition and consumer health businesses.</p>
 <h3>Oncology</h3><p>The ${link(aml,'ARGONAUT study')} examines how the microbiome relates to the response to cancer treatment. ${link('https://www.prnewswire.com/news-releases/persephone-biosciences-announces-collaboration-with-janssen-for-colorectal-arm-of-argonaut-study-301437487.html','Janssen collaborated')} on its colorectal cancer research.</p>
 <h3>Food as medicine</h3>${update(1)}<p>${link('https://clinicaltrials.gov/study/NCT06091813','AMBROSIA study registry')}</p>`]
}
