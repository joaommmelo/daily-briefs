#!/usr/bin/env node
/**
 * Builds the site from the brief data:
 *
 *   briefs/<kind>/<date>.json  →  briefs/<kind>/<date>.html   (the day's brief)
 *                              →  <kind>/index.html            (the reader shell)
 *
 *   npm run build
 *
 * Every brief is validated first; if any is invalid (missing source, unknown status
 * or chip, bad date, and from DAILY_RULES_FROM a word over its cap, a New item outside
 * the last 7 days or one an earlier brief already carried…) the build prints every
 * problem and writes nothing.
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { KINDS } from "./render/config.mjs";
import { latestBefore } from "./render/dates.mjs";
import { buildModel, validateBrief } from "./render/model.mjs";
import { renderBriefPage } from "./render/brief-page.mjs";
import { renderShellPage } from "./render/shell-page.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// theme-color in every page's <meta> is the shell bar colour from tokens.css
async function readChrome() {
  const tokens = await fs.readFile(path.join(repoRoot, "assets", "tokens.css"), "utf8");
  const match = tokens.match(/--chrome:\s*light-dark\((#[0-9a-f]{6}),\s*(#[0-9a-f]{6})\)/i);
  if (match === null) {
    throw new Error("assets/tokens.css must define --chrome: light-dark(#rrggbb, #rrggbb)");
  }
  return { light: match[1], dark: match[2] };
}

async function readDir(dir) {
  try {
    return await fs.readdir(dir);
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
    return [];
  }
}

function briefDatesOf(files) {
  return files.filter((file) => /^\d{4}-\d{2}-\d{2}\.json$/.test(file)).map((file) => file.slice(0, 10)).sort().reverse();
}

/** The JSON briefs in a folder dated before `date`, newest first, as { date, data }. */
export async function readBriefsBefore(dir, date) {
  const dates = briefDatesOf(await readDir(dir)).filter((earlier) => earlier < date);
  return Promise.all(dates.map(async (earlier) => ({
    date: earlier,
    data: JSON.parse(await fs.readFile(path.join(dir, `${earlier}.json`), "utf8")),
  })));
}

async function readBriefs(kind) {
  const dir = path.join(repoRoot, "briefs", kind);
  const files = await readDir(dir);
  const dates = briefDatesOf(files);
  // a page with no JSON behind it was written by hand or by the old HTML flow: it would
  // silently drop out of the archive, so the build refuses it
  const orphans = files.filter((file) => /^\d{4}-\d{2}-\d{2}\.html$/.test(file) && !dates.includes(file.slice(0, 10)));
  const briefs = orphans.map((file) => ({ kind, date: file.slice(0, 10), file: path.join(dir, file), data: null, orphan: true }));
  for (const date of dates) {
    const file = path.join(dir, `${date}.json`);
    const raw = await fs.readFile(file, "utf8");
    try {
      briefs.push({ kind, date, file, data: JSON.parse(raw) });
    } catch (err) {
      briefs.push({ kind, date, file, data: null, parseError: err.message });
    }
  }
  return briefs;
}

export async function buildSite() {
  const chrome = await readChrome();
  const briefsByKind = {};
  const problems = [];

  for (const kind of Object.keys(KINDS)) {
    briefsByKind[kind] = await readBriefs(kind);
    const readable = briefsByKind[kind].filter((brief) => brief.data !== null);
    for (const brief of briefsByKind[kind]) {
      const where = path.relative(repoRoot, brief.file);
      if (brief.orphan) {
        problems.push(`${where}: no ${brief.date}.json beside it — pages are built from the JSON brief; add it or delete the page`);
        continue;
      }
      if (brief.data === null) {
        problems.push(`${where}: not valid JSON — ${brief.parseError}`);
        continue;
      }
      const earlier = readable.filter((other) => other.date < brief.date);
      for (const problem of validateBrief(kind, brief.date, brief.data, earlier)) {
        problems.push(`${where}: ${problem}`);
      }
    }
  }
  if (problems.length > 0) {
    throw new Error(`${problems.length} problem(s), nothing written:\n  - ${problems.join("\n  - ")}`);
  }

  for (const [kind, briefs] of Object.entries(briefsByKind)) {
    const dates = briefs.map((brief) => brief.date);
    for (const brief of briefs) {
      const html = renderBriefPage(buildModel(kind, brief.data, latestBefore(dates, brief.date)), chrome);
      await fs.writeFile(path.join(repoRoot, "briefs", kind, `${brief.date}.html`), html);
    }
    await fs.mkdir(path.join(repoRoot, kind), { recursive: true });
    await fs.writeFile(path.join(repoRoot, kind, "index.html"), renderShellPage(kind, briefs.map((brief) => brief.date), chrome));
    console.log(`[build] ${kind}: ${briefs.length} brief(s) + ${kind}/index.html`);
  }
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  buildSite().catch((err) => {
    console.error(`[build] failed: ${err.message}`);
    process.exit(1);
  });
}
