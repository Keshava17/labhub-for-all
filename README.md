# LabHub

One home for the lab learning apps: CellSight, ChemSight, ImmunoSight, MicroSight, Periodic Table, GeneSight and HistoSight.

- `index.html` is the hub (from `Lab_Hub.html`); it opens each app by its file name.
- Each app is a single self-contained HTML file in this folder.
- Deploys on Cloudflare Workers (`labhub-for-all.keshavayadav99.workers.dev`); every push to main goes live automatically.
