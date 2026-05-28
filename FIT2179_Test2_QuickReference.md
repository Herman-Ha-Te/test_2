# FIT2179 Test 2 — Quick Reference Sheet

## Q1 & Q2: Map Projections (⏱️ 3 minutes per question)

### Decision Tree

```
WHERE is the highlighted area?

→ Equator (0° latitude)           → CYLINDER
→ Mid-latitude (20°–70°)          → CONE  
→ Pole (90° N or S)               → PLANE
```

### Developable Surfaces Comparison

| Surface | Touch Point | Best For | Key Feature |
|---------|------------|----------|------------|
| **Cylinder** | Wraps equator | Equatorial regions | Parallel longitude lines stay vertical |
| **Cone** | Parallel of latitude | Mid-latitudes | Longitude lines converge at apex |
| **Plane** | Single pole | Poles & small areas | Longitude lines radiate from pole |

### Q1 Answer Structure

1. **Name the surface** (Cylinder / Cone / Plane)
2. **Say why** (one sentence about latitude/location)
3. **Sketch:** Show globe → developable surface → unfold

### Q2 Answer Structure

1. **Identify the surface** from map shape
2. **Give one clue** (e.g., "longitude lines converge" = cone)

---

## Q3 & Q4: Visualisation Analysis (⏱️ 5 minutes per question)

### Four-Part Framework

#### 1. **Idioms** (What type of chart?)
- Bar chart, scatterplot, line chart, heat map, bubble chart, choropleth, network diagram, etc.
- Write: "Bar chart" or "Grouped bar chart + legend" (can be multiple)

#### 2. **Major Issue(s)** (What's misleading?)
- ≤10 words per issue
- Only list **real problems** (not missing features)
- Common issues:
  - Truncated axes (bar doesn't start at zero)
  - Misleading colors (red/green for colorblind; red=bad semantics)
  - Overlapping marks → can't see data
  - Missing legend or labels
  - Wrong chart type for data
  - 3D effects distorting values
  - Non-uniform legend intervals

#### 3. **Fix** (How to solve it?)
- ≤10 words per fix
- Be specific: "Use sequential colormap" not "improve colors"

#### 4. **Attribute Analysis** (Each data element)

```
Attribute | Type (Categorical/Quantitative) | Mark (point/bar/line/area) | Channel (position-x, position-y, color, size)
```

Example:
- Attribute: Sales | Type: Quantitative | Mark: Bar | Channel: Position-y
- Attribute: Region | Type: Categorical | Mark: Bar | Channel: Position-x

### Common Marks & Channels

| Mark | Used For | Channels |
|------|----------|----------|
| **Point** | Scatterplot, dot plot | Position-x, position-y, color, size, shape |
| **Bar** | Bar chart, histogram | Position-x, position-y, color, width |
| **Line** | Line chart, time series | Position-x, position-y, color, stroke width |
| **Area** | Area chart, choropleth | Position-x, position-y, color, fill |

---

## Attribute Types Reference

| Type | Examples | How to identify |
|------|----------|-----------------|
| **Categorical** | Region, country, gender, category | Non-numeric; groups/labels |
| **Quantitative** | Population, temperature, revenue | Numeric; can be measured |
| **Temporal** | Date, year, time | Represents time progression |
| **Spatial** | Latitude, longitude, location | Geographic coordinates |

---

## Red Flags to Spot Issues

- ✗ Colors that clash (red + blue for colorblind users)
- ✗ Axes that don't start at zero (distorts bar comparisons)
- ✗ 3D effects (perspective distorts value perception)
- ✗ No legend or unclear labels
- ✗ Overlapping marks with no transparency/jitter
- ✗ Chart type mismatch (e.g., pie chart for continuous data)
- ✗ Non-uniform color intervals
- ✗ Missing context (no title, source, or units)

---

## Test Strategy

| Question | Time | Steps |
|----------|------|-------|
| **Q1** | 2 min | Spot latitude → Name surface → Sketch |
| **Q2** | 1 min | Identify surface from map shape |
| **Q3** | 5 min | Name idiom → Find issue → Fix → Analyze attributes |
| **Q4** | 5 min | Name idiom → Find issue → Fix → Analyze attributes |
| **Total** | ~13 min | — |

**Finish Q1 & Q2 in 3 minutes, spend the time on Q3 & Q4 (visualization analysis).**

---

## Common Mistakes to Avoid

❌ Writing issues that don't exist ("needs more color" is not an issue)  
❌ Listing 10+ issues (test asks for **major** issues)  
❌ Forgetting to say **how to fix** each issue  
❌ Confusing "attribute" with "attribute value" (population is attribute; 1M is value)  
❌ Sketching without showing the geometric relationship (globe ↔ surface)  
❌ 3D sketches when 2D side-view is clearer  
❌ Missing the mark or channel in attribute analysis  

---

**Print this. Keep it while studying. 🎯**
