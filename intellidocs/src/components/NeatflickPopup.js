import React, {useEffect, useState} from 'react';
import styles from './NeatflickPopup.module.css';

// A small dismissible side popup for NeatFlick, an iPhone storage cleaner by the same developer.
// On an iPhone or iPad the button opens the App Store; on any other device it opens the NeatFlick
// web page. The web link is a plain followed link and is in the server-rendered HTML, so it also
// works as a backlink. Closing the popup or clicking it hides it for 24 hours.
// Google Analytics gets three events: neatflick_popup_view, neatflick_popup_click (with the
// platform and the link) and neatflick_popup_close.
const STORAGE_KEY = 'neatflick_popup_snoozed_until';
const SNOOZE_MS = 24 * 60 * 60 * 1000;
const SHOW_AFTER_MS = 2500;
const WEB_URL = 'https://trustyapp.ai/neatflick.html';
const APP_STORE_URL = 'https://apps.apple.com/us/app/neatflick-cleaner-for-iphone/id6839969560';
const ICON_URL = 'https://trustyapp.ai/assets/neatflick/icon.png';

function track(name, params = {}) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, {
      page_path: window.location.pathname,
      transport_type: 'beacon',
      ...params,
    });
  }
}

function isAppleMobile() {
  const ua = window.navigator.userAgent || '';
  // iPadOS reports itself as a Mac, so a Mac with a touch screen counts as an iPad.
  return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && window.navigator.maxTouchPoints > 1);
}

function snooze() {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(Date.now() + SNOOZE_MS));
  } catch (e) {
    /* storage blocked, the popup simply shows again next time */
  }
}

export default function NeatflickPopup() {
  const [visible, setVisible] = useState(false);
  const [ios, setIos] = useState(false);

  useEffect(() => {
    let snoozed = false;
    try {
      const until = parseInt(window.localStorage.getItem(STORAGE_KEY) || '', 10);
      snoozed = Number.isFinite(until) && Date.now() < until;
    } catch (e) {
      /* storage blocked, show it */
    }
    if (snoozed) return undefined;
    const apple = isAppleMobile();
    setIos(apple);
    const timer = setTimeout(() => {
      setVisible(true);
      track('neatflick_popup_view', {platform: apple ? 'ios' : 'web'});
    }, SHOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  function close() {
    setVisible(false);
    snooze();
    track('neatflick_popup_close', {platform: ios ? 'ios' : 'web'});
  }

  function open() {
    snooze();
    setVisible(false);
    track('neatflick_popup_click', {platform: ios ? 'ios' : 'web', link_url: ios ? APP_STORE_URL : WEB_URL});
  }

  return (
    <aside className={styles.popup} hidden={!visible} aria-label="NeatFlick, an iPhone storage cleaner">
      <button type="button" className={styles.close} aria-label="Close" onClick={close}>
        <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
          <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <div className={styles.head}>
        <img className={styles.icon} src={ICON_URL} alt="" width="44" height="44" loading="lazy" />
        <div>
          <p className={styles.kicker}>iPhone app</p>
          <p className={styles.title}>Clean up space on your iPhone</p>
        </div>
      </div>
      <p className={styles.text}>
        <a href={WEB_URL} className={styles.name}>NeatFlick</a> uses on-device AI to find duplicate, blurry and
        similar photos and large videos. Your photos never leave your phone.
      </p>
      <a
        className={styles.cta}
        href={ios ? APP_STORE_URL : WEB_URL}
        target="_blank"
        rel="noopener"
        onClick={open}>
        {ios ? 'Get it on the App Store' : 'See how NeatFlick works'}
      </a>
    </aside>
  );
}
