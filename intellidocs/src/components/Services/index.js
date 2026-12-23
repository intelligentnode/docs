import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// Paid plugin and MCP server work by the IntelliNode team (copy says "we", no personal name). Every call to
// action on the site (nav, home, article box, contact page) leads to the services page here.
// Copy rule: never say "guaranteed", "get listed" or "official plugin"; OpenAI and Anthropic
// decide what appears in their directories.
export const SERVICES_PATH = '/mcp-plugin-services';

// Inquiries go to the same address as the packages panel on ahmadai.com.
export const SERVICES_EMAIL = 'iamspacecome@gmail.com';

// The same packages and prices as content/pricing.json on ahmadai.com. Update both together.
export const PACKAGES = [
  {
    id: 'plugin-ready',
    name: 'Plugin ready',
    price: 'from €1,900',
    detail: 'For an app that already has an MCP server',
    audience: 'For 1 app that already has an MCP server (up to 6 tools).',
    bullets: [
      'Review against current ChatGPT and Claude requirements.',
      'Clear tool names, schemas and descriptions.',
      'Testing with real customer questions.',
      'Submission files prepared, plus one round of changes if reviewers ask.',
    ],
    subject: 'Inquiry: Plugin ready (from €1,900)',
  },
  {
    id: 'mcp-and-plugin',
    name: 'MCP server and plugin',
    price: 'from €3,900',
    detail: 'For an app starting from an existing REST API',
    audience: 'For 1 app starting from zero on an existing REST API.',
    bullets: [
      'Secure, read-only MCP server (up to 6 tools).',
      'Plugin setup compatible with ChatGPT and Claude.',
      'Testing with real customer questions.',
      'Handover documentation and help with submission.',
    ],
    subject: 'Inquiry: MCP server and plugin (from €3,900)',
    featured: true,
  },
  {
    id: 'care-plan',
    name: 'Care plan',
    price: '€490 a month',
    detail: 'Monitoring, fixes and platform updates',
    audience: 'For 1 plugin that is already running.',
    bullets: [
      'Monitoring and up to 3 hours of fixes a month.',
      'Updates when platform requirements change.',
      'Monthly check of how AI assistants answer questions about your product.',
    ],
    subject: 'Inquiry: Care plan (€490 a month)',
  },
];

export function mailtoFor(subject) {
  return `mailto:${SERVICES_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

// Google Analytics: which call to action was clicked (home, article, contact or nav).
export function trackServicesClick(placement) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'services_click', {
      placement,
      page_path: window.location.pathname,
      link_url: SERVICES_PATH,
      transport_type: 'beacon',
    });
  }
}

// The box at the end of each article.
export function ServicesBox() {
  return (
    <aside className={styles.box} aria-labelledby="services-box-title">
      <p id="services-box-title" className={styles.title}>
        Need this built for your company?
      </p>
      <p className={styles.text}>
        We build MCP servers and plugins that work with ChatGPT and Claude.
      </p>
      <Link className={styles.link} to={SERVICES_PATH} onClick={() => trackServicesClick('article')}>
        See how it works
        <svg viewBox="0 0 14 14" aria-hidden="true" focusable="false">
          <path d="M2 7h10M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </aside>
  );
}

// The home page picture: your brand on the left, connected through an MCP server to ChatGPT and
// Claude on the right. Same idea as the graph on ahmadai.com. The dots move along the lines
// unless the reader asked for reduced motion.
export function BrandGraph() {
  const top = 'M 4 48 C 28 48, 30 22, 58 22';
  const bottom = 'M 4 48 C 28 48, 30 74, 58 74';
  return (
    <div className={styles.graph} role="img" aria-label="Your brand connects through an MCP server to ChatGPT by OpenAI and Claude by Anthropic">
      <div className={styles.origin}>
        <strong>Your Brand</strong>
        <code>MCP · llms.txt</code>
      </div>
      <svg className={styles.wires} viewBox="0 0 62 96" aria-hidden="true">
        <path className={styles.wire} d={top} />
        <path className={styles.wire} d={bottom} />
        <circle className={styles.packetBlue} r="2.7">
          <animateMotion dur="2.1s" repeatCount="indefinite" path={top} />
        </circle>
        <circle className={styles.packetWarm} r="2.7">
          <animateMotion dur="2.4s" begin="0.85s" repeatCount="indefinite" path={bottom} />
        </circle>
        <circle cx="4" cy="48" r="3.2" className={styles.endBlue} />
        <circle cx="58" cy="22" r="3.2" className={styles.endBlue} />
        <circle cx="58" cy="74" r="3.2" className={styles.endWarm} />
      </svg>
      {/* phones: the same connector, drawn straight down */}
      <svg className={styles.mobileWire} viewBox="0 0 24 40" aria-hidden="true">
        <path className={styles.wire} d="M 12 3 L 12 33" />
        <circle className={styles.packetBlue} r="2.6">
          <animateMotion dur="1.6s" repeatCount="indefinite" path="M 12 3 L 12 33" />
        </circle>
        <circle cx="12" cy="3" r="3" className={styles.endBlue} />
        <path d="M 7 31 L 12 37 L 17 31" className={styles.arrowHead} />
      </svg>
      <div className={styles.targets}>
        <div className={styles.target}>
          <img src="/img/services/openai-mark.svg" alt="" width="28" height="28" loading="lazy" />
          <span>
            <strong>ChatGPT</strong>
            <small>OpenAI</small>
          </span>
        </div>
        <div className={styles.target}>
          <img src="/img/services/claude-mark.svg" alt="" width="28" height="28" loading="lazy" />
          <span>
            <strong>Claude</strong>
            <small>Anthropic</small>
          </span>
        </div>
      </div>
    </div>
  );
}
