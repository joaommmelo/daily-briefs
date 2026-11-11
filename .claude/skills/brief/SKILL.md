---
name: brief
description: Generate the Aptoide Connect daily brief(s) directly in chat — no API key, no GitHub Action. Use when João wants to produce or regenerate a brief locally and commit the result. Args: "[ai|regulatory|mobile-distribution|all] [YYYY-MM-DD]". Defaults to "all" for today (UTC).
---

# Generate Aptoide Connect daily brief(s) in chat

You are running the brief generation pipeline that normally lives in [scripts/generate-brief.mjs](scripts/generate-brief.mjs) and [.github/workflows/daily-brief.yml](.github/workflows/daily-brief.yml), but executing it inside this conversation instead of via the Anthropic API. This bypasses the API billing path entirely — the work happens here.

## Parse `$ARGUMENTS`

The user invokes `/brief [kind] [date]`. Both arguments are optional.

- **kind** — `ai`, `regulatory`, `mobile-distribution`, or `all`. Default: `all`. `both` is accepted as a legacy alias for `ai + regulatory` (the two original briefs) — keep it working but don't suggest it in new examples.
- **date** — `YYYY-MM-DD`. Default: today's date in UTC.

Examples:
- `/brief` → all three briefs for today
- `/brief ai` → AI brief for today
- `/brief regulatory` → regulatory brief for today
- `/brief mobile-distribution` → mobile gaming distribution brief for today
- `/brief all` → all three briefs for today
- `/brief both` → AI + regulatory (legacy two-brief mode)
- `/brief ai 2026-04-25` → AI brief for 2026-04-25
- `/brief all 2026-04-25` → all three briefs for 2026-04-25

If `$ARGUMENTS` contains anything that isn't one of the kinds or a `YYYY-MM-DD` date, ask the user to clarify rather than guessing.

## Execution

For each requested kind:

1. **Check for an existing file** at `briefs/<kind>/<date>.json`. If it exists, ask the user before overwriting — that file may have manual edits the user wants to preserve. Skip silently only if the user declines; otherwise proceed.

2. **Read the most recent previous brief for this kind, for continuity.** Find the newest dated brief in `briefs/<kind>/` *strictly before* the resolved date (e.g. `ls briefs/<kind>/*.json | sort` and take the last entry older than today) and read its JSON. Use it two ways:
   - **Catch what was missed.** Before searching afresh, note the threads that brief was tracking — its `focus` items, its `watch` bullets, any `next` milestones and `deadline`s it flagged. Make sure today's research checks each of those for movement (a milestone that has now landed, a deadline that passed, a preview that went GA, a reversal). The point is that a thread the last brief was watching never silently drops out just because the calendar moved.
   - **Don't repeat stale items verbatim.** An item already covered last time should only reappear if it is *still materially in play* — and when it does, advance it (new status, new "Next", what changed since) rather than restating the old card. Genuinely new developments are the priority; treat the previous brief as the baseline to build on, not content to echo.
   - If there is no previous brief (first run for this kind, or all prior files were pruned), skip this step and generate from scratch.

3. **Load the prompt template**:
   - `ai` → [prompts/ai-digest.md](prompts/ai-digest.md)
   - `regulatory` → [prompts/regulatory-digest.md](prompts/regulatory-digest.md)
   - `mobile-distribution` → [prompts/mobile-distribution-digest.md](prompts/mobile-distribution-digest.md)

4. **Substitute** every `{{TODAY}}` in the template with the resolved date.

5. **Execute the prompt as a system instruction in your own context.** That means:
   - Run `WebSearch` (and `WebFetch` if you need to read a primary source in detail) to cover the prompt's research window. Aim for 8–15 searches per kind. The prompt's MAX_SEARCHES default is 20 — stay well under.
   - Apply every rule the prompt states: scope, exclusions, the "would João use this in 7 days?" filter for the AI brief, the gatekeeper lens for the regulatory brief, the gaming-only filter for the mobile-distribution brief, the Focus Today promotion triggers, the word caps, the chip keys.
   - Fold in the continuity read from step 2: chase down the previous brief's open threads, and prefer genuinely new developments over re-runs of items it already covered.
   - Produce the brief as the JSON object the prompt's **Output** section specifies — data only. The page design lives in the repo (`scripts/render/`, `assets/`), not in the brief.

6. **Override the "return only the JSON object" instruction** at the bottom of the prompt. That instruction is for the API path where the script parses the model output. **You are NOT doing that here** — instead, write the JSON directly to disk via the `Write` tool at `briefs/<kind>/<date>.json`. Your final assistant message should be a short summary, not the JSON.

7. **Validate by building**: run `npm --prefix /Users/joaomelo/GitHub/connect-daily-brief run build`. It checks every brief against the contract (a source on every item, known statuses and chip keys, valid dates, summary lines that point at real items) and renders the pages; if it reports problems, it writes nothing — fix the JSON and run it again. Never edit a generated `.html` file: it is rebuilt from the JSON every time.

