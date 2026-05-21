#!/usr/bin/env node
/**
 * Daily brief generator for Aptoide Connect.
 *
 * Generates two briefs in parallel — a regulatory brief and an AI brief —
 * by calling the Anthropic Messages API with Claude + the hosted web_search
 * tool, extracting the HTML dashboard each prompt produces, and writing them
 * to briefs/<kind>/YYYY-MM-DD.html. Also regenerates per-kind landing pages
 * at <kind>/index.html and a root redirect at index.html.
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
    pageTitle: "Aptoide Connect — Regulatory brief",
  },
  ai: {
    promptFile: "ai-digest.md",
    label: "AI tools brief",
    pageTitle: "Aptoide Connect — AI tools brief",
  },
  "mobile-distribution": {
    promptFile: "mobile-distribution-digest.md",
    label: "mobile distribution brief",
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
      return `        <a href="../${k}/" class="sec-chip${activeClass}">${KINDS[k].label}</a>`;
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
    html,body{height:100%;margin:0}
    body{background:#0d0e24;color:#f2f3ff;font-family:'Poppins',system-ui,-apple-system,sans-serif;margin:0}
    header.topbar{display:flex;align-items:center;gap:14px;padding:10px 16px;background:rgba(13,14,36,0.92);border-bottom:1px solid rgba(242,243,255,0.08)}
    .brand{font-weight:700;letter-spacing:-0.01em;white-space:nowrap;font-size:0.92rem}
    .brand .accent{background:linear-gradient(90deg,#ff9554,#ff5c7c 55%,#9b72ff);-webkit-background-clip:text;background-clip:text;color:transparent}
    nav.sections{display:flex;gap:4px;padding:3px;border-radius:999px;background:rgba(242,243,255,0.05);border:1px solid rgba(242,243,255,0.08)}
    .sec-chip{padding:5px 12px;border-radius:999px;color:#b7b9e0;text-decoration:none;font-size:0.82rem;font-weight:600;white-space:nowrap}
    .sec-chip.active{background:linear-gradient(135deg,#ff9554,#ff5c7c);color:#fff;box-shadow:0 6px 16px -8px rgba(255,92,124,0.5)}
    .empty{margin:64px auto;padding:0 24px;max-width:640px}
    h1{font-weight:800;letter-spacing:-0.02em;background:linear-gradient(90deg,#ff9554,#ff5c7c 55%,#9b72ff);-webkit-background-clip:text;background-clip:text;color:transparent}
    p{color:#b7b9e0}
  </style>
</head>
<body>
  <header class="topbar">
    <div class="brand">Aptoide Connect <span class="accent">${cfg.label}</span></div>${switcher}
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
    nav.sections{display:flex;gap:4px;padding:3px;border-radius:999px;background:rgba(242,243,255,0.05);border:1px solid rgba(242,243,255,0.08)}
    .sec-chip{
      padding:5px 12px;border-radius:999px;color:#b7b9e0;text-decoration:none;
      font-size:0.82rem;font-weight:600;white-space:nowrap;
      transition:background 0.15s ease, color 0.15s ease;
    }
    .sec-chip:hover{color:#f2f3ff}
    .sec-chip.active{
      background:linear-gradient(135deg,#ff9554,#ff5c7c);
      color:#fff;
      box-shadow:0 6px 16px -8px rgba(255,92,124,0.5);
    }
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
      background:linear-gradient(135deg,#9b72ff,#6d8cff);
      color:#fff;border-color:transparent;
      box-shadow:0 6px 16px -8px rgba(109,140,255,0.5);
    }
    iframe#brief{flex:1;width:100%;border:0;background:#0d0e24}
    @media (max-width:720px){
      header.topbar{padding:8px 12px;gap:10px;flex-wrap:wrap}
      .brand{font-size:0.85rem}
      .sec-chip{font-size:0.78rem;padding:4px 10px}
      .day-chip{font-size:0.78rem;padding:5px 10px}
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="brand">Aptoide Connect <span class="accent">${cfg.label}</span></div>${switcher}
    <nav class="days" id="days">
${navChips}
    </nav>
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

// Extract the inner HTML of <div class="focus-items">…</div> from a brief.
// Walks div nesting to find the matching close because focus-items contains
// nested <div class="suggested-action"> children.
function extractFocusItemsMarkup(html) {
  const startMatch = html.match(/<div class="focus-items">/);
  if (!startMatch) return null;
  const innerStart = startMatch.index + startMatch[0].length;
  let depth = 1;
  let i = innerStart;
  while (i < html.length && depth > 0) {
    const nextOpen = html.indexOf("<div", i);
    const nextClose = html.indexOf("</div>", i);
    if (nextClose === -1) return null;
    if (nextOpen !== -1 && nextOpen < nextClose) {
      depth++;
      i = nextOpen + 4;
    } else {
      depth--;
      if (depth === 0) return html.slice(innerStart, nextClose).trim();
      i = nextClose + 6;
    }
  }
  return null;
}

async function loadLatestFocusItems(kind) {
  const briefsDir = path.join(repoRoot, "briefs", kind);
  let files = [];
  try {
    files = (await fs.readdir(briefsDir))
      .filter((f) => /^\d{4}-\d{2}-\d{2}\.html$/.test(f))
      .sort()
      .reverse();
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }
  if (files.length === 0) return { date: null, markup: null };
  const latest = files[0].replace(/\.html$/, "");
  try {
    const html = await fs.readFile(path.join(briefsDir, files[0]), "utf8");
    const markup = extractFocusItemsMarkup(html);
    return { date: latest, markup };
  } catch (err) {
    console.warn(`[home] failed to read ${files[0]} for ${kind}: ${err.message}`);
    return { date: latest, markup: null };
  }
}

function homepageDateBadge(briefDate, todayISO) {
  if (!briefDate || briefDate === todayISO) return "";
  const d = new Date(`${briefDate}T00:00:00Z`);
  const day = d.getUTCDate();
  const mon = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getUTCMonth()];
  return `<span class="stale-badge" title="${briefDate}">from ${day} ${mon}</span>`;
}

async function buildHomepage() {
  const kinds = Object.keys(KINDS);
  const today = todayISO();

  const sections = await Promise.all(
    kinds.map(async (kind, idx) => {
      const cfg = KINDS[kind];
      const shortLabel = cfg.label
        .replace(/ brief$/i, "")
        .replace(/^./, (c) => c.toUpperCase());
      const { date, markup } = await loadLatestFocusItems(kind);
      const num = String(idx + 1).padStart(2, "0");
      const badge = homepageDateBadge(date, today);
      const seeFull = date
        ? `<a class="see-full" href="./${kind}/${date === today ? "" : `?d=${date}`}">see full brief →</a>`
        : `<a class="see-full" href="./${kind}/">see full brief →</a>`;

      const body = markup
        ? `<div class="focus-wrap"><div class="focus-inner"><div class="focus-items">${markup}</div></div></div>`
        : `<div class="empty-section">No ${cfg.label} yet. The first run will appear here.</div>`;

      return `      <section class="home-section">
        <div class="home-head">
          <span class="section-num">§ ${num}</span>
          <h2 class="section-title">${shortLabel} — Focus today</h2>
          ${badge}
          <span class="section-rule"></span>
          ${seeFull}
        </div>
${body}
      </section>`;
    }),
  );

  const heroDate = (() => {
    const d = new Date(`${today}T00:00:00Z`);
    const day = d.getUTCDate();
    const mon = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"][d.getUTCMonth()];
    const wd = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getUTCDay()];
    return { day, mon, wd, year: d.getUTCFullYear() };
  })();

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Aptoide Connect · Focus today · ${today}</title>
<link rel="icon" type="image/png" href="favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#0d0e24; --bg-2:#141634; --card:#1a1c3c; --card-2:#20234a; --card-hover:#242852;
  --ink:#f2f3ff; --ink-dim:#b7b9e0; --ink-mute:#7d81a8;
  --rule:rgba(242,243,255,0.08); --rule-strong:rgba(242,243,255,0.14);
  --focus:#ff9554; --urgent:#ff5c7c; --cool:#6d8cff; --violet:#9b72ff;
  --mint:#5ee1a6; --amber:#ffbe3d; --sky:#5ac8ff;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{
  font-family:'Poppins',system-ui,-apple-system,Segoe UI,sans-serif;
  background:
    radial-gradient(1400px 800px at 90% -15%, rgba(155,114,255,0.38), transparent 55%),
    radial-gradient(1100px 700px at -8% 18%, rgba(255,149,84,0.28), transparent 55%),
    radial-gradient(900px 700px at 35% 55%, rgba(255,92,124,0.18), transparent 60%),
    radial-gradient(1300px 700px at 55% 115%, rgba(109,140,255,0.28), transparent 55%),
    radial-gradient(700px 500px at 95% 70%, rgba(94,225,166,0.12), transparent 55%),
    var(--bg);
  background-attachment:fixed;
  color:var(--ink); line-height:1.55; min-height:100vh;
  -webkit-font-smoothing:antialiased;
}
.wrap{max-width:1200px; margin:0 auto; padding:48px 32px 80px}
a{color:var(--cool); text-decoration:none}
a:hover{text-decoration:underline}

/* HERO */
.hero{display:grid; grid-template-columns:1.4fr .8fr; gap:32px; align-items:end; padding-bottom:36px; border-bottom:1px solid var(--rule)}
.kicker{display:inline-flex; align-items:center; gap:10px; font-size:0.78rem; font-weight:600; letter-spacing:0.18em; text-transform:uppercase; color:var(--ink-dim); margin-bottom:18px}
.kicker .dot{width:9px; height:9px; border-radius:50%; background:var(--mint); box-shadow:0 0 14px var(--mint); animation:pulse 1.8s ease-in-out infinite}
@keyframes pulse{0%,100%{opacity:1; transform:scale(1)}50%{opacity:0.5; transform:scale(0.8)}}
.hero h1{font-size:clamp(2.4rem,4.6vw,3.6rem); font-weight:800; line-height:1.05; margin:0; letter-spacing:-0.02em}
.hero h1 .accent{background:linear-gradient(90deg, var(--focus), var(--urgent) 55%, var(--violet)); -webkit-background-clip:text; background-clip:text; color:transparent}
.hero-date{text-align:right; font-weight:700}
.hero-date .day{display:block; font-size:clamp(3.2rem,7vw,5.2rem); line-height:0.95; background:linear-gradient(135deg, var(--focus), var(--urgent) 60%, var(--violet)); -webkit-background-clip:text; background-clip:text; color:transparent; letter-spacing:-0.04em}
.hero-date .meta{display:block; margin-top:6px; font-size:0.86rem; color:var(--ink-dim); letter-spacing:0.18em; text-transform:uppercase}

