#!/usr/bin/env node
/**
 * Daily regulatory brief generator for Aptoide Connect.
 *
 * Calls the Anthropic Messages API with Claude + the hosted web_search tool,
 * extracts the HTML dashboard the model produces, and writes it to
 *   briefs/YYYY-MM-DD.html
 * plus regenerates an index.html at the repo root that redirects to the
 * latest brief and lists the archive.
 *
 * Env:
 *   ANTHROPIC_API_KEY  required
 *   MODEL              optional, default "claude-opus-4-7"
 *   MAX_SEARCHES       optional, default 20
 *   MAX_TOKENS         optional, default 32000
 *   FORCE_DATE         optional, override today's date (YYYY-MM-DD)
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

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function extractHtml(text) {
  // Prefer a ```html ... ``` fenced block if the model wrapped it.
  const fence = text.match(/```html\s*([\s\S]*?)```/i);
  if (fence) return fence[1].trim();

  const lower = text.toLowerCase();
  const start = lower.indexOf("<!doctype html");
  if (start < 0) throw new Error("no <!doctype html> found in model output");
  const end = lower.lastIndexOf("</html>");
  if (end < 0) throw new Error("no </html> found in model output");
  return text.slice(start, end + "</html>".length).trim();
}

async function buildIndex(briefsDir, indexPath) {
  let files = [];
  try {
    files = (await fs.readdir(briefsDir))
      .filter((f) => /^\d{4}-\d{2}-\d{2}\.html$/.test(f))
      .sort()
      .reverse();
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }
  const latest = files[0];
  const rows = files
    .map((f) => {
      const date = f.replace(/\.html$/, "");
      return `      <li><a href="briefs/${f}">${date}</a></li>`;
    })
    .join("\n");

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Aptoide Connect — Regulatory briefs</title>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <link rel="icon" type="image/png" href="favicon.png">
${latest ? `  <meta http-equiv="refresh" content="0; url=briefs/${latest}">\n` : ""}  <style>
    body{font-family:'Poppins',system-ui,-apple-system,sans-serif;max-width:640px;margin:64px auto;padding:0 24px;color:#202040;background:#f6f7ff}
    a{color:#7a4df0;text-decoration:none;border-bottom:1px dashed rgba(122,77,240,0.4)}
    a:hover{border-bottom-style:solid}
    h1{font-weight:800;letter-spacing:-0.02em}
    ul{padding:0;list-style:none}
    li{margin:6px 0}
    .muted{color:#6d729f;font-size:0.9rem}
  </style>
</head>
<body>
  <h1>Aptoide Connect — daily regulatory briefs</h1>
  <p class="muted">${
    latest
      ? `Redirecting to the latest brief (<a href="briefs/${latest}">${latest}</a>)…`
      : `No briefs yet. The first run will appear here.`
  }</p>
  <h2>Archive</h2>
  <ul>
${rows || "      <li class=\"muted\">(empty)</li>"}
  </ul>
</body>
</html>
`;
  await fs.writeFile(indexPath, html);
}

async function main() {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error("ANTHROPIC_API_KEY is not set");
  }

  const today = process.env.FORCE_DATE || todayISO();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) {
    throw new Error(`Invalid date "${today}" — expected YYYY-MM-DD`);
  }

  const promptPath = path.join(repoRoot, "prompts", "regulatory-digest.md");
  const template = await fs.readFile(promptPath, "utf8");
  const prompt = template.replaceAll("{{TODAY}}", today);

  console.log(`[brief] model=${MODEL} date=${today} max_searches=${MAX_SEARCHES}`);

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
    console.warn(`[brief] unexpected stop_reason=${response.stop_reason}`);
  }

  const searchUses = response.content.filter(
    (b) => b.type === "server_tool_use" && b.name === "web_search",
  ).length;
  console.log(`[brief] web searches performed: ${searchUses}`);

  const text = response.content
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n");

  if (!text.trim()) {
    throw new Error("model returned no text content");
  }

  const html = extractHtml(text);

  const briefsDir = path.join(repoRoot, "briefs");
  await fs.mkdir(briefsDir, { recursive: true });
  const outPath = path.join(briefsDir, `${today}.html`);
  await fs.writeFile(outPath, html);
  console.log(`[brief] wrote ${outPath} (${html.length} bytes)`);

  await buildIndex(briefsDir, path.join(repoRoot, "index.html"));
  console.log(`[brief] updated index.html`);

  if (response.usage) {
    console.log(
      `[brief] tokens in=${response.usage.input_tokens} out=${response.usage.output_tokens}`,
    );
  }
}

main().catch((err) => {
  console.error("[brief] failed:", err);
  process.exit(1);
});
