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

const KINDS = {
  regulatory: {
    promptFile: "regulatory-digest.md",
    label: "regulatory brief",
    short: "Regulatory",
    pageTitle: "Aptoide Connect — Regulatory brief",
  },
  ai: {
    promptFile: "ai-digest.md",
    label: "AI tools brief",
    short: "AI tools",
    pageTitle: "Aptoide Connect — AI tools brief",
  },
  "mobile-distribution": {
    promptFile: "mobile-distribution-digest.md",
    label: "mobile distribution brief",
    short: "Mobile gaming",
    pageTitle: "Aptoide Connect — Mobile gaming distribution brief",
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

function renderLandingPage(kind, recent) {
  const cfg = KINDS[kind];
  const latest = recent[0];

  const switcherChips = Object.keys(KINDS)
    .map((k) => {
      const activeClass = k === kind ? " active" : "";
      return `        <a href="../${k}/" class="sec-chip${activeClass}">${KINDS[k].short}</a>`;
    })
    .join("\n");
  const switcher = `
      <nav class="sections">
${switcherChips}
      </nav>`;

  if (!latest) {
    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${cfg.pageTitle}</title>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <link rel="icon" type="image/png" href="../favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root{--bg:#0d0e24;--ink:#f2f3ff;--ink-dim:#b7b9e0;--rule:rgba(242,243,255,0.08);--rule-strong:rgba(242,243,255,0.14)}
    *{box-sizing:border-box}
    html,body{height:100%;margin:0}
    body{display:flex;flex-direction:column;background:var(--bg);color:var(--ink);font-family:'Poppins',system-ui,-apple-system,sans-serif}
    header.topbar{
      position:sticky;top:0;z-index:10;
      background:
        radial-gradient(120% 200% at 100% -60%, rgba(155,114,255,0.20), transparent 60%),
        radial-gradient(120% 200% at 0% -60%, rgba(255,149,84,0.16), transparent 60%),
        rgba(13,14,36,0.86);
      border-bottom:1px solid var(--rule);
      backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
    }
    header.topbar::before{
      content:"";position:absolute;left:0;right:0;top:0;height:3px;
      background:linear-gradient(90deg,#ff9554,#ff5c7c 35%,#9b72ff 70%,#6d8cff);
      box-shadow:0 0 18px rgba(255,92,124,0.55);
    }
    .bar{display:flex;align-items:center;gap:14px;padding:11px 18px}
    .bar-top{justify-content:space-between}
    .bar-bottom{border-top:1px solid var(--rule);padding-top:9px;padding-bottom:10px}
    .brand{display:flex;align-items:center;gap:10px;font-weight:700;letter-spacing:-0.01em;white-space:nowrap;font-size:0.95rem}
    .brand-mark{width:16px;height:16px;border-radius:5px;flex:none;background:linear-gradient(135deg,#ff9554,#ff5c7c 50%,#9b72ff);box-shadow:0 0 14px rgba(255,92,124,0.6)}
    .brand .accent{background:linear-gradient(90deg,#ff9554,#ff5c7c 55%,#9b72ff);-webkit-background-clip:text;background-clip:text;color:transparent}
    nav.sections{display:flex;gap:4px;padding:4px;border-radius:999px;background:rgba(242,243,255,0.05);border:1px solid var(--rule)}
    .sec-chip{padding:6px 14px;border-radius:999px;color:var(--ink-dim);text-decoration:none;font-size:0.82rem;font-weight:600;white-space:nowrap;transition:color .15s ease,background .15s ease}
    .sec-chip:hover{color:var(--ink)}
    .sec-chip.active{background:linear-gradient(135deg,#ff9554,#ff5c7c);color:#1a0e1a;box-shadow:0 6px 18px -8px rgba(255,92,124,0.6)}
    .days-kicker{display:inline-flex;align-items:center;gap:8px;flex:none;font-size:0.68rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--ink-dim)}
    .days-kicker .dot{width:8px;height:8px;border-radius:50%;background:#5ee1a6;box-shadow:0 0 10px #5ee1a6;animation:pulse 2.4s ease-in-out infinite}
    @keyframes pulse{0%,100%{opacity:.6;transform:scale(.85)}50%{opacity:1;transform:scale(1.1)}}
    nav.days{display:flex;gap:6px;flex:1;overflow-x:auto;scrollbar-width:none}
    nav.days::-webkit-scrollbar{display:none}
    .day-chip{padding:6px 13px;border-radius:999px;color:var(--ink-dim);text-decoration:none;font-size:0.82rem;font-weight:500;border:1px solid var(--rule-strong);white-space:nowrap;transition:background .15s ease,border-color .15s ease,color .15s ease}
    .day-chip:hover{background:rgba(242,243,255,0.06);border-color:rgba(242,243,255,0.22);color:var(--ink)}
    .day-chip.active{background:linear-gradient(135deg,#9b72ff,#6d8cff);color:#fff;border-color:transparent;box-shadow:0 6px 18px -8px rgba(109,140,255,0.6)}
    iframe#brief{flex:1;width:100%;border:0;background:var(--bg)}
    .empty{margin:64px auto;padding:0 24px;max-width:640px}
    .empty h1{font-weight:800;letter-spacing:-0.02em;background:linear-gradient(90deg,#ff9554,#ff5c7c 55%,#9b72ff);-webkit-background-clip:text;background-clip:text;color:transparent}
    .empty p{color:var(--ink-dim)}
    @media (max-width:720px){
      .bar{padding:9px 12px;gap:10px}
      .bar-top{flex-wrap:wrap}
      .brand{font-size:0.88rem}
      .sec-chip{font-size:0.78rem;padding:5px 11px}
      .day-chip{font-size:0.78rem;padding:5px 11px}
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="bar bar-top">
      <div class="brand"><span class="brand-mark"></span><span>Aptoide Connect <span class="accent">Daily Briefs</span></span></div>${switcher}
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

  const navChips = recent
    .map((date) => {
      const label = formatDayLabel(date);
      const activeClass = date === latest ? " active" : "";
      return `      <a href="?d=${date}" data-date="${date}" class="day-chip${activeClass}">${label}</a>`;
    })
    .join("\n");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${cfg.pageTitle}</title>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <link rel="icon" type="image/png" href="../favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root{--bg:#0d0e24;--ink:#f2f3ff;--ink-dim:#b7b9e0;--rule:rgba(242,243,255,0.08);--rule-strong:rgba(242,243,255,0.14)}
    *{box-sizing:border-box}
    html,body{height:100%;margin:0}
    body{display:flex;flex-direction:column;background:var(--bg);color:var(--ink);font-family:'Poppins',system-ui,-apple-system,sans-serif}
    header.topbar{
      position:sticky;top:0;z-index:10;
      background:
        radial-gradient(120% 200% at 100% -60%, rgba(155,114,255,0.20), transparent 60%),
        radial-gradient(120% 200% at 0% -60%, rgba(255,149,84,0.16), transparent 60%),
        rgba(13,14,36,0.86);
      border-bottom:1px solid var(--rule);
      backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
    }
    header.topbar::before{
      content:"";position:absolute;left:0;right:0;top:0;height:3px;
      background:linear-gradient(90deg,#ff9554,#ff5c7c 35%,#9b72ff 70%,#6d8cff);
      box-shadow:0 0 18px rgba(255,92,124,0.55);
    }
    .bar{display:flex;align-items:center;gap:14px;padding:11px 18px}
    .bar-top{justify-content:space-between}
    .bar-bottom{border-top:1px solid var(--rule);padding-top:9px;padding-bottom:10px}
    .brand{display:flex;align-items:center;gap:10px;font-weight:700;letter-spacing:-0.01em;white-space:nowrap;font-size:0.95rem}
    .brand-mark{width:16px;height:16px;border-radius:5px;flex:none;background:linear-gradient(135deg,#ff9554,#ff5c7c 50%,#9b72ff);box-shadow:0 0 14px rgba(255,92,124,0.6)}
    .brand .accent{background:linear-gradient(90deg,#ff9554,#ff5c7c 55%,#9b72ff);-webkit-background-clip:text;background-clip:text;color:transparent}
    nav.sections{display:flex;gap:4px;padding:4px;border-radius:999px;background:rgba(242,243,255,0.05);border:1px solid var(--rule)}
    .sec-chip{padding:6px 14px;border-radius:999px;color:var(--ink-dim);text-decoration:none;font-size:0.82rem;font-weight:600;white-space:nowrap;transition:color .15s ease,background .15s ease}
    .sec-chip:hover{color:var(--ink)}
    .sec-chip.active{background:linear-gradient(135deg,#ff9554,#ff5c7c);color:#1a0e1a;box-shadow:0 6px 18px -8px rgba(255,92,124,0.6)}
    .days-kicker{display:inline-flex;align-items:center;gap:8px;flex:none;font-size:0.68rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--ink-dim)}
    .days-kicker .dot{width:8px;height:8px;border-radius:50%;background:#5ee1a6;box-shadow:0 0 10px #5ee1a6;animation:pulse 2.4s ease-in-out infinite}
    @keyframes pulse{0%,100%{opacity:.6;transform:scale(.85)}50%{opacity:1;transform:scale(1.1)}}
    nav.days{display:flex;gap:6px;flex:1;overflow-x:auto;scrollbar-width:none}
    nav.days::-webkit-scrollbar{display:none}
    .day-chip{padding:6px 13px;border-radius:999px;color:var(--ink-dim);text-decoration:none;font-size:0.82rem;font-weight:500;border:1px solid var(--rule-strong);white-space:nowrap;transition:background .15s ease,border-color .15s ease,color .15s ease}
    .day-chip:hover{background:rgba(242,243,255,0.06);border-color:rgba(242,243,255,0.22);color:var(--ink)}
    .day-chip.active{background:linear-gradient(135deg,#9b72ff,#6d8cff);color:#fff;border-color:transparent;box-shadow:0 6px 18px -8px rgba(109,140,255,0.6)}
    iframe#brief{flex:1;width:100%;border:0;background:var(--bg)}
    @media (max-width:720px){
      .bar{padding:9px 12px;gap:10px}
      .bar-top{flex-wrap:wrap}
      .brand{font-size:0.88rem}
      .sec-chip{font-size:0.78rem;padding:5px 11px}
      .day-chip{font-size:0.78rem;padding:5px 11px}
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="bar bar-top">
      <div class="brand"><span class="brand-mark"></span><span>Aptoide Connect <span class="accent">Daily Briefs</span></span></div>${switcher}
    </div>
    <div class="bar bar-bottom">
      <span class="days-kicker"><span class="dot"></span>Recent</span>
      <nav class="days" id="days">
${navChips}
      </nav>
    </div>
  </header>
  <iframe id="brief" src="../briefs/${kind}/${latest}.html" title="${cfg.label}"></iframe>
  <script>
    (function(){
      var iframe = document.getElementById('brief');
      var chips = document.querySelectorAll('.day-chip');
      function setActive(date){
        chips.forEach(function(c){ c.classList.toggle('active', c.dataset.date === date); });
        iframe.src = '../briefs/${kind}/' + date + '.html';
        document.title = '${cfg.pageTitle} · ' + date;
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
      var d = currentDate();
      if (d !== '${latest}') setActive(d);
    })();
  </script>
</body>
</html>
`;
}

async function buildLandingPage(kind) {
  const briefsDir = path.join(repoRoot, "briefs", kind);
  const outDir = path.join(repoRoot, kind);
  await fs.mkdir(outDir, { recursive: true });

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
  const html = renderLandingPage(kind, recent);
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
