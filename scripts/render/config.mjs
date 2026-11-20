/**
 * Everything the site needs to know about the three briefs that is not in a day's
 * data: page copy, the callout name, the chip vocabulary and the shell labels.
 * The generator (prompts) and the renderer both read it from here.
 */

export const SITE_URL = "https://catappult.github.io/connect-daily-brief";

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
    pageTitle: "Aptoide Connect — Regulatory brief",
    blurb: "Daily brief on app-store regulation, gatekeeper obligations, alt-store distribution and developer policy.",
    kicker: "Aptoide Connect · Daily regulatory brief",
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
    pageTitle: "Aptoide Connect — AI tools brief",
    blurb: "Daily brief on frontier model releases and the AI tools worth trying, swapping or dropping this week.",
    kicker: "Aptoide Connect · Daily AI tools brief",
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
    pageTitle: "Aptoide Connect — Mobile gaming distribution brief",
    blurb: "Daily brief on mobile gaming distribution — stores, publishers, payments and the alt-store market.",
    kicker: "Aptoide Connect · Daily mobile gaming distribution brief",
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
};
