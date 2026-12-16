# WorkStatement.com

The definitive practitioner handbook, template library, and interactive Golden-Thread builder for writing **Statements of Objectives (SOO)**, **Statements of Work (SOW)**, **Performance Work Statements (PWS)**, and **Work Breakdown Structures (WBS)** across Government (FAR/DoD) and Commercial B2B programs.

## Stack

- **Astro 5 (Static Output)** + **Tailwind CSS v4** + **MDX**
- **Build-time `.docx`, `.md`, and `.csv` generator** (`scripts/generate-downloads.mjs`)
- **Zero-backend client-side tools**: 60-Second Format Selector, Golden-Thread Outline Builder, 6-Point Red-Team Draft Linter, Searchable Rosetta Stone, and `⌘K` instant search.
- **Hosted on Cloudflare** (Cloudflare Pages or Workers Static Assets via `wrangler.jsonc`).

## Local Development

```bash
npm install
npm run generate:downloads
npm run dev
```

## Production Build

```bash
npm run build
```

This runs `scripts/generate-downloads.mjs` (generating `.docx`, `.md`, and `-tables.csv` downloads into `public/downloads/`) and outputs the static site to `dist/`.

## Automatic Deployment to Cloudflare

### Option 1: Native Cloudflare Git Integration (Simplest — Zero Secrets)
1. Push this repo to `https://github.com/gfranistaken/workstatement.git`.
2. In the Cloudflare Dashboard, go to **Workers & Pages** → **Create** → **Import a repository** → select `gfranistaken/workstatement`.
3. Configure:
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Deploy command (Workers Builds):** `npx wrangler deploy` *(or for Cloudflare Pages, set **Build output directory** to `dist`)*
4. Every push to `main` automatically rebuilds the `.docx`/`.md`/`.csv` downloads, compiles Astro, and deploys to Cloudflare (plus automatic preview URLs on PRs).

*(If you use Option 1, you can delete `.github/workflows/deploy.yml` so it doesn't deploy twice.)*

### Option 2: GitHub Actions (Included)
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) automatically builds and deploys via `wrangler.jsonc` on every push to `main`. Add two repository secrets in GitHub (**Settings → Secrets and variables → Actions**):
- `CLOUDFLARE_API_TOKEN` (API token with **Edit Cloudflare Workers** permissions)
- `CLOUDFLARE_ACCOUNT_ID` (from your Cloudflare dashboard sidebar)
