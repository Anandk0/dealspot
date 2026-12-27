// Source: "DealSpot Connect Platform Policy Pack (English & Kannada)" (11 pages).
// Text is stored once here and rendered by the consent block and the /terms, /privacy, /disclaimer pages.
// Kannada was transcribed from the rendered PDF pages and checked page by page against the images.
export const LEGAL_VERSION = "2026-12-27-v1";
export const SUPPORT_EMAIL = "dealspotconnect.official@gmail.com";

export type Bi = { kn: string; en: string };
export type LegalBlock = { p: Bi } | { h: Bi } | { ul: Bi[] };
export type LegalSection = { heading: Bi; blocks: LegalBlock[] };
export type LegalDoc = { title: Bi; intro?: Bi; sections: LegalSection[] };
export type LegalDocKey = "terms" | "privacy" | "disclaimer";

/** Plain-language summary shown above the consent checkboxes. Each item is a sentence taken from the policy pack. */
export const CONSENT_SUMMARY: Bi[] = [
  {
    "kn": "DealSpot Connect ಕೇವಲ ಮಧ್ಯಸ್ಥ ತಂತ್ರಜ್ಞಾನ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಆಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.",
    "en": "DealSpot Connect acts solely as an intermediary technology platform."
  },
  {
    "kn": "ಸರಕುಗಳನ್ನು ತಯಾರಿಸುವುದಿಲ್ಲ, ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ, ಮಾರಾಟ ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ತಲುಪಿಸುವುದಿಲ್ಲ.",
    "en": "Does not manufacture, store, own, sell, or deliver listed goods."
  },
  {
    "kn": "ಯಾವುದೇ ಪಟ್ಟಿ ಮಾಡಿದ ಸೇವೆಗಳನ್ನು ಒದಗಿಸುವುದಿಲ್ಲ.",
    "en": "Does not provide any listed services."
  },
  {
    "kn": "ಬಳಕೆದಾರರ ನಡುವಿನ ವ್ಯವಹಾರಗಳನ್ನು ನಿಯಂತ್ರಿಸುವುದಿಲ್ಲ.",
    "en": "Does not control or become a party to transactions between Users."
  },
  {
    "kn": "ಎಲ್ಲಾ ವ್ಯವಹಾರಗಳು ಬಳಕೆದಾರರ ನಡುವೆ ನೇರವಾಗಿ ಅವರ ಸ್ವಂತ ಅಪಾಯದಲ್ಲಿ ನಡೆಯುತ್ತವೆ. ಅನ್ವಯವಾಗುವ ಕಾನೂನಿಗೆ ಒಳಪಟ್ಟು, ವಿವಾದಗಳು, ನಷ್ಟಗಳು, ಹಾನಿಗಳು, ವಂಚನೆ ಅಥವಾ ಸೇವಾ ವೈಫಲ್ಯಗಳಿಗೆ DealSpot Connect ಜವಾಬ್ದಾರರಾಗಿರುವುದಿಲ್ಲ.",
    "en": "All transactions take place directly between Users at their own risk. DealSpot Connect is not responsible for disputes, losses, damages, fraud, or service failures arising from User-to-User dealings, subject to applicable law."
  },
  {
    "kn": "ಪಾವತಿಸುವ ಅಥವಾ ಭೇಟಿಯಾಗುವ ಮೊದಲು ಬಳಕೆದಾರರು ಗುರುತು, ಮಾಲೀಕತ್ವ, ಸ್ಥಿತಿ ಮತ್ತು ನಿಯಮಗಳನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಬೇಕು.",
    "en": "Users should independently verify identity, ownership, condition, and terms before paying or meeting."
  },
  {
    "kn": "ನಿಮ್ಮ UPI PIN, OTP, ಕಾರ್ಡ್ PIN ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಯಾರೊಂದಿಗೂ ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
    "en": "Never share your UPI PIN, OTP, card PIN, or password with another User or with anyone claiming to be support."
  }
];

