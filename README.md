# 🩺 MedWiki — Open-Source Medical Wikipedia

![MedWiki Banner](public/banner.png)

[![Live Website](https://img.shields.io/badge/Live%20Website-xuerus.github.io%2Fmedwiki-dc2626?style=for-the-badge)](https://xuerus.github.io/medwiki/)
[![License: MIT](https://img.shields.io/badge/Code-MIT-000000?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![Content: CC BY-SA 4.0](https://img.shields.io/badge/Content-CC%20BY--SA%204.0-dc2626?style=for-the-badge)](https://creativecommons.org/licenses/by-sa/4.0/)

**MedWiki** is a **100% free, zero-budget, open-source Medical Wikipedia & Global Disease Library** built for everyone—patients, students, clinicians, and researchers.

🌐 **Live Website**: [https://xuerus.github.io/medwiki/](https://xuerus.github.io/medwiki/)  
🎬 **Cinematic Promo Video**: [Watch MedWiki Promo & Voiceover](https://xuerus.github.io/medwiki/promo/medwiki_promo.html) ([Script](public/promo/medwiki_promo_script.md))

---

## ✨ Key Features

- **Live Global Birth & Death Rate Counters**: Real-time UTC tickers based on UN WPP (`16.97` births/1,000) and WHO (`7.7` deaths/1,000).
- **Global Disease Library**: Search **thousands of diseases** live via **NIH Clinical Tables (ICD-10-CM)**, view **microscope/clinical images** & pathophysiology from **Wikipedia**, and see **FDA-approved medications** from **OpenFDA**.
- **Dual-Audience Encyclopedia**: Toggle any article between **Plain Language (Patients)** and **Clinical & Pathophysiology (Clinicians)** with **ICD-11** & **MeSH** infoboxes.
- **In-Page Global Health Data Viewer**: Browse and filter the bundled **Our World in Data (OWID) Global Birth Rate CSV (1950–2023)** directly on the page—no download required.
- **Google & AI Search Optimized**: Includes `llms.txt` (for ChatGPT, Claude, Gemini, Perplexity), `robots.txt`, `sitemap.xml`, Open Graph, and `Schema.org` (`MedicalWebPage`, `FAQPage`, `SearchAction`) JSON-LD.

---

## 🙏 Free & Open-Access Data Credits

MedWiki runs on **100% free, open-access public health data** with full credit to:
- **World Health Organization (WHO)** — Global Health Observatory (GHO) & Top 10 Causes of Death
- **Our World in Data (OWID) & UN WPP** — Global Long-Run Birth Rate Dataset (`CC BY 4.0`)
- **Wikipedia / WikiProject Medicine & Wikimedia Commons** — Medical summaries & microscope/clinical images (`CC BY-SA 4.0`)
- **NIH National Library of Medicine** — Clinical Tables (`ICD-10-CM`) & PubMed E-Utilities
- **U.S. FDA OpenFDA** — Drug labeling & indications API (`CC0`)
- **Diseases Database** — Cross-referenced medical ontology

---

## 🚀 Run Locally

```bash
git clone https://github.com/XUERUS/medwiki.git
cd medwiki
npm install
npm run dev
```

## 🤝 Everyone Can Help
Open a Pull Request or use the in-app **Suggest Edit** button to contribute plain-language improvements, clinical peer reviews, translations, or new datasets.