When generating multiple kinds in one run (`all`, `both`, or two kinds explicitly), do them **sequentially**, not in parallel — running multiple in one assistant turn would burn enormous context. Recommended order: **AI → regulatory → mobile-distribution**. Report progress after each before starting the next.

## After all briefs are written

**Prune briefs older than 10 days** before the final build, so the archive rail reflects the cleanup. Compute the cutoff as the resolved date minus 10 days, then delete any `briefs/<kind>/*.json` and `briefs/<kind>/*.html` whose `YYYY-MM-DD` filename is strictly older than the cutoff. Skip files with names that aren't a valid date.

```bash
cd /Users/joaomelo/GitHub/connect-daily-brief
today="<resolved-date>"   # the same date used for this run
cutoff=$(python3 -c "from datetime import date,timedelta; d=date.fromisoformat('${today}')-timedelta(days=10); print(d.isoformat())")
echo "Pruning briefs dated before ${cutoff}"
for dir in briefs/ai briefs/regulatory briefs/mobile-distribution; do
  [ -d "$dir" ] || continue
  for f in "$dir"/*.json "$dir"/*.html; do
    [ -f "$f" ] || continue
    base=$(basename "$f"); base=${base%.*}
    [[ "$base" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ ]] || continue
    if [[ "$base" < "$cutoff" ]]; then
      echo "  delete $f"
      rm "$f"
    fi
  done
done
```

(Python is used for the date math because macOS BSD `date` doesn't support `-d`.)

Then rebuild the site — every brief page and the per-kind `<kind>/index.html` shells with their archive rail:

```bash
npm --prefix /Users/joaomelo/GitHub/connect-daily-brief run build
```

(No-API call — renders from the JSON briefs that now exist on disk, after the prune. The repo-root `index.html` is a static redirect — there is no aggregated homepage to rebuild.)

## Publish — commit + push

Once the briefs are written, the prune is done, and the landing pages are rebuilt, **commit and push automatically**. João has authorised this step durably via this skill — do not stop to ask.

Stage only the paths this skill owns (the briefs — `.json` and their rendered `.html` — and the rebuilt per-kind shells), commit with the standard message, and push. The repo-root `index.html` is a static redirect that this skill no longer regenerates, so leave it out unless you deliberately edited it. Run the three commands in sequence, not in parallel, so a failure at any step is visible.

```bash
git -C /Users/joaomelo/GitHub/connect-daily-brief add briefs/ regulatory/ ai/ mobile-distribution/
git -C /Users/joaomelo/GitHub/connect-daily-brief commit -m "brief: <resolved-date>"
git -C /Users/joaomelo/GitHub/connect-daily-brief push
```

Notes:

- **Don't `git add -A` or `git add .`** — only the four paths above. Anything else in the worktree (a half-edited prompt, an experimental script) is the user's in-progress work and must not get swept into the brief commit.
- **Don't add a Co-Authored-By trailer** unless João tells you to in a given run. The repo's commit history (`brief: YYYY-MM-DD`) is the convention; match it.
- **Don't `--amend`** previous commits. Always create a new commit.
- **Don't `--no-verify`** to skip hooks. If a pre-commit hook fails, surface the failure in the final report and let João decide whether to retry — don't bypass.
- **If the commit step says "nothing to commit"** (e.g. all files were already committed in an earlier run), skip the push and note this in the final report.
- **If the push fails** (network, auth, non-fast-forward), stop there, do not retry destructively, and surface the exact error in the final report.

## Final report to the user

Output a short summary covering:

- Which brief(s) were written, with file paths and approximate sizes.
- Number of `WebSearch` calls used per kind.
- A few highlights from each brief (3–5 of the most notable items, one line each) so the user knows what's in there without opening the file.
- **Publish status**: commit hash + short message, and whether `git push` succeeded. If anything in the publish step failed, say so plainly and quote the error.

## Quality bar (in addition to whatever each prompt specifies)

- **No fabricated sources.** Every link in the brief must come from a real search result you saw. If you can't find a primary source for an item, drop the item rather than invent a URL.
- **Honest source links.** Use the URL you actually found, not a guessed canonical. If the source is paywalled trade press, use it but note it briefly.
- **Date discipline.** Every "NEW THIS WEEK" item must have a publish date that falls within the prompt's research window relative to the resolved date — the AI brief uses 7 days (with a 14-day Tier-1 durability exception for frontier-lab releases per the current prompt revision); the regulatory brief uses 7 days (with a 14-day strategic-impact exception); the mobile-distribution brief uses 7 days (with a 14-day strategic-impact exception for partnerships / M&A / iOS-alt-marketplace launches). If you're unsure of the publish date, search until you find it.
- **TLDR, not a report.** Each card says what happened, what is happening and what comes next, inside the word caps in each prompt's length-budget table. Detail belongs behind the source link.
- **Accept partial success.** If one kind's research turns up little publishable for the window, publish the few items that clear the bar — an empty section is simply left off the page — rather than padding with low-quality items.
