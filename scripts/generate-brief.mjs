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

function formatDayLabel(dateStr) {
  const d = new Date(`${dateStr}T00:00:00Z`);
  const day = d.getUTCDate();
  const mon = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getUTCMonth()];
  return `${day} ${mon}`;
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

  const recent = files.slice(0, 7).map((f) => f.replace(/\.html$/, ""));
  const latest = recent[0];

  if (!latest) {
    const emptyHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Aptoide Connect — Regulatory briefs</title>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <link rel="icon" type="image/png" href="favicon.png">
  <style>
    body{font-family:'Poppins',system-ui,-apple-system,sans-serif;max-width:640px;margin:64px auto;padding:0 24px;color:#f2f3ff;background:#0d0e24}
    h1{font-weight:800;letter-spacing:-0.02em;background:linear-gradient(90deg,#ff9554,#ff5c7c 55%,#9b72ff);-webkit-background-clip:text;background-clip:text;color:transparent}
    p{color:#b7b9e0}
  </style>
</head>
<body>
  <h1>Aptoide Connect — regulatory brief</h1>
  <p>No briefs yet. The first scheduled run will appear here.</p>
</body>
</html>
`;
    await fs.writeFile(indexPath, emptyHtml);
    return;
  }

  const navChips = recent
    .map((date) => {
      const label = formatDayLabel(date);
      const activeClass = date === latest ? " active" : "";
      return `      <a href="?d=${date}" data-date="${date}" class="day-chip${activeClass}">${label}</a>`;
    })
    .join("\n");

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Aptoide Connect — Regulatory brief</title>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <link rel="icon" type="image/png" href="favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&display=swap" rel="stylesheet">
  <style>
    html,body{height:100%;margin:0}
    body{display:flex;flex-direction:column;background:#0d0e24;color:#f2f3ff;font-family:'Poppins',system-ui,-apple-system,sans-serif}
    header.topbar{
      display:flex;align-items:center;gap:14px;
      padding:10px 16px;
      background:rgba(13,14,36,0.92);
      border-bottom:1px solid rgba(242,243,255,0.08);
      backdrop-filter:blur(12px);
      -webkit-backdrop-filter:blur(12px);
      position:sticky;top:0;z-index:10;
    }
    .brand{font-weight:700;letter-spacing:-0.01em;white-space:nowrap;font-size:0.92rem}
    .brand .accent{background:linear-gradient(90deg,#ff9554,#ff5c7c 55%,#9b72ff);-webkit-background-clip:text;background-clip:text;color:transparent}
    nav.days{display:flex;gap:6px;flex:1;overflow-x:auto;scrollbar-width:none}
    nav.days::-webkit-scrollbar{display:none}
    .day-chip{
      padding:6px 12px;border-radius:999px;color:#b7b9e0;text-decoration:none;
      font-size:0.82rem;font-weight:500;
      border:1px solid rgba(242,243,255,0.10);white-space:nowrap;
      transition:background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
    }
    .day-chip:hover{background:rgba(242,243,255,0.06);border-color:rgba(242,243,255,0.18);color:#f2f3ff}
    .day-chip.active{
      background:linear-gradient(135deg,#ff9554,#ff5c7c);
      color:#fff;border-color:transparent;
      box-shadow:0 6px 16px -8px rgba(255,92,124,0.5);
    }
    iframe#brief{flex:1;width:100%;border:0;background:#0d0e24}
    @media (max-width:720px){
      header.topbar{padding:8px 12px;gap:10px;flex-wrap:wrap}
      .brand{font-size:0.85rem}
      .day-chip{font-size:0.78rem;padding:5px 10px}
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="brand">Aptoide Connect <span class="accent">regulatory brief</span></div>
    <nav class="days" id="days">
${navChips}
    </nav>
  </header>
  <iframe id="brief" src="briefs/${latest}.html" title="Daily regulatory brief"></iframe>
  <script>
    (function(){
      var iframe = document.getElementById('brief');
      var chips = document.querySelectorAll('.day-chip');
      function setActive(date){
        chips.forEach(function(c){ c.classList.toggle('active', c.dataset.date === date); });
        iframe.src = 'briefs/' + date + '.html';
        document.title = 'Aptoide Connect — brief ' + date;
      }
      function currentDate(){
        var p = new URLSearchParams(location.search).get('d');
        return (p && /^\\d{4}-\\d{2}-\\d{2}$/.test(p)) ? p : '${latest}';
      }
      chips.forEach(function(c){
        c.addEventListener('click', function(e){
          e.preventDefault();
          var d = c.dataset.date;
          if (!d) return;
          history.pushState({d:d}, '', '?d=' + d);
          setActive(d);
        });
      });
      window.addEventListener('popstate', function(){ setActive(currentDate()); });
      // Honor ?d=YYYY-MM-DD on initial load.
      var d = currentDate();
      if (d !== '${latest}') setActive(d);
    })();
  </script>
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

export { buildIndex };

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) main().catch((err) => {
  console.error("[brief] failed:", err);
  process.exit(1);
});
