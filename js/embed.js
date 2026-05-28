/* ============================================================
   Vega-Lite embed orchestrator for DV2 page.
   Chart ordering in the page (after deleting the radial):
     1  rainfall annual trend       (file 11)
     2  driest years                (file 12)
     3  state choropleth            (file 01)
     4  ranked lollipop             (file 06)
     5  diverging change            (file 02)
     6  slope                       (file 03)
     7  capacity bubble             (file 04)
     8  volume vs capacity          (file 09)
     9  volume share                (file 08)
     10 recent twelve months        (file 05)
     11 scoreboard                  (file 10)
   ============================================================ */

const CHARTS = [
  { id: "chart-01", spec: "charts/11_rainfall_annual_trend.vg.json" },
  { id: "chart-02", spec: "charts/12_rainfall_driest_years.vg.json" },
  { id: "chart-03", spec: "charts/01_state_choropleth.vg.json" },
  { id: "chart-04", spec: "charts/06_state_ranked_lollipop.vg.json" },
  { id: "chart-05", spec: "charts/02_state_diverging_change.vg.json" },
  { id: "chart-06", spec: "charts/03_state_slope.vg.json" },
  { id: "chart-07", spec: "charts/04_state_capacity_bubble.vg.json" },
  { id: "chart-08", spec: "charts/09_state_volume_vs_capacity.vg.json" },
  { id: "chart-09", spec: "charts/08_state_volume_share.vg.json" },
  { id: "chart-10", spec: "charts/05_state_recent_history.vg.json" },
  { id: "chart-11", spec: "charts/10_state_scoreboard.vg.json" }
];

const VEGA_OPTIONS = {
  actions: false,
  renderer: "svg"
};

async function loadAll() {
  for (const c of CHARTS) {
    const host = document.getElementById(c.id);
    if (!host) continue;
    try {
      const spec = await fetch(c.spec).then(r => r.json());
      await vegaEmbed("#" + c.id, spec, VEGA_OPTIONS);
    } catch (err) {
      host.innerHTML = `<div style="color:#B45309;padding:12px;border:1px dashed #B45309;border-radius:4px;">
        Could not load chart <code>${c.spec}</code>. Open the page through a local web server, not file://, so JSON specs can load.
        <br><small>${err.message}</small>
      </div>`;
      console.error(c.spec, err);
    }
  }
}

document.addEventListener("DOMContentLoaded", loadAll);
