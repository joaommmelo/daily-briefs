/**
 * A day's brief page (briefs/<kind>/<date>.html). One reading column: gradient
 * masthead, "Today in 30 seconds" with its Coming up and Ongoing rows, then Focus,
 * New, Hot and Watch. Each topic
 * shows only what matters — headline, deadline/status, the line on what it means
 * for Connect, source — and keeps the rest (gloss, What / Where / Now / Next)
 * one click away under "Details". Printing opens every Details.
 */

import { dateParts } from "./dates.mjs";
import {
  FONT_LINKS, actionLine, categoryChip, dueLine, esc, factList, sourceLink, statusChip, text, themeHead,
} from "./partials.mjs";

// A printout has no clicks: open every Details for print, restore afterwards.
const PRINT_ALL_DETAILS = `(function () {
  var closed = [];
  addEventListener("beforeprint", function () {
    closed = Array.prototype.filter.call(document.querySelectorAll("details.more"), function (d) { return !d.open; });
    closed.forEach(function (d) { d.open = true; });
  });
  addEventListener("afterprint", function () { closed.forEach(function (d) { d.open = false; }); });
})();`;

/** "Focus today — do not scroll past" → the title and its quieter tail. */
function sectionHead(id, title) {
  const [main, ...rest] = title.split(/\s+[—·]\s+/);
  const tail = rest.join(" · ");
  return `<header class="sec-head"><h2 id="${id}"><span class="sec-main">${esc(main)}</span>${tail ? `<span class="sec-tail">${esc(tail)}</span>` : ""}</h2></header>`;
}

function itemMeta(item) {
  if (item.section === "news") {
    return `<span class="happened">${item.happened}</span>${item.chips.map(categoryChip).join("")}`;
  }
  return `${dueLine(item)}${statusChip(item.status)}`;
}

function detailsBlock(item) {
  const gloss = item.gloss === null ? "" : `<p class="item-gloss">${text(item.gloss)}</p>`;
  const labels = item.details.map((fact) => fact.label).join(" · ");
  return `<details class="more"><summary><span class="more-label">Details</span><span class="more-hint">${labels}</span></summary><div class="more-body">${gloss}${factList(item.details)}</div></details>`;
}

function itemBlock(item) {
  return `<article class="item item--${item.section} tone s-${item.status}" id="${esc(item.id)}">
      <div class="item-meta">${itemMeta(item)}</div>
      <h3 class="item-title">${text(item.title)}</h3>
      ${actionLine(item.action)}
      <div class="item-foot"><p class="item-src">${sourceLink(item.source)}</p>${detailsBlock(item)}</div>
    </article>`;
}

function watchBlock(item) {
  return `<li class="watch-item" id="${item.id}">
      <h3 class="watch-topic">${text(item.title)}</h3>
      <p class="watch-body">${text(item.body)}</p>
      <p class="item-src">${sourceLink(item.source)}</p>
    </li>`;
}

function summaryLine(line) {
  return `<li class="tl-line">
        <div class="tl-meta">${statusChip(line.status)}${line.when === null ? "" : `<span class="tl-when">${text(line.when)}</span>`}</div>
        <div class="tl-main">
          <a class="tl-title" href="#${esc(line.target)}">${text(line.title)}</a>
          <p class="tl-gloss">${text(line.gloss)}</p>
          <span class="sum-links"><a class="jump" href="#${esc(line.target)}">↓ Full item</a>${sourceLink(line.source)}</span>
        </div>
      </li>`;
}

/** On a day with nothing to report, one line says so — an empty page reads like a failed run. */
function quietLine(model) {
  const since = model.previous === null ? "in the last 7 days" : `since ${model.previous}`;
  const deadlines = model.upcoming.length === 0 ? ", and no deadline is coming up" : "";
  return `<p class="tl-quiet">Nothing in scope has moved ${since}${deadlines}.</p>`;
}

function compactRow(meta, row) {
  return `<li class="tl-row">
          <div class="tl-row-meta">${meta}</div>
          <div class="tl-row-main"><p class="tl-row-title">${text(row.title)}</p>${sourceLink(row.source)}</div>
        </li>`;
}

