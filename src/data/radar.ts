/**
 * QA & AI Radar: dated, sourced news for testers. Newest first.
 * Refresh monthly: add new items at the top, update `updated`, drop items older than ~6 months.
 * Every item must link to an OFFICIAL source: the tool's own docs, blog or GitHub, or the
 * report publisher. No aggregators or third-party blogs. "What it means" is our own take.
 */
export const updated = '2026-11-13';

export type RadarItem = {
  date: string; // YYYY-MM-DD
  tag: 'Playwright' | 'Selenium' | 'AI in testing' | 'Industry';
  title: string;
  summary: string;
  take: string;
  sources: { label: string; url: string }[];
};

export const radar: RadarItem[] = [
  {
    date: '2026-11-12',
    tag: 'Playwright',
    title: 'Playwright 1.65: Bun support, failure-only reports and an exclusive test lock',
    summary: 'The latest Playwright release adds support for running with Bun, a report mode that shows only failures, and an exclusive lock for tests that must not run alongside others.',
    take: 'Failure-only reports make big CI runs easier to read. If you have tests that fight over one shared resource, try the test lock before reaching for workers: 1.',
    sources: [
      { label: 'Playwright release notes', url: 'https://playwright.dev/docs/release-notes' },
      { label: 'Playwright on GitHub', url: 'https://github.com/microsoft/playwright/releases' },
    ],
  },
  {
    date: '2026-10-29',
    tag: 'Selenium',
    title: 'Selenium 4.52 tightens certificate checks and speeds up BiDi',
    summary: 'Selenium Manager now validates TLS certificates and explains certificate errors, with an opt-in insecure mode. BiDi responses are no longer polled with sleeps, and the JavaScript atoms used by Appium moved to TypeScript.',
    take: 'If your company proxy uses its own certificates, driver downloads may start failing after the upgrade. Read the error message: it now tells you why.',
    sources: [{ label: 'Selenium blog', url: 'https://www.selenium.dev/blog/' }],
  },
  {
    date: '2026-10-10',
    tag: 'Playwright',
    title: 'Playwright 1.64: testing WebMCP tools, shuffled runs and locator.within()',
    summary: 'Playwright 1.64 adds support for testing WebMCP tools (web pages exposing tools to AI agents), an option to shuffle test order, and a new locator.within() helper.',
    take: 'Shuffled runs are a cheap way to find tests that secretly depend on each other. Run them weekly, not on every pull request.',
    sources: [
      { label: 'Playwright release notes', url: 'https://playwright.dev/docs/release-notes' },
    ],
  },
  {
    date: '2026-10-09',
    tag: 'Selenium',
    title: 'Selenium 4.51 drops Guava from the Java bindings',
    summary: 'Guava is no longer a dependency of the Selenium client bindings, so ExpectedCondition no longer implements Guava\'s Function interface. Python 3.15 is supported and the TypeScript atoms are published as @selenium/atoms.',
    take: 'If your Java framework passes ExpectedConditions to Guava-style helpers or imports Guava through Selenium, check your build before upgrading.',
    sources: [{ label: 'Selenium blog', url: 'https://www.selenium.dev/blog/' }],
  },
  {
    date: '2026-09-29',
    tag: 'AI in testing',
    title: '"Your Agent Learned Selenium From My Old Blog Posts"',
    summary: 'A post on the official Selenium blog about AI coding agents and the Selenium advice they learned from older material on the web.',
    take: 'AI agents often suggest outdated patterns: Thread.sleep, implicit waits, old driver setup. Review generated Selenium code against the current docs.',
    sources: [{ label: 'Selenium blog', url: 'https://www.selenium.dev/blog/' }],
  },
  {
    date: '2026-09-08',
    tag: 'Playwright',
    title: 'Playwright 1.63: test locks, cross-frame locators and aria traces',
    summary: 'Playwright 1.63 introduced test locks, locators that can reach across frames, and accessibility (aria) information in traces.',
    take: 'Cross-frame locators simplify payment and embedded-widget tests, which used to need frameLocator chains.',
    sources: [{ label: 'Playwright release notes', url: 'https://playwright.dev/docs/release-notes' }],
  },
  {
    date: '2026-08-10',
    tag: 'Selenium',
    title: 'Selenium publishes a Selenium 5 release charter',
    summary: 'The Selenium 4.47 release notes mention a published Selenium 5 release charter and a decision record on BiDi implementation boundaries.',
    take: 'Selenium 5 is being planned around WebDriver BiDi. Nothing to change today, but new frameworks should avoid deprecated APIs.',
    sources: [{ label: 'Selenium 4.47 release notes', url: 'https://www.selenium.dev/blog/2026/selenium-4-47-released/' }],
  },
  {
    date: '2026-06-18',
    tag: 'Playwright',
    title: 'Playwright 1.61 makes passkey (WebAuthn) login testable',
    summary: 'Playwright 1.61 added support for testing passkeys (WebAuthn) and a Web Storage API, plus per-error reporting.',
    take: 'More apps are replacing passwords with passkeys. Learn how to automate them before your product team ships them.',
    sources: [{ label: 'Playwright release notes', url: 'https://playwright.dev/docs/release-notes' }],
  },
  {
    date: '2026-04-01',
    tag: 'AI in testing',
    title: 'Playwright lets AI agents and humans share one browser',
    summary: 'Playwright 1.59 (April 2026) added browser.bind() so an AI agent can drive a shared browser through the CLI or MCP while a person watches, plus a Screencast API and CLI-based debugging and trace analysis designed for coding agents. It builds on the planner, generator and healer test agents introduced in Playwright 1.56.',
    take: 'Agent-assisted testing is now built into the main tool. Treat generated tests as drafts: review every assertion before you merge.',
    sources: [
      { label: 'Playwright release notes', url: 'https://playwright.dev/docs/release-notes' },
    ],
  },
  {
    date: '2025-11-13',
    tag: 'Industry',
    title: 'World Quality Report 2025: AI adoption surges, scaling lags',
    summary: '89% of organisations are piloting or deploying generative-AI workflows in quality engineering (37% in production), but only 15% have scaled it enterprise-wide. Average reported productivity gain: 19%. Half say they lack AI/ML skills.',
    take: 'Companies want testers who can use AI responsibly. That skills gap is your opportunity.',
    sources: [{ label: 'Capgemini press release', url: 'https://www.capgemini.com/us-en/news/press-releases/world-quality-report-2025-ai-adoption-surges-in-quality-engineering-but-enterprise-level-scaling-remains-elusive/' }],
  },
];
