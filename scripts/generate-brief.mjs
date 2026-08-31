#!/usr/bin/env node
/**
 * Daily brief generator for Aptoide Connect.
 *
 * Generates two briefs in parallel — a regulatory brief and an AI brief —
 * by calling the Anthropic Messages API with Claude + the hosted web_search
 * tool, extracting the HTML dashboard each prompt produces, and writing them
 * to briefs/<kind>/YYYY-MM-DD.html. Also regenerates the per-kind landing
 * pages at <kind>/index.html. The repo-root index.html is a static redirect to
 * the AI brief (./ai/) and is not regenerated here.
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

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const MODEL = process.env.MODEL || "claude-opus-4-7";
const MAX_SEARCHES = Number(process.env.MAX_SEARCHES || 20);
const MAX_TOKENS = Number(process.env.MAX_TOKENS || 32000);

// How many days of day-chips the landing pages expose (briefs are pruned at 10).
const MAX_ARCHIVE_DAYS = 10;

const KINDS = {
  regulatory: {
    promptFile: "regulatory-digest.md",
    label: "regulatory brief",
    short: "Regulatory",
    pageTitle: "Aptoide Connect — Regulatory brief",
    blurb: "Daily brief on app-store regulation, gatekeeper obligations, alt-store distribution and developer policy.",
  },
  ai: {
    promptFile: "ai-digest.md",
    label: "AI tools brief",
    short: "AI tools",
    pageTitle: "Aptoide Connect — AI tools brief",
    blurb: "Daily brief on frontier model releases and the AI tools worth trying, swapping or dropping this week.",
  },
  "mobile-distribution": {
    promptFile: "mobile-distribution-digest.md",
    label: "mobile distribution brief",
    short: "Mobile gaming",
    pageTitle: "Aptoide Connect — Mobile gaming distribution brief",
    blurb: "Daily brief on mobile gaming distribution — stores, publishers, payments and the alt-store market.",
  },
};

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function extractHtml(text) {
  const fence = text.match(/```html\s*([\s\S]*?)```/i);
  if (fence) return fence[1].trim();

  const lower = text.toLowerCase();
  const start = lower.indexOf("<!doctype html");
  if (start < 0) throw new Error("no <!doctype html> found in model output");
  const end = lower.lastIndexOf("</html>");
  if (end < 0) throw new Error("no </html> found in model output");
  return text.slice(start, end + "</html>".length).trim();
}

function formatDayLabel(dateStr) {
  const d = new Date(`${dateStr}T00:00:00Z`);
  const day = d.getUTCDate();
  const mon = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getUTCMonth()];
  return `${day} ${mon}`;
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

  const html = extractHtml(text);

  const briefsDir = path.join(repoRoot, "briefs", kind);
  await fs.mkdir(briefsDir, { recursive: true });
  const outPath = path.join(briefsDir, `${today}.html`);
  await fs.writeFile(outPath, html);
  console.log(`[${kind}] wrote ${outPath} (${html.length} bytes)`);

  if (response.usage) {
    console.log(
      `[${kind}] tokens in=${response.usage.input_tokens} out=${response.usage.output_tokens}`,
    );
  }
}

function renderLandingPage(kind, datesByKind) {
  const cfg = KINDS[kind];
  const dates = datesByKind[kind] || [];
  const latest = dates[0];

  const head = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${cfg.pageTitle}</title>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="description" content="${cfg.blurb}">
  <meta name="theme-color" content="#0d0e24">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${cfg.pageTitle}">
  <meta property="og:description" content="${cfg.blurb}">
  <meta property="og:image" content="../favicon.png">
  <link rel="icon" type="image/png" href="../favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/shell.css">
</head>`;

  const brand = `<div class="brand"><span class="brand-mark"></span><span>Aptoide Connect <span class="accent">Daily Briefs</span></span></div>`;

  const switcherChips = Object.keys(KINDS)
    .map((k, i) => {
      const activeClass = k === kind ? " active" : "";
      const current = k === kind ? ' aria-current="page"' : "";
      return `        <a href="../${k}/" data-kind="${k}" class="sec-chip${activeClass}"${current} title="${KINDS[k].short} brief — press ${i + 1}">${KINDS[k].short}<span class="kbd-hint">${i + 1}</span></a>`;
    })
    .join("\n");
  const switcher = `
      <nav class="sections" aria-label="Brief sections">
${switcherChips}
      </nav>`;

  if (!latest) {
    return `${head}
<body>
  <header class="topbar">
    <div class="bar bar-top">
      ${brand}${switcher}
    </div>
  </header>
  <div class="empty">
    <h1>${cfg.pageTitle}</h1>
    <p>No briefs yet. The first scheduled run will appear here.</p>
  </div>
</body>
</html>
`;
  }

  const navChips = dates
    .map((date) => {
      const activeClass = date === latest ? " active" : "";
      return `        <a href="?d=${date}" data-date="${date}" class="day-chip${activeClass}">${formatDayLabel(date)}</a>`;
    })
    .join("\n");

  const shellData = JSON.stringify({
    kind,
    pageTitle: cfg.pageTitle,
    dates,
    kindDates: datesByKind,
  });

  return `${head}
<body>
  <header class="topbar">
    <div class="progress" id="progress"></div>
    <div class="bar bar-top">
      ${brand}${switcher}
      <div class="actions">
        <span class="freshness" id="freshness"><span class="dot"></span><span class="label">${latest}</span></span>
        <button class="icon-btn" id="copy-link" type="button" title="Copy a link to this day"><span aria-hidden="true">⧉</span><span class="label">Copy link</span></button>
        <a class="icon-btn" id="open-raw" href="../briefs/${kind}/${latest}.html" target="_blank" rel="noopener" title="Open the brief on its own page — press O"><span aria-hidden="true">↗</span><span class="label">Full page</span></a>
      </div>
    </div>
    <div class="bar bar-bottom">
      <span class="days-kicker">Archive</span>
      <nav class="days" id="days" aria-label="Brief dates">
${navChips}
      </nav>
    </div>
  </header>
  <div class="stage is-loading">
    <iframe id="brief" src="../briefs/${kind}/${latest}.html" title="${cfg.label}"></iframe>
    <div class="loader"><div class="spinner"></div></div>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>
    <button class="to-top" id="to-top" type="button" aria-label="Back to top" title="Back to top">↑</button>
  </div>
  <script id="shell-data" type="application/json">${shellData}</script>
  <script src="../assets/shell.js"></script>
</body>
</html>
`;
}

async function readBriefDates(kind) {
  const briefsDir = path.join(repoRoot, "briefs", kind);
  try {
    return (await fs.readdir(briefsDir))
      .filter((f) => /^\d{4}-\d{2}-\d{2}\.html$/.test(f))
      .sort()
      .reverse()
      .slice(0, MAX_ARCHIVE_DAYS)
      .map((f) => f.replace(/\.html$/, ""));
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
    return [];
  }
}

async function buildLandingPage(kind) {
  const outDir = path.join(repoRoot, kind);
  await fs.mkdir(outDir, { recursive: true });

  // Every kind's dates, so the section switcher can keep the day you are reading.
  const datesByKind = {};
  for (const k of Object.keys(KINDS)) {
    datesByKind[k] = await readBriefDates(k);
  }

  const html = renderLandingPage(kind, datesByKind);
  await fs.writeFile(path.join(outDir, "index.html"), html);
  console.log(`[${kind}] updated ${kind}/index.html`);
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

  // Always rebuild the per-kind landing pages for whatever is on disk
  // (including briefs from prior runs and from kinds skipped this run).
  // The repo-root index.html is a static redirect to ./ai/ — not regenerated.
  for (const k of allKinds) {
    try {
      await buildLandingPage(k);
    } catch (err) {
      console.error(`[${k}] landing-page build failed:`, err);
      if (!failed.includes(k)) failed.push(k);
    }
  }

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

export { buildLandingPage, generateBrief };

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) main().catch((err) => {
  console.error("[brief] failed:", err);
  process.exit(1);
});
