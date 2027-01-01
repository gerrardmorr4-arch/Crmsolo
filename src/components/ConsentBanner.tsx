import React, { useEffect, useState } from 'react';

declare global {
  interface Window {
    __crmsoloLoadAnalytics?: () => void;
    __tcfapi?: (command: string, version: number, callback: (data: { gdprApplies?: boolean; cmpId?: number; cmpLoaded?: boolean } | null, success: boolean) => void) => void;
  }
}

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try { stored = localStorage.getItem('crmsolo_consent'); } catch { /* show below */ }
    if (stored) return;
    // No double banner: where Google Privacy & messaging applies
    // (EEA/UK/Switzerland, gdprApplies), the certified CMP owns consent
    // and this custom GA4/AgentLane banner stays hidden. Elsewhere, or
    // if the CMP never answers, fall back to the custom banner.
    let settled = false;
    const showCustom = () => { if (!settled) { settled = true; setVisible(true); } };
    const deadline = Date.now() + 2500;
    const poll = () => {
      if (settled) return;
      if (typeof window.__tcfapi === 'function') {
        window.__tcfapi('ping', 2, (data, success) => {
          if (success && data?.gdprApplies && data.cmpLoaded) { settled = true; return; }
          if (success && data && data.gdprApplies === false) showCustom();
          else if (Date.now() < deadline) setTimeout(poll, 150);
          else showCustom();
        });
      } else if (Date.now() < deadline) setTimeout(poll, 150);
      else showCustom();
    };
    poll();
    return () => { settled = true; };
  }, []);

  if (!visible) return null;

  const choose = (granted: boolean) => {
    try {
      localStorage.setItem('crmsolo_consent', granted ? 'granted' : 'denied');
    } catch {
      // Storage unavailable: still honour the choice for this page view.
    }
    if (granted) window.__crmsoloLoadAnalytics?.();
    setVisible(false);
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
