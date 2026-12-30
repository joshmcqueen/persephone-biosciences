import {asset} from './asset.js'
// November 2026, slides 18–19. Images are taken from those two pages.
// Professional links and episode URLs follow the approved profile and interview guides.
const portrait = id => asset(`people/${id}.webp`);
const link = (label, url) => ({ label, url });
const linkedin = slug => link('LinkedIn', 'https://www.linkedin.com/in/' + slug);
const artemis = link('ARTEMIS paper · co-author', 'https://pubmed.ncbi.nlm.nih.gov/42587033/');
const seed = link('Seed financing', 'https://persephone.bio/pages/press-persephone-biosciences-closes-15m-seed-financing-round');
const executives = 'Executive leadership';
const directors = 'Board of directors';
const observers = 'Board observers';
const brackenNote = 'Slide 18 calls Bracken a board observer. Slide 19 lists him as fractional COO and uses “BOD.” Ocampo Capital lists Persephone among his directorships. His voting status is unconfirmed.';

export const interviews = [
  {
    title: 'The Russo Edge',
    date: 'September 2025',
    description: 'How cancer in Culler’s family drew her to microbiome research and why she turned to early life.',
    url: 'https://russopartnersllc.com/insights/why-baby-guts-hold-the-key-dr-stephanie-culler-on-the-power-of-the-microbiome/'
  },
  {
    title: 'Grow Everything',
    date: 'June 2023',
    description: 'Culler discusses oncology at 26:48, machine learning at 29:37 and keystone species at 32:31.',
    url: 'https://www.messaginglab.com/groweverything/gut-check-with-stephanie-culler-persephones-quest-for-microbiome-breakthroughs'
  },
  {
    title: 'Just Ingredients',
    date: 'October 5, 2026',
    description: 'What the My Baby Biome study found and why researchers study the first 1,000 days of life.',
    url: 'https://podcasts.apple.com/ca/podcast/what-babies-today-are-missing-in-their-gut-and-why-it/id1557557205?i=1000793234491'
  },
  {
    title: 'Talking About Kids',
    date: 'October 26, 2026',
    description: 'Culler connects the origins of Persephone to parents’ questions about the newborn gut.',
    url: 'https://www.talkingaboutkids.com/post/what-you-need-to-know-about-the-newborn-gut-microbiome-with-stephanie-culler'
  }
];

export const leadership = [
  {
    id: 'culler', name: 'Stephanie Culler', credentials: 'PhD', group: executives, role: 'CEO & co-founder',
    highlight: 'Culler took Persephone’s research from cancer care to the first months of life.',
    bio: 'A Caltech-trained chemical engineer and former Genomatica scientist, Culler has 20+ publications and patents in synthetic biology and microbial technologies.',
    image: portrait('culler'),
    links: [linkedin('stephanie-culler'), link('Springer Nature', 'https://communities.springernature.com/users/stephanie-culler'), artemis]
  },
  {
    id: 'van-dien', name: 'Stephen Van Dien', credentials: 'PhD', group: executives, role: 'CTO & co-founder',
    highlight: 'At Genomatica, Van Dien spent 13 years connecting models of metabolism to lab results.',
    bio: 'A UC Berkeley-trained chemical engineer, Van Dien has 30+ publications and patents in systems biology and metabolic engineering.',
    image: portrait('van-dien'),
    links: [linkedin('stephen-van-dien-48479'), link('AIChE', 'https://www.aiche.org/community/bio/stephen-van-dien'), artemis]
  },
  {
    id: 'insel', name: 'Richard Insel', credentials: 'MD', group: executives, role: 'Chief medical advisor',
    highlight: 'Insel led pediatric health and wellness worldwide at Johnson & Johnson.',
    bio: 'A physician-scientist, Insel has more than 40 years of leadership experience in pediatric medicine, immunology and child health innovation. He also served as JDRF’s chief scientific officer.',
    image: portrait('insel'),
    links: [link('University of Rochester', 'https://www.urmc.rochester.edu/people/112364421-richard-alan-insel'), artemis]
  },
  {
    id: 'bradbury', name: 'Daniel Bradbury', credentials: '', group: directors, role: 'Chair of the board',
    highlight: 'Amylin introduced three first-in-class medicines during Bradbury’s 18 years there.',
    bio: 'Bradbury served as CEO of Amylin Pharmaceuticals until Bristol Myers Squibb acquired the company for $5.3 billion.',
    image: portrait('bradbury'),
    links: [linkedin('bradburydaniel'), link('BioBrit', 'https://biobrit.com/management/')]
  },
  {
    id: 'grint', name: 'Paul Grint', credentials: 'MD', group: directors, role: 'Board director',
    highlight: 'Grint helped bring medicines for infections, immune conditions and cancer to market.',
    bio: 'He served as CEO of Regulus Therapeutics and held senior roles at Pfizer. His career includes posts as chief medical officer and head of research and development.',
    image: portrait('grint'),
    links: [linkedin('paulgrint'), link('Codagenix', 'https://codagenix.com/member/paul-grint-md/')]
  },
  {
    id: 'riethuisen', name: 'Véronique Riethuisen', credentials: '', group: directors, role: 'Board director',
    highlight: 'Riethuisen helped Cedilla secure a $25 million expansion of its Series B financing.',
    bio: 'After business development roles at Pfizer, she became chief business officer and head of finance at Cedilla Therapeutics, a role Persephone lists as CBO/CFO.',
    image: portrait('riethuisen'),
    links: [linkedin('veronique-riethuisen-5aaa2a'), link('Springboard', 'https://sb.co/team-member/veronique-riethuisen/')]
  },
  {
    id: 'kawas', name: 'Leen Kawas', credentials: 'PhD', group: directors, role: 'Board director',
    highlight: 'Her firm co-led Persephone’s $15 million seed round with First Bight Ventures.',
    bio: 'Kawas is co-founder and managing general partner at Propel Bio Partners. She previously led a biotech company through its initial public offering.',
    image: portrait('kawas'),
    links: [linkedin('leen-kawas'), link('Propel Bio Partners', 'https://www.propelbio.com/team/leen-kawas-phd/'), seed]
  },
  {
    id: 'breckenridge', name: 'Veronica Breckenridge', credentials: '', group: directors, role: 'Board director',
    highlight: 'Her firm co-led Persephone’s $15 million seed round with Propel Bio Partners.',
    bio: 'Breckenridge founded First Bight Ventures and serves as managing partner. She has more than 20 years of experience scaling industrial processes.',
    image: portrait('breckenridge'),
    links: [linkedin('wuveronica'), link('First Bight Ventures', 'https://firstbight.com/team/'), seed]
  },
  {
    id: 'bracken', name: 'Karl Bracken', credentials: '', group: observers, role: 'Board observer · Slide 18',
    highlight: 'Bracken led merchandising and supply chain initiatives at Target.',
    bio: 'Founder and CEO of Ocampo Capital, Bracken advises Persephone on retail and e-commerce strategy.',
    note: brackenNote, image: portrait('bracken'),
    links: [linkedin('karl-bracken'), link('Ocampo Capital', 'https://www.ocampocapital.com/about')]
  },
  {
    id: 'ferre', name: 'François Ferré', credentials: 'PhD', group: observers, role: 'Board observer',
    highlight: 'Ferré co-founded Althea Technologies and AltheaDx.',
    bio: 'As managing director at Mesa Verde Venture Partners, Ferré invests in early-stage healthcare companies.',
    image: portrait('ferre'),
    links: [linkedin('fran%C3%A7ois-ferr%C3%A9-57a13931'), link('Acurion', 'https://acurionhealth.com/about-us/leadership-team/francois-ferre/')]
  }
];

