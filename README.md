# aptoide-connect-brief

Daily regulatory brief for **Aptoide Connect** — app-store distribution, alt-stores, billing, developer policy, children/age safety. Generated every morning by Claude via a scheduled GitHub Action, committed back to this repo, and (optionally) served via GitHub Pages.

## How it works

```
 04:23 UTC daily
       │
       ▼
┌────────────────────────────┐
│ .github/workflows/         │   cron + workflow_dispatch
│  daily-brief.yml           │
└────────────────────────────┘
       │ npm run generate
       ▼
┌────────────────────────────┐
│ scripts/generate-brief.mjs │
│   - reads prompts/         │
│     regulatory-digest.md   │
│   - calls Claude + hosted  │
│     web_search tool        │
│   - extracts HTML          │
│   - writes briefs/YYYY-    │
│     MM-DD.html             │
│   - rebuilds <kind>/        │
│     index.html pages         │
└────────────────────────────┘
       │ git add + commit + push
       ▼
┌────────────────────────────┐
│ main branch                │
│   └── briefs/*.html        │
│   └── <kind>/index.html    │
│       → latest brief        │
└────────────────────────────┘
```

## Repo layout

```
.
├── .github/workflows/daily-brief.yml    # cron schedule + API call + commit
├── scripts/generate-brief.mjs           # Node runner
├── prompts/regulatory-digest.md         # the entire brief spec (edit this to tune output)
├── briefs/YYYY-MM-DD.html                # one file per day (gitignored until first run)
├── assets/shell.css                     # the reader shell — styling for every <kind>/index.html
├── assets/shell.js                      # the reader shell — day switching, freshness, shortcuts
├── index.html                           # redirect → the section you read last (defaults to ./ai/)
├── package.json
├── .nvmrc                               # Node 20
└── README.md
```

## Reading the briefs

Each `<kind>/index.html` is a thin reader shell around the day's brief:

- **Archive rail** — the last 10 days as chips; today and yesterday are labelled as such. The rail folds away while you scroll a brief and comes back when you scroll up.
- **Freshness pill** — green when today's brief is in, amber with a day count when the scheduled run hasn't landed. It is the fastest way to spot a failed routine.
- **Section switcher** — jumping between Regulatory / AI tools / Mobile gaming keeps the day you are reading, when that day exists for the other section.
- **Keyboard** — `←` / `→` older/newer day, `1` `2` `3` switch section, `t` jump to the latest, `o` open the brief on its own page.
- **Copy link** — copies a URL pinned to the day on screen, ready to paste into Slack (the pages carry `og:` tags so the unfurl reads properly).

The shell lives in [`assets/shell.css`](./assets/shell.css) and [`assets/shell.js`](./assets/shell.js) — one copy shared by all three sections. The per-kind `index.html` files are generated from
`renderLandingPage()` in the runner and should not be hand-edited; run `npm run build:landing` after changing the template.

## Setup (one-time)

1. **Create the repo.** From this folder:

   ```sh
   git init -b main
   git add .
   git commit -m "chore: initial scaffold"
   gh repo create aptoide-connect-brief --public --source=. --push
   ```

   (Swap `--public` for `--private` if you'd rather keep it internal. GitHub Pages on free accounts requires public.)

2. **Add the API key.** In the repo on GitHub → `Settings` → `Secrets and variables` → `Actions` → `New repository secret`:

   - Name: `ANTHROPIC_API_KEY`
   - Value: your key from <https://console.anthropic.com/settings/keys>

3. **(Optional) Pin the model & search budget.** Same screen, under `Variables` tab:

   - `MODEL` — defaults to `claude-opus-4-7`. Override to `claude-sonnet-4-6` for cheaper/faster runs, or a newer model when available.
   - `MAX_SEARCHES` — defaults to `20`. Raise for more thorough research, lower to cap cost.

4. **(Optional) Enable GitHub Pages.** Repo → `Settings` → `Pages`:

   - Source: `Deploy from a branch`
   - Branch: `main` → `/ (root)`

   After the next run you'll have `https://<you>.github.io/aptoide-connect-brief/` auto-redirecting to the latest brief, with a clickable archive at the bottom.

5. **Smoke-test the workflow.** Repo → `Actions` → `Daily regulatory brief` → `Run workflow` → leave inputs blank → `Run workflow`. First run takes ~3–6 minutes. A new commit `brief: YYYY-MM-DD` should land on `main` and the brief file should be visible under `briefs/`.

## Scheduling

Cron is configured in [`.github/workflows/daily-brief.yml`](./.github/workflows/daily-brief.yml):

```yaml
schedule:
  - cron: "23 4 * * *"   # Primary:  04:23 UTC (≈ 05:23 Lisbon summer / 04:23 winter)
  - cron: "37 5 * * *"   # Fallback: 05:37 UTC — no-op if today's brief already exists
```

Tweak to taste. Things to know:
- GitHub Actions cron can drift 5–20 min during busy windows, and can be silently skipped at top-of-hour / peak-load slots. Mid-hour minutes (`:23`, `:37`) and off-peak UTC hours (late-night Europe / midday-UTC) are more reliable than `:00` / `:07` near EU morning.
- The **fallback slot** runs an hour after the primary and short-circuits to a ~30s no-op if today's brief file is already on disk. It only does real work when the primary slot was skipped or failed to commit. A failure on the primary is silent; only a failed fallback (or a failed manual dispatch) opens the auto-issue.
- Scheduled workflows are paused after **60 days of no activity** in the repo. The daily commits keep it alive automatically.
- The workflow can always be triggered manually via `workflow_dispatch` (Run workflow button in the Actions tab) with an optional `force_date` input to re-generate a past day.

## Running locally

```sh
nvm use              # picks Node 20 from .nvmrc
npm ci
cp .env.example .env # (optional — or just export ANTHROPIC_API_KEY)
ANTHROPIC_API_KEY=sk-ant-… npm run generate
```

Generate for a specific date instead of today:

```sh
FORCE_DATE=2026-04-22 npm run generate
```

## Tuning the output

**Edit `prompts/regulatory-digest.md`** to change what Claude researches, how it categorizes findings, or how the HTML looks. The script passes the whole file as the user message, with `{{TODAY}}` replaced by today's UTC date. Design tokens, chip colors, and status pill vocabulary all live inside that prompt — change them there, not in the Node runner.

## Costs

Rough estimate per daily run with `claude-opus-4-7`, `MAX_SEARCHES=20`:

- Input: ~8–15K tokens (prompt + search results)
- Output: ~8–12K tokens (the HTML)
- Web searches: 10–20 calls at ~$0.01 each

Opus runs cost roughly 5× a Sonnet run. Switch `MODEL=claude-sonnet-4-6` if legal-text fidelity matters less than cost.

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Workflow fails with `ANTHROPIC_API_KEY is not set` | Secret missing | Add it under Settings → Secrets → Actions |
| `no <!doctype html> found in model output` | Model wrapped the response in prose | Re-run (`workflow_dispatch`); if it recurs, strengthen the "Output format — CRITICAL" section of the prompt |
| Workflow runs but no commit appears | Nothing changed — only possible if the model produced a byte-identical file. Rare. | `git log` to confirm; re-run with `FORCE_DATE` to test |
| Scheduled runs stop silently | Repo had no commits for 60 days (GitHub pauses schedules) | Push anything; schedules resume |
| Model returns 429 | Rate limit | The workflow auto-opens a GitHub issue. Re-run manually once the limit resets |

## License

Internal tool — no license.
