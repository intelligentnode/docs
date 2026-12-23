// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';
import llmsTxtPlugin from './src/plugins/llms-txt.js';
import recentGuidesPlugin from './src/plugins/recent-guides.js';
import remarkNewsletterInline from './src/plugins/remark-newsletter-inline.js';

// The site is served from the root domain; docs.intellinode.ai and intellinode.ai redirect here.
const siteUrl = 'https://www.intellinode.ai';
const siteDescription = 'Open source AI agent framework for Python and Node.js: build AI agents, RAG chatbots and MCP servers on OpenAI, Anthropic, Gemini or local models.';

// Structured data for search engines: the organization, the site name and the two libraries.
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'IntelliNode',
      url: siteUrl,
      logo: `${siteUrl}/img/logo-dark.png`,
      sameAs: [
        'https://github.com/intelligentnode',
        'https://www.linkedin.com/company/intellinode-inc',
        'https://www.npmjs.com/package/intellinode',
        'https://pypi.org/project/intelli/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: 'IntelliNode',
      url: siteUrl,
      description: siteDescription,
      inLanguage: 'en',
      publisher: {'@id': `${siteUrl}/#organization`},
    },
    {
      '@type': 'SoftwareSourceCode',
      name: 'Intelli',
      description: 'Open source Python framework for AI agents, multi-model flows, MCP and chatbots across OpenAI, Anthropic, Gemini and local models.',
      url: `${siteUrl}/docs/python`,
      codeRepository: 'https://github.com/intelligentnode/Intelli',
      programmingLanguage: 'Python',
      license: 'https://www.apache.org/licenses/LICENSE-2.0',
      publisher: {'@id': `${siteUrl}/#organization`},
    },
    {
      '@type': 'SoftwareSourceCode',
      name: 'IntelliNode',
      description: 'Open source Node.js library with one API for every AI model, tool calling, structured output, a coding agent and an MCP server.',
      url: `${siteUrl}/docs/npm`,
      codeRepository: 'https://github.com/intelligentnode/IntelliNode',
      programmingLanguage: 'JavaScript',
      runtimePlatform: 'Node.js',
      license: 'https://www.apache.org/licenses/LICENSE-2.0',
      publisher: {'@id': `${siteUrl}/#organization`},
    },
  ],
};

// Visitors redirected from ahmadai.com arrive with utm_source=ahmadai.com. This marks them on
// <html> before the first paint, so the home page shows its welcome bar (AhmadaiWelcome) without
// moving the header after load. A data attribute, because Helmet rewrites the html class.
const markAhmadaiVisitors =
  "try{if(new URLSearchParams(location.search).get('utm_source')==='ahmadai.com')document.documentElement.dataset.from='ahmadai'}catch(e){}";

// Google Analytics runs only on the live site, so local previews (npm run serve) and preview
// deploys never count as visits. The preset's gtag plugin would load it on every host that
// serves a production build, so it is loaded here instead; src/clientModules/analytics.js sends
// the page views for moves between pages, as the plugin did.
const GA_ID = 'G-PSSTWY93JY';
const ANALYTICS_HOSTS = ['www.intellinode.ai', 'intellinode.ai'];
const loadAnalytics =
  `if(${JSON.stringify(ANALYTICS_HOSTS)}.indexOf(location.hostname)>-1){` +
  `window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};` +
  `gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});` +
  `var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';` +
  `document.head.appendChild(s)}`;

