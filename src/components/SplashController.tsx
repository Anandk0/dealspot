"use client";
import { useEffect } from "react";

declare global {
  interface Window {
    hideDealSpotSplash?: () => void;
  }
}

const MIN_TIME = 2400; // let the logo animation finish even on fast connections
const SAFETY_TIME = 8000; // hide anyway if the load event never arrives
const SEEN_KEY = "ds_splash_seen";

/** Hides the server-rendered #ds-splash once the page has loaded (>= 2.4 s after start). Renders nothing. */
export default function SplashController() {
  useEffect(() => {
    const splash = document.getElementById("ds-splash");
    if (!splash) return;
    try {
      if (sessionStorage.getItem(SEEN_KEY)) {
        splash.remove();
        return;
      }
    } catch {
      /* storage blocked: just play the splash */
    }
    const started = performance.now();
    let closed = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const hide = () => {
      if (closed) return;
      closed = true;
      const wait = Math.max(0, MIN_TIME - (performance.now() - started));
      timers.push(
        setTimeout(() => {
          splash.classList.add("is-done");
          try {
            sessionStorage.setItem(SEEN_KEY, "1");
          } catch {
            /* ignore */
          }
          timers.push(setTimeout(() => splash.remove(), 600));
        }, wait),
      );
    };
    window.hideDealSpotSplash = hide;
    if (document.readyState === "complete") hide();
    else window.addEventListener("load", hide);
    timers.push(setTimeout(hide, SAFETY_TIME));
    return () => {
      window.removeEventListener("load", hide);
    };
  }, []);
  return null;
}