const commercial = 'Commercial team';
const strategy = 'Commercial advisors';
const science = 'Scientific & medical advisory board';

export const staff = [
  { name: 'Gillian Snyder', role: 'Head of growth', group: commercial, bio: 'Pureboost · Vuori · Equelle', image: portrait('snyder') },
  { name: 'Karl Bracken', role: 'Chief operating officer', fractional: true, group: commercial, bio: 'Target · Guitar Center', image: portrait('bracken'), note: brackenNote },
  { name: 'Kira Wilson', role: 'Director of creative strategy', group: commercial, bio: 'Pureboost', image: portrait('wilson') },
  { name: 'Angie Hellman', role: 'Head of brand', fractional: true, group: commercial, bio: 'PepsiCo · Capsule · Rent the Runway', image: portrait('hellman') },
  { name: 'Taylor Soderborg, MD, PhD', role: 'Healthcare professional education', fractional: true, group: commercial, bio: 'Tiny Health · Boston Children’s Hospital, a Harvard Medical School teaching hospital', image: portrait('soderborg') }
];

export const advisors = [
  { name: 'Britta Cox', role: 'Strategy', group: strategy, bio: 'Co-founder, K18 Hair' },
  { name: 'Karl Bracken', role: 'Retail & e-commerce strategy', group: strategy, bio: 'Ocampo Capital' },
  { name: 'Noah Voreades', role: 'Commercial strategy', group: strategy, bio: 'GenBiome Consulting' },
  { name: 'John Morgan', role: 'Supply chain', group: strategy, bio: 'Pelagic' },
  { name: 'David Keller', role: 'Manufacturing', group: strategy, bio: 'Keller Consulting' },
  { name: 'Bryan Myers', role: 'Retail', group: strategy, bio: 'CURVEJUMPER' },
  { name: 'Richard Insel, MD', role: 'Chief medical advisor', group: science, bio: 'Johnson & Johnson', image: portrait('insel-advisor') },
  { name: 'Lars Bode, PhD', role: 'Advisor', group: science, bio: 'UC San Diego · Human Milk Institute', image: portrait('bode') },
  { name: 'Stuart Turvey, PhD, MBBS, FRCPC', role: 'Advisor', group: science, bio: 'BC Children’s Hospital', image: portrait('turvey') },
  { name: 'Tanya Altmann, MD', role: 'Advisor', group: science, bio: 'UCLA · American Academy of Pediatrics', image: portrait('altmann') },
  { name: 'Charles L. Baum, MD, MS, FACG, FTOS', role: 'Advisor', group: science, bio: 'Takeda', image: portrait('baum') },
  { name: 'Saul Priceman, PhD', role: 'Advisor', group: science, bio: 'USC · City of Hope', image: portrait('priceman') },
  { name: 'Richard Murray, PhD', role: 'Advisor', group: science, bio: 'Caltech', image: portrait('murray') },
  { name: 'Sandip Patel, MD', role: 'Advisor', group: science, bio: 'UC San Diego', image: portrait('patel') }
];

export const advisorExperience = ['Target', 'K18', 'Seed', 'OLIPOP', 'SpaceX', 'SC Johnson', 'Ganeden'];
