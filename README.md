# Associate Skills Tracker

A comprehensive SAP CAP application for capturing and analyzing associate skill details within a department. Built with **SAP Cloud Application Programming Model (CAP)** and **SAP Fiori Elements**.

## Features

- **List Report + Object Page** — Full CRUD for managing associate profiles, skills, projects, and certifications
- **Analytics Dashboard** — Interactive popup with KPI tiles and drill-down charts (VizFrame)
- **ALP Analytics** — Analytical List Page with filters and chart/table views
- **HTML Dashboard** — Standalone visual dashboard with Plotly charts

## Quick Start

```bash
npm install
npx cds watch
```

Open: [http://localhost:4004](http://localhost:4004)

## Applications

| App | Path | Description |
|-----|------|-------------|
| Skills Manager | `/skill-manager/webapp/` | List Report + Object Page (CRUD) |
| Skills Dashboard | `/skill-dashboard/webapp/` | Analytical List Page |
| HTML Dashboard | `/dashboard.html` | Standalone chart dashboard |

## Custom Toolbar Actions

The Skills Manager List Report includes two custom buttons:

- **Skills Dashboard** — Opens a dialog with 5 KPI tiles + 3 VizFrame charts (Bar, Donut, Column) with click-to-drill-down
- **Skills Analytics** — Opens an ALP-style dialog with filter bar, chart/table toggle, and analytics table

## Data Model

| Entity | Description |
|--------|-------------|
| Associates | Employee details, experience, department |
| Skills | SAP skill records with proficiency (1-5), self/manager ratings |
| Projects | Current & past projects with SAP modules, roles, achievements |
| Certifications | SAP certification tracking with validity |
| SkillCategories | 8 categories covering all SAP areas |

## SAP Skills Covered

- **Functional**: MM, SD, FI, CO, PP, QM, PM
- **Technical**: ABAP, RAP, CDS, OData, Fiori/UI5, Node.js
- **Cloud/BTP**: CAP, HANA Cloud, Work Zone, XSUAA
- **Analytics**: BW/4HANA, SAC, Datasphere, Embedded Analytics
- **Integration**: CPI, API Management, PI/PO
- **Extended**: EWM, TM, IBP, Ariba
- **Basis/Security**: System Admin, Authorization, GRC
- **Methodology**: SAP Activate, Agile, Solution Manager

## Deployment to HANA Cloud

For production deployment to SAP HANA Cloud:

```bash
npm install @cap-js/hana
npx cds build --production
cf deploy
```

The `cds` configuration already has `[production]` profile for HANA.

## Project Structure

```
skill-tracker/
├── db/
│   ├── schema.cds                       # Data model + analytics views
│   └── data/                            # Seed data (CSV)
├── srv/
│   ├── service.cds                      # Admin + Analytics services
│   ├── service.js                       # Business logic handler
│   ├── annotations.cds                  # List Report + Object Page annotations
│   └── annotations-analytics.cds       # ALP KPIs + Charts
├── app/
│   ├── skill-manager/                   # Fiori List Report + Object Page
│   │   └── webapp/ext/controller/       # Custom Dashboard + Analytics handlers
│   ├── skill-dashboard/                 # Fiori ALP Analytics
│   └── dashboard.html                   # Standalone HTML dashboard
├── package.json
└── README.md
```

## Technology Stack

- SAP CAP (CDS 8, Node.js)
- SAP HANA Cloud (production)
- SQLite (development)
- SAP Fiori Elements V4
- SAPUI5 VizFrame Charts
- Plotly.js (HTML Dashboard)
