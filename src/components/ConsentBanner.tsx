import React, { useEffect, useState } from 'react';

type TcData = {
  gdprApplies?: boolean;
  cmpId?: number;
  cmpLoaded?: boolean;
  eventStatus?: string;
  purpose?: { consents?: Record<string, boolean> };
};

declare global {
  interface Window {
    __crmsoloLoadAnalytics?: () => void;
    __tcfapi?: (command: string, version: number, callback: (data: TcData | null, success: boolean) => void) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Footer "Cookie settings" fallback: always able to reopen this banner,
    // even when Google's revocation message does not appear.
    const open = () => setVisible(true);
    window.addEventListener('crmsolo:open-consent', open);

    let stored: string | null = null;
    try { stored = localStorage.getItem('crmsolo_consent'); } catch { /* show below */ }
    if (stored) return () => window.removeEventListener('crmsolo:open-consent', open);

    // No double banner, but no dead end either: the custom banner stays
    // hidden only if the Google CMP actually shows its UI (cmpuishown) or
    // a TC consent already exists (tcloaded / useractioncomplete). A ping
    // saying gdprApplies + cmpLoaded is NOT enough — the published message
    // may never display (site still in AdSense review, no ad code, message
    // capped), which previously left EEA visitors with no banner at all
    // and no way to grant analytics consent.
    let settled = false;
    let listenerAdded = false;
    const showCustom = () => { if (!settled) { settled = true; setVisible(true); } };
    const cmpOwnsConsent = (data: TcData | null) => {
      if (settled) return;
      settled = true;
      setVisible(false);
      if (data?.eventStatus === 'tcloaded' || data?.eventStatus === 'useractioncomplete') {
        // Sync analytics with the CMP choice (Purpose 1: store/access info).
        const granted = data.purpose?.consents?.['1'] === true;
        try { localStorage.setItem('crmsolo_consent', granted ? 'granted' : 'denied'); } catch { /* ignore */ }
        if (granted) window.__crmsoloLoadAnalytics?.();
      }
    };
    const deadline = Date.now() + 4000;
    const poll = () => {
      if (settled) return;
      if (typeof window.__tcfapi === 'function') {
        if (!listenerAdded) {
          listenerAdded = true;
          window.__tcfapi('addEventListener', 2, (data, success) => {
            if (!success || !data) return;
            if (data.gdprApplies === false) { showCustom(); return; }
            if (data.eventStatus === 'cmpuishown' || data.eventStatus === 'tcloaded' || data.eventStatus === 'useractioncomplete') {
              cmpOwnsConsent(data);
            }
          });
        }
        window.__tcfapi('ping', 2, (data, success) => {
          if (settled) return;
          if (success && data && data.gdprApplies === false) showCustom();
          else if (Date.now() < deadline) setTimeout(poll, 250);
          else showCustom();
        });
      } else if (Date.now() < deadline) setTimeout(poll, 250);
      else showCustom();
    };
    poll();
    return () => {
      settled = true;
      window.removeEventListener('crmsolo:open-consent', open);
    };
  }, []);

  if (!visible) return null;

  const choose = (granted: boolean) => {
    let wasGranted = false;
    try {
      wasGranted = localStorage.getItem('crmsolo_consent') === 'granted';
      localStorage.setItem('crmsolo_consent', granted ? 'granted' : 'denied');
    } catch {
      // Storage unavailable: still honour the choice for this page view.
    }
    if (granted) {
      // Consent update + granted page_view (see index.html) => GA4 collect.
      window.__crmsoloLoadAnalytics?.();
      setVisible(false);
    } else {
      window.gtag?.('consent', 'update', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
      });
      setVisible(false);
      // Analytics already loaded under a previous grant: reload so it stops.
      if (wasGranted) window.location.reload();
    }
  };

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 bg-slate-950 text-white border-t-2 border-accent px-4 py-4 no-print" role="dialog" aria-label="Cookie consent">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center gap-3">
        <p className="text-xs leading-relaxed flex-1">
          We use cookies and similar technologies for analytics (Google Analytics 4 and AgentLane) only if you accept.
          If advertising is enabled, Google and its partners may also use cookies to serve and measure ads. See our{' '}
          <a href="/privacy-policy" className="text-accent font-bold hover:underline">privacy policy</a>.
        </p>
        <div className="flex gap-2 shrink-0">
          <button onClick={() => choose(false)} className="px-4 py-2 border border-white/40 text-white text-xs font-bold rounded-xs cursor-pointer">Reject</button>
          <button onClick={() => choose(true)} className="px-4 py-2 bg-accent text-slate-950 text-xs font-black rounded-xs cursor-pointer">Accept</button>
        </div>
      </div>
    </div>
  );
}
