import { SUPPORT_EMAIL, type Bi } from "./legal-content";

export { SUPPORT_EMAIL };

/**
 * Retention periods stated on the delete-account pages.
 * OWNER DECISION: proposed defaults, no automatic purge job exists yet.
 * Change them here only; the texts below are built from these constants.
 */
export const RETENTION_PAYMENT_YEARS = 8;
export const RETENTION_CONSENT_YEARS = 3;
export const RETENTION_AUDIT_YEARS = 3;

export const DELETE_ACCOUNT_URL = "https://www.dealspotconnect.com/delete-account";

export const DELETED_LIST: Bi[] = [
  { kn: "ನಿಮ್ಮ ಹೆಸರು (\"Deleted user\" ಎಂದು ಬದಲಾಗುತ್ತದೆ), ಫೋನ್ ಸಂಖ್ಯೆ, ಇಮೇಲ್, ಪಾಸ್‌ವರ್ಡ್, Google ಲಿಂಕ್, ಪ್ರೊಫೈಲ್ ಫೋಟೋ ಮತ್ತು ಸ್ಥಳದ ವಿವರಗಳು", en: "Your name (replaced with \"Deleted user\"), phone number, email, password, Google link, profile photo and location details" },
  { kn: "ಎಲ್ಲಾ ಲಾಗಿನ್ ಸೆಷನ್‌ಗಳು ಕೊನೆಗೊಳ್ಳುತ್ತವೆ; ಮತ್ತೆ ಲಾಗಿನ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ", en: "All login sessions end and you can no longer sign in to this account" },
  { kn: "ನಿಮ್ಮ ಎಲ್ಲಾ ಜಾಹೀರಾತುಗಳು ತಕ್ಷಣ ಮರೆಯಾಗುತ್ತವೆ; ಅವುಗಳ ಫೋಟೋಗಳು ಮತ್ತು ಖಾಸಗಿ ದಾಖಲೆಗಳು (ಆಧಾರ್/ಲೈಸೆನ್ಸ್ ಚಿತ್ರಗಳು, ಸಂಪರ್ಕ ಮತ್ತು ವಿಳಾಸ) ಅಳಿಸಲಾಗುತ್ತದೆ", en: "All your listings are hidden immediately, and their photos and private details (Aadhaar/licence images, contact and address) are deleted" },
  { kn: "ನಿಮ್ಮ ಮೆಚ್ಚಿನವುಗಳು, ಅಧಿಸೂಚನೆಗಳು, ಆಸಕ್ತಿಗಳು ಮತ್ತು ಫೋನ್ OTP ದಾಖಲೆಗಳು; ಇತರರು ನಿಮ್ಮ ಜಾಹೀರಾತುಗಳನ್ನು ಉಳಿಸಿದ ಮೆಚ್ಚಿನವುಗಳು", en: "Your favourites, notifications, interests and phone OTP records, and favourites other users saved of your listings" },
];

