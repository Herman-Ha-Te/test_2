# How Drought Shapes Australia's Water Storage

A data visualisation telling the story of Australia's water storage levels through 25 years of drought and recovery (2000–2025).

**Author:** Herman (Er-Te Ha) — Student ID 36452998
**Unit:** FIT2179 Data Visualisation, Monash University, Semester 1 2026
**Assignment:** Data Visualisation 2

## Live site
👉 *Will be added once GitHub Pages is deployed.*

## Project structure
```
DV2/
├── index.html              # Main web page
├── css/                    # Stylesheets
├── js/                     # JavaScript (Vega-Lite embed code)
├── charts/                 # Vega-Lite JSON specs (one per chart, human-readable)
├── data/
│   ├── raw/                # Original downloaded CSVs from BoM / ABS
│   └── processed/          # Cleaned data used by the visualisation
├── img/                    # Icons, hand-drawn sketch photo
└── docs/                   # Submission documents (sketch PDF, write-up)
```

## Data sources
1. **Bureau of Meteorology — Water Storage Dashboard** (https://www.bom.gov.au/water/dashboards/)
   - Historical storage % full for major Australian reservoirs
2. **Bureau of Meteorology — Climate Data Online** (https://www.bom.gov.au/climate/data/)
   - State monthly rainfall, 2000–2025
3. **Australian Bureau of Statistics — Water Account, Australia** (https://www.abs.gov.au/statistics/environment/environmental-accounts/water-account-australia/latest-release)
   - State-level water consumption (optional supplementary)
4. **Australian Bureau of Statistics — Digital Boundary Files**
   - State/territory boundaries (simplified TopoJSON)

## AI tool acknowledgement
Generative AI (Claude) was used to assist with data wrangling code, Vega-Lite specification scaffolding, copy editing, and CSS layout. All design decisions, the hand-drawn sketch, and the final narrative are the author's own work.

## Licence
© 2026 Herman (Er-Te Ha). Educational submission for FIT2179.
