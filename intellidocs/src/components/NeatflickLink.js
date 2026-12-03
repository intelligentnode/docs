import React from 'react';

// A link to NeatFlick inside an article. It always goes to the NeatFlick web page, as a plain
// followed link in the server-rendered HTML, so it counts as a backlink. Each click sends the
// Google Analytics event neatflick_article_click with the article path and the place of the link.
const href = 'https://trustyapp.ai/neatflick.html';

export default function NeatflickLink({placement = 'text', children}) {
  function track() {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'neatflick_article_click', {
        page_path: window.location.pathname,
        link_url: href,
        placement,
        transport_type: 'beacon',
      });
    }
  }
  return (
    <a href={href} target="_blank" rel="noopener" onClick={track}>
      {children}
    </a>
  );
}
