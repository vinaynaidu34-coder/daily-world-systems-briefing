# The World Systems Briefing

A lightweight, responsive, static website for the daily 10–15 minute World Systems Briefing. Built for GitHub Pages: no build step, server, package manager or paid service is required.

## Live site

After GitHub Pages finishes publishing the `main` branch from the repository root, the expected URL is:

`https://vinaynaidu34-coder.github.io/daily-world-systems-briefing/`

## Features

- Responsive editorial-style reading experience for desktop and mobile.
- Search across report titles, summaries, tags and keywords.
- Filter editions by the established seven-day editorial themes.
- Report reader with date, theme, reading-time and provenance labels.
- Twelve-domain framework and evidence methodology.
- Static JSON archive; no database or runtime API dependency.
- Direct source links with publisher, publication date and evidence classification.
- A persistent forecast ledger with measurable outcomes and follow-up status.
- A separate, searchable AI Breakthrough Archive with plain-English explanations, verification status, implications and source trails.
- A seven-problem Millennium Prize tracker that distinguishes open problems, solution announcements, machine checks and accepted results.
- GitHub Actions validation on pushes and pull requests.

## Project structure

```text
.
├── index.html
├── assets/
│   ├── app.js
│   └── styles.css
├── data/
│   ├── reports.json
│   ├── forecast-ledger.json
│   └── ai-breakthroughs.json
└── README.md
```

## Add a new edition

Append an object to the `reports` array in `data/reports.json`:

```json
{
  "id": "YYYY-MM-DD",
  "date": "YYYY-MM-DD",
  "theme": "economics",
  "themeLabel": "Economics & geopolitics",
  "title": "Edition headline",
  "readingTime": 12,
  "statusLabel": "SOURCE-VERIFIED",
  "summary": "A concise description of the edition.",
  "tags": ["trade", "energy", "policy"],
  "searchTerms": ["additional searchable terms"],
  "content": "<h3>Executive assessment</h3><p>Report content in HTML.</p>"
}
```

Allowed theme keys:

- `economics` — Monday: global economics and geopolitics
- `technology` — Tuesday: science, engineering and technology
- `society` — Wednesday: sociology, psychology and civilization
- `earth` — Thursday: Earth systems, agriculture, food and trade
- `policy` — Friday: government, intelligence, law and policy
- `philosophy` — Saturday: philosophy, history, indigenous knowledge and alternative systems
- `synthesis` — Sunday: weekly synthesis and future scenarios

The reader displays the `content` field as HTML. Only commit trusted, reviewed content to this field. Escape untrusted text and do not insert executable scripts or event-handler attributes.

## Report data and forecast tracking

Each report includes `sources` (title, publisher, publication date, direct URL and evidence type) and `forecastIds`. Keep unverified imported editions clearly labelled as drafts; an empty `sources` array does not imply that their claims have been verified. New editions should not use `SOURCE-VERIFIED` unless all material claims have been audited against direct sources.

`data/forecast-ledger.json` stores falsifiable predictions with an origin report, measurable metric, target date, confidence where justified, status, checkpoints and outcome. Preserve original forecast wording and record later assessments rather than silently rewriting history. The reader displays forecasts linked to the selected report.

GitHub Actions runs `scripts/validate-archive.mjs` on pushes and pull requests to check report IDs/dates, source URLs and metadata, forecast IDs, report-to-forecast references, AI breakthrough records, source metadata and the seven Millennium Prize entries.

## AI Breakthrough Archive (separate from daily editions)

The AI Breakthrough Archive is an independent section of the site. It has its own search and research-area filters, discovery reader, source trail and Millennium Prize status board. It does not count as a daily briefing edition and does not alter the 12-domain framework.

Add discoveries to `data/ai-breakthroughs.json`. Each record should explain the problem, why it was difficult, what AI contributed, a plain-English interpretation, implications, limitations, verification status and direct sources. Keep claims, machine-checked proofs, independent mathematical review, institutional acceptance and prize awards distinct. Update `updatedAt` when the archive is reviewed. The `millenniumProblems` array must retain all seven original problems and their current evidence-based statuses.

The archive is editorially maintained static data; it does not claim automatic real-time monitoring. New developments should be researched and source-audited before being added.

## Evidence and citation standard

Each edition should distinguish:

1. **Verified** — supported by primary records, official data or corroborated reporting.
2. **Evidence-based analysis** — reasoned interpretation grounded in evidence.
3. **Emerging / uncertain** — early findings, forecasts or claims awaiting validation.
4. **Historical revelation** — declassified records, archival findings and documented oversight disclosures.

For every material claim, include a direct source link, publisher/issuing institution and publication date in the report. Prefer primary sources and original research. For intelligence reporting, distinguish documented operations, allegations and unsupported claims.

The two initial editions are imported from prior conversation reports. Their original in-chat citation identifiers are not portable to GitHub Pages, so they are explicitly marked **IMPORTED DRAFT · VERIFY SOURCES**. Resolve those references to direct public URLs and audit time-sensitive claims before changing their status to source-verified.

## GitHub Pages

The repository is configured for a static site. If Pages is set to deploy from a branch, select:

- Branch: `main`
- Folder: `/ (root)`

No build command is required. The site loads `data/reports.json` relative to the published root.

## Design notes

The site uses plain HTML, CSS and vanilla JavaScript. Google Fonts are optional; the page falls back to system sans-serif fonts if they are unavailable. All report data is stored in the repository and served as static files.
