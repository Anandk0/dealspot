"use client";

import { useEffect } from "react";

const RELOAD_KEY = "ds_chunk_reload";

function isChunkError(error: Error) {
  return /ChunkLoadError|Loading chunk|Failed to load chunk|Failed to fetch dynamically imported module|error loading dynamically imported module/i.test(
    `${error.name} ${error.message}`,
  );
}

// Route-level error boundary: a transient failure shows a recoverable screen
// instead of the default dead "This page couldn't load". After a deploy, an
// open tab can request chunks that no longer exist; reload once to pick up the
// new build.
export default function Error({
  error,
  retry,
  reset,
}: {
  error: Error & { digest?: string };
  retry?: () => void;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
    if (isChunkError(error)) {
      try {
        if (!sessionStorage.getItem(RELOAD_KEY)) {
          sessionStorage.setItem(RELOAD_KEY, "1");
          window.location.reload();
          return;
        }
      } catch {
        /* storage blocked: show the manual retry UI */
      }
    }
  }, [error]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-20 text-center">
      <div className="max-w-md w-full bg-card rounded-2xl border border-border p-8 sm:p-10">
        <h1 className="text-xl sm:text-2xl font-semibold text-foreground">ಏನೋ ತಪ್ಪಾಗಿದೆ</h1>
        <p className="text-sm font-medium text-foreground mt-1">Something went wrong</p>
        <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
          ಪುಟ ಲೋಡ್ ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
          <br />
          The page could not load. Please try again.
        </p>
        <button
          type="button"
          onClick={() => (retry ?? reset)()}
          className="inline-flex items-center justify-center mt-8 h-10 px-5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors duration-200 ease-out focus-visible:ring-2 focus-visible:ring-ring"
        >
          ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ / Try again
        </button>
      </div>
    </div>
  );
}
