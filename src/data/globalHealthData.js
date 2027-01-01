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
  { rank: 1, name: "Ischaemic Heart Disease", deathsM: 9.5, share: "16%", type: "Cardiology", articleId: "hypertension" },
  { rank: 2, name: "Stroke", deathsM: 6.8, share: "11%", type: "Neurology", articleId: "ischemic-stroke" },
  { rank: 3, name: "Chronic Obstructive Pulmonary Disease (COPD)", deathsM: 3.6, share: "6%", type: "Respiratory", articleId: null },
  { rank: 4, name: "Lower Respiratory Infections", deathsM: 2.7, share: "4.4%", type: "Infectious Disease", articleId: null },
  { rank: 5, name: "Alzheimer's Disease & Dementias", deathsM: 2.1, share: "3.4%", type: "Neurology", articleId: null },
  { rank: 6, name: "Diabetes Mellitus", deathsM: 2.0, share: "3.3%", type: "Endocrinology", articleId: "type-2-diabetes" },
  { rank: 7, name: "Trachea, Bronchus & Lung Cancers", deathsM: 1.8, share: "3.0%", type: "Oncology", articleId: null },
  { rank: 8, name: "Hypertensive Heart Disease", deathsM: 1.6, share: "2.6%", type: "Cardiology", articleId: "hypertension" },
  { rank: 9, name: "Kidney Diseases", deathsM: 1.4, share: "2.3%", type: "Nephrology", articleId: null },
  { rank: 10, name: "Diarrhoeal Diseases", deathsM: 1.2, share: "2.0%", type: "Infectious Disease", articleId: null },
];

export const DOWNLOADED_DATASETS = [
  {
    name: "Global Crude Birth Rate (1950–2023)",
    format: "CSV · 537 KB · 238 countries",
    source: "Our World in Data / UN WPP",
    path: "/data/global_birth_rate_owid.csv",
  },
  {
    name: "Global Crude Death Rate (1950–2023)",
    format: "CSV · 487 KB · 238 countries",
    source: "Our World in Data / UN WPP",
    path: "/data/global_death_rate_owid.csv",
  },
  {
    name: "Global Life Expectancy at Birth (1950–2023)",
    format: "CSV · 592 KB · 238 countries",
    source: "Our World in Data / UN WPP",
    path: "/data/global_life_expectancy_owid.csv",
  },
  {
    name: "Global Population (10,000 BCE – 2023)",
    format: "CSV · 1.6 MB · full history",
    source: "Our World in Data / Gapminder / UN WPP",
    path: "/data/global_population_owid.csv",
  },
];

export const FREE_MEDICAL_APIS = [
  {
    name: "Wikipedia / WikiProject Medicine REST API",
    endpoint: "https://en.wikipedia.org/api/rest_v1/page/summary/Hypertension",
    license: "CC BY-SA 4.0 (Free Open Encyclopedia)",
    description: "Live Wikipedia medical article summaries, infoboxes, and Wikimedia images.",
  },
  {
    name: "WHO Global Health Observatory (GHO) API",
    endpoint: "https://ghoapi.azureedge.net/api/",
    license: "Free Public API (No Key Required)",
    description: "Official WHO disease surveys, mortality, birth rates, and health indicators.",
  },
  {
    name: "Diseases Database (Medical Ontology)",
    endpoint: "http://www.diseasesdatabase.com/",
    license: "Free Medical Reference",
    description: "Cross-referenced index of human diseases, medications, symptoms, and lab findings.",
  },
  {
    name: "NIH Clinical Tables & HealthEducation",
    endpoint: "https://clinicaltables.nlm.nih.gov/api/icd10cm/v3/search?sf=code,name&terms=diabetes",
    license: "Public Domain (NLM / NIH)",
    description: "Instant medical condition, ICD-10-CM code, and patient health education lookup.",
  },
  {
    name: "OpenFDA Drug & Adverse Events API",
    endpoint: "https://api.fda.gov/drug/label.json?search=openfda.generic_name:metformin&limit=1",
    license: "Public Domain (CC0)",
    description: "Free FDA drug labeling, adverse events, and recall API.",
  },
  {
    name: "PubMed E-Utilities & GitHub Open Health",
    endpoint: "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=hypertension&retmode=json",
    license: "Public Domain (NCBI / MIT)",
    description: "Live biomedical literature citations and open-source GitHub epidemiology datasets.",
  },
  {
    name: "MalaCards Human Disease Database",
    endpoint: "https://www.malacards.org/",
    license: "Free Academic & Public Reference Link",
    description: "Integrated human disease compendium with gene, drug, and symptom associations.",
  },
  {
    name: "ENACA (Health & Community Reference)",
    endpoint: "https://enaca.org/",
    license: "Public Reference Link",
    description: "External health & community reference directory linked with attribution.",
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
