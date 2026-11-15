/** Markup shared by the brief page and the shell. All brief text is escaped here. */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { STATUS_LABELS } from "./config.mjs";

const THEME_INIT = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "theme-init.js"), "utf8").trim();

export function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Brief text: escaped, with `backticks` set as code. */
export function text(value) {
  return esc(value).replace(/`([^`]+)`/g, "<code>$1</code>");
}

export const ICONS = {
  monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  open: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
};

export const FONT_LINKS = `<link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">`;

/** theme-color metas + the inline theme bootstrap; both must come before the stylesheets. */
export function themeHead(chrome) {
  const meta = (scheme) =>
    `<meta name="theme-color" media="(prefers-color-scheme: ${scheme})" data-scheme="${scheme}" data-light="${chrome.light}" data-dark="${chrome.dark}" content="${chrome[scheme]}">`;
  return `${meta("light")}\n  ${meta("dark")}\n  <script>${THEME_INIT}</script>`;
}

export function statusChip(status) {
  return `<span class="status tone s-${status}">${STATUS_LABELS[status]}</span>`;
}

export function categoryChip(chip) {
  return `<span class="chip tone cat-${chip.slot}">${esc(chip.label)}</span>`;
}

export function sourceLink(source) {
  return `<a class="src" href="${esc(source.url)}" target="_blank" rel="noopener"><span class="src-k">Source</span><span class="src-sep">·</span><span class="src-pub">${esc(source.publisher)}</span><span class="src-arrow" aria-hidden="true">↗</span></a>`;
}

export function factList(details) {
  if (details.length === 0) {
    return "";
  }
  const facts = details.map((fact) => `<div class="fact"><dt>${fact.label}</dt><dd>${text(fact.text)}</dd></div>`).join("");
  return `<dl class="facts${details.length === 1 ? " facts--single" : ""}">${facts}</dl>`;
}

export function actionLine(action) {
  if (action === null) {
    return "";
  }
  return `<div class="action"><span class="action-l">${action.label}</span><p class="action-b">${text(action.text)}</p></div>`;
}

/**
 * The deadline line of an item. Focus items and Coming up rows get the countdown,
 * computed from the deadline; Hot items keep the brief's own wording ("Effective
 * Nov 12"), or the date when it wrote none. A card prints its status word beside
 * it, never colour alone.
 */
export function dueLine(item) {
  if (["focus", "upcoming"].includes(item.section) && item.deadline !== null) {
    const { days, date } = item.deadline;
    const count = days === 0 ? "Due" : days;
    const unit = days === 0 ? "today" : days === 1 ? "day left" : "days left";
    return `<span class="due tone s-${item.status}"><b class="due-n">${count}</b><span class="due-u">${unit}</span><span class="due-date">${date}</span></span>`;
  }
  const label = item.when ?? item.deadline?.date ?? null;
  if (label === null) {
    return "";
  }
  return `<span class="due due--text tone s-${item.status}">${ICONS.calendar}<span class="due-u">${text(label)}</span></span>`;
}
