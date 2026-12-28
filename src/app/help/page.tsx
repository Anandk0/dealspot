"use client";
import { Phone, Mail, MessageCircle } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useUnlockPayments } from "@/lib/useUnlockPayments";

const SUPPORT_PHONE = "+91 87227 27151";
const SUPPORT_PHONE_DIAL = "+918722727151";
const SUPPORT_EMAIL = "dealspotconnect.official@gmail.com";
const UNLOCK_PRICE_PAISE = Number(process.env.NEXT_PUBLIC_UNLOCK_PRICE_PAISE) || 0;
const UNLOCK_PRICE_DISPLAY = UNLOCK_PRICE_PAISE > 0 ? `₹${UNLOCK_PRICE_PAISE / 100}` : "—";

const buildFaq = (paymentsEnabled: boolean) => [
  { q: "ಲಿಸ್ಟಿಂಗ್ ಹೇಗೆ ಹಾಕುವುದು?", a: "ಹೋಮ್ ಪೇಜ್‌ನಲ್ಲಿ '+' ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ, ವಿಭಾಗ ಆಯ್ಕೆಮಾಡಿ, ವಿವರ ನಮೂದಿಸಿ." },
  { q: "ಕಾಂಟ್ಯಾಕ್ಟ್ ಅನ್‌ಲಾಕ್ ಹೇಗೆ?", a: paymentsEnabled ? `ಜಾಹೀರಾತಿನಲ್ಲಿ 'ಕಾಂಟ್ಯಾಕ್ಟ್ ನೋಡಿ' ಕ್ಲಿಕ್ ಮಾಡಿ, ${UNLOCK_PRICE_DISPLAY} ಪಾವತಿಸಿ.` : "ಜಾಹೀರಾತಿನಲ್ಲಿ 'ಉಚಿತವಾಗಿ ಅನ್ಲಾಕ್ ಮಾಡಿ' ಕ್ಲಿಕ್ ಮಾಡಿ. ಅನ್ಲಾಕ್ ಉಚಿತ." },
  { q: "ಜಾಹೀರಾತು ಉಚಿತವೇ?", a: paymentsEnabled ? "ಮೊದಲ 3 ಜಾಹೀರಾತು ಉಚಿತ. ನಂತರ ಶುಲ್ಕ ಅನ್ವಯಿಸಬಹುದು." : "ಮೊದಲ 3 ಜಾಹೀರಾತು ಉಚಿತ." },
  { q: "ಲಿಸ್ಟಿಂಗ್ ಎಷ್ಟು ದಿನ ಇರುತ್ತದೆ?", a: "ಪ್ರತಿ ಲಿಸ್ಟಿಂಗ್ 30 ದಿನ ಸಕ್ರಿಯವಾಗಿರುತ್ತದೆ." },
];

export default function HelpPage() {
  const { enabled: paymentsEnabled } = useUnlockPayments();
  const faqItems = buildFaq(paymentsEnabled);
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto px-4 py-5 sm:p-6 pb-28 lg:pb-8">
        <h1 className="text-xl font-semibold text-foreground mb-4 sm:mb-6">ಸಹಾಯ (Help & Support)</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* FAQ */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
              <h3 className="font-medium text-base mb-4 text-foreground">ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು (FAQ)</h3>
              <div className="space-y-4">
                {faqItems.map((item, i) => (
                  <div key={i} className="border-b border-border pb-4 last:border-0 last:pb-0">
                    <p className="font-medium text-foreground">{item.q}</p>
                    <p className="text-sm text-muted-foreground mt-1">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
              <h3 className="font-medium text-base mb-4 text-foreground">ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ</h3>
              <div className="space-y-3">
                <a href={`tel:${SUPPORT_PHONE_DIAL}`} className="flex items-center gap-3 w-full text-left p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Phone size={16} strokeWidth={1.5} className="text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{SUPPORT_PHONE}</p>
                    <p className="text-xs text-muted-foreground">ಕರೆ ಮಾಡಿ</p>
                  </div>
                </a>
                <a href={`mailto:${SUPPORT_EMAIL}`} className="flex items-center gap-3 w-full text-left p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Mail size={16} strokeWidth={1.5} className="text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{SUPPORT_EMAIL}</p>
                    <p className="text-xs text-muted-foreground">ಇಮೇಲ್</p>
                  </div>
                </a>
                <WhatsAppButton
                  trigger={
                    <button type="button" className="flex items-center gap-3 w-full text-left p-3 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                        <MessageCircle size={16} strokeWidth={1.5} className="text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">WhatsApp ಸಹಾಯ</p>
                        <p className="text-xs text-muted-foreground">ಚಾಟ್</p>
                      </div>
                    </button>
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
