import React, {useEffect, useState} from 'react';
import clsx from 'clsx';
import {useLocation} from '@docusaurus/router';
import {isArticlePage} from '@site/src/utils/articles';
import styles from './NeatflickPopup.module.css';

// A small dismissible side popup for NeatFlick, an iPhone storage cleaner by the same developer.
// On an Apple device (iPhone, iPad or Mac) the button opens the App Store; on any other device it
// opens the NeatFlick web page. It is an ad, so its links carry rel="sponsored"; the followed links to NeatFlick live
// in the articles. Closing the popup or clicking it hides it for 24 hours.
// On article pages it sits at the bottom left, so it does not cover the signup form in the right column.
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

// Apple devices (iPhone, iPad and Mac, whatever the browser) go straight to the App Store.
// Android, Windows and everything else go to the NeatFlick web page.
function isAppleDevice() {
  const ua = window.navigator.userAgent || '';
  if (/Android/i.test(ua)) return false;
  return /iPhone|iPad|iPod|Macintosh|Mac OS X/.test(ua);
}

function snooze() {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(Date.now() + SNOOZE_MS));
  } catch (e) {
    /* storage blocked, the popup simply shows again next time */
  }
}

export default function NeatflickPopup() {
  const {pathname} = useLocation();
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
    const apple = isAppleDevice();
    setIos(apple);
    const timer = setTimeout(() => {
      setVisible(true);
      track('neatflick_popup_view', {platform: apple ? 'apple' : 'web'});
    }, SHOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  function close() {
    setVisible(false);
    snooze();
    track('neatflick_popup_close', {platform: ios ? 'apple' : 'web'});
  }

  function open() {
    snooze();
    setVisible(false);
    track('neatflick_popup_click', {platform: ios ? 'apple' : 'web', link_url: ios ? APP_STORE_URL : WEB_URL});
  }

  return (
    <aside className={clsx(styles.popup, isArticlePage(pathname) && styles.left)} hidden={!visible} aria-label="NeatFlick, an iPhone storage cleaner">
      <button type="button" className={styles.close} aria-label="Close" onClick={close}>
        <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
          <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <div className={styles.head}>
        <img className={styles.icon} src={ICON_URL} alt="" width="48" height="48" loading="lazy" />
        <div>
          <p className={styles.kicker}>NeatFlick for iPhone</p>
          <p className={styles.title}>Clean up space on your iPhone</p>
        </div>
      </div>
      <p className={styles.text}>
        <a href={WEB_URL} className={styles.name} rel="sponsored" onClick={() => track('neatflick_popup_click', {platform: ios ? 'apple' : 'web', link_url: WEB_URL, placement: 'name'})}>NeatFlick</a> finds duplicate photos and large videos
        with on-device AI. Fully offline.
      </p>
      <a
        className={styles.cta}
        href={ios ? APP_STORE_URL : WEB_URL}
        target="_blank"
        rel="sponsored noopener"
        onClick={open}>
        {ios ? 'Get it on the App Store' : 'See how NeatFlick works'}
        <svg viewBox="0 0 14 14" aria-hidden="true" focusable="false">
          <path d="M2 7h10M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </aside>
  );
}
