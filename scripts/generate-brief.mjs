#!/usr/bin/env node
/**
 * Daily brief generator for Aptoide Connect (the API path; the /brief skill is
 * the in-chat equivalent).
 *
 * Generates the briefs in parallel by calling the Anthropic Messages API with
 * Claude + the hosted web_search tool. Each prompt returns the day's brief as
 * JSON (see scripts/render/model.mjs for the contract); it is validated and
 * written to briefs/<kind>/YYYY-MM-DD.json, then the site is rebuilt
 * (scripts/build-site.mjs) — the brief pages and the per-kind shells.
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
import { validateBrief } from "./render/model.mjs";
import { buildSite } from "./build-site.mjs";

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

async function generateBrief(kind, today) {
  const cfg = KINDS[kind];
  if (!cfg) throw new Error(`unknown kind: ${kind}`);

  const promptPath = path.join(repoRoot, "prompts", cfg.promptFile);
  const template = await fs.readFile(promptPath, "utf8");
  const prompt = template.replaceAll("{{TODAY}}", today);

  console.log(`[${kind}] model=${MODEL} date=${today} max_searches=${MAX_SEARCHES}`);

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
  const problems = validateBrief(kind, today, brief);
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

  const kindArg = (process.env.KIND || "both").trim().toLowerCase();
  const allKinds = Object.keys(KINDS);
  let kinds;
  if (kindArg === "both" || kindArg === "") {
    kinds = allKinds;
  } else if (allKinds.includes(kindArg)) {
    kinds = [kindArg];
  } else {
    throw new Error(`Invalid KIND "${kindArg}" — expected one of: ${allKinds.join(", ")}, both`);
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
