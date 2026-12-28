"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLang } from "@/lib/lang-context";
import {
  DELETED_LIST,
  DELETE_TIMING,
  KEPT_LIST,
  REAUTH_NOTE,
  SUPPORT_EMAIL,
} from "@/lib/delete-account-content";

/** Public (no login) page describing how to delete a Dealspot Connect account and what happens to the data. */
export default function DeleteAccountInfo() {
  const { lang, setLang, t } = useLang();
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-6 pb-16">
        <div className="flex items-center justify-between gap-3 mb-4">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft size={16} /> {t("ಮುಖಪುಟ", "Home")}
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
        <article className="bg-card rounded-2xl p-6 sm:p-8 border border-border" lang={lang}>
          <h1 className="text-2xl font-semibold text-foreground mb-1" data-testid="delete-title">
            {t("ಖಾತೆ ಅಳಿಸಿ (Delete account)", "Delete your account")}
          </h1>
          <p className="text-sm text-muted-foreground mb-6">Dealspot Connect</p>
          <div className="space-y-5 text-sm leading-relaxed text-foreground/90">
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">{t("ಆ್ಯಪ್‌ನಲ್ಲಿ ಅಳಿಸುವುದು ಹೇಗೆ", "How to delete in the app")}</h2>
              <ol className="list-decimal pl-5 space-y-1 text-foreground/80">
                <li>{t("Dealspot Connect ಆ್ಯಪ್ ತೆರೆದು ಲಾಗಿನ್ ಮಾಡಿ", "Open the Dealspot Connect app and sign in")}</li>
                <li>{t("ಪ್ರೊಫೈಲ್ > ಸೆಟ್ಟಿಂಗ್ಸ್ > ಖಾತೆ ಅಳಿಸಿ (Profile > Settings > Delete Account)", "Go to Profile > Settings > Delete Account")}</li>
                <li>{t("ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಫೋನ್ OTP ನೀಡಿ, DELETE ಎಂದು ಟೈಪ್ ಮಾಡಿ ದೃಢೀಕರಿಸಿ", "Enter your password or phone OTP, type DELETE and confirm")}</li>
              </ol>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">{t("ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಅಳಿಸುವುದು ಹೇಗೆ", "How to delete on the website")}</h2>
              <ol className="list-decimal pl-5 space-y-1 text-foreground/80">
                <li>{t("ವೆಬ್‌ಸೈಟ್‌ಗೆ ಲಾಗಿನ್ ಮಾಡಿ", "Sign in on the website")}</li>
                <li>
                  {t("ಪ್ರೊಫೈಲ್ > ಖಾತೆ ಅಳಿಸಿ ತೆರೆಯಿರಿ:", "Open Profile > Delete Account:")}{" "}
                  <Link href="/profile/delete-account" className="text-primary underline">/profile/delete-account</Link>
                </li>
                <li>{t("ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಫೋನ್ OTP ನೀಡಿ, DELETE ಎಂದು ಟೈಪ್ ಮಾಡಿ ದೃಢೀಕರಿಸಿ", "Enter your password or phone OTP, type DELETE and confirm")}</li>
              </ol>
              <p>{t(REAUTH_NOTE.kn, REAUTH_NOTE.en)}</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">{t("ಅಳಿಸಲಾಗುವ ಮಾಹಿತಿ", "What is deleted")}</h2>
              <ul className="list-disc pl-5 space-y-1 text-foreground/80">
                {DELETED_LIST.map((li, i) => <li key={i}>{t(li.kn, li.en)}</li>)}
              </ul>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">{t("ಉಳಿಸಿಕೊಳ್ಳಲಾಗುವ ಮಾಹಿತಿ ಮತ್ತು ಅವಧಿ", "What is kept and for how long")}</h2>
              <ul className="list-disc pl-5 space-y-1 text-foreground/80">
                {KEPT_LIST.map((li, i) => <li key={i}>{t(li.kn, li.en)}</li>)}
              </ul>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">{t("ಎಷ್ಟು ಸಮಯ ಬೇಕು", "How long it takes")}</h2>
              <p>{t(DELETE_TIMING.kn, DELETE_TIMING.en)}</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">{t("ಲಾಗಿನ್ ಮಾಡಲಾಗದಿದ್ದರೆ ಸಂಪರ್ಕಿಸಿ", "Cannot sign in? Contact us")}</h2>
              <p>
                {t("ನಿಮ್ಮ ಖಾತೆಗೆ ಲಾಗಿನ್ ಮಾಡಲಾಗದಿದ್ದರೆ ಈ ವಿಳಾಸಕ್ಕೆ ಇಮೇಲ್ ಮಾಡಿ:", "If you cannot sign in, email us at")}{" "}
                <a href={`mailto:${SUPPORT_EMAIL}?subject=Delete%20my%20account`} className="text-primary underline">{SUPPORT_EMAIL}</a>
              </p>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
