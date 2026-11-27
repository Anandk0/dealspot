import SplashController from "@/components/SplashController";

const LEAF = "M0-3C8-7 9.5-16 0-23C-9.5-16-8-7 0-3Z";

/** Server-rendered first-load splash (styles in ds-loading.css). Hidden by SplashController. */
export default function Splash() {
  return (
    <>
      <div id="ds-splash" className="ds-splash" role="status" aria-label="Loading Deal Spot">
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
      <SplashController />
    </>
  );
}
