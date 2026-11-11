/**
 * The reader shell (<kind>/index.html) around a day's brief: section tabs (1/2/3),
 * archive rail with ?d= deep links, freshness, Copy link, Full page (O),
 * back-to-top and the System / Light / Dark toggle. Behaviour is assets/shell.js.
 */

import { KINDS, MAX_ARCHIVE_DAYS, SITE_URL } from "./config.mjs";
import { dayLabel } from "./dates.mjs";
import { FONT_LINKS, ICONS, esc, themeHead } from "./partials.mjs";

function themeToggle() {
  const choices = [
    { mode: "system", label: "System", icon: ICONS.monitor, title: "Follow your system setting" },
    { mode: "light", label: "Light", icon: ICONS.sun, title: "Always light" },
    { mode: "dark", label: "Dark", icon: ICONS.moon, title: "Always dark" },
  ];
  const buttons = choices
    .map((choice) => `<button type="button" data-theme-choice="${choice.mode}" aria-pressed="false" title="${choice.title}">${choice.icon}<span class="label">${choice.label}</span><span class="sr-only"> theme</span></button>`)
    .join("");
  return `<div class="theme-toggle" role="group" aria-label="Colour theme">${buttons}</div>`;
}

function head(config, chrome) {
  return `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(config.pageTitle)}</title>
  <meta name="description" content="${esc(config.blurb)}">
  ${themeHead(chrome)}
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(config.pageTitle)}">
  <meta property="og:description" content="${esc(config.blurb)}">
  <meta property="og:image" content="${SITE_URL}/assets/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/png" href="../favicon.png">
  ${FONT_LINKS}
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/base.css">
  <link rel="stylesheet" href="../assets/shell.css">
</head>`;
}

function topbar(kind, actions, archive) {
  const tabs = Object.keys(KINDS)
    .map((key, index) => {
      const active = key === kind;
      return `<a href="../${key}/" data-kind="${key}" class="sec-chip${active ? " active" : ""}"${active ? ' aria-current="page"' : ""} title="${KINDS[key].short} brief — press ${index + 1}">${KINDS[key].short}<span class="kbd-hint" aria-hidden="true">${index + 1}</span></a>`;
    })
    .join("\n        ");
  return `<header class="topbar">
    <div class="progress" id="progress"></div>
    <div class="bar bar-top">
      <div class="brand"><span class="brand-mark" aria-hidden="true"></span><span class="brand-name"><span class="org">Aptoide Connect </span><span class="accent">Daily Briefs</span></span></div>
      <nav class="sections" aria-label="Brief sections">
        ${tabs}
      </nav>
      <div class="actions">
        ${actions}
        ${themeToggle()}
      </div>
    </div>
    ${archive}
  </header>`;
}

/** dates: newest first, every date that has a brief for this kind. */
export function renderShellPage(kind, dates, chrome) {
  const config = KINDS[kind];

  if (dates.length === 0) {
    return `<!doctype html>
<html lang="en">
${head(config, chrome)}
<body class="shell">
  ${topbar(kind, "", "")}
  <div class="empty">
    <h1>${esc(config.pageTitle)}</h1>
    <p>No briefs yet. The first scheduled run will appear here.</p>
  </div>
  <script src="../assets/shell.js"></script>
</body>
</html>
`;
  }

  const railDates = dates.slice(0, MAX_ARCHIVE_DAYS);
  const latest = railDates[0];
  const days = railDates
    .map((date) => `<a href="?d=${date}" data-date="${date}" class="day-chip${date === latest ? " active" : ""}">${dayLabel(date)}</a>`)
    .join("\n        ");
  const actions = `<button class="icon-btn" id="copy-link" type="button" title="Copy a link to this day">${ICONS.copy}<span class="label">Copy link</span></button>
        <a class="icon-btn" id="open-raw" href="../briefs/${kind}/${latest}.html" target="_blank" rel="noopener" title="Open the brief on its own page — press O">${ICONS.open}<span class="label">Full page</span></a>`;
  const archive = `<div class="bar bar-bottom">
      <span class="freshness" id="freshness"><span class="dot"></span><span class="label">${latest}</span></span>
      <span class="days-kicker">Archive</span>
      <nav class="days" id="days" aria-label="Brief dates">
        ${days}
      </nav>
    </div>`;
  const shellData = JSON.stringify({ kind, pageTitle: config.pageTitle, dates: railDates });

  return `<!doctype html>
<html lang="en">
${head(config, chrome)}
<body class="shell">
  ${topbar(kind, actions, archive)}
  <div class="stage is-loading">
    <iframe id="brief" src="../briefs/${kind}/${latest}.html" title="${esc(config.label)}"></iframe>
    <div class="loader"><div class="spinner"></div></div>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>
    <button class="to-top" id="to-top" type="button" aria-label="Back to top" title="Back to top">${ICONS.up}</button>
  </div>
  <script id="shell-data" type="application/json">${shellData}</script>
  <script src="../assets/shell.js"></script>
</body>
</html>
`;
}
