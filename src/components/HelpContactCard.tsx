"use client";
import { Headset, Phone, MessageCircle } from "lucide-react";
import { useLang } from "@/lib/lang-context";

// The two Deal Spot admin numbers shown to buyers and sellers for further help.
// Change them here only; `dial` is digits-only with the country code (for wa.me / tel:).
export const ADMIN_CONTACTS: { display: string; dial: string }[] = [
  { display: "+91 87227 27150", dial: "918722727150" },
  { display: "+91 87227 27151", dial: "918722727151" },
];

/**
 * "Contact for further help" card shown under a listing. Both admin numbers with
 * one-tap Call and WhatsApp (the WhatsApp message mentions this ad).
 */
export default function HelpContactCard({ listingId, title }: { listingId?: number; title?: string }) {
  const { lang } = useLang();
  const t = (kn: string, en: string) => (lang === "en" ? en : kn);

  const chatHref = (dial: string) => {
    const ref = listingId ? ` #${listingId}` : "";
    const name = title ? ` (${title})` : "";
    const text = `Hello Deal Spot, I need help with ad${ref}${name}.`;
    return `https://wa.me/${dial}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section className="bg-card rounded-xl p-4 border border-border" aria-labelledby="help-contact-title">
      <h2 id="help-contact-title" className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Headset size={16} strokeWidth={1.5} className="text-primary" aria-hidden="true" />
        {t("ಹೆಚ್ಚಿನ ಸಹಾಯಕ್ಕಾಗಿ ಸಂಪರ್ಕಿಸಿ", "Contact for further help")}
      </h2>
      <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
        {t(
          "ಈ ಜಾಹೀರಾತಿನ ಬಗ್ಗೆ ಪ್ರಶ್ನೆ ಅಥವಾ ಸಮಸ್ಯೆ ಇದೆಯೇ? ನಮ್ಮ ತಂಡಕ್ಕೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಸಂದೇಶ ಕಳುಹಿಸಿ.",
          "Questions or a problem with this ad? Call or message our team."
        )}
      </p>
      <ul className="mt-3 divide-y divide-border">
        {ADMIN_CONTACTS.map((c, i) => (
          <li key={c.dial} className="flex items-center gap-2 py-2.5 first:pt-0 last:pb-0">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground">{t(`ನಿರ್ವಾಹಕ ${i + 1}`, `Admin ${i + 1}`)}</p>
              <p className="text-sm font-medium text-foreground">{c.display}</p>
            </div>
            <a
              href={`tel:+${c.dial}`}
              className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200 ease-out focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={t(`${c.display} ಗೆ ಕರೆ ಮಾಡಿ`, `Call ${c.display}`)}
            >
              <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href={chatHref(c.dial)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-[#25D366] text-white hover:bg-[#25D366]/90 transition-colors duration-200 ease-out focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={t(`${c.display} ಗೆ ವಾಟ್ಸಾಪ್ ಮಾಡಿ`, `WhatsApp ${c.display}`)}
            >
              <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
