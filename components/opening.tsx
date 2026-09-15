'use client';

import { useEffect, useState } from 'react';

// Root-layout state persists during internal navigation. A fresh document
// (including refresh) plays the opening once; no tracking/storage is needed.
export default function Opening() {
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    // SVG's final stroke ends at 2285.1 ms; hold for 500 ms, then fade for 450 ms.
    const timer = window.setTimeout(() => setVisible(false), preference.matches ? 180 : ready ? 3236 : 8500);
    const stop = () => { if (preference.matches) setVisible(false); };
    preference.addEventListener('change', stop);
    return () => { window.clearTimeout(timer); preference.removeEventListener('change', stop); };
  }, [ready]);
  if (!visible) return null;
  return <div className="opening" data-ready={ready} aria-label="オープニング">
    <div className="opening-word">
      <img src="/official-website/opening-handwriting.svg?v=4" width="935" height="120" alt="幸手に、新しい光を" fetchPriority="high" onLoad={() => setReady(true)} onError={() => setVisible(false)} />
      <p>香田ひかる オフィシャルウェブサイト</p>
    </div>
    <button type="button" className="opening-skip" onClick={() => setVisible(false)}>スキップ</button>
  </div>;
}
