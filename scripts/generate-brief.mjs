#!/usr/bin/env node
/**
 * Daily brief generator for Aptoide Connect (the API path; the /brief skill is
 * the in-chat equivalent).
 *
 * Generates the briefs in parallel by calling the Anthropic Messages API with
 * Claude + the hosted web_search tool. Each request is the beat prompt, the shared
 * rules, the previous brief of that kind and what the other briefs of the last 7 days
 * carried; it returns the day's brief as JSON
 * (see scripts/render/model.mjs for the contract), which is validated against the
 * contract and the daily rules and written to briefs/<kind>/YYYY-MM-DD.json, then
 * the site is rebuilt (scripts/build-site.mjs) — the brief pages and the per-kind shells.
 * The repo-root index.html is a static redirect and is not regenerated here.
 *
 * Env:
 *   ANTHROPIC_API_KEY  required
 *   MODEL              optional, default "claude-opus-4-7"
 *   MAX_SEARCHES       optional, default 20
 *   MAX_TOKENS         optional, default 32000
 *   FORCE_DATE         optional, override today's date (YYYY-MM-DD)
 *   GITHUB_OUTPUT      optional, if set the script appends `failed_kinds=<csv>`
 *                      so the workflow can name failures in its issue body.
 */

import Anthropic from "@anthropic-ai/sdk";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { KINDS } from "./render/config.mjs";
import { newsWindow, validateNewBrief } from "./render/model.mjs";
import { buildSite, readBriefsBefore } from "./build-site.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const MODEL = process.env.MODEL || "claude-opus-4-7";
const MAX_SEARCHES = Number(process.env.MAX_SEARCHES || 20);
const MAX_TOKENS = Number(process.env.MAX_TOKENS || 32000);

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function extractJson(text) {
  const fence = text.match(/```json\s*([\s\S]*?)```/i);
  const body = (() => {
    if (fence) return fence[1];
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start < 0 || end < start) throw new Error("no JSON object found in model output");
    return text.slice(start, end + 1);
  })();
  return JSON.parse(body);
}

/** One line per item the given briefs carried inside the window, so a late catch is never a repeat. */
function carriedLines(briefs, today) {
  const { start } = newsWindow(today);
  return briefs
    .filter((brief) => brief.date >= start)
    .flatMap(({ date, data }) => [...data.focus, ...data.news, ...data.hot, ...(data.upcoming ?? []), ...(data.ongoing ?? []), ...data.watch]
      .map((item) => `- ${date} · ${item.title ?? item.topic} · ${item.source.url}`));
}

/**
 * Beat prompt, shared rules, the previous brief (`earlier[0]`), then what the other
 * briefs of the last 7 days carried — the same reading /brief gives its subagents.
 */
async function composePrompt(kind, today, earlier) {
  const readPrompt = (file) => fs.readFile(path.join(repoRoot, "prompts", file), "utf8");
  const rules = await Promise.all([readPrompt(KINDS[kind].promptFile), readPrompt("shared-rules.md")]);
  const baseline = earlier.length === 0
    ? "## The previous brief\n\nThere is none for this beat: the window is the last 7 days."
    : `## The previous brief (${earlier[0].date})\n\n\`\`\`json\n${JSON.stringify(earlier[0].data, null, 2)}\n\`\`\``;
  const carried = carriedLines(earlier.slice(1), today);
  const recent = carried.length === 0
    ? []
    : [`## Also carried by the other briefs of the last 7 days\n\nA late catch is none of these. A thread here that is still open, or whose deadline is still ahead, and that the previous brief dropped without saying it resolved, goes back on the page (shared rules §1).\n\n${carried.join("\n")}`];
  return [
    ...rules.map((text) => text.replaceAll("{{TODAY}}", today)),
    baseline,
    ...recent,
    "Return only the brief's JSON object: no preamble, no commentary, no Markdown fence.",
  ].join("\n\n");
}

async function generateBrief(kind, today) {
  if (!KINDS[kind]) throw new Error(`unknown kind: ${kind}`);

  const earlier = await readBriefsBefore(path.join(repoRoot, "briefs", kind), today);
  const prompt = await composePrompt(kind, today, earlier);
  const previousDate = earlier.length === 0 ? "none" : earlier[0].date;

  console.log(`[${kind}] model=${MODEL} date=${today} previous=${previousDate} max_searches=${MAX_SEARCHES}`);

  const client = new Anthropic();
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: MAX_TOKENS,
    tools: [
      {
        type: "web_search_20250305",
        name: "web_search",
        max_uses: MAX_SEARCHES,
      },
    ],
    messages: [{ role: "user", content: prompt }],
  });

  if (response.stop_reason !== "end_turn") {
    console.warn(`[${kind}] unexpected stop_reason=${response.stop_reason}`);
  }

  const searchUses = response.content.filter(
    (b) => b.type === "server_tool_use" && b.name === "web_search",
  ).length;
  console.log(`[${kind}] web searches performed: ${searchUses}`);

  const text = response.content
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n");

  if (!text.trim()) {
    throw new Error(`[${kind}] model returned no text content`);
  }

  const brief = extractJson(text);
  const problems = validateNewBrief(kind, today, brief, earlier);
  if (problems.length > 0) {
    throw new Error(`[${kind}] the brief is not publishable:\n  - ${problems.join("\n  - ")}`);
  }

  const briefsDir = path.join(repoRoot, "briefs", kind);
  await fs.mkdir(briefsDir, { recursive: true });
  const outPath = path.join(briefsDir, `${today}.json`);
  await fs.writeFile(outPath, `${JSON.stringify(brief, null, 2)}\n`);
  console.log(`[${kind}] wrote ${outPath}`);

  if (response.usage) {
    console.log(
      `[${kind}] tokens in=${response.usage.input_tokens} out=${response.usage.output_tokens}`,
    );
  }
}

async function main() {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error("ANTHROPIC_API_KEY is not set");
  }

  const today = process.env.FORCE_DATE || todayISO();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) {
    throw new Error(`Invalid date "${today}" — expected YYYY-MM-DD`);
  }

  const kindArg = (process.env.KIND || "all").trim().toLowerCase();
  const allKinds = Object.keys(KINDS);
  let kinds;
  if (kindArg === "all" || kindArg === "") {
    kinds = allKinds;
  } else if (kindArg === "both") {
    // Legacy alias kept for old dispatches: the original pair of briefs.
    kinds = ["ai", "regulatory"];
  } else if (allKinds.includes(kindArg)) {
    kinds = [kindArg];
  } else {
    throw new Error(`Invalid KIND "${kindArg}" — expected one of: ${allKinds.join(", ")}, all, both`);
  }
  console.log(`generating: ${kinds.join(" + ")} for ${today}`);
  const results = await Promise.allSettled(
    kinds.map((k) => generateBrief(k, today)),
  );

  const failed = [];
  results.forEach((r, i) => {
    const k = kinds[i];
    if (r.status === "fulfilled") {
      console.log(`[${k}] ✓ generated`);
    } else {
      failed.push(k);
      console.error(`[${k}] ✗ failed:`, r.reason);
    }
  });

  // Always rebuild the site from whatever briefs are on disk (including prior
  // runs and kinds skipped this run).
  await buildSite();

  if (process.env.GITHUB_OUTPUT) {
    await fs.appendFile(
      process.env.GITHUB_OUTPUT,
      `failed_kinds=${failed.join(",")}\n`,
    );
  }

  if (failed.length > 0) {
    throw new Error(`generation failed for: ${failed.join(", ")}`);
  }
}

export { generateBrief };

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) main().catch((err) => {
  console.error("[brief] failed:", err);
  process.exit(1);
});
