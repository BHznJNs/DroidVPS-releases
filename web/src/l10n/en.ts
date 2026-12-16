import { html } from "lit";

export const templates = {
  title: "DroidVPS · Pocket server",
  navUses: "Use cases",
  navFaq: "FAQ",
  headlineFirst: "Turn an old Android",
  headlineSecond: "into a ",
  headlineAccent: "pocket server",
  intro: html`Pick a template in DroidVPS and follow the prompts to get started. <strong>No root required</strong>.`,
  download: "Get the Android app",
  explore: "Explore use cases ↓",
  requirements: "Android 9 or later · ARM64",
  dashboard: "Dashboard",
  services: "Services",
  gallery: "Gallery",
  preview: "Interactive preview · Tap a tab to explore",
  uses: "Put your old phone to work",
  drivesTitle: "All your drives in one place",
  drivesBody:
    "Forgot where you saved a file? Connect your cloud drives to OpenList and browse or organize them from one web page.",
  feedsTitle: "Your favorite reads in one feed",
  feedsBody:
    "Add blogs and news feeds to FreshRSS. Your phone checks for updates every 30 minutes so you can catch up in your browser.",
  syncTitle: "Keep files in sync",
  syncBody:
    "Use Syncthing to sync folders across devices. Edit a document on one device and the others sync the changes automatically when they come online.",
  agentTitle: "New to servers? Ask your AI agent.",
  agentBody:
    "DroidVPS has a built-in MCP server. Copy the MCP URL from Dashboard and add it to your daily agent, then describe what you want in plain language.",
  agentQuote:
    "“I want to read blogs in my browser. Install and start FreshRSS on this phone, then show me how to open it.”",
  faq: "Before you start",
  compatibility: "Will my old phone work?",
  compatibilityAnswer:
    "You need an ARM64 phone running Android 9 or later. No root required. Available memory and storage determine how many services you can run at once.",
  install: "How do I install my first service?",
  installAnswer:
    "Install the APK from GitHub Releases. Open Gallery, choose a service and follow the prompts. Check its status in Services. Finish cloud drive authorization or device pairing in the service itself.",
  capacity: "How can I tell if my phone can handle more?",
  capacityAnswer:
    "Check memory, storage and battery temperature in Dashboard. Stop unused services in Services to free up resources. If a service fails to start, check its logs.",
  footer: "DroidVPS · Pocket server",
  releases: "View releases ↗",
  uptime: "App uptime",
  running: "Running",
  featured: "Featured templates",
  quick: "Quick install",
  memory: "Memory",
  storage: "Phone storage",
  battery: "Battery",
  charging: "Charging · 32 °C",
  drives: "Cloud drives",
  feeds: "Feed reader",
  sync: "File sync",
  live: "Running",
};
