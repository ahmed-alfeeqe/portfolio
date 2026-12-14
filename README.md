# Ahmed Alfeqi — Data Analyst & BI Specialist Portfolio

Multi-page personal portfolio website for **Ahmed Alfeqi** (Ahmed Mohamed Zaki), showcasing projects across **Power BI, Tableau, Looker, SQL (PostgreSQL & MySQL), Python (Pandas & Scikit-learn), DAX, Star Schema Data Modeling, and Competitive Programming (3x ECPC Qualifier)**.

- **Home:** [ahmedalfeqi.is-a.dev](https://ahmedalfeqi.is-a.dev/)
- **Projects & Case Studies:** [ahmedalfeqi.is-a.dev/projects.html](https://ahmedalfeqi.is-a.dev/projects.html)
- **Certifications & Education:** [ahmedalfeqi.is-a.dev/certificates.html](https://ahmedalfeqi.is-a.dev/certificates.html)
- **Contact:** [ahmedalfeqi.is-a.dev/contact.html](https://ahmedalfeqi.is-a.dev/contact.html)
- **ATS Resume (PDF):** [Ahmed-Alfeqi-CV.pdf](https://ahmedalfeqi.is-a.dev/Ahmed-Alfeqi-CV.pdf) · [Web CV](https://ahmedalfeqi.is-a.dev/cv.html)
- **GitHub Profile:** [github.com/ahmed-alfeeqe](https://github.com/ahmed-alfeeqe)

---

## Site Architecture & Features

- **4-Page Executive Architecture:** Dedicated `index.html`, `projects.html`, `certificates.html`, and `contact.html` pages with unified navigation, canonical SEO metadata, and `sitemap.xml`.
- **Dark / Light Theme Toggle:** Persisted via `localStorage` (`portfolio_theme`) with zero-flash pre-paint initialization and accessible high-contrast palettes.
- **Interactive 3D Flippable Analyst ID Card:** Hero card displaying live status on the front and core tools, quantified teaching/leadership stats, and direct profile/CV links on the back.
- **Bilingual Portfolio Assistant (`EN / عربي`):** Client-side scored-intent Q&A widget (`initPortfolioAssistant`) with Arabic normalization and RTL/LTR bidi support covering profile, projects, SQL/MySQL stack, experience, certificates, and CV links.
- **Direct Contact Flow:** Dedicated [contact.html](https://ahmedalfeqi.is-a.dev/contact.html) powered by FormSubmit AJAX with a `Subject` field and direct WhatsApp, Email, and LinkedIn links.

---

## Featured Projects (5)

1. **[Store Sales Dataset Analysis & 2019 ML Forecasting (DEPI Round 5 Team Project — Week 3 ML Lead)](https://github.com/ahmed-alfeeqe/Store-Sales-Dataset-Analysis)**
   - End-to-end pipeline over US Superstore (`$2.26M` gross sales, `9,799` cleaned rows, `4,922` orders) with a 6-table PostgreSQL Star Schema (`fact_sales` + 5 dimensions), Python Time-Series ML (`Random Forest R² = 0.670` holdout winner; `Gradient Boosting` `$876,283` / `+21.4% YoY` 2019 forecast), and 3-page Tableau workbook.
   - [Project Slides (PDF)](https://github.com/ahmed-alfeeqe/Store-Sales-Dataset-Analysis/blob/main/reports/Store_Sales_LinkedIn_Carousel.pdf)
2. **[Multi-Schema Sales, Star Schema & CRM Dashboard (Power BI)](https://github.com/ahmed-alfeeqe/PowerBI-Sales-StarSchema-CRM-Dashboard)**
   - 5-page custom Dark Navy-Teal Power BI suite spanning **4 semantic models, 24 DAX measures, and 19 relationships** (Global Superstore `$2.30M`, US Taxed Sales `$140.3K`, Egypt Branch Star Schema `3.70M` across 100 orders, and 1:1 Employee / M:M CRM Bridge modeling with PII hygiene).
   - [Project Slides (PDF)](https://github.com/ahmed-alfeeqe/PowerBI-Sales-StarSchema-CRM-Dashboard/blob/main/reports/PowerBI_Sales_StarSchema_CRM_LinkedIn_Carousel.pdf)
3. **[Executive Internet Sales Analytics Dashboard (Power BI — AdventureWorks Sample)](https://github.com/ahmed-alfeeqe/PowerBI-Sales-Analysis-Dashboard)**
   - 6-table Star Schema (`fact_InternetSales` + 5 dimensions) consolidating `60.3K+` orders (`$3.42M` revenue) with DAX YoY (`+18.4%`), Profit Margin (`24.6%`), AI Decomposition Trees, and an interactive Chart.js/DAX preview.
4. **[Cairo Weather & Climate Analytics Dashboard (Power BI)](https://github.com/ahmed-alfeeqe/Cairo-Weather-Analytics-PowerBI)**
   - Multi-page Power BI report analyzing `9,406` daily observations (`Jan 2000 – Oct 2025`; 54 variables) from `Cairo-Weather.xlsx` (July avg high `37.3°C`, peak `45.4°C`, `532.8 mm` total rainfall, peak wind gust `80.6 km/h`).
5. **[SWVL Operational & Financial Dashboard (Video Walkthrough)](https://github.com/ahmed-alfeeqe/SWVL-Operational-Financial-Dashboard)**
   - Power BI mobility analytics walkthrough exploring business-day vs. weekend commuter demand curves, regional margin drill-downs, and slicer-driven KPI summaries.

---

## Career & Leadership

- **Data Analysis Track Lead** — *GDG on Campus Obour* (`Sep 2026 – Present`; ~20 students mentored)
- **Coding & Tech Instructor (Part-Time, On-site)** — *iSchool, Cairo* (`Jun 2026 – Present`; ~70 live sessions delivered to ~300 students across cohorts)
- **Technical Coach & Head of HR** — *Competitive Programming Community (CPC), Obour Institutes* (`2024 – 2025`; ~30 students coached & evaluated)
