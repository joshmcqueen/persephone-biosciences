import {asset} from './asset.js'
const link = (url, label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`
const study = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12187928/'
const trial = 'https://www.nature.com/articles/s41390-026-05318-4'
const bloom = 'https://persephone.bio/products/bloom'
const thrive = 'https://persephone.bio/products/thrive'

const surveyMeasures = [
  ['Digestion',72], ['Bowel movement frequency',68], ['General mood',57],
  ['Appetite',51], ['Sleep quality',47], ['Rashes or eczema',43]
]
const infantsOnly = [['Colic',63], ['Diaper rash',61]]
const surveyRows = entries => entries.map(([label,pct],index) => `
  <div><span>${label}</span><i aria-hidden="true" style="--pct:${pct}%;--delay:${index*55}ms"></i><b>${pct}%</b></div>`).join('')

export const scienceDetails = {
  surveyResults: () => ['What parents reported', `
    <p>Persephone asked 70 parents about improvements after one month. These are personal observations from a survey with no placebo group.</p>
    <div class="surveyPlot">
      <h3>Infants and toddlers</h3>${surveyRows(surveyMeasures)}
      <h3>Infants only</h3>${surveyRows(infantsOnly)}
    </div>
    <p class="credit">Persephone did not report how many parents answered the two infant-only questions.</p>
    <p class="credit">Source · Persephone Biosciences, November 2026, slide 10.</p>`],
  cohort: () => ['My Baby Biome at two years', `
    <img class="boxPhoto" src="${asset('brand/baby.jpg')}" alt="Sleeping infant on a patterned quilt, from the company presentation"><h3>Two ways to read the same 412 samples</h3>
    <p>Researchers collected stool samples from babies aged one to three months in 48 U.S. states. They could detect <i>B. infantis</i> in only 8% of samples. That leaves <b>92%</b>, about nine in ten, below the detection threshold. The full name is <i>Bifidobacterium longum</i> subsp. <i>infantis</i>.</p>
    <p>When researchers looked for any member of the wider <i>Bifidobacterium</i> group, <b>24%</b> of samples had none they could detect. This included babies who were breastfed and babies born vaginally.</p>
    <h3>What “three in four” means</h3>
    <p>The researchers grouped babies by the mix of microbes in their samples. <b>313 of 412 babies (76%)</b> belonged to two groups associated with a higher risk of allergic disease. The study found an association and cannot establish what caused it.</p>
    <p>At age two, <b>63 of 210 responding families (30%)</b> reported at least one diagnosis from a pediatrician. Families reported allergies in 26 children, eczema or dermatitis in 44 and asthma in seven. Some children had more than one condition.</p>
    <p>The two groups included 151 and 162 infants. Their estimated risks of a reported diagnosis were 3.2 and 3.0 times the risk in the third group of 99, after accounting for antibiotic use. Only about half the families responded at two years.</p>
    <p class="credit">Persephone funded the study. ${link(study, 'Jarman et al., Communications Biology, June 2025')} · ${link('https://clinicaltrials.gov/study/NCT05472688', 'Study record NCT05472688')}</p>
    <h3>Why researchers are looking at early life</h3>
    <p>Bifidobacteria often dominate infant gut communities in nonindustrialized settings. Scientists are studying how early microbes relate to ${link('https://pubmed.ncbi.nlm.nih.gov/26657483/', 'immune and brain development')} and how ${link('https://www.nature.com/articles/s41467-022-28525-z', 'antibiotics')} and ${link('https://pmc.ncbi.nlm.nih.gov/articles/PMC8537978/', 'cesarean delivery')} can change which microbes are present.</p>
    <p>Separate U.S. surveys document two wider trends. ${link('https://www.cdc.gov/nchs/data/hestat/hestat112.htm', 'Obesity among ages 2–19')} rose roughly <b>fourfold</b>, from 5.2% in 1971–74 to 21.1% in 2021–23. ${link('https://www.cdc.gov/nchs/products/databriefs/db121.htm', 'Reported food allergies among ages 0–17')} rose <b>50%</b>, from 3.4% in 1997–99 to 5.1% in 2009–11. These national data cannot explain what caused either trend.</p>
    <p class="credit">For background, see ${link('https://pubmed.ncbi.nlm.nih.gov/41380667/', 'Insel et al., Cell Host &amp; Microbe, December 2025')}, a review of early-life bifidobacteria.</p>
  `],

  network: () => ['How Persephone chose four strains', `
    <h3>What appeared together</h3>
    <p>In breastfed infants, <i>B. infantis</i>, <i>B. longum</i> and <i>B. breve</i> tended to occur together. The same three bacteria tracked with compounds such as thiamine and indole-3-lactate. The team wanted to know whether this combination could support immune development through the compounds the bacteria produce.</p>
    <a href="${asset('brand/interactions.png')}" target="_blank" rel="noopener noreferrer" aria-label="Open the full-size microbial network in a new tab"><img src="${asset('brand/interactions.png')}" alt="Three blue bifidobacteria connect to one another and to metabolites. Red lines show negative associations between other microbes and bifidobacteria."></a>
    <p class="credit">Persephone’s network, November 2026. Blue points show bifidobacteria, purple points show other microbes and gray points show metabolites. Black lines mark positive associations and red lines mark negative ones. ${link(study, 'See figure 5 in My Baby Biome')}.</p>
    <p>Where <i>B. breve</i> and <i>B. longum</i> were more abundant, some potential pathogens were less common. Persephone proposes that these bacteria may help suppress <i>Clostridium perfringens</i>. The network alone cannot show whether one bacterium inhibits another.</p>
    <h3>How the team screened candidates</h3>
    <p>Persephone describes My Baby Biome as the largest and most diverse U.S. study of the infant microbiome at publication. About nine in ten samples lacked detectable <i>B. infantis</i>. The company reports generating more than <b>50 TB</b> of data on microbes, their genes and the compounds they produce.</p>
    <p>Over nearly a decade, Persephone built AI models to search its datasets for thousands of possible formulations. Its scientists then tested candidates on a chip that models a gut microbial community, which the company calls a microbiome avatar. They fed those results back into the models to narrow the field to <b>one to six candidates</b> for commercialization.</p>
    <p>Persephone says its mapping of these interactions is unique among competitors and expects each new dataset to improve the models. Its first products, Bloom and Thrive, pair four proprietary strains with prebiotic sugars that the bacteria can use.</p>
    <p class="credit">${link('https://persephone.bio/pages/our-science', 'Persephone’s account of strain selection')} · ${link(study, 'Published observational research')}</p>
  `],

  contents: () => ['The bacteria and their food', `
    <img class="packet-photo" src="${asset('brand/packet.jpg')}" alt="An opened Bloom stick with a small mound of white powder">
    <p>Bloom and Thrive pair live bacteria <b>(probiotics)</b> with sugars that feed them <b>(prebiotics)</b>. Together they make a synbiotic.</p>
    <p>The blue and violet shapes represent bacteria. The gold chains show the complex sugars they can break down for food.</p>
    <h3>Four strains from healthy infants</h3>
    <p>Persephone isolated bacteria from healthy babies and selected two strains of <i>B. infantis</i> (PB-01 and PB-02), one of <i>B. longum</i> (PB-03) and one of <i>B. breve</i> (PB-04). The team chose these three groups after studying which microbes tended to occur together in ${link(study, 'My Baby Biome')}.</p>
    <p>Persephone says many competing products use just one or two strains, some isolated over 60 years ago. It selected recent isolates to reflect the gut communities it found in babies today. Strain age alone cannot establish how well a product works.</p>
    <h3>Four sugars to feed them</h3>
    <p>Human milk oligosaccharides (HMOs) are complex sugars found in breast milk. The bacteria have enzymes that help them break down particular HMOs.</p>
    <p>Each packet contains a 1 g blend of 2′-fucosyllactose, lacto-N-tetraose, 6′-sialyllactose and 3′-sialyllactose. Persephone designed the blend to help the selected bacteria establish themselves in the gut.</p>
    <h3>Two age ranges</h3>
    <p>${link(bloom, 'Bloom')} supplies 1 billion active fluorescent units (AFU) for infants aged 0–12 months. ${link(thrive, 'Thrive')} supplies 5 billion AFU for toddlers aged 12–36 months. AFU measures the amount of active bacteria. Both include 400 IU of vitamin D3.</p>
    <p>The tasteless powder comes in a daily stick pack and mixes into breast milk, formula or soft food. The company lists both formulas under the Clean Label Project’s First 1,000 Days certification.</p>
    <p class="credit">The illustration shows how the ingredients work together. It does not show their actual sizes or amounts.</p>
  `],

  trial: () => ['Inside the ARTEMIS trial', `
    <h3>Who took part</h3>
    <p>Researchers randomly assigned <b>114 children</b> to a synbiotic or placebo in a double-blind U.S. trial. Persephone describes participants as healthy infants and toddlers, including some with mild digestive discomfort. The trial covered ages 2–24 months. The products span ages 0–36 months.</p>
    <p><b>Infants aged 2–12 months</b> · Of 58 enrolled, 32 joined the synbiotic group and 26 the placebo group. In total, 47 completed the study, 26 on the synbiotic and 21 on placebo.</p>
    <p><b>Toddlers aged 12–24 months</b> · Of 56 enrolled, 31 joined the synbiotic group and 25 the placebo group. In total, 44 completed the study, 24 on the synbiotic and 20 on placebo.</p>
    <p>In all, <b>91 children completed the study</b>. Researchers collected stool samples and caregiver reports before and during four weeks of daily supplementation, then again after two weeks off. Both groups received vitamin D. The placebo also contained lactose.</p>
    <h3>Safety and tolerability</h3>
    <p>The primary measures were adverse events and digestive tolerability. Neither the frequency of adverse events nor the burden of digestive symptoms differed significantly between groups. Researchers reported no serious adverse events.</p>
    <h3>Which bacteria appeared</h3>
    <p>Researchers also looked for the supplied strains and checked whether they persisted. Among treated children who lacked the relevant strain at baseline, at least one supplied strain appeared during supplementation in <b>72% of infants</b> and <b>67% of toddlers</b>. Those percentages measure bacterial detection in a subset of children.</p>
    <p>Both <i>B. infantis</i> strains and the <i>B. breve</i> strain increased significantly in both age groups. The <i>B. longum</i> strain showed no statistically significant increase. Researchers also saw changes in genes that help bacteria use milk sugars.</p>
    <h3>What remains open</h3>
    <p>Persephone’s November 2026 presentation also lists metabolic changes, symptom improvement and immune biomarkers among its research questions. A parent-reported signal of better toddler sleep was exploratory. The study used no validated sleep assessment and cannot establish lasting clinical benefits.</p>
    <h3>Investigators and funding</h3>
    <p>Persephone identifies Dr. Richard “Dick” Insel, former head of pediatric health at Johnson &amp; Johnson, and Dr. Charles Baum, former head of gastroenterology at Takeda, as principal investigators.</p>
    <p>Persephone funded the research and ${link('https://www.globenewswire.com/news-release/2026/08/12/3343508/0/en/persephone-biosciences-publishes-largest-u-s-clinical-study-of-an-infant-synbiotic-in-pediatric-research-expanding-clinical-evidence-for-its-infant-synbiotics.html', 'describes ARTEMIS')} as the largest U.S. randomized trial of a synbiotic in infants and toddlers at publication.</p>
    <p class="credit">${link(trial, 'Jarman et al., Pediatric Research, August 12, 2026')} · ${link('https://clinicaltrials.gov/study/NCT06746285', 'Trial record NCT06746285')} · ${link('https://pubmed.ncbi.nlm.nih.gov/42587033/', 'Author disclosures')}</p>
  `],

  claims: () => ['What Persephone claims', `
    <img class="boxPhoto" src="${asset('brand/parent.png')}" alt="A mother holding an infant, from Persephone’s survey presentation"><h3>Gut health and digestion</h3>
    <p>Persephone says its synbiotics help beneficial bacteria establish themselves, support a balanced gut and ease digestion. ${link(trial, 'ARTEMIS')} detected supplied strains in stool samples. The trial found no statistically significant difference in digestive symptom burden compared with placebo.</p>
    <h3>Immune and brain development</h3>
    <p>The company also describes support for early immune development and for brain development through the gut–brain connection. Research on these links is ongoing. The four-week trial cannot establish either developmental benefit.</p>
    <h3>Vitamin D</h3>
    <p>Each ${link(bloom, 'Bloom')} serving contains 400 IU of vitamin D3. That is 100% of the ${link('https://www.healthychildren.org/English/healthy-living/nutrition/pages/Where-We-Stand-Vitamins.aspx', 'American Academy of Pediatrics’ recommended daily amount')} for babies under one year. ${link(thrive, 'Thrive')} also contains 400 IU per serving. The daily recommendation changes after infancy.</p>
    <h3>What 70 parents reported</h3>
    <p>In a separate internal survey, 72% reported improved digestion after one month. The same percentage appears in ARTEMIS for a different measure, detection of a supplied bacterial strain in infants. The survey had no placebo comparison. Only parents of infants answered the colic and diaper rash questions. Persephone did not give that subgroup’s size.</p>
    <p class="credit">Source · Persephone Biosciences, November 2026, slide 10. Personal reviews and clinician endorsements reflect individual experiences and opinions.</p>
  `],
}
