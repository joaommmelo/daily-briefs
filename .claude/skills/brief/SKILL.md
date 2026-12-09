---
name: brief
description: Generate the Aptoide Connect daily brief(s) directly in chat — no API key, no GitHub Action. One subagent writes each brief in a clean context; this conversation checks, builds, prunes and publishes. Args: "[ai|regulatory|mobile-distribution|security|javascript|all] [YYYY-MM-DD]". Defaults to "all" for today (UTC).
---

# Generate Aptoide Connect daily brief(s) in chat

This runs the pipeline that [scripts/generate-brief.mjs](../../../scripts/generate-brief.mjs) runs through the API, but inside a Claude Code session. Each brief is researched and written by its own subagent, so every beat gets a clean context and its own research budget. This conversation is the orchestrator: it resolves the run, hands out the briefs, then builds, prunes and publishes.

All paths below are relative to the repository root. Run every command from there.

## Parse `$ARGUMENTS`

The user invokes `/brief [kind] [date]`. Both arguments are optional.

- **kind:** `ai`, `regulatory`, `mobile-distribution`, `security`, `javascript` or `all`. The default is `all`. `both` is a legacy alias for `ai` + `regulatory`. Keep it working, but don't suggest it.
- **date:** `YYYY-MM-DD`. The default is today's date in UTC.

If `$ARGUMENTS` contains anything that is neither a kind nor a `YYYY-MM-DD` date, ask the user to clarify rather than guessing.

## 1. Prepare each kind

For each requested kind:

1. **Check for an existing file** at `briefs/<kind>/<date>.json`. If it exists, ask the user before overwriting, because it may hold manual edits. In an unattended run (a scheduled routine), overwrite it without asking.
2. **Find the previous brief:** the newest `briefs/<kind>/YYYY-MM-DD.json` dated strictly before `<date>`. It may be missing, on a first run or after a prune.

## 2. Hand each brief to its own subagent

Spawn **one subagent per kind**, all in the same message so they run in parallel. Use the `general-purpose` agent type. Each one gets the brief below with `<kind>`, `<date>`, `<beat prompt>` and the previous-brief line filled in. Each beat's research budget is stated in its beat prompt, and regulatory's is the largest.

| kind | beat prompt |
|---|---|
| `ai` | `prompts/ai-digest.md` |
| `regulatory` | `prompts/regulatory-digest.md` |
| `mobile-distribution` | `prompts/mobile-distribution-digest.md` |
| `security` | `prompts/security-digest.md` |
| `javascript` | `prompts/javascript-digest.md` |

> You are writing the Aptoide Connect **<kind>** brief for **<date>**. Work on this one brief only. Never touch another brief's files, never run `npm run build`, and never commit.
>
> 1. **Read, in this order:**
>    - `<beat prompt>`: what to cover and for whom, the horizon, and the research budget.
>    - `prompts/shared-rules.md`: how every brief is built, the sources rules, the word caps and the JSON format.
>    - The previous brief, `briefs/<kind>/<previous date>.json`. It is your baseline (shared rules §1). If there is no previous brief, say so.
>    - The other briefs of the last 7 days, in `briefs/<kind>/`. Check them before you list a late catch, so it isn't a repeat, and to bring back any open thread or future deadline that fell off the page (shared rules §1).
>
>    Read `{{TODAY}}` as <date> wherever it appears.
> 2. **Research within the beat's budget.** Open the beat's primary pages first with WebFetch, then search with WebSearch. Count your searches.
> 3. **Write the brief** as one JSON object to `briefs/<kind>/<date>.json` with the Write tool. The JSON is the whole output. Ignore any instruction to return it as text.
> 4. **Run `npm run check -- briefs/<kind>/<date>.json`.** Fix every problem it reports and run it again, until it prints `ok`. The check enforces the contract, the word caps, the New window, and no repeat of an earlier brief's New item.
> 5. **Reply in under 150 words** with:
>    - the number of searches run and pages opened
>    - item counts for Focus, New, Hot, Coming up, Ongoing and Watch
>    - 3–5 one-line highlights
>    - each thread from the previous brief that you dropped, with the reason in one line

**If the Agent tool isn't available** (for example, in a routine whose allowed tools don't include it), do the same work yourself, one kind at a time, in the order AI, regulatory, mobile-distribution, security, javascript. Follow the same brief, and report after each kind before you start the next.

When the subagents return, run `npm run check -- briefs/<kind>/<date>.json` yourself for each kind. Don't trust a report that says "ok" without checking. If a check fails, fix the JSON yourself, following the shared rules, and run the check again.

## 3. Prune, build, publish

**Prune briefs older than 10 days,** so the archive rail reflects the cleanup. The cutoff is the resolved date minus 10 days. Delete any `briefs/<kind>/*.json` and `*.html` whose `YYYY-MM-DD` name is strictly older than the cutoff, and skip names that aren't a date.

```bash
today="<resolved-date>"   # the same date used for this run
cutoff=$(python3 -c "from datetime import date,timedelta; d=date.fromisoformat('${today}')-timedelta(days=10); print(d.isoformat())")
echo "Pruning briefs dated before ${cutoff}"
for dir in briefs/ai briefs/regulatory briefs/mobile-distribution briefs/security briefs/javascript; do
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

Python does the date math because macOS's BSD `date` doesn't support `-d`.

**Build the site:** `npm run build`. It validates every brief and renders every brief page and the per-kind `<kind>/index.html` shells. If it reports problems, it writes nothing. Fix the JSON and run it again. Never edit a generated `.html` file.

**Commit and push automatically.** João has authorised this step durably through this skill, so don't stop to ask. Stage only the paths this skill owns, and run the three commands one after another, not in parallel, so a failure at any step is visible:

```bash
git add briefs/ regulatory/ ai/ mobile-distribution/ security/ javascript/
git commit -m "brief: <resolved-date>"
git push
```

- **Don't `git add -A` or `git add .`.** Anything else in the worktree is the user's work in progress.
- **Don't add a Co-Authored-By trailer** unless João asks for one in that run. Match the `brief: YYYY-MM-DD` history.
- **Don't `--amend` or `--no-verify`.** If a hook fails, report it and let João decide.
- **"Nothing to commit":** skip the push and say so in the report.
- **If the push fails** (network, auth, non-fast-forward), stop. Don't retry destructively. Quote the exact error in the report.

## Final report to the user

Keep it short:

- **Each brief written:** its path, its search count, its item counts, and 3–5 highlights from the subagent's reply.
- **Threads dropped** since the previous brief, one line each. João can then see that nothing fell off by accident.
- **Publish status:** the commit hash and message, and whether `git push` succeeded. Quote any error.
