# Andrew Hariz — Personal DNA & Ancestry Atlas (`andrew.hariz.co.uk`)

A static, zero-build-step GitHub Pages site visualizing Andrew Hariz's 23andMe data across four interactive chapters:

1. **Two Strands, Two Worlds** — Linear karyotype & circular (Circos) chromosome painting across all 23 pairs (`chr1`–`chr22` + `chrX`).
2. **Isles-to-Levant Migration Atlas** — Geographic ancestry flow map, maternal (`H`) & paternal (`J-L26`) haplogroups, Neanderthal percentile curve, and full hierarchical breakdown.
3. **Genetic Character Sheet** — Visual highlights (8:39 AM circadian dial, elite power athlete profile, diet/metabolism matrix) plus a searchable catalog of all 45 Wellness & Trait reports.
4. **Living Pedigree** — Interactive 4-generation DNA family tree (2025 & 2023 snapshots) with Privacy Mode enabled by default.

## Deploying to GitHub Pages (`andrew.hariz.co.uk`)

1. Push this directory to a new GitHub repository (for example, `andrew-dna` or `andrew-hariz-dna`).
2. In the GitHub repository settings, go to **Pages** → **Build and deployment** → **Deploy from a branch** → select `main` and `/ (root)`.
3. The included `CNAME` file already sets the custom domain to `andrew.hariz.co.uk`.
4. In your DNS provider for `hariz.co.uk`, add a `CNAME` record:
   - **Host / Name:** `andrew`
   - **Value / Target:** `<your-github-username>.github.io`
5. Enable **Enforce HTTPS** in GitHub Pages settings once DNS propagates.

> **Privacy:** Living relatives' names have been anonymized in `data/genome-data.js` so no third-party living relatives' personal names are stored in git history.
