"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLang } from "@/lib/lang-context";
import { useAuth } from "@/lib/auth-context";
import { LEGAL_DOCS, LEGAL_VERSION, type LegalDocKey } from "@/lib/legal-content";

const TABS: LegalDocKey[] = ["terms", "privacy", "disclaimer"];

/** Public, plain-text view of one policy document in the current language, with a language toggle. */
export default function LegalDocView({ doc }: { doc: LegalDocKey }) {
  const { lang, setLang, t } = useLang();
  const { isLoggedIn } = useAuth();
  const d = LEGAL_DOCS[doc];
  const back = isLoggedIn ? "/settings" : "/login";
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-6 pb-16">
        <div className="flex items-center justify-between gap-3 mb-4">
          <Link href={back} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft size={16} /> {isLoggedIn ? t("ಸೆಟ್ಟಿಂಗ್ಸ್‌ಗೆ ಹಿಂದಿರುಗಿ", "Back to Settings") : t("ಲಾಗಿನ್‌ಗೆ ಹಿಂದಿರುಗಿ", "Back to Login")}
          </Link>
          <div className="flex items-center gap-1 bg-card border border-border rounded-full p-0.5" role="group" aria-label="Language">
            <button
              type="button"
              onClick={() => setLang("kn")}
              aria-pressed={lang === "kn"}
              className={`px-3 py-1 rounded-full text-xs font-medium transition ${lang === "kn" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
            >
              ಕನ್ನಡ
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`px-3 py-1 rounded-full text-xs font-medium transition ${lang === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
            >
              English
            </button>
          </div>
        </div>
        <nav className="flex flex-wrap gap-2 mb-4" aria-label="Legal documents">
          {TABS.map((k) => (
            <Link
              key={k}
              href={`/${k}`}
              aria-current={k === doc ? "page" : undefined}
              className={`px-3 py-1.5 rounded-lg text-sm border ${k === doc ? "bg-primary text-primary-foreground border-primary" : "border-border text-foreground hover:bg-muted/50"}`}
            >
              {t(LEGAL_DOCS[k].title.kn, LEGAL_DOCS[k].title.en)}
            </Link>
          ))}
          <Link href="/delete-account" className="px-3 py-1.5 rounded-lg text-sm border border-border text-foreground hover:bg-muted/50">
            {t("ಖಾತೆ ಅಳಿಸಿ", "Delete account")}
          </Link>
        </nav>
        <article className="bg-card rounded-2xl p-6 sm:p-8 border border-border" lang={lang}>
          <h1 className="text-2xl font-semibold text-foreground mb-1" data-testid="legal-title">{t(d.title.kn, d.title.en)}</h1>
          <p className="text-xs text-muted-foreground mb-6">{t("ಆವೃತ್ತಿ", "Version")}: {LEGAL_VERSION}</p>
          <div className="space-y-5 text-sm leading-relaxed text-foreground/90">
            {d.intro && <p>{t(d.intro.kn, d.intro.en)}</p>}
            {d.sections.map((s, i) => (
              <section key={i} className="space-y-2">
                {s.heading.en && <h2 className="text-base font-semibold text-foreground">{t(s.heading.kn, s.heading.en)}</h2>}
                {s.blocks.map((b, j) => {
                  if ("p" in b) return <p key={j}>{t(b.p.kn, b.p.en)}</p>;
                  if ("h" in b) return <h3 key={j} className="text-sm font-semibold text-foreground pt-1">{t(b.h.kn, b.h.en)}</h3>;
                  return (
                    <ul key={j} className="list-disc pl-5 space-y-1 text-foreground/80">
                      {b.ul.map((li, k) => <li key={k}>{t(li.kn, li.en)}</li>)}
                    </ul>
                  );
                })}
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
