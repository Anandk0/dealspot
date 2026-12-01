import Link from "next/link";
import { SearchX } from "lucide-react";

// Global 404 page (bilingual: Kannada + English), matching the app's design
// tokens (background / card / muted / primary). Rendered by Next.js both for
// unmatched URLs and for notFound() calls from route segments. Server-rendered
// so the 404 body contains real content for crawlers and non-JS visitors.
export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-20 text-center">
      <div className="max-w-md w-full bg-card rounded-2xl border border-border p-8 sm:p-10">
        <SearchX size={40} strokeWidth={1.5} className="mx-auto mb-5 text-muted-foreground" aria-hidden="true" />
        <p className="text-xs font-medium tracking-widest text-muted-foreground mb-2">404</p>
        <h1 className="text-xl sm:text-2xl font-semibold text-foreground">ಪುಟ ಸಿಗಲಿಲ್ಲ</h1>
        <p className="text-sm font-medium text-foreground mt-1">Page not found</p>
        <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
          ನೀವು ಹುಡುಕುತ್ತಿರುವ ಪುಟ ಇಲ್ಲ ಅಥವಾ ತೆಗೆದುಹಾಕಲಾಗಿದೆ.
          <br />
          The page you are looking for does not exist or has been removed.
        </p>
        <Link
          href="/home"
          className="inline-flex items-center justify-center mt-8 h-10 px-5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors duration-200 ease-out focus-visible:ring-2 focus-visible:ring-ring"
        >
          ಮುಖಪುಟಕ್ಕೆ ಹಿಂದಿರುಗಿ &nbsp;/ Back to home
        </Link>
      </div>
    </div>
  );
}
