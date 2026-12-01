'use client';

import {useEffect, useRef, useState} from 'react';
import {usePathname} from 'next/navigation';

const MEASUREMENT_ID = 'G-71FVKS6K32';
const CONSENT_KEY = 'joana-analytics-consent';
const OPEN_PREFERENCES_EVENT = 'joana:open-analytics-preferences';

function loadGoogleAnalytics(){
  if (window.__joanaGa4Initialized) return;

  window.__joanaGa4Initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){window.dataLayer.push(arguments);};
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, {send_page_view: false});

  const script = document.createElement('script');
  script.id = 'google-analytics-script';
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
  document.head.appendChild(script);
}

export function AnalyticsConsent(){
  const pathname = usePathname();
  const [choice, setChoice] = useState('loading');
  const lastPageView = useRef('');

  useEffect(() => {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    setChoice(saved === 'accepted' || saved === 'refused' ? saved : 'unset');

    const openPreferences = () => setChoice('unset');
    window.addEventListener(OPEN_PREFERENCES_EVENT, openPreferences);
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, openPreferences);
  }, []);

  useEffect(() => {
    window['ga-disable-' + MEASUREMENT_ID] = choice !== 'accepted';

    if (choice === 'accepted'){
      loadGoogleAnalytics();
      if (typeof window.gtag === 'function'){
        window.gtag('consent', 'update', {analytics_storage: 'granted'});
      }
    } else if (typeof window.gtag === 'function'){
      window.gtag('consent', 'update', {analytics_storage: 'denied'});
    }
  }, [choice]);

  useEffect(() => {
    if (choice !== 'accepted' || !pathname || typeof window.gtag !== 'function') return;

    const pageLocation = window.location.href;
    if (lastPageView.current === pageLocation) return;
    window.gtag('event', 'page_view', {
      page_path: pathname,
      page_location: pageLocation,
      page_title: document.title
    });
    lastPageView.current = pageLocation;
  }, [choice, pathname]);

  function saveChoice(value){
    window.localStorage.setItem(CONSENT_KEY, value);
    setChoice(value);
  }

  if (choice !== 'unset') return null;

  return <section className="analytics-consent" aria-label="Preferências de medição">
    <div>
      <h2>Podemos medir as visitas?</h2>
      <p>O Google Analytics ajuda a entender quais páginas são mais acessadas. A medição só começa se você aceitar. Você pode mudar essa escolha na página de privacidade.</p>
    </div>
    <div className="analytics-consent__actions">
      <button type="button" className="analytics-consent__accept" onClick={() => saveChoice('accepted')}>Aceitar medição</button>
      <button type="button" className="analytics-consent__decline" onClick={() => saveChoice('refused')}>Recusar</button>
      <a href="/privacidade/">Saiba mais</a>
    </div>
  </section>;
}

export function AnalyticsPreferencesButton(){
  return <button
    type="button"
    className="analytics-preferences-link"
    onClick={() => window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))}
  >
    Alterar preferência de medição
  </button>;
}