export const KEPT_LIST: Bi[] = [
  { kn: `ಪಾವತಿ ಮತ್ತು ಕಾಂಟ್ಯಾಕ್ಟ್ ಅನ್ಲಾಕ್ ದಾಖಲೆಗಳು (ತೆರಿಗೆ/ಕಾನೂನು ಅಗತ್ಯ): ${RETENTION_PAYMENT_YEARS} ವರ್ಷ`, en: `Payment and contact-unlock records (tax/legal requirement): ${RETENTION_PAYMENT_YEARS} years` },
  { kn: `ಒಪ್ಪಿಗೆ ದಾಖಲೆಗಳು (ಕಾನೂನು ಪುರಾವೆ; ಅಳಿಸಿದ ಬಳಕೆದಾರ ID ಗೆ ಮಾತ್ರ ಲಿಂಕ್, IP ಮತ್ತು ಸಾಧನ ವಿವರ ಸೇರಿ): ಅಳಿಸಿದ ನಂತರ ${RETENTION_CONSENT_YEARS} ವರ್ಷ`, en: `Consent records (legal audit trail, linked only to the deleted user ID, including IP and device details): ${RETENTION_CONSENT_YEARS} years after deletion` },
  { kn: `ಆಡಿಟ್, ಲಾಗಿನ್ ಮತ್ತು ಮಾಡರೇಶನ್/ರಿಪೋರ್ಟ್ ದಾಖಲೆಗಳು: ${RETENTION_AUDIT_YEARS} ವರ್ಷ`, en: `Audit, login and moderation/report logs: ${RETENTION_AUDIT_YEARS} years` },
  { kn: "ಚಾಟ್ ಸಂದೇಶಗಳು ಮತ್ತು ವಿಮರ್ಶೆಗಳು ಉಳಿಯುತ್ತವೆ; ಲೇಖಕರ ಹೆಸರು \"Deleted user\" ಎಂದು ತೋರಿಸಲಾಗುತ್ತದೆ", en: "Chat messages and reviews remain, with the author shown as \"Deleted user\"" },
];

export const DELETE_TIMING: Bi = {
  kn: "ಖಾತೆ ಅಳಿಸುವಿಕೆ ತಕ್ಷಣ ನಡೆಯುತ್ತದೆ. ಇದನ್ನು ಹಿಂತಿರುಗಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
  en: "Deletion happens immediately and cannot be undone.",
};

export const REAUTH_NOTE: Bi = {
  kn: "ಸುರಕ್ಷತೆಗಾಗಿ ನಾವು ನಿಮ್ಮ ಗುರುತನ್ನು ಮತ್ತೆ ಪರಿಶೀಲಿಸುತ್ತೇವೆ: ಪಾಸ್‌ವರ್ಡ್ ಇದ್ದರೆ ಪಾಸ್‌ವರ್ಡ್, ಇಲ್ಲದಿದ್ದರೆ ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಬರುವ OTP.",
  en: "For safety we ask you to confirm it is you again: your password, or an OTP sent to your phone if you have no password (for example Google sign-in).",
};

export const ADMIN_NOTICE: Bi = {
  kn: "ಅಡ್ಮಿನ್ ಖಾತೆಗಳನ್ನು ಇಲ್ಲಿಂದ ಅಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಬೆಂಬಲವನ್ನು ಸಂಪರ್ಕಿಸಿ.",
  en: "Admin accounts cannot be deleted here. Please contact support.",
};

/** Bilingual messages for the backend error codes of POST /api/users/me/delete. */
export const DELETE_ERRORS: Record<string, Bi> = {
  ADMIN_ACCOUNT_CANNOT_DELETE: ADMIN_NOTICE,
  CONFIRMATION_REQUIRED: { kn: "ದೃಢೀಕರಿಸಲು DELETE ಎಂದು ಟೈಪ್ ಮಾಡಿ", en: "Type DELETE to confirm" },
  REAUTH_REQUIRED: { kn: "ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ OTP ನೀಡಿ", en: "Enter your password or OTP" },
  REAUTH_UNAVAILABLE: { kn: "ನಿಮ್ಮ ಖಾತೆಗೆ ಫೋನ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಇಲ್ಲ. ಫೋನ್ ಸೇರಿಸಿ ಅಥವಾ ಬೆಂಬಲಕ್ಕೆ ಇಮೇಲ್ ಮಾಡಿ", en: "Your account has no phone or password. Add a phone number or email support" },
  INVALID_PASSWORD: { kn: "ಪಾಸ್‌ವರ್ಡ್ ತಪ್ಪಾಗಿದೆ", en: "Incorrect password" },
  INVALID_OTP: { kn: "OTP ತಪ್ಪಾಗಿದೆ ಅಥವಾ ಅವಧಿ ಮುಗಿದಿದೆ", en: "Invalid or expired OTP" },
};
