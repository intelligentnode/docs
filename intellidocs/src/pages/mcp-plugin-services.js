import React from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import {
  BrandGraph,
  PACKAGES,
  SERVICES_EMAIL,
  mailtoFor,
} from "@site/src/components/Services";
import styles from "./mcp-plugin-services.module.css";

// The services page: paid plugin and MCP server work by the IntelliNode team. Copy speaks as "we"
// and does not name a person (the user's request).
// Plain copy, real prices, one email per package. It is a normal page, so it is in the sitemap.
// Copy rule: never say "guaranteed", "get listed" or "official plugin".

const TITLE = "ChatGPT and Claude Plugins and MCP Servers for Your Product";
const DESCRIPTION =
  "We build MCP servers and plugins that work with ChatGPT and Claude, from first design to submission support. Packages from €1,900, a care plan at €490 a month.";
const PAGE_URL = "https://www.intellinode.ai/mcp-plugin-services";
const GENERAL_SUBJECT = "ChatGPT & Claude MCP Plugin Inquiry";

const KICKWISE_CHATGPT =
  "https://chatgpt.com/plugins/plugin_asdk_app_6ad7e0f688688191bce1978920733289";
const KICKWISE_CLAUDE =
  "https://claude.ai/plugins/id/plugin_0181jZaHRs2mKW4Tt8SoCDCs?via=directory";

const STEPS = [
  {
    title: "Short call",
    text: "We look at your product, your API and the questions your customers ask, and pick the tools worth exposing.",
  },
  {
    title: "Build",
    text: "The MCP server and the plugin setup, with clear tool names and descriptions so the assistant picks the right tool.",
  },
  {
    title: "Test with real questions",
    text: "We ask ChatGPT and Claude the questions your customers ask, and fix the answers that come out wrong.",
  },
  {
    title: "Submission and handover",
    text: "Submission files, documentation for your team, and help when the reviewers come back with questions.",
  },
];

const QUESTIONS = [
  {
    q: "What is an MCP server?",
    a: "MCP (Model Context Protocol) is the standard way for AI assistants to call outside tools. An MCP server is a small service in front of your API that tells ChatGPT or Claude what your product can do and runs those actions when a user asks.",
  },
  {
    q: "Does one build work with both ChatGPT and Claude?",
    a: "Yes. Both read the same MCP server. Each platform has its own plugin setup and review, and both build packages cover both platforms.",
  },
  {
    q: "My product has no MCP server yet. Which package fits?",
    a: "MCP server and plugin. It starts from your existing REST API. If you already have an MCP server, Plugin ready is enough.",
  },
  {
    q: "Will my plugin appear in the ChatGPT and Claude directories?",
    a: "OpenAI and Anthropic review every submission and decide what appears in their directories. The price covers the work, not their approval. Both build packages include preparing the submission and help with reviewer questions.",
  },
  {
    q: "Does the server change data in our systems?",
    a: "The MCP server and plugin package builds a read-only server by default, so the assistant can look things up but not change anything. Actions that write data can be added once the read-only version works well.",
  },
];

function serviceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "ChatGPT and Claude plugin and MCP server development",
    serviceType: "MCP server and AI assistant plugin development",
    url: PAGE_URL,
    description: DESCRIPTION,
    provider: {
      "@type": "Organization",
      name: "IntelliNode",
      url: "https://www.intellinode.ai/",
    },
    areaServed: "Worldwide",
    offers: PACKAGES.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: p.audience,
      priceCurrency: "EUR",
      price: p.price.replace(/[^\d]/g, ""),
      ...(p.id === "care-plan"
        ? {
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: 490,
              priceCurrency: "EUR",
              unitText: "MONTH",
            },
          }
        : {}),
    })),
  };
}

function track(name, params) {
  if (typeof window.gtag === "function") {
    window.gtag("event", name, {
      page_path: window.location.pathname,
      transport_type: "beacon",
      ...params,
    });
  }
}