/* SECTION HEAD */
.home-section{margin-top:48px}
.home-head{display:flex; align-items:baseline; gap:14px; margin-bottom:18px; flex-wrap:wrap}
.section-num{font-size:0.95rem; font-weight:800; letter-spacing:0.14em; background:linear-gradient(90deg, var(--focus), var(--urgent) 55%, var(--violet)); -webkit-background-clip:text; background-clip:text; color:transparent}
.section-title{font-size:1.4rem; font-weight:700; margin:0; color:var(--ink)}
.stale-badge{font-size:0.7rem; font-weight:600; letter-spacing:0.12em; text-transform:uppercase; color:var(--ink-mute); padding:3px 9px; border-radius:999px; background:rgba(242,243,255,0.06); border:1px solid var(--rule-strong)}
.section-rule{flex:1; height:1px; background:linear-gradient(90deg, var(--rule-strong), transparent 80%); min-width:24px}
.see-full{font-size:0.82rem; font-weight:600; color:var(--violet); border-bottom:1px dotted rgba(155,114,255,0.4); white-space:nowrap}
.see-full:hover{text-decoration:none; border-bottom-color:var(--violet)}

/* FOCUS WRAP — copied from brief design tokens so the homepage matches */
.focus-wrap{
  position:relative; padding:2px; border-radius:22px;
  background:linear-gradient(135deg, #ffb06c 0%, #ff5c7c 40%, #c96cff 75%, #6d8cff 100%);
  background-size:220% 220%; animation:focusShift 9s ease-in-out infinite;
  box-shadow:0 0 60px -20px rgba(255,92,124,0.55), 0 0 120px -30px rgba(155,114,255,0.4);
}
@keyframes focusShift{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
.focus-inner{background:var(--bg-2); border-radius:20px; padding:22px 22px 22px}
.focus-items{display:grid; grid-template-columns:1fr 1fr; gap:18px}
.focus-item{
  position:relative; background:var(--card-2);
  background-image:linear-gradient(135deg, rgba(255,149,84,0.08), transparent 55%);
  border-radius:14px; padding:22px 22px 20px; transition:transform .2s ease, box-shadow .2s ease;
  border:1px solid rgba(255,149,84,0.18);
}
.focus-item::before{
  content:""; position:absolute; top:0; left:14px; right:14px; height:3px; border-radius:0 0 3px 3px;
  background:linear-gradient(90deg, var(--focus), var(--urgent));
  box-shadow:0 0 22px rgba(255,149,84,0.75);
}
.focus-item:hover{transform:translateY(-2px); box-shadow:0 16px 42px -16px rgba(255,92,124,0.5)}
.focus-item-head{display:flex; align-items:flex-start; justify-content:space-between; gap:12px; margin-bottom:14px}
.focus-item-head h3{margin:0; font-size:1.04rem; font-weight:700; line-height:1.3}

/* facts dl */
.facts{display:grid; grid-template-columns:78px 1fr; gap:6px 14px; margin:0 0 14px}
.facts dt{font-size:0.7rem; letter-spacing:0.16em; text-transform:uppercase; color:var(--ink-mute); font-weight:600; padding-top:3px}
.facts dd{margin:0; font-size:0.92rem; color:var(--ink)}
.facts dd.dim{color:var(--ink-dim)}
.facts .pill{display:inline-block; font-size:0.7rem; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; padding:3px 9px; border-radius:999px; margin-right:8px}
.focus-item .facts .pill{background:rgba(255,92,124,0.25); color:#ffa4b7; box-shadow:inset 0 0 0 1px rgba(255,92,124,0.35)}
.next-row{color:var(--ink-dim)}

/* suggested action */
.suggested-action{
  position:relative; margin-top:6px; padding:14px 16px 14px 38px;
  background:
    linear-gradient(135deg, rgba(255,149,84,0.22), rgba(255,92,124,0.18) 50%, rgba(155,114,255,0.20) 100%);
  border:1px solid rgba(255,149,84,0.38); border-radius:12px;
  box-shadow:inset 0 0 50px -20px rgba(255,149,84,0.4), 0 6px 18px -10px rgba(255,92,124,0.35);
}
.suggested-action::before{
  content:"→"; position:absolute; left:14px; top:12px; font-weight:800; color:var(--focus);
  text-shadow:0 0 10px rgba(255,149,84,0.8); font-size:1.05rem;
}
.sa-label{display:block; font-size:0.66rem; font-weight:700; letter-spacing:0.16em; text-transform:uppercase; color:var(--focus); margin-bottom:4px}
.sa-body{font-size:0.9rem; color:var(--ink); line-height:1.45}

.focus-src{display:inline-block; margin-top:12px; font-size:0.78rem; color:var(--violet); border-bottom:1px dotted rgba(155,114,255,0.4)}
.focus-src:hover{text-decoration:none; border-bottom-color:var(--violet)}

/* STATUS pills */
.status{font-size:0.66rem; font-weight:700; letter-spacing:0.14em; text-transform:uppercase; padding:5px 10px; border-radius:999px; white-space:nowrap}
.status.new{background:rgba(94,225,166,0.22); color:#8df5c1; box-shadow:inset 0 0 0 1px rgba(94,225,166,0.25)}
.status.imminent{background:rgba(255,92,124,0.25); color:#ffa4b7; box-shadow:inset 0 0 0 1px rgba(255,92,124,0.25)}
.status.active{background:rgba(155,114,255,0.25); color:#d2bbff; box-shadow:inset 0 0 0 1px rgba(155,114,255,0.25)}
.status.live{background:rgba(94,225,166,0.2); color:#7fecb8; box-shadow:inset 0 0 0 1px rgba(94,225,166,0.25)}
.status.launching{background:rgba(90,200,255,0.22); color:#a8e2ff; box-shadow:inset 0 0 0 1px rgba(90,200,255,0.25)}
.status.pending{background:rgba(255,190,61,0.22); color:#ffdc88; box-shadow:inset 0 0 0 1px rgba(255,190,61,0.25)}
.status.watch{background:rgba(109,140,255,0.2); color:#b3c3ff; box-shadow:inset 0 0 0 1px rgba(109,140,255,0.25)}

.empty-section{padding:24px; border:1px dashed var(--rule-strong); border-radius:14px; color:var(--ink-mute); text-align:center}

/* FOOTER */
.foot{margin-top:64px; padding-top:24px; border-top:1px solid var(--rule); color:var(--ink-mute); font-size:0.8rem; display:flex; flex-wrap:wrap; gap:14px; justify-content:space-between; align-items:baseline}
.foot a{color:var(--violet); border-bottom:1px dotted rgba(155,114,255,0.4)}
.foot a:hover{text-decoration:none; border-bottom-color:var(--violet)}

/* RESPONSIVE */
@media (max-width:720px){
  .hero{grid-template-columns:1fr; align-items:start}
  .hero-date{text-align:left}
  .focus-items{grid-template-columns:1fr}
  .home-head{gap:10px}
  .section-rule{display:none}
  .wrap{padding:32px 18px 60px}
}
</style>
</head>
<body>
<main class="wrap">

<header class="hero">
  <div>
    <span class="kicker"><span class="dot"></span>Aptoide Connect · Daily briefs</span>
    <h1>Focus <span class="accent">today</span>.</h1>
  </div>
  <div class="hero-date">
    <span class="day">${heroDate.day} / ${heroDate.mon}</span>
    <span class="meta">${heroDate.wd} · ${heroDate.year}</span>
  </div>
</header>

${sections.join("\n\n")}

<footer class="foot">
  <span>Generated ${today}T00:00:00Z · Aptoide Connect daily briefs.</span>
  <span><a href="./regulatory/">regulatory</a> · <a href="./ai/">AI tools</a> · <a href="./mobile-distribution/">mobile distribution</a></span>
</footer>

</main>
</body>
</html>
`;
  await fs.writeFile(path.join(repoRoot, "index.html"), html);
  console.log(`[home] updated index.html (Focus-today landing for ${kinds.length} kinds)`);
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

  // Always rebuild landing pages + root redirect for whatever is on disk
  // (including briefs from prior runs and from kinds skipped this run).
  for (const k of allKinds) {
    try {
      await buildLandingPage(k);
    } catch (err) {
      console.error(`[${k}] landing-page build failed:`, err);
      if (!failed.includes(k)) failed.push(k);
    }
  }
  await buildHomepage();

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

export { buildLandingPage, buildHomepage, generateBrief };

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) main().catch((err) => {
  console.error("[brief] failed:", err);
  process.exit(1);
});
