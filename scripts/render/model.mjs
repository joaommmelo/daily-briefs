/**
 * The brief's data contract (briefs/<kind>/<date>.json, written by the model) and
 * its normalisation into what the page renders. Validation collects every problem
 * before failing, so one build run tells the writer everything to fix: a missing
 * source, an unknown status or chip, a malformed date, a summary line pointing at
 * nothing. Nothing invalid is ever rendered.
 *
 * Contract (text fields are plain sentences; `backticks` mark code):
 *   date         "YYYY-MM-DD" — must match the file name
 *   generatedAt  ISO timestamp
 *   summary[]    { target, status, title, gloss, when? }
 *   focus[]      { id, status, deadline: "YYYY-MM-DD"|null, title, callout, what, where, now, next, source }
 *   news[]       { id, date, chips: [key], title, gloss, what, whyYou, source }
 *   hot[]        { id, status, deadline|null, when|null, title, gloss?, what, where, impact | now, next, source }
 *   watch[]      { topic, text, source }
 *   source       { url, publisher }
 */

import { KINDS, SECTION_TITLES, STATUS_LABELS } from "./config.mjs";
import { daysBetween, isIsoDate, shortDate } from "./dates.mjs";

function isText(value) {
  return typeof value === "string" && value.trim() !== "";
}

class Problems {
  constructor() {
    this.list = [];
  }

  add(path, message) {
    this.list.push(`${path}: ${message}`);
  }

  text(item, field, path) {
    if (!isText(item[field])) {
      this.add(`${path}.${field}`, "missing text");
    }
  }

  status(item, path) {
    if (STATUS_LABELS[item.status] === undefined) {
      this.add(`${path}.status`, `"${item.status}" is not one of ${Object.keys(STATUS_LABELS).join(", ")}`);
    }
  }

  source(item, path) {
    const source = item.source;
    if (source === null || typeof source !== "object") {
      this.add(`${path}.source`, "missing — every item needs { url, publisher }");
      return;
    }
    if (!isText(source.publisher)) {
      this.add(`${path}.source.publisher`, "missing publisher name");
    }
    try {
      const url = new URL(source.url);
      if (!/^https?:$/.test(url.protocol)) {
        this.add(`${path}.source.url`, `not a web link: ${source.url}`);
      }
    } catch (err) {
      this.add(`${path}.source.url`, `not a valid URL: ${source.url}`);
    }
  }

  deadline(item, briefDate, path) {
    if (item.deadline === null) {
      return;
    }
    if (!isIsoDate(item.deadline)) {
      this.add(`${path}.deadline`, `"${item.deadline}" is not a YYYY-MM-DD date or null`);
      return;
    }
    if (daysBetween(briefDate, item.deadline) < 0) {
      this.add(`${path}.deadline`, `${item.deadline} has already passed — use null, or move the item on`);
    }
  }

  items(value, path) {
    if (!Array.isArray(value)) {
      this.add(path, "missing list");
      return [];
    }
    return value;
  }
}

/** Problems with a brief's data, or [] when it can be rendered. */
export function validateBrief(kind, fileDate, data) {
  const problems = new Problems();
  const chipKeys = KINDS[kind].chips.map((chip) => chip.key);

  if (data.date !== fileDate) {
    problems.add("date", `"${data.date}" does not match the file name ${fileDate}`);
  }
  problems.text(data, "generatedAt", "brief");

  problems.items(data.focus, "focus").forEach((item, index) => {
    const path = `focus[${index}]`;
    ["id", "title", "callout", "what", "where", "now", "next"].forEach((field) => problems.text(item, field, path));
    problems.status(item, path);
    problems.deadline(item, fileDate, path);
    problems.source(item, path);
  });

  problems.items(data.news, "news").forEach((item, index) => {
    const path = `news[${index}]`;
    ["id", "title", "gloss", "what", "whyYou"].forEach((field) => problems.text(item, field, path));
    if (!isIsoDate(item.date)) {
      problems.add(`${path}.date`, `"${item.date}" is not a YYYY-MM-DD date`);
    }
    problems.items(item.chips, `${path}.chips`).forEach((key) => {
      if (!chipKeys.includes(key)) {
        problems.add(`${path}.chips`, `"${key}" is not one of ${chipKeys.join(", ")}`);
      }
    });
    problems.source(item, path);
  });

  problems.items(data.hot, "hot").forEach((item, index) => {
    const path = `hot[${index}]`;
    ["id", "title", "what", "where", "next"].forEach((field) => problems.text(item, field, path));
    if (isText(item.impact) === isText(item.now)) {
      problems.add(path, "needs exactly one of impact (already live) or now");
    }
    problems.status(item, path);
    problems.deadline(item, fileDate, path);
    problems.source(item, path);
  });

  problems.items(data.watch, "watch").forEach((item, index) => {
    const path = `watch[${index}]`;
    ["topic", "text"].forEach((field) => problems.text(item, field, path));
    problems.source(item, path);
  });

  const ids = [...(data.focus ?? []), ...(data.news ?? []), ...(data.hot ?? [])].map((item) => item.id);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicates.length > 0) {
    problems.add("ids", `used more than once: ${[...new Set(duplicates)].join(", ")}`);
  }

  problems.items(data.summary, "summary").forEach((line, index) => {
    const path = `summary[${index}]`;
    ["target", "title", "gloss"].forEach((field) => problems.text(line, field, path));
    problems.status(line, path);
    if (isText(line.target) && !ids.includes(line.target)) {
      problems.add(`${path}.target`, `"${line.target}" is not the id of any focus, news or hot item`);
    }
  });

  return problems.list;
}

