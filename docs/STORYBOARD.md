# DV2 Storyboard — How Drought Shapes Australia's Water Storage

**Audience:** Average Australian adult, no statistics background.
**Tone:** Editorial / explainer (think ABC News interactive or The Guardian Australia data piece).
**Single scrollable page**, ~5000–6000 px tall, fits 1366 px laptop width.

---

## Design system (locks the 12 feedback rules into one place)

### Colour palette (Rule 2, 3 — no red+green, no defaults)
| Role | Hex | Usage |
|---|---|---|
| Dry / drought (anchor) | `#B45309` (warm tan) | Drought severity, rainfall deficit |
| Water / abundance | `#0E7490` (deep teal) | Storage % full, surplus rainfall |
| Neutral / land | `#E7E5E4` | Map base, gridlines |
| Highlight | `#F59E0B` (amber) | Hero stats, callouts |
| Ink / text | `#1C1917` | Body |
| Paper / background | `#FAFAF9` | Page background |

Diverging scale: tan → cream → teal (no red/green ever).

### Typography (Rule 5)
- **Display:** Fraunces (serif, editorial weight) — section titles
- **Body:** Inter (clean sans) — paragraphs + chart labels
- Line lengths: ≤65 characters; headlines ≤10 words.

### Layout (Rule 7)
- 12-column CSS grid; max content width 1200 px; gutter 24 px.
- Every row is 1, 2, or 3 equal columns — never mixed.
- Vertical rhythm: every section block is a multiple of 8 px.

### Annotation convention (Rule 6, 8)
- Every chart has 1 "headline annotation" naming the specific insight.
- Between sections, 1–2 short sentences bridge to the next question.

---

## Story structure (4 acts, ≈ 13 charts including map)

### ACT 1 — The Big Picture: *"Australia's water is in a slow-motion crisis"*

**Hook stat block** (no chart, but a designed callout):
> *Since 2000, Australians have lived through two of the worst droughts since records began.
> Today, our total reservoir capacity sits at **XX %** — down from a peak of XX % in 2012.*

**Chart 1 — Storage % full vs national average rainfall, 2000–2025**
- Idiom family: **dual-axis area + line chart** (custom-combined)
- Mark: area for storage %, line for rainfall anomaly
- Channels: position (year), height (% / mm)
- Why custom: combines two derived metrics on one canvas; readers see drought drive storage drops.
- Annotation: "Millennium Drought" band (1997–2010) and "Big Dry" band (2017–2020) labelled inline.

**Chart 2 — Calendar heatmap of monthly storage % full, all states, 2000–2025**
- Idiom family: **calendar heatmap**
- Marks: rect, lightness channel for % full
- Why creative: ~3000 cells in one glance; shows seasonal cycle + multi-year decline
- Annotation: arrow pointing to driest cell ("November 2007 — 31.2% national storage").

→ **Bridge:** "These national numbers hide huge state-by-state differences. So where did it hit hardest?"

---

### ACT 2 — Where: *"Drought is unevenly Australian"*

**Chart 3 — Choropleth map: Average storage % full by state, 2000–2025** *(THE REQUIRED MAP)*
- Idiom: **choropleth map** (Mercator projection, Australia-bounded)
- Marks: geographic area, lightness channel
- Why: rubric requires at least 1 map. Geography is the natural way to compare states.
- Interaction: hover tooltip shows state's worst year + best year + 25-year average.

**Chart 4 — Small-multiples line chart: storage trajectory of 8 major dams**
- Idiom family: **small multiples**
- Marks: line per dam, grouped 2×4 grid
- Why creative: lets reader compare 8 trajectories without overplotting
- Annotation per panel: highlight that dam's lowest year

**Chart 5 — Lollipop chart: state-level rainfall deficit (avg below long-term mean)**
- Idiom family: **lollipop / dot-stem**
- Marks: dot + line per state
- Why creative: avoids bar-chart fatigue from DV1
- Annotation: "Victoria is the driest relative to its history."

→ **Bridge:** "If geography tells us *where*, time tells us *when* the danger spikes."

---

### ACT 3 — When: *"Two droughts, one pattern"*

**Chart 6 — Slope chart: storage % full, 1999 vs 2009 vs 2019 vs 2024, by state**
- Idiom family: **slope chart**
- Marks: dot + connecting line per state
- Why creative: shows magnitude of change between four snapshots without a busy line chart
- Annotation: red-flag any state that ended lower than it started

**Chart 7 — Ridgeline / horizon plot: monthly rainfall distribution 2000–2025, by state**
- Idiom family: **horizon chart** (custom-built)
- Marks: filled bands, lightness for above/below long-term mean
- Why creative: 25 years × 12 months × 8 states in a single readable grid
- Annotation: highlight rows where deficits dominate

**Chart 8 — Stacked area: storage volume by storage type (urban / rural / hydro), 2000–2025**
- Idiom family: stacked area
- Why: introduces a new dimension (what kind of water)
- Annotation: arrow at point where urban supply dipped fastest

→ **Bridge:** "Storage levels are only half the story. What did this cost Australians on the ground?"

---

### ACT 4 — Consequences & Recovery: *"What drought costs, and what comes next"*

**Chart 9 — Connected scatter: rainfall deficit vs storage drop, state-by-state**
- Idiom family: **connected scatterplot** (custom-built)
- Marks: dots connected by line per state across years
- Why creative: shows whether storage responds quickly or slowly to rainfall — a derived insight
- Annotation: identify states with "slow recovery" loops

**Chart 10 — Diverging dot strip: water consumption change per capita, by state, 2000 vs 2024**
- Idiom family: dot strip plot (custom)
- Why: addresses "consequences" angle from ABS data
- Annotation: which states cut consumption most

**Chart 11 — Donut + breakdown: where Australia's water actually went in 2024**
- Idiom family: donut chart + side bar (custom-combined)
- Why: gives concrete present-day context

**Chart 12 — Mini choropleth + sparkline pair: every state's current % full and 5-year trend**
- Idiom family: **glyph chart** (custom-built — map + sparkline composite)
- Why creative: a single visual scoreboard for the closing summary
- Annotation: which states are recovering vs still declining

**Closing block:** A short, visually styled summary card (not a chart) with the 3 key takeaways and a "what would you do?" prompt.

---

## Idiom inventory (counts against Rule 1 — variety)

| # | Chart | Idiom family |
|---|---|---|
| 1 | Storage + rainfall combo | Dual-encoding area+line (custom) |
| 2 | Calendar heatmap | Heatmap |
| 3 | State choropleth | Choropleth map |
| 4 | 8-dam small multiples | Small multiples line |
| 5 | Rainfall deficit lollipop | Lollipop |
| 6 | Multi-year slope | Slope chart |
| 7 | Rainfall horizon | Horizon chart (custom) |
| 8 | Storage by type stacked area | Stacked area |
| 9 | Connected scatter | Connected scatterplot (custom) |
| 10 | Consumption dot strip | Dot strip |
| 11 | Water-use donut | Donut + bar combo |
| 12 | Glyph scoreboard | Map+sparkline composite (custom) |

→ **9+ distinct idiom families. 4 are custom-built combinations.**

This directly answers the tutor's "all standard idioms, feels repetitive" comment.

---

## Interactivity plan

Only where it earns its keep (Rule from brief: avoid interactivity for its own sake):
1. **Map tooltip** with state details (charts 3, 12).
2. **Linked highlight**: hovering a state on the map dims other states across the page (one global selection).
3. **Time-period toggle** on chart 1: "Show me Millennium Drought / Big Dry / All" — small buttons, not a slider.

That's it. No filter panels, no dropdowns.
