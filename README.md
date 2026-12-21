# Cross-Strait Observatory

An independent research and educational website about Taiwan, mainland China, and the Indo-Pacific. It connects historical context, public economic indicators, civilian technology, Mandarin learning, comparative source analysis, and open research.

## Run locally

Requirements: Node.js 22.12+ and Python 3.10+.

```sh
npm ci
npm run dev
```

The site is static and can be built without credentials or external services:

```sh
npm run validate:data
npm test
npm run build
npm run preview
```

`SITE_URL` and `BASE_PATH` configure canonical URLs and repository-based paths. Defaults target `https://groovymango3429.github.io/cross-strait-observatory/`. GitHub Actions uses those repository defaults unless the repository variables `SITE_URL` and `BASE_PATH` are set; for a root/custom-domain deployment, set `SITE_URL` to the canonical domain and `BASE_PATH` to `/`.

## Content

- Add reviewed Markdown or MDX research articles in `/home/runner/work/cross-strait-observatory/cross-strait-observatory/src/content/articles/`. The `title`, `slug`, `description`, `pubDate`, `category`, and `sources` fields are validated in `/home/runner/work/cross-strait-observatory/cross-strait-observatory/src/content.config.ts`. Drafts are excluded from the public archive. Published articles automatically appear in research listings, category/tag archives, search, and RSS.
- Update sourced timeline, technology, source comparison, and Mandarin entries in `/home/runner/work/cross-strait-observatory/cross-strait-observatory/src/data/observatory.ts`.
- Replace `/home/runner/work/cross-strait-observatory/cross-strait-observatory/public/logo.svg` and `/home/runner/work/cross-strait-observatory/cross-strait-observatory/public/favicon.svg` to customize the brand mark.
- Dataset metadata lives in `/home/runner/work/cross-strait-observatory/cross-strait-observatory/src/data/datasets.json`; public CSVs are under `/home/runner/work/cross-strait-observatory/cross-strait-observatory/public/data/`. The validator checks required fields, unique identifiers and observations, ISO dates, file paths, and numeric values. Do not substitute zero for missing observations.

## Public data updates

The World Bank connector uses Python’s standard library and the public Indicators API:

```sh
npm run update:data
```

It stores the original API response in `/home/runner/work/cross-strait-observatory/cross-strait-observatory/data/raw/` and writes validated, processed CSV data for the site. No API key is required. A monthly GitHub Actions workflow refreshes and validates the data; it commits updates only after a successful run. If data are unavailable, the dashboard displays that status rather than fabricating a chart.

## Deployment

The build workflow checks the data and tests, generates the static site, and deploys to GitHub Pages. Enable GitHub Pages with **GitHub Actions** as the deployment source in repository settings. The workflow derives the owner URL and repository base path from the GitHub event. Pull requests run validation and build checks without deploying.

## Design and safety

Astro generates the site as static HTML. React islands provide search, charting, mapping, and vocabulary practice; the core navigation and content remain readable as ordinary HTML. OpenStreetMap tiles are attributed in the interface. Map locations are civilian reference points only; no live military tracking, surveillance, targeting, or real-time military asset data is included. Lens comparisons use summaries and links, not invented quotations or reproductions of complete articles.
