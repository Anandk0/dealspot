"use client";

// Last-resort boundary for errors in the root layout. Renders its own document
// (no app CSS available), so styles are inline.
export default function GlobalError({ retry, reset }: { error: Error & { digest?: string }; retry?: () => void; reset: () => void }) {
  return (
    <html lang="kn">
      <body style={{ fontFamily: "system-ui, sans-serif", display: "flex", minHeight: "100vh", alignItems: "center", justifyContent: "center", margin: 0, textAlign: "center", padding: 16 }}>
        <div style={{ maxWidth: 420 }}>
          <h1 style={{ fontSize: 22, margin: 0 }}>ಏನೋ ತಪ್ಪಾಗಿದೆ</h1>
          <p style={{ fontWeight: 500, margin: "4px 0 0" }}>Something went wrong</p>
          <p style={{ color: "#666", marginTop: 12 }}>
            ಪುಟ ಲೋಡ್ ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
            <br />
            The page could not load. Please try again.
          </p>
          <button type="button" onClick={() => (retry ?? reset)()} style={{ marginTop: 24, height: 40, padding: "0 20px", borderRadius: 8, border: 0, background: "#16a34a", color: "#fff", fontSize: 14, cursor: "pointer" }}>
            ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ / Try again
          </button>
        </div>
      </body>
    </html>
  );
}