function toDeadline(iso, briefDate) {
  if (iso === null) {
    return null;
  }
  return { iso, days: daysBetween(briefDate, iso), date: shortDate(iso) };
}

function byDeadline(items) {
  return items
    .map((item, order) => ({ item, order }))
    .sort((a, b) => {
      const aDays = a.item.deadline === null ? Infinity : a.item.deadline.days;
      const bDays = b.item.deadline === null ? Infinity : b.item.deadline.days;
      return aDays === bDays ? a.order - b.order : aDays - bDays;
    })
    .map((entry) => entry.item);
}

function item(fields) {
  return {
    gloss: null,
    deadline: null,
    when: null,
    happened: null,
    chips: [],
    action: null,
    details: [],
    body: null,
    ...fields,
  };
}

/** Normalises a valid brief into one item shape for every section, in reading order. */
export function buildModel(kind, data) {
  const config = KINDS[kind];
  const slotOf = (key) => config.chips.findIndex((chip) => chip.key === key) + 1;
  const labelOf = (key) => config.chips.find((chip) => chip.key === key).label;

  const focus = byDeadline(data.focus.map((entry) => item({
    section: "focus",
    id: entry.id,
    title: entry.title,
    status: entry.status,
    deadline: toDeadline(entry.deadline, data.date),
    action: { label: config.calloutLabel, text: entry.callout },
    details: [
      { label: "What", text: entry.what },
      { label: "Where", text: entry.where },
      { label: "Now", text: entry.now },
      { label: "Next", text: entry.next },
    ],
    source: entry.source,
  })));

  const news = data.news.map((entry) => item({
    section: "news",
    id: entry.id,
    title: entry.title,
    gloss: entry.gloss,
    status: "new",
    happened: shortDate(entry.date),
    chips: entry.chips.map((key) => ({ label: labelOf(key), slot: slotOf(key) })),
    action: { label: "Why you", text: entry.whyYou },
    details: [{ label: "What", text: entry.what }],
    source: entry.source,
  }));

  const hot = byDeadline(data.hot.map((entry) => item({
    section: "hot",
    id: entry.id,
    title: entry.title,
    gloss: isText(entry.gloss) ? entry.gloss : null,
    status: entry.status,
    deadline: toDeadline(entry.deadline, data.date),
    when: isText(entry.when) ? entry.when : null,
    action: isText(entry.impact) ? { label: "Impact", text: entry.impact } : { label: "Now", text: entry.now },
    details: [
      { label: "What", text: entry.what },
      { label: "Where", text: entry.where },
      { label: "Next", text: entry.next },
    ],
    source: entry.source,
  })));

  const watch = data.watch.map((entry, index) => item({
    section: "watch",
    id: `w${String(index + 1).padStart(2, "0")}`,
    title: entry.topic,
    status: "watch",
    body: entry.text,
    source: entry.source,
  }));

  const everything = [...focus, ...news, ...hot];
  const summary = data.summary.map((line) => {
    // "Active" beside an ACTIVE chip says nothing twice; the chip keeps the word
    const when = isText(line.when) && line.when.toLowerCase() !== STATUS_LABELS[line.status].toLowerCase() ? line.when : null;
    return { ...line, when, source: everything.find((candidate) => candidate.id === line.target).source };
  });

  return {
    kind,
    date: data.date,
    generatedAt: data.generatedAt,
    config,
    sections: SECTION_TITLES,
    summary,
    focus,
    news,
    hot,
    watch,
    legend: config.chips.map((chip, index) => ({ label: chip.label, slot: index + 1 })),
  };
}
