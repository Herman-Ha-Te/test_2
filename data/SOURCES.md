# Data sources — download checklist

Use this as a checklist while downloading. Save every original file to `data/raw/` without renaming, then we'll clean into `data/processed/`.

## 1. BoM Water Storage Dashboard data
Goal: state-level historical % full + 8 individual major dam time series.

**State-level current snapshot**
- URL: https://www.bom.gov.au/water/dashboards/
- Action: open the **Water Storage** dashboard → click **State summary** view → click **Download data (CSV)**
- Expected file: `water_storage_state_summary.csv`

**Individual dam history (8 dams)**
Pick one major dam per state to tell the local story:
| State | Dam | Why |
|---|---|---|
| NSW | Warragamba Dam | Sydney's main supply, 80% of city water |
| VIC | Thomson Reservoir | Melbourne's largest supply, hit hard in Millennium Drought |
| QLD | Wivenhoe Dam | Brisbane's main supply + flood mitigation |
| SA | Mount Bold Reservoir | Adelaide's largest direct supply |
| WA | Mundaring Weir | Perth historical supply (with Serpentine) |
| TAS | Lake Gordon | Tasmania's largest, hydro + storage |
| ACT | Cotter / Bendora | Canberra supply |
| NT | Darwin River Dam | Darwin supply |

For each, on Water Data Online (https://www.bom.gov.au/waterdata/):
1. Search the dam name
2. Select parameter: **Storage % Full**
3. Date range: 2000-01-01 to today
4. Click **Download** → CSV
5. Save as `storage_<state>_<dam>.csv` (e.g., `storage_nsw_warragamba.csv`)

## 2. BoM Climate Data — state monthly rainfall
- URL: https://www.bom.gov.au/climate/change/
- Action: scroll to "Time series" → select Rainfall → select each state → download CSV (or grab the all-states file)
- Expected file: `rainfall_state_monthly_2000-2025.csv`

Columns we need: `year, month, state, rainfall_mm`

## 3. ABS Water Account, Australia (supplementary)
- URL: https://www.abs.gov.au/statistics/environment/environmental-accounts/water-account-australia/latest-release
- Action: under "Data downloads", grab the Excel "Table 3 — Water consumption by state/territory"
- Expected file: `abs_water_consumption_state.xlsx`

## 4. State boundaries (map data)
- URL: https://www.abs.gov.au/statistics/standards/australian-statistical-geography-standard-asgs-edition-3
- Action: download the **States and Territories** ESRI shapefile, then we'll convert to TopoJSON at 1:5,000,000 simplification
- Expected file: `aus_states.topojson` (target size < 200 KB)

OR, faster alternative: use the pre-made one at https://github.com/tonywr71/GeoJson-Data which has all Australian states ready to go.

---

**When you're done:** tell me each file is in `data/raw/` and I'll start the cleaning pipeline.
