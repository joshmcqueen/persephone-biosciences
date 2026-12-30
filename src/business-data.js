// Persephone Biosciences • November 2026 Seed Extension • slides 13–17 and 23.
// Revenue is USD millions. The first year supplies an upper bound only.
export const forecast = [
  { year: 2025, value: null, upperBound: 1, label: '<$1M', detail: 'Direct sales began in September. The team introduced the brand and tested demand with early customers.' },
  { year: 2026, value: 4, label: '$4M', detail: 'The forecast combines a full year of direct sales with Amazon, a growing subscriber base and more clinician referrals.' },
  { year: 2027, value: 15, label: '$15M', detail: 'The plan assumes a first national retail launch and support from 2,000+ pediatricians in retail markets.' },
  { year: 2028, value: 34, label: '$34M', detail: 'Persephone aims to reach 3% of its target customers across all sales channels and begin expanding abroad.' },
  { year: 2029, value: 100, label: '$100M', detail: 'The model assumes new products for children and mothers, alongside faster international expansion.' },
]

// These are shared inputs for the model. The deck gives no year-specific series.
export const assumptions = [
  { label: 'MSRP', value: '$65–$75', detail: 'Suggested retail price' },
  { label: 'Monthly churn', value: '<20%', detail: 'Share of subscribers who leave each month' },
  { label: 'COGS', value: '~$12', detail: 'Cost of goods sold' },
  { label: 'CAC target', value: '$60–$80', detail: 'Target cost to acquire a customer' },
  { label: 'LTV (12 months)', value: '$300', detail: 'Customer lifetime value over 12 months' },
  { label: 'Gross margin', value: '~70–80%', detail: 'Share of revenue left after the cost of goods sold' },
]

// Persephone’s estimated total addressable market (TAM), USD billions.
// Each stage includes the earlier categories. No category-level dollar splits.
export const markets = [
  { period: '2025–2028', value: 3, label: '$3B', categories: ['Infant'], detail: 'Infant synbiotics form the starting market.' },
  { period: '2028–2032', value: 12, label: '$12B', categories: ['Infant', 'Children’s', 'Maternal'], detail: 'New formulations could reach older children and mothers.' },
  { period: '2032+', value: 100, label: '$100B', categories: ['Infant', 'Children’s', 'Maternal', 'Menopause', 'Healthy aging', 'Antibiotic', 'Obesity'], detail: 'Persephone estimates roughly 30× growth across seven categories, with a possible further 3× expansion internationally.' },
]

export const marketSources = [
  { label: 'Maternal supplements', source: 'GlobeNewswire', url: 'https://www.globenewswire.com/news-release/2024/08/19/2931952/28124/en/U-S-Maternal-Supplements-Market-Report-2024-2029-A-2-98-Billion-Industry-Influenced-by-Rise-in-Popularity-of-Prebiotics-and-Probiotics-and-Growing-Concerns-About-Adverse-Effects.html' },
  { label: 'Menopause', source: 'Grand View Research', url: 'https://www.grandviewresearch.com/industry-analysis/us-menopause-market-report' },
  { label: 'Weight loss', source: 'Grand View Research', url: 'https://www.grandviewresearch.com/industry-analysis/north-america-weight-loss-supplement-market-report' },
  { label: 'Healthy aging', source: 'Future Market Insights', url: 'https://www.futuremarketinsights.com/reports/healthy-aging-supplement-market' },
  { label: 'Oncology', source: 'IQVIA', url: 'https://www.iqvia.com/insights/the-iqvia-institute/reports-and-publications/reports/global-oncology-trends-2024' },
]

// Different denominators. Do not compound these percentages into an implied cohort.
export const traction = [
  { label: 'Prelaunch waitlist', value: '10,000+', detail: 'People joined the waitlist before direct sales began in September 2025.' },
  { label: 'First-time customers', value: '55%', detail: 'Of first-time buyers, 55% chose a monthly subscription.' },
  { label: 'Three-month retention', value: '63%', detail: 'Of those who subscribed, 63% were still active at three months.' },
]

