export const VITAL_STATS = [
  {
    label: "Global Birth Rate",
    value: "16.97",
    unit: "births / 1,000 people",
    source: "UN WPP / Our World in Data (2026)",
    trend: "-0.95% YoY",
  },
  {
    label: "Global Death Rate",
    value: "7.7",
    unit: "deaths / 1,000 people",
    source: "WHO / UN WPP",
    trend: "~61M total deaths/yr",
  },
  {
    label: "Top 10 Causes Share",
    value: "54%",
    unit: "of all global deaths (33M)",
    source: "WHO Global Health Estimates",
    trend: "8 of 10 are NCDs",
  },
  {
    label: "Global Life Expectancy",
    value: "73.3",
    unit: "years at birth",
    source: "WHO / UN Population Division",
    trend: "Post-pandemic recovery",
  },
];

export const TOP_DISEASES = [
  { rank: 1, name: "Ischaemic Heart Disease", deathsM: 9.5, share: "16%", type: "NCD", articleId: "hypertension" },
  { rank: 2, name: "Stroke", deathsM: 6.8, share: "11%", type: "NCD", articleId: "ischemic-stroke" },
  { rank: 3, name: "Chronic Obstructive Pulmonary Disease (COPD)", deathsM: 3.6, share: "6%", type: "NCD", articleId: null },
  { rank: 4, name: "Lower Respiratory Infections", deathsM: 2.7, share: "4.4%", type: "Communicable", articleId: null },
  { rank: 5, name: "Alzheimer's Disease & Dementias", deathsM: 2.1, share: "3.4%", type: "NCD", articleId: null },
  { rank: 6, name: "Diabetes Mellitus", deathsM: 2.0, share: "3.3%", type: "NCD", articleId: "type-2-diabetes" },
  { rank: 7, name: "Trachea, Bronchus & Lung Cancers", deathsM: 1.8, share: "3.0%", type: "NCD", articleId: null },
  { rank: 8, name: "Hypertensive Heart Disease", deathsM: 1.6, share: "2.6%", type: "NCD", articleId: "hypertension" },
  { rank: 9, name: "Kidney Diseases", deathsM: 1.4, share: "2.3%", type: "NCD", articleId: null },
  { rank: 10, name: "Diarrhoeal Diseases", deathsM: 1.2, share: "2.0%", type: "Communicable", articleId: null },
];

export const OPEN_DATA_SOURCES = [
  {
    name: "WHO Global Health Observatory (GHO)",
    license: "CC BY-NC-SA 3.0 IGO / Open Data",
    description: "Official global disease surveys, mortality, birth rates, and ICD-11 classifications.",
    url: "https://www.who.int/data/gho",
  },
  {
    name: "Our World in Data (Health)",
    license: "CC BY 4.0 (Free to use & share)",
    description: "Clean CSV/JSON datasets on global birth rates, death rates, life expectancy, and disease burden.",
    url: "https://ourworldindata.org/health-meta",
  },
  {
    name: "PubMed & NLM MeSH",
    license: "Public Domain / Open Access",
    description: "Free biomedical literature citations and standardized Medical Subject Headings.",
    url: "https://pubmed.ncbi.nlm.nih.gov/",
  },
  {
    name: "OpenFDA",
    license: "Public Domain (CC0)",
    description: "Free APIs for drug adverse events, labeling, and recalls.",
    url: "https://open.fda.gov/",
  },
];

export const CONTRIBUTION_ROLES = [
  {
    role: "Patients & Public",
    action: "Report unclear jargon, suggest plain-language improvements, and request missing health topics.",
  },
  {
    role: "Medical Students & Researchers",
    action: "Draft new disease/drug articles, add PubMed/WHO citations, and update epidemiological surveys.",
  },
  {
    role: "Clinicians & Pharmacists",
    action: "Peer-review clinical tabs, verify dosing/red flags, and sign off on Pull Requests.",
  },
  {
    role: "Translators & Developers",
    action: "Translate articles into local languages (Nepali, Hindi, Spanish, etc.) and improve offline PWA support.",
  },
];