function upcomingRow(row) {
  return compactRow(dueLine(row), row);
}

function ongoingRow(row) {
  return compactRow(`${statusChip(row.status)}<span class="tl-when">Last moved ${esc(row.lastMoved)}</span>`, row);
}

/**
 * Threads that did not move keep one row each under the summary, never a "no change"
 * card: Coming up for a deadline inside the horizon, Ongoing for an open thread with none.
 */
function compactList(title, tail, rows, rowMarkup) {
  if (rows.length === 0) {
    return "";
  }
  return `<div class="tl-rows">
        <h3 class="tl-rows-h">${title}<span class="tl-rows-tail">${esc(tail)}</span></h3>
        <ul>
        ${rows.map(rowMarkup).join("\n        ")}
        </ul>
      </div>`;
}

function summaryBody(model) {
  const lines = model.quiet
    ? quietLine(model)
    : `<ol class="tl-list">
      ${model.summary.map(summaryLine).join("\n      ")}
      </ol>`;
  const unchanged = model.previous === null ? "No change" : `No change since ${model.previous}`;
  return `${lines}${compactList("Coming up", unchanged, model.upcoming, upcomingRow)}${compactList("Ongoing", "Still open", model.ongoing, ongoingRow)}`;
}

function section(id, title, body) {
  return `<section class="sec${id === "focus" ? " sec--focus" : ""}" id="${id}" aria-labelledby="${id}-h">
      ${sectionHead(`${id}-h`, title)}
      ${body}
    </section>`;
}

export function renderBriefPage(model, chrome) {
  const { config, sections } = model;
  const date = dateParts(model.date);
  const blocks = [
    model.focus.length === 0 ? "" : section("focus", sections.focus, `<div class="focus-list">\n    ${model.focus.map(itemBlock).join("\n    ")}\n      </div>`),
    model.news.length === 0 ? "" : section("new", sections.news, `<div class="sheet">\n    ${model.news.map(itemBlock).join("\n    ")}\n      </div>`),
    model.hot.length === 0 ? "" : section("hot", sections.hot, `<div class="sheet sheet--hot">\n    ${model.hot.map(itemBlock).join("\n    ")}\n      </div>`),
    model.watch.length === 0 ? "" : section("watch", sections.watch, `<ul class="sheet watch-list">\n    ${model.watch.map(watchBlock).join("\n    ")}\n      </ul>`),
  ];

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(config.pageTitle)} · ${model.date}</title>
  ${themeHead(chrome)}
  <link rel="icon" type="image/png" href="../../favicon.png">
  ${FONT_LINKS}
  <link rel="stylesheet" href="../../assets/tokens.css">
  <link rel="stylesheet" href="../../assets/base.css">
  <link rel="stylesheet" href="../../assets/brief.css">
</head>
<body class="brief">
  <header class="masthead">
    <div class="mast-inner">
      <div class="mast-text">
        <p class="mast-kicker"><span class="pulse" aria-hidden="true"></span>${esc(config.kicker)}</p>
        <h1 class="mast-title">${esc(config.headline.lead)} <em class="accent">${esc(config.headline.accent)}</em>${esc(config.headline.tail)}</h1>
      </div>
      <p class="mast-date"><time datetime="${model.date}"><span class="md-day">${date.day}</span><span class="md-rest"><span>${date.month} ${date.year}</span><span>${date.weekday}</span></span></time></p>
    </div>
  </header>

  <main class="column">
    <section class="tldr" id="summary" aria-labelledby="summary-h">
      <h2 class="tldr-h" id="summary-h"><span class="pulse" aria-hidden="true"></span>Today in 30 seconds</h2>
      ${summaryBody(model)}
    </section>

    ${blocks.filter((block) => block !== "").join("\n\n    ")}

    <footer class="foot">
      <p>Generated ${esc(model.generatedAt)} · ${esc(config.kicker)}</p>
      <div class="legend">${model.legend.map(categoryChip).join("")}</div>
    </footer>
  </main>
  <script>${PRINT_ALL_DETAILS}</script>
</body>
</html>
`;
}
