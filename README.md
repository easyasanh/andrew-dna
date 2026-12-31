# Andrew Hariz personal archive

This static site runs on GitHub Pages. Serve the repository root locally with `python3 -m http.server --bind 127.0.0.1`. Run `node tests.mjs` with Node 22.7 or newer to check profile links, relationships, record references, imagery and indexing directives.

The archive contains identifiable family information. Keep the search exclusion directives and omit canonical links. Do not link it from the main domain. Anyone with the address can retrieve published assets. Restrict access at the host before deploying material that needs authentication.

## Maintaining the family archive

- Edit the shared profile IDs, parents, associations, source records, portraits, DNA matches and clusters in `data/archive.js`. The 2023 snapshot is historical.
- Only use the parent index for accepted parent-child edges. Use the separate links list for proposals, marriages and group associations. The relationship calculator follows accepted parents to find common ancestors. It reports an unknown relationship when the only path includes an association.
- Add competing dates, candidate parents, research questions and map connections in `data/research.js`. Keep competing values under the same profile and field so they appear in the review list. Distinguish register entries, finding aids, recollections and family notes. Leave unavailable confidence values null.
- Keep the original report date separate from the family review date. When publishing, update cache versions in the HTML and module imports together.
- The genotype summary, chromosome painting, regional estimates, historical matches and trait results are in `data/genome-data.js`. Shared chromosome labels alone cannot establish segment overlap.

The location map uses public-domain [Natural Earth land polygons](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/). Cousin ranges are a selection from Blaine T. Bettinger’s [Shared cM Project v4](https://dnapainter.com/tools/sharedcmv4) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