function Arrow() {
  return (
    <svg viewBox="0 0 14 14" aria-hidden="true" focusable="false">
      <path
        d="M2 7h10M8 3l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function McpPluginServices() {
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <Head>
        <meta
          name="keywords"
          content="mcp server development, chatgpt plugin development, claude plugin, chatgpt app, build mcp server for my product, ai assistant integration, mcp consultant"
        />
        <script type="application/ld+json">
          {JSON.stringify(serviceJsonLd())}
        </script>
      </Head>
      <main className={styles.page}>
        <header className={styles.hero}>
          <div className={clsx(styles.wrap, styles.heroGrid)}>
            <div>
              <p className={styles.eyebrow}>Plugins and MCP servers</p>
              <h1 className={styles.title}>
                Make your product work with ChatGPT and Claude
              </h1>
              <p className={styles.lead}>
                We build compatible plugins and MCP servers for software
                companies, from first design to submission support.
              </p>
              <a
                className={styles.primary}
                href="#packages"
                onClick={() =>
                  track("services_click", { placement: "page_top" })
                }
              >
                See packages and prices <Arrow />
              </a>
            </div>
            {/* the same picture as the home page: your brand connected to ChatGPT and Claude */}
            <div className={styles.heroVisual}>
              <BrandGraph />
            </div>
          </div>
        </header>

        <section className={styles.section} aria-labelledby="why-title">
          <div className={clsx(styles.wrap, styles.split)}>
            <h2 id="why-title" className={styles.h2}>
              Your customers already ask AI assistants
            </h2>
            <div className={styles.prose}>
              <p>
                People ask ChatGPT and Claude to compare products, check prices
                and get things done. With an MCP server, the assistant can call
                your product directly and answer from your real data, instead of
                from an old web page or a competitor.
              </p>
              <p>
                The work is scoped and specific: a server in front of the API
                you already have, tool descriptions the model understands, and
                testing with the questions your customers really ask.
              </p>
            </div>
          </div>
        </section>

        <section
          id="packages"
          className={clsx(styles.section, styles.paper)}
          aria-labelledby="packages-title"
        >
          <div className={styles.wrap}>
            <h2 id="packages-title" className={styles.h2}>
              Packages and prices
            </h2>
            <div className={styles.cards}>
              {PACKAGES.map((p) => (
                <article
                  key={p.id}
                  className={clsx(styles.card, p.featured && styles.featured)}
                >
                  <h3 className={styles.cardTitle}>{p.name}</h3>
                  <p className={styles.price}>{p.price}</p>
                  <p className={styles.audience}>{p.audience}</p>
                  <ul className={styles.bullets}>
                    {p.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <a
                    className={clsx(
                      styles.cardButton,
                      p.featured && styles.cardButtonDark,
                    )}
                    href={mailtoFor(p.subject)}
                    onClick={() => track("services_contact", { package: p.id })}
                  >
                    Ask about {p.name} <Arrow />
                  </a>
                </article>
              ))}
            </div>
            <p className={styles.note}>
              OpenAI and Anthropic review every submission and decide what
              appears in their directories. The price covers the work, not their
              approval.
            </p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="steps-title">
          <div className={styles.wrap}>
            <h2 id="steps-title" className={styles.h2}>
              How it works
            </h2>
            <ol className={styles.steps}>
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <span className={styles.stepNum}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className={clsx(styles.section, styles.paper)}
          aria-labelledby="proof-title"
        >
          <div className={clsx(styles.wrap, styles.split)}>
            <h2 id="proof-title" className={styles.h2}>
              Already running in both
            </h2>
            <div className={styles.prose}>
              <p>
                Kickwise, an AI football prediction product we built, runs as a
                plugin in{" "}
                <a href={KICKWISE_CHATGPT} target="_blank" rel="noopener">
                  ChatGPT
                </a>{" "}
                and in{" "}
                <a href={KICKWISE_CLAUDE} target="_blank" rel="noopener">
                  Claude
                </a>
                , on one MCP server.
              </p>
              <p>
                The same building blocks are open source in IntelliNode. See the
                MCP server guides for{" "}
                <Link to="/docs/python/mcp/server">Python</Link> and{" "}
                <Link to="/docs/npm/mcp/server">Node.js</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="faq-title">
          <div className={clsx(styles.wrap, styles.split)}>
            <h2 id="faq-title" className={styles.h2}>
              Questions
            </h2>
            <div className={styles.faq}>
              {QUESTIONS.map(({ q, a }) => (
                <div key={q}>
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className={clsx(styles.section, styles.closing)}
          aria-labelledby="contact-title"
        >
          <div className={styles.wrap}>
            <h2 id="contact-title" className={styles.h2}>
              Tell us about your product
            </h2>
            <p className={styles.closingText}>
              Send the product name, a link to your API docs and the questions
              your customers ask most. You get a reply with the package that
              fits.
            </p>
            <a
              className={styles.primary}
              href={mailtoFor(GENERAL_SUBJECT)}
              onClick={() => track("services_contact", { package: "general" })}
            >
              Email {SERVICES_EMAIL} <Arrow />
            </a>
          </div>
        </section>
      </main>
    </Layout>
  );
}