/** @type {import('@docusaurus/types').Config} */
const config = {
  // used as the suffix of every page title: "<page> | IntelliNode"
  title: 'IntelliNode',
  tagline: 'Build hundreds of super agents, RAG and MCP apps',
  favicon: 'img/favicon.ico',

  headTags: [
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://www.googletagmanager.com'}},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://www.google-analytics.com'}},
    {tagName: 'script', attributes: {}, innerHTML: loadAnalytics},
    {tagName: 'link', attributes: {rel: 'apple-touch-icon', sizes: '180x180', href: '/img/apple-touch-icon.png'}},
    {tagName: 'script', attributes: {type: 'application/ld+json'}, innerHTML: JSON.stringify(structuredData)},
    {tagName: 'script', attributes: {}, innerHTML: markAhmadaiVisitors},
  ],
  
  // Set the production url of your site here
  url: siteUrl,
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',
  staticDirectories: ['public', 'static'],

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'IntelliNode', // Usually your GitHub org/user name.
  projectName: 'Docs', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // page views for moves between pages, for the analytics loaded by loadAnalytics
  clientModules: ['./src/clientModules/analytics.js'],

  // llms-txt writes /llms.txt so coding agents can find every docs page and article.
  // recent-guides lists the newest articles for the home page.
  plugins: [llmsTxtPlugin, recentGuidesPlugin],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: 'https://github.com/intelligentnode/docs/edit/main/intellidocs',
        },
        blog: {
          path: 'blog',
          routeBasePath: 'articles',
          blogTitle: 'AI Agent Articles and Guides',
          blogDescription: 'Guides and use cases for building AI agents, tool calling and multi-model apps with Intelli for Python and IntelliNode for Node.js.',
          blogSidebarTitle: 'All articles',
          blogSidebarCount: 'ALL',
          // puts the newsletter form after each article's intro
          remarkPlugins: [remarkNewsletterInline],
          postsPerPage: 'ALL',
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            title: 'IntelliNode Articles',
            description: 'Guides and use cases for building AI agents with Intelli and IntelliNode.',
            copyright: `Copyright © ${new Date().getFullYear()} IntelliNode.`,
          },
        },
        // Tag and archive pages only list links, so the sitemap keeps the pages that carry content.
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/articles/tags/**', '/articles/archive'],
          filename: 'sitemap.xml',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        // Google Analytics is loaded by the loadAnalytics head tag above, on the live site only.
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      colorMode: {
        defaultMode: "light",
        disableSwitch: true,
      },
      image: 'img/intellinode-social-card-si-open-source.png',
      metadata: [
        {name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1'},
        {name: 'author', content: 'IntelliNode'},
        {name: 'theme-color', content: '#2992FE'},
        {property: 'og:site_name', content: 'IntelliNode'},
        {property: 'og:type', content: 'website'},
        {property: 'og:image:width', content: '1200'},
        {property: 'og:image:height', content: '630'},
        {property: 'og:image:alt', content: 'Super Intelligence is open source: IntelliNode, the model agnostic AI agent framework for Python and Node.js, with a graph of connected nodes'},
        {name: 'twitter:creator', content: '@BarqawiTechno'},
      ],
      navbar: {
        logo: {
          alt: 'IntelliNode',
          src: 'img/logo-dark.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'pythonSidebar',
            position: 'left',
            label: 'Python',
          },
          {
            type: 'docSidebar',
            sidebarId: 'npmSidebar',
            label: 'NPM',
            position: 'left'
          },
          {
            to: '/articles',
            label: 'Articles',
            position: 'left',
          },
          {
            to: '/why-intellinode',
            label: 'Why IntelliNode',
            position: 'left',
          },
          {
            // paid plugin and MCP server work: the services page with packages and prices
            to: '/mcp-plugin-services',
            label: 'Plugins & MCP',
            position: 'right',
            className: 'navbar-services',
          },
          {
            href: 'https://github.com/intelligentnode/Intelli',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Python',
                to: '/docs/python',
              },
              {
                label: 'NPM',
                to: '/docs/npm',
              },
              {
                label: 'Articles',
                to: '/articles',
              },
              {
                label: 'Why IntelliNode',
                to: '/why-intellinode',
              },
            ],
          },
          {
            title: 'More',
            items: [

              {
                label: 'GitHub',
                href: 'https://github.com/intelligentnode',
              },
              {
                label: 'Sport AI',
                // Tagged so Kickwise's analytics can count doc-footer referrals separately.
                href: 'https://kickwise.ai/?utm_source=intellinode&utm_medium=referral&utm_campaign=docs&utm_content=footer',
              },
              {
                label: 'AI Newsletter',
                to: '/ai-news-letter',
              },
              {
                label: 'Contact',
                to: '/contact',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Discord',
                href: 'https://discord.gg/VYgCh2p3Ww',
              },
              {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/company/intellinode-inc',
              },
              {
                html: '<a href="https://x.com/BarqawiTechno" target="_blank" rel="noopener noreferrer" class="footer__social-link" aria-label="Follow the developer on X"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg><span>@BarqawiTechno</span></a>',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} IntelliNode. All Rights Reserved.`,
      },
      prism: {
        theme: prismThemes.github,
      },
    }),
};

export default config;
