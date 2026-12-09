/**
 * Everything the site needs to know about the three briefs that is not in a day's
 * data: page copy, the callout name, the chip vocabulary and the shell labels.
 * The generator (prompts) and the renderer both read it from here.
 */

export const SITE_URL = "https://joaommmelo.github.io/daily-briefs";

// How many days the archive rail shows (the /brief skill prunes briefs older than 10 days).
export const MAX_ARCHIVE_DAYS = 10;

export const STATUS_LABELS = {
  new: "New",
  imminent: "Imminent",
  active: "Active",
  live: "Live",
  launching: "Launching",
  pending: "Pending",
  watch: "Watch",
};

export const SECTION_TITLES = {
  focus: "Focus today — do not scroll past",
  news: "New this week",
  hot: "Hot topics · still in play",
  watch: "On watch",
};

// Order matters: a chip's position in its list is its colour slot, so a category
// keeps its colour every day. Tab order (1/2/3) follows the order of KINDS.
export const KINDS = {
  regulatory: {
    promptFile: "regulatory-digest.md",
    short: "Regulatory",
    label: "regulatory brief",
    pageTitle: "Daily Briefs — Regulatory",
    blurb: "Daily brief on app-store regulation, gatekeeper obligations, alt-store distribution and developer policy.",
    kicker: "Daily Briefs · Regulatory",
    headline: { lead: "What you need to know", accent: "today", tail: "." },
    calloutLabel: "Impact on Connect",
    chips: [
      { key: "android", label: "Android" },
      { key: "ios", label: "iOS" },
      { key: "law-eu", label: "EU law" },
      { key: "law-uk", label: "UK law" },
      { key: "law-br", label: "BR law" },
      { key: "law-us", label: "US law" },
      { key: "law-asia", label: "Asia law" },
      { key: "dsa", label: "DSA" },
      { key: "dma", label: "DMA" },
      { key: "age", label: "Age" },
      { key: "billing", label: "Billing" },
      { key: "competitor", label: "Competitor" },
    ],
  },
  ai: {
    promptFile: "ai-digest.md",
    short: "AI tools",
    label: "AI tools brief",
    pageTitle: "Daily Briefs — AI tools",
    blurb: "Daily brief on frontier model releases and the AI tools worth trying, swapping or dropping this week.",
    kicker: "Daily Briefs · AI tools",
    headline: { lead: "Tools worth trying", accent: "today", tail: "." },
    calloutLabel: "Daily-use angle",
    chips: [
      { key: "model", label: "Model" },
      { key: "coding-agent", label: "Coding agent" },
      { key: "mcp", label: "MCP" },
      { key: "pm-tool", label: "PM tool" },
      { key: "writing", label: "Writing" },
      { key: "research-tools", label: "Research" },
      { key: "pricing", label: "Pricing" },
      { key: "security", label: "Security" },
      { key: "browser-agent", label: "Browser agent" },
      { key: "benchmark", label: "Benchmark" },
    ],
  },
  "mobile-distribution": {
    promptFile: "mobile-distribution-digest.md",
    short: "Mobile gaming",
    label: "mobile distribution brief",
    pageTitle: "Daily Briefs — Mobile gaming distribution",
    blurb: "Daily brief on mobile gaming distribution — stores, publishers, payments and the alt-store market.",
    kicker: "Daily Briefs · Mobile gaming distribution",
    headline: { lead: "Who's moving", accent: "today", tail: "." },
    calloutLabel: "Impact on Connect",
    chips: [
      { key: "ios-store", label: "iOS store" },
      { key: "android-store", label: "Android store" },
      { key: "d2c", label: "D2C" },
      { key: "mor", label: "MoR" },
      { key: "ad-network", label: "Ad network" },
      { key: "mmp", label: "MMP" },
      { key: "subscription", label: "Subscription" },
      { key: "financing", label: "Financing" },
      { key: "m-and-a", label: "M&A" },
      { key: "partnership", label: "Partnership" },
    ],
  },
  security: {
    promptFile: "security-digest.md",
    short: "Security",
    label: "security brief",
    pageTitle: "Daily Briefs — Security",
    blurb: "Daily brief on what is exploitable or actionable in the Node, npm, CI and infrastructure stack — and the incidents everyone will discuss.",
    kicker: "Daily Briefs · Security",
    headline: { lead: "What's exposed", accent: "today", tail: "." },
    calloutLabel: "Exposure for the stack",
    chips: [
      { key: "exploited", label: "Exploited" },
      { key: "supply-chain", label: "Supply chain" },
      { key: "node", label: "Node" },
      { key: "framework", label: "Framework" },
      { key: "database", label: "Database" },
      { key: "cloud-infra", label: "Cloud & infra" },
      { key: "ci-cd", label: "CI/CD" },
      { key: "observability", label: "Observability" },
      { key: "mobile", label: "Mobile" },
      { key: "breach", label: "Breach" },
    ],
  },
  javascript: {
    promptFile: "javascript-digest.md",
    short: "JS & Node",
    label: "JS & Node brief",
    pageTitle: "Daily Briefs — JS & Node",
    blurb: "Daily brief on Node.js, TypeScript, Express, npm and the frameworks the stack runs on — releases, breaking changes and end-of-life dates.",
    kicker: "Daily Briefs · JS & Node",
    headline: { lead: "What changed in the stack", accent: "today", tail: "." },
    calloutLabel: "Impact on the stack",
    chips: [
      { key: "node", label: "Node" },
      { key: "typescript", label: "TypeScript" },
      { key: "express", label: "Express" },
      { key: "npm", label: "npm" },
      { key: "data-libs", label: "Data libs" },
      { key: "framework", label: "Framework" },
      { key: "language", label: "Language" },
      { key: "runtime", label: "Runtime" },
      { key: "tooling", label: "Tooling" },
      { key: "eol", label: "End of life" },
    ],
  },
};
