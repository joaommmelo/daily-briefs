#!/usr/bin/env node
/**
 * Checks one newly written brief: the data contract plus the daily rules (word caps,
 * the New window, no repeat of an earlier brief's New item), whatever its date. Each
 * /brief subagent runs it on the file it wrote, so briefs written in parallel never
 * fail each other's check. Writes nothing.
 *
 *   npm run check -- briefs/<kind>/<date>.json
 *
 * The kind is the folder's name and the date the file's; the earlier briefs it is checked
 * against are the JSON briefs dated before it in the same folder.
 */

import fs from "node:fs/promises";
import path from "node:path";
import { KINDS } from "./render/config.mjs";
import { isIsoDate } from "./render/dates.mjs";
import { newsWindow, validateNewBrief } from "./render/model.mjs";
import { readBriefsBefore } from "./build-site.mjs";

async function checkBrief(file) {
  const kind = path.basename(path.dirname(file));
  const date = path.basename(file, ".json");
  if (KINDS[kind] === undefined) {
    throw new Error(`${file}: the brief must sit in a folder named ${Object.keys(KINDS).join(", ")}`);
  }
  if (!isIsoDate(date)) {
    throw new Error(`${file}: the file must be named YYYY-MM-DD.json`);
  }
  const data = JSON.parse(await fs.readFile(file, "utf8"));
  const earlier = await readBriefsBefore(path.dirname(file), date);
  return { problems: validateNewBrief(kind, date, data, earlier), window: newsWindow(date) };
}

const file = process.argv[2];
if (file === undefined) {
  console.error("usage: npm run check -- briefs/<kind>/<date>.json");
  process.exit(2);
}
checkBrief(file).then(
  ({ problems, window }) => {
    if (problems.length > 0) {
      console.error(`[check] ${file}: ${problems.length} problem(s):\n  - ${problems.join("\n  - ")}`);
      process.exit(1);
    }
    console.log(`[check] ${file}: ok (New window ${window.start} → ${window.end})`);
  },
  (err) => {
    console.error(`[check] failed: ${err.message}`);
    process.exit(1);
  },
);