export const channels = [
  { label: 'Direct sales', status: 'Since September 2025', points: [
    'Families can buy once or subscribe monthly at persephone.bio. Across both options, 15% of customers buy for multiple children.',
    'Persephone reports growing monthly sales, 8,000+ social followers and a positive response at the AAP conference and among pediatricians.',
    'Paid campaigns on Meta, Google and TikTok complement outreach with Dr. Tanya Altmann and parents who explain the science.',
  ] },
  { label: 'Retail', status: 'National launch planned for Q1 2027', points: [
    'After launching on Amazon in June 2026, Persephone proposed a 14-day starter pack for stores in Q1 2027. A national retail agreement targeted for Q3 2026 remains unconfirmed.',
    'The goal is to sell through all planned channels within 18 months of launching direct sales.',
    'Pediatric samples, local campaigns, partner brands and creators would help families find the products in stores.',
  ] },
  { label: 'Research partnerships', status: 'Multiyear contracts', points: [
    'Persephone reports $10M+ in contracted recurring B2B revenue. Research partners include Johnson & Johnson and Kroger Health.',
    'An additional $6M+ in prospective business remains under discussion.',
    'Prospects include infant formula companies, a global nutrition company and a global consumer health business.',
  ] },
]

export const pediatricOutreach = [
  { label: 'Recommending practices', value: '300+', detail: 'Persephone reports recommendations from 300+ pediatric practices. Its outreach includes webinars, publications and education events with the American Academy of Pediatrics.' },
  { label: 'Year-end 2026 goal', value: '700+', detail: 'With nationwide sampling, the team aims to reach 700+ practices and expects referrals to become a major source of sales.' },
  { label: 'Year-end 2027 goal', value: '2,000+', detail: 'Persephone wants 2,000+ individual pediatricians to help families find its products where retailers carry them.' },
]

export const companyUpdates = [
  { label: 'Direct launch', date: 'September 9, 2025', detail: 'Persephone introduced its first infant and toddler products.', url: 'https://persephone.bio/pages/press-persephone-launches-synbiotic-for-babies' },
  { label: 'Kroger Health', date: 'November 13, 2025', detail: 'The AMBROSIA study enrolled 546 adults to examine diet and the gut microbiome.', url: 'https://www.globenewswire.com/news-release/2025/11/13/3187622/0/en/persephone-biosciences-announces-topline-results-from-ambrosia-food-as-medicine-study-with-kroger-health.html' },
  { label: 'Amazon', date: 'June 23, 2026', detail: 'The company announced U.S. availability on Amazon in the second quarter.', url: 'https://www.globenewswire.com/news-release/2026/06/23/3315923/0/en/Persephone-Biosciences-Science-Backed-Infant-and-Toddler-Synbiotics-Now-Available-on-Amazon.html' },
  { label: 'Manufacturing', date: 'September 9, 2026', detail: 'Persephone reported manufacturing more than 1.5 million doses of Bloom and Thrive in their first year. Sales volumes were undisclosed.', url: 'https://www.globenewswire.com/news-release/2026/09/09/3358556/0/en/persephone-biosciences-celebrates-first-birthday-of-bloom-and-thrive-synbiotics-with-more-than-1-5-million-doses-manufactured.html' },
  { label: 'Pediatric sampling', date: 'October 2, 2026', detail: 'More than 500 pediatric sites in 34 states offered seven-day samples. The company plans to provide 50,000 free doses in 2027.', url: 'https://www.globenewswire.com/news-release/2026/10/02/3373773/0/en/persephone-biosciences-to-provide-50-000-free-doses-of-groundbreaking-infant-and-toddler-synbiotics.html' },
]

// Slide 23, broader probiotics category, USD billions. Separate from Persephone’s TAM.
export const probiotics = [85, 97, 111, 126, 144, 164, 188].map((value, index) => ({
  year: 2024 + index, value, label: '$' + value + 'B',
}))

export const categoryContext = {
  demand: 'More than 80% of consumers surveyed in the U.S., U.K. and China considered gut health important.',
  source: 'McKinsey, 2024',
  url: 'https://www.mckinsey.com/industries/consumer-packaged-goods/our-insights/the-trends-defining-the-1-point-8-trillion-dollar-global-wellness-market-in-2024',
  estimate: 'Persephone cites 14% compound annual growth for the wider probiotics market.',
  report: 'Grand View Research, Probiotics Market Size, Share & Trends Analysis Report, 2024–2030, as cited by Persephone.',
  thesis: 'Persephone sees three gaps in existing products. Many use strains isolated over 60 years ago, lack matching prebiotics or leave out bacteria important in infancy.',
}
