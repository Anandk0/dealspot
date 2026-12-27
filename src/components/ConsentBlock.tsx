"use client";
import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { CONSENT_SUMMARY, LEGAL_VERSION, LEGAL_DOCS } from "@/lib/legal-content";

export type ConsentValue = { accepted: boolean; risk: boolean };
export const EMPTY_CONSENT: ConsentValue = { accepted: false, risk: false };

export type ConsentPayload = {
  accepted: true;
  acknowledgedRisk: true;
  version: string;
  language: "kn" | "en";
  platform: "web";
};

export function buildConsentPayload(lang: "kn" | "en"): ConsentPayload {
  return { accepted: true, acknowledgedRisk: true, version: LEGAL_VERSION, language: lang, platform: "web" };
}

// Bilingual toast text for the backend consent error codes.
export function consentErrorMessage(code: string | undefined, t: (kn: string, en: string) => string): string | null {
  if (code === "CONSENT_REQUIRED") {
    return t("ಮುಂದುವರಿಯಲು ನಿಯಮಗಳು ಮತ್ತು ಅಪಾಯದ ಒಪ್ಪಿಗೆ ಅಗತ್ಯ", "Please accept the terms and acknowledge the risk to continue");
  }
  if (code === "CONSENT_VERSION_MISMATCH") {
    return t("ನಿಯಮಗಳ ಆವೃತ್ತಿ ಬದಲಾಗಿದೆ. ಪುಟವನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ", "The terms version has changed. Refresh the page and try again");
  }
  return null;
}

export const CONSENT_TICK_MESSAGE = {
  kn: "ಮುಂದುವರಿಯಲು ಎರಡೂ ಪೆಟ್ಟಿಗೆಗಳನ್ನು ಟಿಕ್ ಮಾಡಿ",
  en: "Tick both boxes to continue",
};

// The risk sentence comes from the policy pack (Terms, section 1).
const RISK_SENTENCE = LEGAL_DOCS.terms.sections[0].blocks[2];

const BUY_TRUSTED = {
  kn: "ನೀವು ನಂಬುವ ಮೂಲಗಳಿಂದ ಮಾತ್ರ ಖರೀದಿಸಿ, ಮತ್ತು ಪಾವತಿಸುವ ಅಥವಾ ಭೇಟಿಯಾಗುವ ಮೊದಲು ಮಾರಾಟಗಾರ ಮತ್ತು ವಸ್ತುವನ್ನು ಪರಿಶೀಲಿಸಿ.",
  en: "Buy only from sources you trust, and verify the seller and the item before you pay or meet.",
};

export default function ConsentBlock({
  value,
  onChange,
  showError,
}: {
  value: ConsentValue;
  onChange: (v: ConsentValue) => void;
  showError?: boolean;
}) {
  const { t } = useLang();
  const both = value.accepted && value.risk;
  const riskText = "p" in RISK_SENTENCE ? RISK_SENTENCE.p : { kn: "", en: "" };
  const linkCls = "text-primary underline underline-offset-2";
  return (
    <div className="space-y-3 rounded-xl border border-border bg-muted/30 p-3" data-testid="consent-block">
      <div>
        <p className="text-sm font-semibold text-foreground mb-1.5">{t("ಮುಖ್ಯ ಸಾರಾಂಶ", "Key points")}</p>
        <ul className="list-disc pl-5 space-y-1 text-xs text-foreground/80 leading-relaxed">
          {CONSENT_SUMMARY.map((s, i) => (
            <li key={i}>{t(s.kn, s.en)}</li>
          ))}
          {/* Owner-requested summary line (not part of the policy documents). Keep identical to the mobile app. */}
          <li>{t(BUY_TRUSTED.kn, BUY_TRUSTED.en)}</li>
        </ul>
      </div>
      <p className="text-xs text-muted-foreground">
        {t("ಪೂರ್ಣ ಪಠ್ಯ ಓದಿ", "Read the full text")}:{" "}
        <Link href="/terms" target="_blank" rel="noopener noreferrer" className={linkCls}>{t("ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು", "Terms & Conditions")}</Link>
        {" · "}
        <Link href="/privacy" target="_blank" rel="noopener noreferrer" className={linkCls}>{t("ಗೌಪ್ಯತಾ ನೀತಿ", "Privacy Policy")}</Link>
        {" · "}
        <Link href="/disclaimer" target="_blank" rel="noopener noreferrer" className={linkCls}>{t("ಹಕ್ಕುತ್ಯಾಗ", "Disclaimer")}</Link>
      </p>
      <label className="flex items-start gap-2.5 text-xs text-foreground leading-relaxed cursor-pointer">
        <input
          type="checkbox"
          data-testid="consent-terms"
          checked={value.accepted}
          onChange={(e) => onChange({ ...value, accepted: e.target.checked })}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--primary)]"
        />
        <span>
          ನಾನು ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು, ಗೌಪ್ಯತಾ ನೀತಿ ಮತ್ತು ಹಕ್ಕುನಿರಾಕರಣೆಯನ್ನು ಓದಿ ಒಪ್ಪುತ್ತೇನೆ
          {" "}(I have read and agree to the Terms &amp; Conditions, Privacy Policy and Disclaimer)
        </span>
      </label>
      <label className="flex items-start gap-2.5 text-xs text-foreground leading-relaxed cursor-pointer">
        <input
          type="checkbox"
          data-testid="consent-risk"
          checked={value.risk}
          onChange={(e) => onChange({ ...value, risk: e.target.checked })}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--primary)]"
        />
        <span>
          ನಾನು ಅಪಾಯವನ್ನು ಒಪ್ಪಿಕೊಳ್ಳುತ್ತೇನೆ: {riskText.kn}
          {" "}(I acknowledge the risk: {riskText.en})
        </span>
      </label>
      {!both && (
        <p className={`text-xs ${showError ? "text-destructive font-medium" : "text-muted-foreground"}`} role={showError ? "alert" : undefined} data-testid="consent-message">
          {t(CONSENT_TICK_MESSAGE.kn, CONSENT_TICK_MESSAGE.en)}
        </p>
      )}
    </div>
  );
}