export const LEGAL_DOCS: Record<LegalDocKey, LegalDoc> = {
  "terms": {
    "title": {
      "kn": "ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು",
      "en": "Terms & Conditions"
    },
    "sections": [
      {
        "heading": {
          "kn": "1. ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ನ ಸ್ವರೂಪ",
          "en": "1. Nature of the Platform"
        },
        "blocks": [
          {
            "p": {
              "kn": "DealSpot Connect ಆಸ್ತಿಗಳು, ವಾಹನಗಳು, ಕೃಷಿ-ಸಂಬಂಧಿತ ಸರಕುಗಳು ಅಥವಾ ಸೇವೆಗಳು, ಸಾಕುಪ್ರಾಣಿಗಳು ಮತ್ತು ಸ್ಥಳೀಯ ಸೇವೆಗಳಂತಹ ವರ್ಗಗಳಲ್ಲಿ ಖರೀದಿದಾರರು, ಮಾರಾಟಗಾರರು ಮತ್ತು ಸೇವಾ ಪೂರೈಕೆದಾರರನ್ನು ಸಂಪರ್ಕಿಸಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಸ್ಥಳೀಯ ಮಾರ್ಕೆಟ್‌ಪ್ಲೇಸ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಆಗಿದೆ. DealSpot Connect ಕೇವಲ ಮಧ್ಯಸ್ಥ ತಂತ್ರಜ್ಞಾನ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಆಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ ಮತ್ತು:",
              "en": "DealSpot Connect is a local marketplace platform designed to connect buyers, sellers, and service providers across categories such as properties, vehicles, agriculture-related goods or services, pets, and local services. DealSpot Connect acts solely as an intermediary technology platform and:"
            }
          },
          {
            "ul": [
              {
                "kn": "ಸರಕುಗಳನ್ನು ತಯಾರಿಸುವುದಿಲ್ಲ, ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ, ಮಾರಾಟ ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ತಲುಪಿಸುವುದಿಲ್ಲ.",
                "en": "Does not manufacture, store, own, sell, or deliver listed goods."
              },
              {
                "kn": "ಯಾವುದೇ ಪಟ್ಟಿ ಮಾಡಿದ ಸೇವೆಗಳನ್ನು ಒದಗಿಸುವುದಿಲ್ಲ.",
                "en": "Does not provide any listed services."
              },
              {
                "kn": "ಗುಣಮಟ್ಟ, ಸುರಕ್ಷತೆ, ಕಾನೂನುಬದ್ಧತೆ, ಲಭ್ಯತೆ ಅಥವಾ ದೃಢೀಕರಣವನ್ನು ಖಾತರಿಪಡಿಸುವುದಿಲ್ಲ.",
                "en": "Does not guarantee the quality, safety, legality, availability, or authenticity of listings."
              },
              {
                "kn": "ಬಳಕೆದಾರರ ನಡುವಿನ ವ್ಯವಹಾರಗಳನ್ನು ನಿಯಂತ್ರಿಸುವುದಿಲ್ಲ.",
                "en": "Does not control or become a party to transactions between Users."
              }
            ]
          },
          {
            "p": {
              "kn": "ಎಲ್ಲಾ ವ್ಯವಹಾರಗಳು ಬಳಕೆದಾರರ ನಡುವೆ ನೇರವಾಗಿ ಅವರ ಸ್ವಂತ ಅಪಾಯದಲ್ಲಿ ನಡೆಯುತ್ತವೆ. ಅನ್ವಯವಾಗುವ ಕಾನೂನಿಗೆ ಒಳಪಟ್ಟು, ವಿವಾದಗಳು, ನಷ್ಟಗಳು, ಹಾನಿಗಳು, ವಂಚನೆ ಅಥವಾ ಸೇವಾ ವೈಫಲ್ಯಗಳಿಗೆ DealSpot Connect ಜವಾಬ್ದಾರರಾಗಿರುವುದಿಲ್ಲ.",
              "en": "All transactions take place directly between Users at their own risk. DealSpot Connect is not responsible for disputes, losses, damages, fraud, or service failures arising from User-to-User dealings, subject to applicable law."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "2. ಅರ್ಹತೆ ಮತ್ತು ಬಳಕೆದಾರರ ಜವಾಬ್ದಾರಿಗಳು",
          "en": "2. Eligibility and User Responsibilities"
        },
        "blocks": [
          {
            "p": {
              "kn": "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಅನ್ನು ಬಳಸಲು ನೀವು ಅನ್ವಯವಾಗುವ ಭಾರತೀಯ ಕಾನೂನಿನ ಅಡಿಯಲ್ಲಿ ಕಾನೂನುಬದ್ಧ ಒಪ್ಪಂದಕ್ಕೆ ಒಳಪಡಲು ಸಮರ್ಥರಾಗಿರಬೇಕು. ನೀವು 18 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ವಯಸ್ಸಿನವರಾಗಿದ್ದರೆ, ಕಾನೂನಿನಿಂದ ಅನುಮತಿಸಲ್ಪಟ್ಟಲ್ಲಿ ಪೋಷಕರು ಅಥವಾ ಕಾನೂನುಬದ್ಧ ಪಾಲಕರ ಒಪ್ಪಿಗೆಯೊಂದಿಗೆ ಮಾತ್ರ ಬಳಸಬಹುದು. ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಬಳಸುವ ಮೂಲಕ, ನೀವು ಒಪ್ಪಿಗೆ ನೀಡುತ್ತೀರಿ:",
              "en": "You must be legally capable of entering into a binding contract under applicable Indian law to use the Platform. If you are under 18, you may use the Platform only with the involvement and consent of a parent or lawful guardian, where permitted by law. By using the Platform, you agree that:"
            }
          },
          {
            "ul": [
              {
                "kn": "ನೀವು ನಿಖರ, ಪ್ರಸ್ತುತ ಮತ್ತು ಸತ್ಯವಾದ ಖಾತೆ ಮತ್ತು ಪಟ್ಟಿ ಮಾಹಿತಿಯನ್ನು ಒದಗಿಸುತ್ತೀರಿ.",
                "en": "You will provide accurate, current, and truthful account and listing information."
              },
              {
                "kn": "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತು OTP ಗಳ ಗೌಪ್ಯತೆಯನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳುತ್ತೀರಿ.",
                "en": "You will keep your password and one-time passwords (OTPs) confidential and notify us immediately of any suspected compromise."
              },
              {
                "kn": "ವಸ್ತು ಅಥವಾ ಸೇವೆ ಮಾರಾಟವಾದಾಗ ಅಥವಾ ಲಭ್ಯವಿಲ್ಲದಿದ್ದಾಗ ಪಟ್ಟಿಯನ್ನು ತಕ್ಷಣವೇ ನವೀಕರಿಸುತ್ತೀರಿ ಅಥವಾ ತೆಗೆದುಹಾಕುತ್ತೀರಿ.",
                "en": "You will promptly update, deactivate, or remove listings when an item or service is sold or unavailable."
              },
              {
                "kn": "ನಿಮ್ಮ ಪಟ್ಟಿಗಳು ಮತ್ತು ವ್ಯವಹಾರಗಳಿಗೆ ಅನ್ವಯವಾಗುವ ಎಲ್ಲಾ ಕಾನೂನುಗಳು, ಪರವಾನಗಿಗಳು ಮತ್ತು ನಿಯಮಾವಳಿಗಳನ್ನು ಅನುಸರಿಸುತ್ತೀರಿ.",
                "en": "You will comply with all applicable laws, licences, registrations, taxes, and safety requirements for your listings and transactions."
              },
              {
                "kn": "ನಿಮ್ಮ ಪಟ್ಟಿಗಳು, ಸಂವಹನ, ಪರಿಶೀಲನೆ ಮತ್ತು ವ್ಯವಹಾರಗಳಿಗೆ ನೀವೇ ಸಂಪೂರ್ಣ ಜವಾಬ್ದಾರರಾಗಿರುತ್ತೀರಿ.",
                "en": "You are solely responsible for your listings, communications, negotiations, verification, and transactions."
              }
            ]
          }
        ]
      },
      {
        "heading": {
          "kn": "3. ನಿಷೇಧಿತ ಚಟುವಟಿಕೆಗಳು ಮತ್ತು ನಿರ್ಬಂಧಿತ ವಸ್ತುಗಳು",
          "en": "3. Prohibited Activities and Restricted Items"
        },
        "blocks": [
          {
            "p": {
              "kn": "ನೀವು ಈ ಕೆಳಗಿನವುಗಳನ್ನು ಮಾಡುವುದಿಲ್ಲ ಎಂದು ಒಪ್ಪಿಗೆ ನೀಡುತ್ತೀರಿ:",
              "en": "You agree that you will not:"
            }
          },
          {
            "ul": [
              {
                "kn": "ಸುಳ್ಳು, ದಾರಿತಪ್ಪಿಸುವ, ನಕಲಿ, ಅಕ್ರಮ, ಕದ್ದ, ಅಪಾಯಕಾರಿ ಅಥವಾ ನಿಷೇಧಿತ ಸರಕುಗಳು ಅಥವಾ ಸೇವೆಗಳನ್ನು ಪೋಸ್ಟ್ ಮಾಡುವುದು.",
                "en": "Post false, misleading, duplicate, illegal, stolen, counterfeit, dangerous, or prohibited goods or services."
              },
              {
                "kn": "ವಂಚನೆ, ಹಗರಣ, ಕಿರುಕುಳ, ಬೆದರಿಕೆ, ತಾರತಮ್ಯ, ಸ್ಪ್ಯಾಮ್ ಅಥವಾ ದುರ್ವ್ಯವಹಾರದಲ್ಲಿ ತೊಡಗುವುದು.",
                "en": "Engage in fraud, scams, harassment, threats, discrimination, spam, or abusive behaviour."
              },
              {
                "kn": "ಇನ್ನೊಬ್ಬ ವ್ಯಕ್ತಿ ಅಥವಾ ವ್ಯವಹಾರದ ಸೋಗು ಹಾಕುವುದು ಅಥವಾ ರೇಟಿಂಗ್‌ಗಳನ್ನು ತಿರುಚುವುದು.",
                "en": "Impersonate another person or business, or manipulate ratings or search results."
              },
              {
                "kn": "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಕಾರ್ಯಕ್ಷಮತೆಗೆ ಅಡ್ಡಿಪಡಿಸುವುದು, ಅನಧಿಕೃತ ಪ್ರವೇಶ, ಡೇಟಾ ಸ್ಕ್ರ್ಯಾಪಿಂಗ್ ಅಥವಾ ರಿವರ್ಸ್ ಎಂಜಿನಿಯರಿಂಗ್ ಪ್ರಯತ್ನಿಸುವುದು.",
                "en": "Interfere with the Platform’s operation, attempt unauthorised access, scrape data, or reverse engineer the Platform."
              }
            ]
          },
          {
            "p": {
              "kn": "ನಾವು ದೂರುಗಳನ್ನು ತನಿಖೆ ಮಾಡಬಹುದು ಮತ್ತು ವಿಷಯವನ್ನು ತೆಗೆದುಹಾಕಬಹುದು, ಖಾತೆಗಳನ್ನು ಅಮಾನತುಗೊಳಿಸಬಹುದು ಅಥವಾ ರದ್ದುಗೊಳಿಸಬಹುದು, ಅಥವಾ ಸಮರ್ಥ ಅಧಿಕಾರಿಗಳಿಗೆ ವರದಿ ಮಾಡಬಹುದು.",
              "en": "We may investigate reports and remove content, restrict features, suspend or terminate accounts, or report unlawful activity to competent authorities."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "4. ಬೌದ್ಧಿಕ ಆಸ್ತಿ",
          "en": "4. Intellectual Property"
        },
        "blocks": [
          {
            "p": {
              "kn": "DealSpot Connect ಹೆಸರು, ಬ್ರ್ಯಾಂಡಿಂಗ್, ಸಾಫ್ಟ್‌ವೇರ್, ವಿನ್ಯಾಸ, ಪಠ್ಯ ಮತ್ತು ಗ್ರಾಫಿಕ್ಸ್‌ಗೆ ಸಂಬಂಧಿಸಿದ ಎಲ್ಲಾ ಬೌದ್ಧಿಕ ಆಸ್ತಿ ಹಕ್ಕುಗಳು DealSpot Connect ನೊಂದಿಗೆ ಉಳಿಯುತ್ತವೆ. ಅನಧಿಕೃತ ಪ್ರತಿ, ಮಾರ್ಪಾಡು ಅಥವಾ ಮರುವಿತರಣೆ ನಿಷೇಧಿಸಲಾಗಿದೆ. ನೀವು ಅಪ್‌ಲೋಡ್ ಮಾಡುವ ವಿಷಯದ ಮಾಲೀಕತ್ವವನ್ನು ನೀವು ಉಳಿಸಿಕೊಳ್ಳುತ್ತೀರಿ ಮತ್ತು ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ನಿರ್ವಹಣೆಗಾಗಿ ಅದನ್ನು ಪ್ರದರ್ಶಿಸಲು ನಮಗೆ ಪರವಾನಗಿ ನೀಡುತ್ತೀರಿ.",
              "en": "All intellectual property rights related to the DealSpot Connect name, branding, software, design, text, and graphics belong to DealSpot Connect. Unauthorised copying, modification, scraping, or redistribution is prohibited. You retain ownership of content you lawfully upload, and grant DealSpot Connect a non-exclusive, worldwide, royalty-free licence to host, display, and distribute it solely to operate and improve the Platform."
            }
          },
          {
            "p": {
              "kn": "ಬೌದ್ಧಿಕ ಆಸ್ತಿ ಉಲ್ಲಂಘನೆಯನ್ನು ವರದಿ ಮಾಡಲು, ಪಟ್ಟಿ ವಿವರಗಳು ಮತ್ತು ಪುರಾವೆಯೊಂದಿಗೆ dealspotconnect.official@gmail.com ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.",
              "en": "To report an intellectual property infringement, contact dealspotconnect.official@gmail.com with the listing details and proof of authority."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "5. ಶುಲ್ಕಗಳು, ಪಾವತಿಗಳು ಮತ್ತು ತೃತೀಯ-ಪಕ್ಷ ಶುಲ್ಕಗಳು",
          "en": "5. Fees, Payments and Third-Party Charges"
        },
        "blocks": [
          {
            "p": {
              "kn": "ಕೆಲವು ವೈಶಿಷ್ಟ್ಯಗಳು ಉಚಿತವಾಗಿರಬಹುದು ಮತ್ತು ವಿಶೇಷ ಪಟ್ಟಿಗಳು, ಚಂದಾದಾರಿಕೆಗಳು ಅಥವಾ ಪ್ರಚಾರಗಳಂತಹ ಇತರ ವೈಶಿಷ್ಟ್ಯಗಳಿಗೆ ಪಾವತಿ ಅಗತ್ಯವಿರಬಹುದು. ಎಲ್ಲಾ ಶುಲ್ಕಗಳನ್ನು ಖರೀದಿಯ ಮೊದಲು ಸ್ಪಷ್ಟವಾಗಿ ಬಹಿರಂಗಪಡಿಸಲಾಗುತ್ತದೆ. ಸರಕು ಅಥವಾ ಸೇವೆಗಳಿಗೆ ಪಾವತಿಗಳನ್ನು ನೇರವಾಗಿ ಬಳಕೆದಾರರ ನಡುವೆ ಮಾಡಲಾಗುತ್ತದೆ. DealSpot Connect ವಹಿವಾಟಿನ ಹಣವನ್ನು ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುವುದಿಲ್ಲ ಮತ್ತು ನೆಟ್‌ವರ್ಕ್, ರೋಮಿಂಗ್ ಅಥವಾ ತೃತೀಯ-ಪಕ್ಷ ಪಾವತಿ ಶುಲ್ಕಗಳಿಗೆ ಜವಾಬ್ದಾರರಲ್ಲ.",
              "en": "Some Platform features may be free while others—such as featured listings, subscriptions, or promotions—may require payment. All applicable fees and terms are disclosed before purchase. Unless expressly stated for a specific feature, payments for goods or services are made directly between Users. DealSpot Connect does not hold transaction funds and is not responsible for network charges, roaming fees, or third-party payment provider charges."
            }
          },
          {
            "p": {
              "kn": "ನಿಮ್ಮ UPI PIN, OTP, ಕಾರ್ಡ್ PIN ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಯಾರೊಂದಿಗೂ ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
              "en": "Never share your UPI PIN, OTP, card PIN, or password with another User or with anyone claiming to be support."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "6. ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಲಭ್ಯತೆ",
          "en": "6. Platform Availability"
        },
        "blocks": [
          {
            "p": {
              "kn": "ನಾವು ವಿಶ್ವಾಸಾರ್ಹ ಸೇವೆ ನಿರ್ವಹಿಸಲು ಶ್ರಮಿಸುತ್ತೇವೆ ಆದರೆ ನಿರಂತರ ಅಥವಾ ದೋಷ-ಮುಕ್ತ ಕಾರ್ಯಾಚರಣೆಯನ್ನು ಖಾತರಿಪಡಿಸುವುದಿಲ್ಲ. ನಿರ್ವಹಣೆ, ಭದ್ರತೆ ಅಥವಾ ಕಾರ್ಯಾಚರಣೆಯ ಕಾರಣಗಳಿಗಾಗಿ ವೈಶಿಷ್ಟ್ಯಗಳು ಯಾವಾಗ ಬೇಕಾದರೂ ಬದಲಾಗಬಹುದು ಅಥವಾ ನಿಲ್ಲಿಸಬಹುದು.",
              "en": "We strive to maintain a reliable service but do not guarantee uninterrupted or error-free operation. Platform features may be updated, suspended, or discontinued at any time for maintenance, security, legal, or operational reasons."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "7. ಹೊಣೆಗಾರಿಕೆಯ ಮಿತಿ",
          "en": "7. Limitation of Liability"
        },
        "blocks": [
          {
            "p": {
              "kn": "ಕಾನೂನಿನಿಂದ ಅನುಮತಿಸಲಾದ ಗರಿಷ್ಠ ಮಟ್ಟಕ್ಕೆ, ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಅನ್ನು “ಲಭ್ಯವಿರುವಂತೆ” ಒದಗಿಸಲಾಗುತ್ತದೆ ಮತ್ತು DealSpot Connect ಇವುಗಳಿಗೆ ಹೊಣೆಗಾರರಾಗಿರುವುದಿಲ್ಲ:",
              "en": "To the maximum extent permitted by applicable law, the Platform is provided on an “as available” basis and DealSpot Connect shall not be liable for:"
            }
          },
          {
            "ul": [
              {
                "kn": "ಪರೋಕ್ಷ ಅಥವಾ ಪರಿಣಾಮಕಾರಿ ನಷ್ಟಗಳು.",
                "en": "Indirect, incidental, or consequential losses."
              },
              {
                "kn": "ಲಾಭ, ಡೇಟಾ ಅಥವಾ ವ್ಯವಹಾರ ಅವಕಾಶಗಳ ನಷ್ಟ.",
                "en": "Loss of profits, data, or business opportunities."
              },
              {
                "kn": "ಬಳಕೆದಾರರ ನಡುವಿನ ವಿವಾದಗಳು, ವಂಚನೆ ಅಥವಾ ಹಾನಿಗಳು.",
                "en": "Disputes, fraud, or damages arising from User-to-User transactions."
              },
              {
                "kn": "ಅನಧಿಕೃತ ಪ್ರವೇಶ, ಮೂರನೇ ವ್ಯಕ್ತಿಯ ವಿಷಯ ಅಥವಾ ಸೇವಾ ಅಡಚಣೆಗಳು.",
                "en": "Unauthorised access, third-party content, or service interruptions."
              }
            ]
          },
          {
            "p": {
              "kn": "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ನ ನಿಮ್ಮ ಬಳಕೆ ನಿಮ್ಮ ಸ್ವಂತ ಅಪಾಯದಲ್ಲಿದೆ. ಭಾರತೀಯ ಕಾನೂನಿನ ಅಡಿಯಲ್ಲಿ ಮಿತಿಗೊಳಿಸಲಾಗದ ಯಾವುದೇ ಶಾಸನಬದ್ಧ ಹೊಣೆಗಾರಿಕೆಯನ್ನು ಇದು ಹೊರಗಿಡುವುದಿಲ್ಲ.",
              "en": "Your use of the Platform is at your own risk. Nothing in these Terms excludes any statutory liability that cannot lawfully be limited under Indian law."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "8. ಪರಿಹಾರ (Indemnity)",
          "en": "8. Indemnity"
        },
        "blocks": [
          {
            "p": {
              "kn": "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ನ ನಿಮ್ಮ ಬಳಕೆ, ಈ ನಿಯಮಗಳ ಉಲ್ಲಂಘನೆ ಅಥವಾ ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಹಕ್ಕುಗಳ ಉಲ್ಲಂಘನೆಯಿಂದ ಉಂಟಾಗುವ ಯಾವುದೇ ಸಮಂಜಸ ಹಕ್ಕುಗಳು, ಹಾನಿಗಳು ಅಥವಾ ವೆಚ್ಚಗಳಿಂದ DealSpot Connect ಗೆ ಪರಿಹಾರ ನೀಡಲು ನೀವು ಒಪ್ಪಿಗೆ ನೀಡುತ್ತೀರಿ.",
              "en": "You agree to indemnify and hold DealSpot Connect harmless from reasonable claims, losses, damages, or costs arising from your use of the Platform, violation of these Terms, unlawful conduct, or infringement of third-party rights."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "9. ಮುಕ್ತಾಯ",
          "en": "9. Termination"
        },
        "blocks": [
          {
            "p": {
              "kn": "ನೀವು ಯಾವಾಗ ಬೇಕಾದರೂ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಬಳಸುವುದನ್ನು ನಿಲ್ಲಿಸಬಹುದು ಮತ್ತು dealspotconnect.official@gmail.com ಅನ್ನು ಸಂಪರ್ಕಿಸಿ ಖಾತೆ ಅಳಿಸುವಿಕೆಗೆ ವಿನಂತಿಸಬಹುದು. ನಿಯಮಗಳನ್ನು ಉಲ್ಲಂಘಿಸಿದರೆ ಅಥವಾ ದುರ್ಬಳಕೆ ಶಂಕಿಸಿದರೆ, ನಾವು ಸೂಚನೆ ನೀಡದೆ ಪ್ರವೇಶವನ್ನು ಅಮಾನತುಗೊಳಿಸಬಹುದು ಅಥವಾ ಮುಕ್ತಾಯಗೊಳಿಸಬಹುದು.",
              "en": "You may stop using the Platform and request account deletion at any time by contacting dealspotconnect.official@gmail.com. We may suspend or terminate your access without prior notice if you breach these Terms or if misuse or fraud is suspected."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "10. ಆಡಳಿತ ಕಾನೂನು",
          "en": "10. Governing Law"
        },
        "blocks": [
          {
            "p": {
              "kn": "ಈ ನಿಯಮಗಳು ಭಾರತದ ಕಾನೂನುಗಳಿಂದ ನಿಯಂತ್ರಿಸಲ್ಪಡುತ್ತವೆ. ಯಾವುದೇ ವಿವಾದಗಳು ಭಾರತದ ಸಕ್ಷಮ ನ್ಯಾಯಾಲಯಗಳ ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿಗೆ ಒಳಪಡುತ್ತವೆ.",
              "en": "These Terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of competent courts in India, without affecting mandatory consumer rights under applicable law."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "11. ನಿಯಮಗಳಲ್ಲಿ ಬದಲಾವಣೆಗಳು",
          "en": "11. Changes to These Terms"
        },
        "blocks": [
          {
            "p": {
              "kn": "ನಾವು ಈ ನಿಯಮಗಳನ್ನು ಯಾವಾಗ ಬೇಕಾದರೂ ನವೀಕರಿಸಬಹುದು. ನವೀಕರಣದ ನಂತರದ ನಿರಂತರ ಬಳಕೆಯು ಪರಿಷ್ಕೃತ ನಿಯಮಗಳಿಗೆ ನಿಮ್ಮ ಒಪ್ಪಿಗೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
              "en": "We may update these Terms from time to time. Continued use of the Platform after updates are published constitutes acceptance of the revised Terms."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "12. ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
          "en": "12. Contact Us"
        },
        "blocks": [
          {
            "p": {
              "kn": "ಈ ನಿಯಮಗಳ ಕುರಿತು ನಿಮಗೆ ಪ್ರಶ್ನೆಗಳಿದ್ದರೆ, ಸಂಪರ್ಕಿಸಿ: dealspotconnect.official@gmail.com",
              "en": "If you have any questions regarding these Terms, please contact us at: dealspotconnect.official@gmail.com"
            }
          }
        ]
      }
    ],
    "intro": {
      "kn": "ಈ ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು (“ನಿಯಮಗಳು”) DealSpot Connect (“ನಾವು”, “ನಮ್ಮ”, ಅಥವಾ “ನಮಗೆ”) ನಿರ್ವಹಿಸುವ DealSpot Connect ವೆಬ್‌ಸೈಟ್, ಮೊಬೈಲ್ ಅಪ್ಲಿಕೇಶನ್ ಮತ್ತು ಸಂಬಂಧಿತ ಸೇವೆಗಳಿಗೆ (“ಪ್ಲಾಟ್‌ಫಾರ್ಮ್”) ಅನ್ವಯಿಸುತ್ತವೆ. ಅಪ್ಲಿಕೇಶನ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡುವ, ಖಾತೆ ರಚಿಸುವ, ಪ್ರವೇಶಿಸುವ ಅಥವಾ ಬಳಸುವ ಮೂಲಕ, ಈ ನಿಯಮಗಳಿಂದ ಬದ್ಧರಾಗಲು ನೀವು ಒಪ್ಪಿಗೆ ನೀಡುತ್ತೀರಿ. ನೀವು ಒಪ್ಪದಿದ್ದರೆ, ದಯವಿಟ್ಟು ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಬಳಸಬೇಡಿ.",
      "en": "These Terms & Conditions (“Terms”) apply to the DealSpot Connect website, mobile application, and related services (“Platform”) operated by DealSpot Connect (“we”, “us”, or “our”). By downloading, creating an account, accessing, or using the Platform, you agree to be bound by these Terms. If you do not agree, please do not use the Platform."
    }
  },
  "privacy": {
    "title": {
      "kn": "ಗೌಪ್ಯತಾ ನೀತಿ",
      "en": "Privacy Policy"
    },
    "sections": [
      {
        "heading": {
          "kn": "1. ನಾವು ಸಂಗ್ರಹಿಸುವ ಮಾಹಿತಿ",
          "en": "1. Information We Collect"
        },
        "blocks": [
          {
            "h": {
              "kn": "1.1 ನೀವು ಒದಗಿಸುವ ಮಾಹಿತಿ",
              "en": "1.1 Information You Provide"
            }
          },
          {
            "ul": [
              {
                "kn": "ಹೆಸರು, ಫೋನ್ ನಂಬರ್, ಇಮೇಲ್ ವಿಳಾಸ, ಪ್ರೊಫೈಲ್ ಫೋಟೋ ಮತ್ತು ಸ್ಥಳದ ವಿವರಗಳು.",
                "en": "Name, phone number, email address, profile photo, and location details."
              },
              {
                "kn": "ಉತ್ಪನ್ನ/ಸೇವಾ ವಿವರಣೆಗಳು, ಬೆಲೆ, ವರ್ಗ ಮತ್ತು ಚಿತ್ರಗಳು ಅಥವಾ ವೀಡಿಯೊಗಳಂತಹ ಪಟ್ಟಿ ವಿವರಗಳು.",
                "en": "Listing details such as product or service descriptions, prices, categories, and images or videos."
              },
              {
                "kn": "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಮೂಲಕ ಇತರ ಬಳಕೆದಾರರೊಂದಿಗೆ ನಡೆಸುವ ಸಂವಹನ ಮತ್ತು ವಿಚಾರಣೆಗಳು.",
                "en": "Messages, enquiries, and communications sent through the Platform."
              },
              {
                "kn": "ಬೆಂಬಲ ವಿನಂತಿಗಳು ಮತ್ತು ನೀವು ಸ್ವಯಂಪ್ರೇರಿತವಾಗಿ ಒದಗಿಸುವ ಇತರ ಮಾಹಿತಿ.",
                "en": "Support requests, feedback, and any other information you voluntarily provide."
              }
            ]
          },
          {
            "h": {
              "kn": "1.2 ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಂಗ್ರಹಿಸಲಾದ ಮಾಹಿತಿ",
              "en": "1.2 Information Collected Automatically"
            }
          },
          {
            "ul": [
              {
                "kn": "IP ವಿಳಾಸ ಮತ್ತು ಸಾಧನ ಗುರುತಿಸುವಿಕೆಗಳು.",
                "en": "IP address and device identifiers."
              },
              {
                "kn": "ಸಾಧನ ಪ್ರಕಾರ, OS ಆವೃತ್ತಿ ಮತ್ತು ಅಪ್ಲಿಕೇಶನ್ ಆವೃತ್ತಿ.",
                "en": "Device type, operating system version, and app version."
              },
              {
                "kn": "ಭೇಟಿ ನೀಡಿದ ಪುಟಗಳು, ಕಳೆದ ಸಮಯ ಮತ್ತು ಇಂಟರ್ಯಾಕ್ಷನ್‌ಗಳಂತಹ ಬಳಕೆ ಡೇಟಾ.",
                "en": "Usage data such as pages viewed, time spent, clicks, and interactions."
              },
              {
                "kn": "ಕ್ರ್ಯಾಶ್ ಲಾಗ್‌ಗಳು, ಡಯಾಗ್ನೋಸ್ಟಿಕ್ಸ್ ಮತ್ತು ಭದ್ರತಾ ಲಾಗ್‌ಗಳು.",
                "en": "Crash logs, diagnostics, and security event logs."
              }
            ]
          },
          {
            "h": {
              "kn": "1.3 ಸ್ಥಳ ಮಾಹಿತಿ",
              "en": "1.3 Location Information"
            }
          },
          {
            "p": {
              "kn": "ನಿಮ್ಮ ಅನುಮತಿಯೊಂದಿಗೆ, ನಾವು ಅಂದಾಜು ಅಥವಾ ನಿಖರವಾದ ಸ್ಥಳ ಡೇಟಾವನ್ನು ಈ ಉದ್ದೇಶಗಳಿಗಾಗಿ ಸಂಗ್ರಹಿಸಬಹುದು:",
              "en": "With your permission, we may collect approximate or precise location data to:"
            }
          },
          {
            "ul": [
              {
                "kn": "ಸ್ಥಳ-ಆಧಾರಿತ ಮಾರ್ಕೆಟ್‌ಪ್ಲೇಸ್ ಹುಡುಕಾಟ ಮತ್ತು ಸ್ಥಳೀಯ ಪಟ್ಟಿಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಲು.",
                "en": "Enable location-based marketplace discovery and relevant local listings."
              },
              {
                "kn": "ಸಂಬಂಧಿತ ಶಿಫಾರಸುಗಳನ್ನು ಒದಗಿಸಲು.",
                "en": "Provide relevant recommendations."
              },
              {
                "kn": "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಕಾರ್ಯಕ್ಷಮತೆ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹತೆಯನ್ನು ಸುಧಾರಿಸಲು.",
                "en": "Improve Platform performance and reliability."
              }
            ]
          },
          {
            "p": {
              "kn": "ನೀವು ಯಾವಾಗ ಬೇಕಾದರೂ ನಿಮ್ಮ ಸಾಧನದ ಸೆಟ್ಟಿಂಗ್‌ಗಳ ಮೂಲಕ ಸ್ಥಳ ಅನುಮತಿಯನ್ನು ನಿರಾಕರಿಸಬಹುದು ಅಥವಾ ಹಿಂಪಡೆಯಬಹುದು.",
              "en": "You may deny or revoke location permission through your device settings at any time."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "2. ನಾವು ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಹೇಗೆ ಬಳಸುತ್ತೇವೆ",
          "en": "2. How We Use Your Information"
        },
        "blocks": [
          {
            "p": {
              "kn": "ನಾವು ಸಂಗ್ರಹಿಸಿದ ಡೇಟಾವನ್ನು ಈ ಕಾರ್ಯಗಳಿಗೆ ಬಳಸುತ್ತೇವೆ:",
              "en": "We use the collected data to:"
            }
          },
          {
            "ul": [
              {
                "kn": "ಖಾತೆಗಳನ್ನು ಮತ್ತು ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಅನ್ನು ನಿರ್ವಹಿಸಲು ಹಾಗೂ ಸುರಕ್ಷಿತಗೊಳಿಸಲು.",
                "en": "Operate, maintain, and secure user accounts and the Platform."
              },
              {
                "kn": "ಪಟ್ಟಿಗಳನ್ನು ಪ್ರಕಟಿಸಲು ಮತ್ತು ಬಳಕೆದಾರರ ನಡುವೆ ಸಂವಹನ ಸಕ್ರಿಯಗೊಳಿಸಲು.",
                "en": "Publish listings and enable marketplace interactions between Users."
              },
              {
                "kn": "ವೈಶಿಷ್ಟ್ಯಗಳು, ವಿಶ್ವಾಸಾರ್ಹತೆ ಮತ್ತು ಬಳಕೆದಾರರ ಅನುಭವವನ್ನು ಸುಧಾರಿಸಲು.",
                "en": "Improve features, reliability, and user experience."
              },
              {
                "kn": "ಗ್ರಾಹಕ ಬೆಂಬಲ ಒದಗಿಸಲು ಮತ್ತು ದೂರುಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಲು.",
                "en": "Provide customer support and respond to complaints or enquiries."
              },
              {
                "kn": "ವಂಚನೆ, ಸ್ಪ್ಯಾಮ್ ಮತ್ತು ದುರ್ಬಳಕೆ ತಡೆಯಲು ಹಾಗೂ ಕಾನೂನು ಬಾಧ್ಯತೆಗಳನ್ನು ಅನುಸರಿಸಲು.",
                "en": "Prevent fraud, spam, and abuse, and comply with legal obligations."
              },
              {
                "kn": "ಸೇವಾ ನವೀಕರಣಗಳು ಮತ್ತು ಐಚ್ಛಿಕ ಪ್ರಚಾರ ಸಂದೇಶಗಳನ್ನು ಕಳುಹಿಸಲು.",
                "en": "Send service updates and optional promotional communications (where permitted)."
              }
            ]
          }
        ]
      },
      {
        "heading": {
          "kn": "3. ಮಾರ್ಕೆಟ್‌ಪ್ಲೇಸ್ ಪಾತ್ರ ನಿರಾಕರಣೆ",
          "en": "3. Marketplace Role Disclaimer"
        },
        "blocks": [
          {
            "p": {
              "kn": "DealSpot Connect ಕೇವಲ ಖರೀದಿದಾರರು ಮತ್ತು ಮಾರಾಟಗಾರರನ್ನು ಸಂಪರ್ಕಿಸುವ ತಂತ್ರಜ್ಞಾನ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಆಗಿದೆ. ಸಾರ್ವಜನಿಕ ಪಟ್ಟಿ ಅಥವಾ ಪ್ರೊಫೈಲ್‌ನಲ್ಲಿರುವ ಮಾಹಿತಿಯು ಇತರ ಬಳಕೆದಾರರಿಗೆ ಗೋಚರಿಸುತ್ತದೆ. ಬಳಕೆದಾರರು ಸಾರ್ವಜನಿಕ ಪಟ್ಟಿಗಳಲ್ಲಿ ಸೂಕ್ಷ್ಮ ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ಪ್ರಕಟಿಸಬಾರದು. ಎಲ್ಲಾ ವ್ಯವಹಾರಗಳು ಬಳಕೆದಾರರ ನಡುವೆ ನೇರವಾಗಿ ಅವರ ಸ್ವಂತ ಅಪಾಯದಲ್ಲಿ ನಡೆಯುತ್ತವೆ.",
              "en": "DealSpot Connect is solely a technology platform connecting buyers and sellers. Information included in a public listing or profile is visible to other Users. Users should not publish sensitive personal data in public listings. All transactions occur directly between Users at their own risk."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "4. ತೃತೀಯ-ಪಕ್ಷ ಸೇವೆಗಳು",
          "en": "4. Third-Party Services"
        },
        "blocks": [
          {
            "p": {
              "kn": "ನಾವು ಕ್ಲೌಡ್ ಹೋಸ್ಟಿಂಗ್, ಡೇಟಾಬೇಸ್, ದೃಢೀಕರಣ, ವಿಶ್ಲೇಷಣೆ, ಸಂದೇಶ ಕಳುಹಿಸುವಿಕೆ, ನಕ್ಷೆಗಳು ಮತ್ತು ಪಾವತಿಗಳಿಗಾಗಿ ವಿಶ್ವಾಸಾರ್ಹ ತೃತೀಯ-ಪಕ್ಷ ಸೇವೆಗಳನ್ನು ಬಳಸಬಹುದು. ಈ ಪೂರೈಕೆದಾರರು ಸೂಕ್ತ ಸುರಕ್ಷತೆಗಳ ಅಡಿಯಲ್ಲಿ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ನಿರ್ವಹಣೆಗೆ ಅಗತ್ಯವಿರುವ ಸೀಮಿತ ಡೇಟಾವನ್ನು ಮಾತ್ರ ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುತ್ತಾರೆ.",
              "en": "We may use trusted third-party service providers for cloud hosting, databases, authentication, analytics, messaging, maps, and payments. These providers process limited data on our behalf under appropriate safeguards and only as necessary to operate the Platform."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "5. ಕಾನೂನು ಬಹಿರಂಗಪಡಿಸುವಿಕೆಗಳು",
          "en": "5. Legal Disclosures"
        },
        "blocks": [
          {
            "p": {
              "kn": "ಅಗತ್ಯವಿದ್ದರೆ ನಾವು ಮಾಹಿತಿಯನ್ನು ಬಹಿರಂಗಪಡಿಸಬಹುದು:",
              "en": "We may disclose personal information when required to:"
            }
          },
          {
            "ul": [
              {
                "kn": "ಕಾನೂನು ಅಥವಾ ಕಾನೂನು ಪ್ರಕ್ರಿಯೆಯನ್ನು ಅನುಸರಿಸಲು.",
                "en": "Comply with applicable law, regulation, or legal process."
              },
              {
                "kn": "ನಮ್ಮ ಹಕ್ಕುಗಳು, ಆಸ್ತಿ ಅಥವಾ ಬಳಕೆದಾರರ ಸುರಕ್ಷತೆಯನ್ನು ರಕ್ಷಿಸಲು.",
                "en": "Protect our rights, property, or the safety of Users."
              },
              {
                "kn": "ಶಂಕಿತ ವಂಚನೆ, ಭದ್ರತಾ ಸಮಸ್ಯೆಗಳು ಅಥವಾ ನೀತಿ ಉಲ್ಲಂಘನೆಗಳನ್ನು ತನಿಖೆ ಮಾಡಲು.",
                "en": "Investigate suspected fraud, security issues, or policy violations."
              }
            ]
          }
        ]
      },
      {
        "heading": {
          "kn": "6. ಡೇಟಾ ಧಾರಣ",
          "en": "6. Data Retention"
        },
        "blocks": [
          {
            "p": {
              "kn": "ನಿಮ್ಮ ಖಾತೆ ಸಕ್ರಿಯವಾಗಿರುವವರೆಗೆ ಮತ್ತು ಕಾನೂನು ಬಾಧ್ಯತೆಗಳನ್ನು ಅನುಸರಿಸಲು, ವಿವಾದಗಳನ್ನು ಪರಿಹರಿಸಲು ಅಥವಾ ಭದ್ರತೆಯನ್ನು ಕಾಪಾಡಲು ನಂತರ ಸಮಂಜಸ ಅವಧಿಯವರೆಗೆ ನಾವು ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತೇವೆ. ನೀವು ಯಾವಾಗ ಬೇಕಾದರೂ dealspotconnect.official@gmail.com ಅನ್ನು ಸಂಪರ್ಕಿಸಿ ಅಳಿಸುವ ವಿನಂತಿ ಮಾಡಬಹುದು.",
              "en": "We retain personal data for as long as your account remains active and for a reasonable period thereafter to comply with legal obligations, resolve disputes, prevent fraud, and maintain security. You may request deletion of your account and data at any time by contacting dealspotconnect.official@gmail.com."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "7. ನಿಮ್ಮ ಹಕ್ಕುಗಳು",
          "en": "7. Your Rights"
        },
        "blocks": [
          {
            "p": {
              "kn": "ಅನ್ವಯವಾಗುವ ಕಾನೂನಿಗೆ ಒಳಪಟ್ಟು, ನೀವು:",
              "en": "Subject to applicable law, you may:"
            }
          },
          {
            "ul": [
              {
                "kn": "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ಪ್ರವೇಶಿಸಬಹುದು ಅಥವಾ ನವೀಕರಿಸಬಹುದು.",
                "en": "Access, review, or update your personal information."
              },
              {
                "kn": "ನಿಮ್ಮ ಖಾತೆ ಮತ್ತು ಡೇಟಾವನ್ನು ಅಳಿಸಲು ವಿನಂತಿಸಬಹುದು.",
                "en": "Request deletion of your account and personal data."
              },
              {
                "kn": "ಒಪ್ಪಿಗೆಯನ್ನು ಹಿಂಪಡೆಯಬಹುದು ಅಥವಾ ಪ್ರಚಾರ ಸಂದೇಶಗಳಿಂದ ಹೊರಗುಳಿಯಬಹುದು.",
                "en": "Withdraw consent or opt out of promotional communications."
              },
              {
                "kn": "ಮುಂದಿನ ಡೇಟಾ ಸಂಗ್ರಹಣೆಯನ್ನು ನಿಲ್ಲಿಸಲು ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬಹುದು.",
                "en": "Uninstall the application to stop further data collection."
              }
            ]
          },
          {
            "p": {
              "kn": "ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ಚಲಾಯಿಸಲು dealspotconnect.official@gmail.com ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.",
              "en": "To exercise your rights, contact dealspotconnect.official@gmail.com."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "8. ಭದ್ರತೆ",
          "en": "8. Security"
        },
        "blocks": [
          {
            "p": {
              "kn": "ನಿಮ್ಮ ಡೇಟಾವನ್ನು ರಕ್ಷಿಸಲು ನಾವು ಪ್ರವೇಶ ನಿಯಂತ್ರಣಗಳು, ಸಾಗಣೆಯಲ್ಲಿ ಎನ್‌ಕ್ರಿಪ್ಶನ್ ಮತ್ತು ಸುರಕ್ಷಿತ ರುಜುವಾತು ನಿರ್ವಹಣೆ ಸೇರಿದಂತೆ ವಾಣಿಜ್ಯಿಕವಾಗಿ ಸಮಂಜಸ ಭದ್ರತಾ ಕ್ರಮಗಳನ್ನು ಬಳಸುತ್ತೇವೆ. ಆದಾಗ್ಯೂ, ಯಾವುದೇ ವ್ಯವಸ್ಥೆಯು ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತವಲ್ಲ ಮತ್ತು ನಾವು ಸಂಪೂರ್ಣ ರಕ್ಷಣೆಯನ್ನು ಖಾತರಿಪಡಿಸಲಾಗುವುದಿಲ್ಲ.",
              "en": "We implement commercially reasonable technical and organisational safeguards—including access controls, encryption in transit, and secure credential handling—to protect your data. However, no system is completely secure, and we cannot guarantee absolute security."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "9. ಮಕ್ಕಳ ಗೌಪ್ಯತೆ",
          "en": "9. Children’s Privacy"
        },
        "blocks": [
          {
            "p": {
              "kn": "ಕಾನೂನುಬದ್ಧ ಪೋಷಕರ ಒಪ್ಪಿಗೆಯಿಲ್ಲದೆ 18 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳಿಗೆ ಈ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಉದ್ದೇಶಿಸಿಲ್ಲ, ಮತ್ತು 13 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳಿಂದ ನಾವು ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ಡೇಟಾ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ. ಮಗುವು ಅನುಚಿತವಾಗಿ ಡೇಟಾ ಒದಗಿಸಿದೆ ಎಂದು ನೀವು ಭಾವಿಸಿದರೆ, ದಯವಿಟ್ಟು dealspotconnect.official@gmail.com ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.",
              "en": "The Platform is not intended for children under the age of 18 without legally required parental consent, and we do not knowingly collect personal data from children under 13. If you believe a child has provided personal data improperly, please contact dealspotconnect.official@gmail.com."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "10. ಈ ನೀತಿಯಲ್ಲಿ ಬದಲಾವಣೆಗಳು",
          "en": "10. Changes to This Policy"
        },
        "blocks": [
          {
            "p": {
              "kn": "ನಾವು ಈ ಗೌಪ್ಯತಾ ನೀತಿಯನ್ನು ಯಾವಾಗ ಬೇಕಾದರೂ ನವೀಕರಿಸಬಹುದು. ನವೀಕರಣದ ನಂತರದ ನಿರಂತರ ಬಳಕೆಯು ಬದಲಾವಣೆಗಳಿಗೆ ನಿಮ್ಮ ಒಪ್ಪಿಗೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
              "en": "We may update this Privacy Policy from time to time. Continued use of the Platform after updates are posted indicates your acceptance of the revised Policy."
            }
          }
        ]
      },
      {
        "heading": {
          "kn": "11. ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
          "en": "11. Contact Us"
        },
        "blocks": [
          {
            "p": {
              "kn": "ನಿಮಗೆ ಗೌಪ್ಯತಾ ಪ್ರಶ್ನೆಗಳು ಅಥವಾ ವಿನಂತಿಗಳಿದ್ದರೆ, ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ: dealspotconnect.official@gmail.com",
              "en": "If you have any privacy questions or requests, please contact us at: dealspotconnect.official@gmail.com"
            }
          }
        ]
      }
    ],
    "intro": {
      "kn": "ಈ ಗೌಪ್ಯತಾ ನೀತಿಯು DealSpot Connect ವೆಬ್‌ಸೈಟ್, ಮೊಬೈಲ್ ಅಪ್ಲಿಕೇಶನ್ ಮತ್ತು ಸಂಬಂಧಿತ ಸೇವೆಗಳಿಗೆ (“ಪ್ಲಾಟ್‌ಫಾರ್ಮ್”) ಅನ್ವಯಿಸುತ್ತದೆ. DealSpot Connect ಖರೀದಿದಾರರು, ಮಾರಾಟಗಾರರು ಮತ್ತು ಸೇವಾ ಪೂರೈಕೆದಾರರನ್ನು ಸಂಪರ್ಕಿಸುವ ಸ್ಥಳೀಯ ಮಾರ್ಕೆಟ್‌ಪ್ಲೇಸ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಆಗಿದೆ. ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಬಳಸುವ ಮೂಲಕ, ಈ ಗೌಪ್ಯತಾ ನೀತಿಗೆ ಅನುಗುಣವಾಗಿ ಮಾಹಿತಿ ಸಂಗ್ರಹಣೆ ಮತ್ತು ಬಳಕೆಗೆ ನೀವು ಒಪ್ಪಿಗೆ ನೀಡುತ್ತೀರಿ.",
      "en": "This Privacy Policy applies to the DealSpot Connect website, mobile application, and related services (“Platform”). DealSpot Connect is a local marketplace platform connecting buyers, sellers, and service providers. By using the Platform, you consent to the collection and use of information in accordance with this Privacy Policy."
    }
  },
  "disclaimer": {
    "title": {
      "kn": "ಹಕ್ಕುತ್ಯಾಗ",
      "en": "Disclaimer"
    },
    "sections": [
      {
        "heading": {
          "kn": "",
          "en": ""
        },
        "blocks": [
          {
            "ul": [
              {
                "kn": "ಮೂರನೇ ವ್ಯಕ್ತಿಯ ವಿಷಯ: ಪಟ್ಟಿಗಳು, ಛಾಯಾಚಿತ್ರಗಳು, ವಿವರಣೆಗಳು, ಬೆಲೆಗಳು, ವಿಮರ್ಶೆಗಳು ಮತ್ತು ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ಬಳಕೆದಾರರು ಒದಗಿಸುತ್ತಾರೆ. DealSpot Connect ಪ್ರತಿಯೊಂದು ಪಟ್ಟಿಯನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸುವುದಿಲ್ಲ ಮತ್ತು ನಿಖರತೆ, ಕಾನೂನುಬದ್ಧತೆ, ಗುಣಮಟ್ಟ, ಸುರಕ್ಷತೆ ಅಥವಾ ಲಭ್ಯತೆಯನ್ನು ಖಾತರಿಪಡಿಸುವುದಿಲ್ಲ.",
                "en": "Third-Party Content: Listings, photographs, descriptions, prices, reviews, and contact details are supplied by Users. DealSpot Connect does not independently verify every listing and does not guarantee accuracy, legality, quality, safety, or availability."
              },
              {
                "kn": "ಯಾವುದೇ ಅನುಮೋದನೆ ಅಥವಾ ವೃತ್ತಿಪರ ಸಲಹೆ ಇಲ್ಲ: ಪಟ್ಟಿಗಳು, ಹುಡುಕಾಟ ಫಲಿತಾಂಶಗಳು ಅಥವಾ ವಿಶೇಷ ನಿಯೋಜನೆಗಳು DealSpot Connect ನಿಂದ ಅನುಮೋದನೆ ಅಥವಾ ಪ್ರಮಾಣೀಕರಣವಲ್ಲ. ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಕಾನೂನು, ಹಣಕಾಸು, ವೈದ್ಯಕೀಯ, ಆಸ್ತಿ, ಯಾಂತ್ರಿಕ ಅಥವಾ ಇತರ ವೃತ್ತಿಪರ ಸಲಹೆಯನ್ನು ನೀಡುವುದಿಲ್ಲ.",
                "en": "No Endorsement or Professional Advice: Listings, search results, or featured placements do not constitute an endorsement or certification by DealSpot Connect. The Platform does not provide legal, financial, medical, property, mechanical, or other professional advice."
              },
              {
                "kn": "ಬಳಕೆದಾರರ ವ್ಯವಹಾರಗಳು ಮತ್ತು ಸುರಕ್ಷತೆ: ಪಾವತಿಸುವ ಅಥವಾ ಭೇಟಿಯಾಗುವ ಮೊದಲು ಬಳಕೆದಾರರು ಗುರುತು, ಮಾಲೀಕತ್ವ, ಸ್ಥಿತಿ ಮತ್ತು ನಿಯಮಗಳನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಬೇಕು. DealSpot Connect ಬಳಕೆದಾರರ ನಡುವಿನ ವಹಿವಾಟಿನ ಹಣವನ್ನು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ ಅಥವಾ ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುವುದಿಲ್ಲ ಮತ್ತು ಪಾವತಿ ವಿವಾದಗಳು ಅಥವಾ ಹಗರಣಗಳಿಗೆ ಜವಾಬ್ದಾರನಾಗಿರುವುದಿಲ್ಲ.",
                "en": "User-to-User Transactions & Safety: Users should independently verify identity, ownership, condition, and terms before paying or meeting. DealSpot Connect does not collect or hold transaction funds between Users and is not responsible for payment disputes or scams."
              }
            ]
          }
        ]
      }
    ]
  }
};
