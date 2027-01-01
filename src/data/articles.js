export const SPECIALTIES = [
  "All",
  "Cardiology",
  "Endocrinology",
  "Infectious Disease",
  "Neurology",
  "Pharmacology",
  "Emergency Medicine",
];

export const ARTICLES = [
  {
    id: "hypertension",
    title: "Essential Hypertension",
    subtitle: "Primary systemic arterial hypertension",
    specialty: "Cardiology",
    icd11: "BA00",
    mesh: "D006973",
    evidenceLevel: "Grade A (High)",
    lastReviewed: "2026-11-14",
    reviewers: ["Dr. A. Sharma, MD (Cardiology)", "Dr. E. Vance, PhD"],
    summary:
      "A chronic medical condition in which systemic arterial blood pressure is persistently elevated, increasing the risk of stroke, myocardial infarction, and chronic kidney disease.",
    infobox: {
      "ICD-11": "BA00",
      "MeSH": "D006973",
      "Specialty": "Cardiology, Internal Medicine",
      "Diagnostic Threshold": "≥130/80 mmHg (ACC/AHA) or ≥140/90 mmHg (WHO/ESC)",
      "Primary Complications": "Stroke, MI, Heart Failure, CKD",
    },
    plainLanguage: [
      {
        heading: "What is High Blood Pressure?",
        body: "Blood pressure is the force of blood pushing against the walls of your arteries as your heart pumps. Essential hypertension means your blood pressure stays too high over time without a single identifiable secondary cause. It is often called the 'silent killer' because most people feel no symptoms.",
      },
      {
        heading: "Common Risk Factors",
        body: "Genetics, high sodium (salt) intake, physical inactivity, excess body weight, chronic stress, and aging all contribute. Reducing salt, eating potassium-rich foods (fruits and vegetables), exercising 150 minutes per week, and taking prescribed medications can effectively control it.",
      },
      {
        heading: "When to Seek Immediate Care",
        body: "Seek emergency help if a very high reading (e.g., >180/120 mmHg) is accompanied by chest pain, shortness of breath, severe headache, vision changes, or numbness/weakness.",
      },
    ],
    clinical: [
      {
        heading: "Pathophysiology",
        body: "Essential hypertension arises from complex interactions between genetic predisposition and environmental factors affecting cardiac output and systemic vascular resistance (SVR). Key mechanisms include renin-angiotensin-aldosterone system (RAAS) dysregulation, sympathetic nervous system overactivity, endothelial dysfunction (reduced nitric oxide bioavailability), and impaired renal sodium excretion.",
      },
      {
        heading: "Diagnosis & Classification",
        body: "Confirm with out-of-office measurements (ABPM or HBPM) to exclude white-coat hypertension. Evaluate for target-organ damage: ECG/echocardiogram (LVH), serum creatinine/eGFR, urine albumin-to-creatinine ratio, and fundoscopy.",
      },
      {
        heading: "Management",
        body: "First-line pharmacotherapy includes thiazide-like diuretics (chlorthalidone, indapamide), ACE inhibitors (lisinopril), ARBs (losartan), or dihydropyridine calcium channel blockers (amlodipine). Combine lifestyle modification (DASH diet, sodium <2 g/day) with pharmacotherapy based on 10-year ASCVD risk.",
      },
    ],
    references: [
      "Whelton PK, et al. ACC/AHA Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure in Adults. Hypertension. 2018.",
      "World Health Organization. Guideline for the pharmacological treatment of hypertension in adults. WHO; 2021.",
    ],
    related: ["ischemic-stroke", "type-2-diabetes"],
  },
  {
    id: "type-2-diabetes",
    title: "Type 2 Diabetes Mellitus",
    subtitle: "Non-insulin-dependent metabolic disorder",
    specialty: "Endocrinology",
    icd11: "5A11",
    mesh: "D003924",
    evidenceLevel: "Grade A (High)",
    lastReviewed: "2026-12-02",
    reviewers: ["Dr. R. Patel, MD (Endocrinology)", "M. Chen, PharmD"],
    summary:
      "A chronic metabolic disorder characterized by insulin resistance and progressive pancreatic beta-cell dysfunction, leading to persistent hyperglycemia.",
    infobox: {
      "ICD-11": "5A11",
      "MeSH": "D003924",
      "Specialty": "Endocrinology",
      "Diagnostic HbA1c": "≥ 6.5% (48 mmol/mol)",
      "First-Line Drug": "Metformin (unless contraindicated)",
    },
    plainLanguage: [
      {
        heading: "Overview",
        body: "In Type 2 diabetes, your body's cells stop responding properly to insulin—a hormone that helps sugar (glucose) enter cells for energy. Over time, sugar builds up in the bloodstream, which can damage blood vessels, nerves, eyes, and kidneys.",
      },
      {
        heading: "Symptoms",
        body: "Increased thirst, frequent urination, unexplained fatigue, blurred vision, and slow-healing sores. Many people have no symptoms in the early stages.",
      },
      {
        heading: "Daily Management",
        body: "Balanced nutrition (high fiber, lower refined carbohydrates), regular physical activity, weight management, blood sugar monitoring, and medications such as Metformin help keep blood sugar in a safe range.",
      },
    ],
    clinical: [
      {
        heading: "Pathophysiology",
        body: "Characterized by peripheral insulin resistance (skeletal muscle, adipose tissue, liver) combined with progressive beta-cell failure. Hepatic gluconeogenesis remains inappropriately elevated despite hyperinsulinemia, and incretin effect (GLP-1) is blunted.",
      },
      {
        heading: "Diagnostic Criteria (ADA)",
        body: "HbA1c ≥6.5%, OR Fasting Plasma Glucose ≥126 mg/dL (7.0 mmol/L), OR 2-hour OGTT ≥200 mg/dL (11.1 mmol/L), OR random plasma glucose ≥200 mg/dL with classic hyperglycemic symptoms.",
      },
      {
        heading: "Pharmacotherapy",
        body: "Metformin remains foundational. For patients with established ASCVD, heart failure, or CKD, SGLT2 inhibitors (empagliflozin) or GLP-1 receptor agonists (semaglutide) are prioritized for cardiorenal protection regardless of baseline HbA1c.",
      },
    ],
    references: [
      "American Diabetes Association. Standards of Care in Diabetes—2026. Diabetes Care. 2026.",
      "Davies MJ, et al. Management of Hyperglycemia in Type 2 Diabetes: ADA/EASD Consensus Report.",
    ],
    related: ["metformin", "hypertension"],
  },
  {
    id: "dengue-fever",
    title: "Dengue Fever",
    subtitle: "Mosquito-borne viral infection",
    specialty: "Infectious Disease",
    icd11: "1D2Z",
    mesh: "D003715",
    evidenceLevel: "Grade A (High)",
    lastReviewed: "2026-10-20",
    reviewers: ["Dr. S. Koirala, MD (Infectious Disease)"],
    summary:
      "An acute febrile illness caused by the dengue virus (DENV 1–4) transmitted primarily by Aedes aegypti mosquitoes, prevalent in tropical and subtropical regions.",
    infobox: {
      "ICD-11": "1D2Z",
      "MeSH": "D003715",
      "Vector": "Aedes aegypti / Aedes albopictus",
      "Incubation": "4–10 days",
      "Warning Signs": "Abdominal pain, persistent vomiting, mucosal bleeding",
    },
    plainLanguage: [
      {
        heading: "What is Dengue?",
        body: "Dengue is a viral infection spread by the bite of infected Aedes mosquitoes (which typically bite during the day). Most people recover in 1–2 weeks, but a small percentage develop severe dengue, which requires urgent hospital care.",
      },
      {
        heading: "Typical Symptoms",
        body: "High fever, severe headache, pain behind the eyes, muscle and joint aches ('breakbone fever'), nausea, and a skin rash.",
      },
      {
        heading: "Safe Home Care & Warning Signs",
        body: "Stay well hydrated with oral rehydration solution (ORS) and use acetaminophen (paracetamol) for fever. AVOID aspirin and ibuprofen (NSAIDs), as they increase bleeding risk. Go to a hospital immediately if you notice severe belly pain, persistent vomiting, bleeding gums, or extreme drowsiness.",
      },
    ],
    clinical: [
      {
        heading: "Virology & Clinical Phases",
        body: "Flavivirus with 4 serotypes (DENV-1 to 4). Secondary heterotypic infection increases risk of severe dengue via antibody-dependent enhancement (ADE). Clinical course: Febrile phase (2–7 days), Critical phase (24–48h plasma leakage, thrombocytopenia, hemoconcentration), and Recovery phase.",
      },
      {
        heading: "Diagnostics",
        body: "Days 1–5: NS1 antigen ELISA or RT-PCR. Day ≥5: IgM/IgG serology. Monitor serial hematocrit and platelet counts daily during the critical window.",
      },
      {
        heading: "Management",
        body: "Supportive care with judicious isotonic crystalloid fluid resuscitation in plasma leakage. Avoid NSAIDs/anticoagulants. Monitor for shock (narrowing pulse pressure ≤20 mmHg).",
      },
    ],
    references: [
      "World Health Organization. Dengue: Guidelines for Diagnosis, Treatment, Prevention and Control. WHO.",
    ],
    related: ["anaphylaxis"],
  },
  {
    id: "ischemic-stroke",
    title: "Acute Ischemic Stroke",
    subtitle: "Cerebrovascular arterial occlusion",
    specialty: "Neurology",
    icd11: "8B11",
    mesh: "D020521",
    evidenceLevel: "Grade A (High)",
    lastReviewed: "2026-11-28",
    reviewers: ["Dr. L. Novak, MD (Neurology)"],
    summary:
      "A neurological emergency caused by sudden occlusion of a cerebral artery, resulting in focal brain ischemia and infarction.",
    infobox: {
      "ICD-11": "8B11",
      "MeSH": "D020521",
      "Time Window (IVT)": "≤ 4.5 hours from Last Known Well",
      "Time Window (EVT)": "Up to 24 hours (selected LVO)",
      "Mnemonic": "BE-FAST (Balance, Eyes, Face, Arm, Speech, Time)",
    },
    plainLanguage: [
      {
        heading: "Recognizing a Stroke (BE-FAST)",
        body: "A stroke happens when blood flow to part of the brain is blocked. Every minute counts. Remember BE-FAST: Balance loss, Eye/vision changes, Face drooping, Arm weakness, Speech difficulty, Time to call emergency services immediately.",
      },
      {
        heading: "Why Speed Matters",
        body: "Clot-busting medications and specialized clot-removal procedures can restore blood flow and prevent permanent disability, but they only work if given within hours of symptom onset.",
      },
    ],
    clinical: [
      {
        heading: "Initial Assessment & Imaging",
        body: "Establish 'Last Known Well' (LKW) time. Perform NIHSS. Immediate non-contrast head CT to exclude intracranial hemorrhage, followed by CT angiography (CTA) to identify large vessel occlusion (LVO).",
      },
      {
        heading: "Acute Reperfusion",
        body: "IV thrombolysis (alteplase 0.9 mg/kg or tenecteplase 0.25 mg/kg) within 4.5 hours if no contraindications (BP must be <185/110 mmHg). Mechanical thrombectomy (EVT) for anterior circulation LVO within 6–24 hours based on perfusion imaging.",
      },
    ],
    references: [
      "Powers WJ, et al. Guidelines for the Early Management of Patients With Acute Ischemic Stroke. Stroke. 2019.",
    ],
    related: ["hypertension"],
  },
  {
    id: "metformin",
    title: "Metformin (INN)",
    subtitle: "Biguanide antihyperglycemic agent",
    specialty: "Pharmacology",
    icd11: "XM8S55",
    mesh: "D008687",
    evidenceLevel: "Grade A (High)",
    lastReviewed: "2026-12-05",
    reviewers: ["M. Chen, PharmD", "Dr. R. Patel, MD"],
    summary:
      "The first-line oral medication for Type 2 diabetes mellitus, reducing hepatic glucose production and improving peripheral insulin sensitivity.",
    infobox: {
      "INN": "Metformin",
      "Drug Class": "Biguanide",
      "ATC Code": "A10BA02",
      "Half-life": "~6.2 hours",
      "Key Contraindication": "eGFR < 30 mL/min/1.73m²",
    },
    plainLanguage: [
      {
        heading: "What Metformin Does",
        body: "Metformin helps lower blood sugar by reducing the amount of sugar your liver releases and helping your muscles use insulin more effectively. It rarely causes dangerously low blood sugar (hypoglycemia) when used alone.",
      },
      {
        heading: "Common Side Effects",
        body: "Mild stomach upset, nausea, or diarrhea when first starting—taking it with meals or using the extended-release (ER) form usually helps. Long-term use can lower Vitamin B12 levels, so periodic checks are recommended.",
      },
    ],
    clinical: [
      {
        heading: "Mechanism of Action",
        body: "Activates AMP-activated protein kinase (AMPK) in hepatocytes, inhibiting mitochondrial respiratory chain complex I and suppressing hepatic gluconeogenesis. Also increases peripheral glucose uptake and alters gut microbiota/GLP-1 secretion.",
      },
      {
        heading: "Dosing & Renal Precautions",
        body: "Start 500 mg PO once or twice daily with meals; titrate to 2000 mg/day. Contraindicated if eGFR <30 mL/min/1.73m² due to rare risk of metformin-associated lactic acidosis (MALA). Monitor Vitamin B12 annually.",
      },
    ],
    references: [
      "FDA Prescribing Information: Metformin Hydrochloride.",
      "ADA Standards of Care in Diabetes—2026.",
    ],
    related: ["type-2-diabetes"],
  },
  {
    id: "anaphylaxis",
    title: "Anaphylaxis",
    subtitle: "Severe, life-threatening systemic hypersensitivity",
    specialty: "Emergency Medicine",
    icd11: "4A84",
    mesh: "D000707",
    evidenceLevel: "Grade A (High)",
    lastReviewed: "2026-11-01",
    reviewers: ["Dr. K. Mensah, MD (Emergency Medicine)"],
    summary:
      "A rapid-onset, potentially fatal systemic allergic reaction requiring immediate intramuscular epinephrine.",
    infobox: {
      "ICD-11": "4A84",
      "MeSH": "D000707",
      "First-Line Treatment": "IM Epinephrine (anterolateral thigh)",
      "Adult Dose": "0.3–0.5 mg (1 mg/mL)",
      "Pediatric Dose": "0.01 mg/kg (max 0.3 mg)",
    },
    plainLanguage: [
      {
        heading: "Emergency Recognition",
        body: "Anaphylaxis is a severe allergic reaction that can happen within minutes of exposure to a trigger (like peanuts, shellfish, bee stings, or certain medications). Signs include hives, swelling of the lips/tongue/throat, trouble breathing, wheezing, or dizziness.",
      },
      {
        heading: "What to Do Immediately",
        body: "Use an epinephrine auto-injector (e.g., EpiPen) into the outer thigh right away and call emergency services. Lay the person flat with legs raised (unless having trouble breathing).",
      },
    ],
    clinical: [
      {
        heading: "Pathophysiology & Diagnosis",
        body: "IgE-mediated mast cell and basophil degranulation releasing histamine, tryptase, leukotrienes, and prostaglandins, causing vasodilation, increased vascular permeability, and bronchospasm.",
      },
      {
        heading: "Acute Management",
        body: "1. IM Epinephrine 0.3–0.5 mg (1:1000) into vastus lateralis immediately; repeat every 5–15 min if needed. 2. Airway/Oxygen. 3. Supine positioning. 4. IV normal saline bolus for hypotension. Antihistamines and corticosteroids are adjuncts ONLY and must never delay epinephrine.",
      },
    ],
    references: [
      "Shaker MS, et al. Anaphylaxis—a 2020 practice parameter update. J Allergy Clin Immunol. 2020.",
    ],
    related: ["dengue-fever"],
  },
];
