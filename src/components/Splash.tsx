"use client";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    hideDealSpotSplash?: () => void;
  }
}

const LEAF = "M0-3C8-7 9.5-16 0-23C-9.5-16-8-7 0-3Z";
const MIN_TIME = 2400; // let the logo animation finish even on fast connections
const SAFETY_TIME = 8000; // hide anyway if the load event never arrives
const FADE_TIME = 600; // matches the .5s fade in ds-loading.css
const SEEN_KEY = "ds_splash_seen";

/**
 * First-load splash (styles in ds-loading.css). It is rendered on the server so it covers the
 * screen from the first paint, then hidden and REMOVED BY REACT (never with element.remove()):
 * deleting a React-owned node by hand makes the next client-side page transition throw
 * "insertBefore / removeChild ... not a child of this node" and show the error screen.
 */
export default function Splash() {
  const [mounted, setMounted] = useState(true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(SEEN_KEY);
    } catch {
      /* storage blocked: just play the splash */
    }
    if (seen) {
      // Already played in this browser session: CSS (html.ds-seen) hid it before paint; unmount it now.
      timers.push(setTimeout(() => setMounted(false), 0));
      return () => timers.forEach(clearTimeout);
    }

    const started = performance.now();
    let closed = false;
    const hide = () => {
      if (closed) return;
      closed = true;
      const wait = Math.max(0, MIN_TIME - (performance.now() - started));
      timers.push(
        setTimeout(() => {
          setDone(true); // starts the fade (class is-done)
          try {
            sessionStorage.setItem(SEEN_KEY, "1");
          } catch {
            /* ignore */
          }
          timers.push(setTimeout(() => setMounted(false), FADE_TIME)); // React removes the node
        }, wait),
      );
    };
    window.hideDealSpotSplash = hide;
    if (document.readyState === "complete") hide();
    else window.addEventListener("load", hide);
    timers.push(setTimeout(hide, SAFETY_TIME));
    return () => {
      window.removeEventListener("load", hide);
      timers.forEach(clearTimeout);
      delete window.hideDealSpotSplash;
    };
  }, []);

  if (!mounted) return null;

  return (
    <>
      <div id="ds-splash" className={`ds-splash${done ? " is-done" : ""}`} role="status" aria-label="Loading Deal Spot">
        <div className="ds-splash__inner">
          <div className="ds-splash__badge">
            <span className="ds-splash__ripple" />
            <svg className="ds-splash__ring" viewBox="0 0 152 152" aria-hidden="true">
              <circle cx="76" cy="76" r="74" pathLength="100" transform="rotate(-90 76 76)" />
              <circle cx="76" cy="76" r="74" pathLength="100" transform="rotate(-90 76 76) scale(1 -1) translate(0 -152)" />
            </svg>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ds-splash__logo" src="/logo.png" alt="Deal Spot Connect" />
          </div>
          <div className="ds-splash__name" role="heading" aria-level={1}>
            <span>Deal</span>
            <span>Spot</span>
          </div>
          <p className="ds-splash__kn">ಡೀಲ್ ಸ್ಪಾಟ್</p>
          <p className="ds-splash__tag">ಗ್ರಾಮೀಣ ಮಾರುಕಟ್ಟೆ</p>
          <span className="ds-loader ds-loader--white ds-splash__loader" aria-hidden="true">
            <svg viewBox="-24 -24 48 48">
              <g className="ds-loader__spin">
                <g><path className="ds-loader__leaf" d={LEAF} /></g>
                <g transform="rotate(120)"><path className="ds-loader__leaf" d={LEAF} /></g>
                <g transform="rotate(240)"><path className="ds-loader__leaf" d={LEAF} /></g>
              </g>
            </svg>
          </span>
        </div>
      </div>
      <noscript>
        <style>{".ds-splash{display:none}"}</style>
      </noscript>
    </>
  );
}
