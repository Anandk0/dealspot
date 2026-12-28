"use client";
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Phone, Lock, CheckCircle2, User } from "lucide-react";
import LeafLoader, { LeafDots } from "@/components/LeafLoader";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { useUnlockPayments } from "@/lib/useUnlockPayments";
import { toast } from "sonner";

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayResponse) => void;
  prefill?: { contact?: string };
  theme?: { color?: string };
}

interface RazorpayInstance {
  open: () => void;
}

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface Props {
  listingId: number;
  /** Called after a successful unlock so the page can re-fetch the now-revealed details. */
  onUnlocked?: () => void;
}

const UNLOCK_PRICE_PAISE = Number(process.env.NEXT_PUBLIC_UNLOCK_PRICE_PAISE) || 0;
const UNLOCK_PRICE_RUPEES = UNLOCK_PRICE_PAISE > 0 ? UNLOCK_PRICE_PAISE / 100 : null;

export default function ContactUnlockModal({ listingId, onUnlocked }: Props) {
  const { isLoggedIn, user } = useAuth();
  // Paid unlock is off unless the backend says otherwise; while off, every
  // listing is free and no price, payment script or paid dialog is used.
  const { enabled: paymentsEnabled } = useUnlockPayments();
  const [unlocked, setUnlocked] = useState(false);
  const [isFree, setIsFree] = useState(false);
  // For free listings we hold the phone but only reveal it after the user clicks.
  const [freeUnlocked, setFreeUnlocked] = useState(false);
  const [phone, setPhone] = useState<string | null>(null);
  // Full contact block revealed after unlock (name, mobile, whatsapp, address).
  const [contact, setContact] = useState<{ name?: string | null; mobile?: string | null; whatsapp?: string | null; fullAddress?: string | null } | null>(null);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [price, setPrice] = useState<number | null>(UNLOCK_PRICE_RUPEES);

  // Check if already unlocked / free on mount + fetch price if not set from env
  useEffect(() => {
    if (!isLoggedIn) {
      setChecking(false);
      return;
    }
    api.checkUnlock(listingId)
      .then((res) => {
        if (res.free) {
          setIsFree(true);
          setPhone(res.phone || null);
          setContact(res.contact || null);
          // If the user previously clicked "Unlock for Free", it's saved —
          // reveal directly without asking again.
          if (res.recorded) setFreeUnlocked(true);
        } else if (res.unlocked) {
          // Paid listing already unlocked earlier: show it directly.
          setUnlocked(true);
          setPhone(res.phone || null);
          setContact(res.contact || null);
        }
      })
      .catch(() => {})
      .finally(() => setChecking(false));

    // If price not set from env, try fetching from API (paid mode only)
    if (paymentsEnabled && !UNLOCK_PRICE_RUPEES) {
      api.getUnlockPrice()
        .then((res) => setPrice(res.amount / 100))
        .catch(() => {}); // price stays null, UI shows loading
    }
  }, [listingId, isLoggedIn, paymentsEnabled]);

  // Load Razorpay script
  useEffect(() => {
    if (!paymentsEnabled) return;
    if (document.getElementById("razorpay-script")) return;
    const script = document.createElement("script");
    script.id = "razorpay-script";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, [paymentsEnabled]);

  const handleUnlock = async () => {
    if (!isLoggedIn) {
      toast.error("ದಯವಿಟ್ಟು ಮೊದಲು ಲಾಗಿನ್ ಮಾಡಿ (Please login first)");
      return;
    }

    setLoading(true);
    try {
      const order = await api.createUnlockOrder(listingId);

      // Update price from the actual order amount
      setPrice(order.amount / 100);

      const options: RazorpayOptions = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "Deal Spot",
        description: "ಕಾಂಟ್ಯಾಕ್ಟ್ ಅನ್‌ಲಾಕ್ (Contact Unlock)",
        order_id: order.orderId,
        handler: async (response: RazorpayResponse) => {
          try {
            const result = await api.verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            setUnlocked(true);
            setPhone(result.phone);
            // Pull the full contact block (name/whatsapp/address) for the card.
            api.checkUnlock(listingId).then((r) => setContact(r.contact || null)).catch(() => {});
            onUnlocked?.(); // let the page re-fetch so paid fields + exact location appear
            toast.success("ಯಶಸ್ವಿಯಾಗಿ ಅನ್‌ಲಾಕ್ ಆಗಿದೆ!");
          } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Payment verification failed";
            toast.error(msg);
          }
        },
        prefill: { contact: user?.phone },
        theme: { color: "#2f7d3b" },
      };

      if (!window.Razorpay) {
        toast.error("Payment system not loaded. Please refresh and try again.");
        setLoading(false);
        return;
      }

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to create order";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const priceDisplay = price ? `₹${price}` : "...";

  // Show the full contact card once revealed: paid-and-unlocked, or free-and-clicked.
  if ((unlocked || ((isFree || !paymentsEnabled) && freeUnlocked)) && (phone || contact)) {
    const name = contact?.name;
    const mobile = contact?.mobile || phone;
    const whatsapp = contact?.whatsapp;
    const fullAddress = contact?.fullAddress;
    return (
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 space-y-3">
        <div className="text-center">
          <CheckCircle2 className="mx-auto mb-1 text-primary" strokeWidth={1.5} size={24} />
          <p className="text-sm text-primary font-medium">
            {isFree || !paymentsEnabled ? "ಉಚಿತ ಕಾಂಟ್ಯಾಕ್ಟ್ (Free Contact)" : "ಕಾಂಟ್ಯಾಕ್ಟ್ ಅನ್‌ಲಾಕ್ ಆಗಿದೆ (Unlocked)"}
          </p>
        </div>

        {name && (
          <div className="flex items-center gap-2 bg-background border border-border rounded-lg px-3 py-2">
            <User size={15} className="text-primary shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] text-muted-foreground">ಹೆಸರು (Name)</p>
              <p className="text-sm font-medium text-foreground truncate">{name}</p>
            </div>
          </div>
        )}

        {mobile && (
          <a href={`tel:${mobile}`} className="flex items-center gap-2 bg-background border border-border rounded-lg px-3 py-2">
            <Phone size={15} className="text-primary shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] text-muted-foreground">ಮೊಬೈಲ್ (Mobile)</p>
              <p className="text-sm font-medium text-foreground truncate">{mobile}</p>
            </div>
          </a>
        )}

        {whatsapp && (
          <a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-background border border-border rounded-lg px-3 py-2">
            <Phone size={15} className="text-primary shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] text-muted-foreground">WhatsApp</p>
              <p className="text-sm font-medium text-foreground truncate">{whatsapp}</p>
            </div>
          </a>
        )}

        {fullAddress && (
          <div className="flex items-center gap-2 bg-background border border-border rounded-lg px-3 py-2">
            <User size={15} className="text-primary shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] text-muted-foreground">ವಿಳಾಸ (Address)</p>
              <p className="text-sm font-medium text-foreground">{fullAddress}</p>
            </div>
          </div>
        )}

        {mobile && (
          <a href={`tel:${mobile}`} className="block">
            <Button className="w-full">
              <Phone size={14} className="mr-1.5" /> ಕರೆ ಮಾಡಿ (Call)
            </Button>
          </a>
        )}
      </div>
    );
  }

  if (checking) {
    return (
      <Button disabled className="w-full">
        ಲೋಡ್ ಆಗುತ್ತಿದೆ... <LeafDots />
      </Button>
    );
  }

  // Free listing (or paid unlock switched off) that hasn't been revealed yet — show an "Unlock for Free" button.
  if (isFree || !paymentsEnabled) {
    const handleFreeUnlock = () => {
      if (!isLoggedIn) {
        toast.error("ದಯವಿಟ್ಟು ಮೊದಲು ಲಾಗಿನ್ ಮಾಡಿ (Please login first)");
        return;
      }
      // Persist the free unlock so it stays unlocked for this user next time.
      setLoading(true);
      api.freeUnlock(listingId)
        .then((res) => {
          setPhone(res.phone || null);
          setContact(res.contact || null);
          setFreeUnlocked(true);
          onUnlocked?.();
        })
        .catch((err: unknown) => toast.error(err instanceof Error && err.message ? err.message : "ಸಂಪರ್ಕ ಪಡೆಯಲು ವಿಫಲವಾಗಿದೆ (Failed to load contact)"))
        .finally(() => setLoading(false));
    };

    return (
      <Button
        onClick={handleFreeUnlock}
        disabled={loading}
        className="w-full h-auto py-2.5 whitespace-normal"
      >
        {loading ? (
          <>ಲೋಡ್ ಆಗುತ್ತಿದೆ...<LeafDots className="ml-1.5" /></>
        ) : (
          <span className="flex items-center justify-center gap-2 leading-tight">
            <Lock size={16} className="shrink-0" />
            <span className="flex flex-col items-center">
              <span>ಉಚಿತವಾಗಿ ಅನ್‌ಲಾಕ್ ಮಾಡಿ</span>
              <span className="text-xs font-normal opacity-90">Unlock for Free</span>
            </span>
          </span>
        )}
      </Button>
    );
  }

  return (
    <Dialog>
      <DialogTrigger render={<Button className="w-full" />}>
        <Lock size={16} className="mr-2" />
        ಕಾಂಟ್ಯಾಕ್ಟ್ ನೋಡಿ (View Contact) - {priceDisplay}
      </DialogTrigger>
      <DialogContent className="max-w-sm mx-auto">
        <DialogHeader>
          <DialogTitle className="text-center">
            <Lock className="mx-auto mb-2 text-primary" strokeWidth={1.5} size={28} />
            ಕಾಂಟ್ಯಾಕ್ಟ್ ಅನ್‌ಲಾಕ್ ಮಾಡಿ
          </DialogTitle>
        </DialogHeader>
        <div className="text-center space-y-4 py-4">
          <p className="text-muted-foreground text-sm">
            ಮಾಲೀಕರ ಫೋನ್ ನಂಬರ್ ನೋಡಲು {priceDisplay} ಪಾವತಿಸಿ
          </p>
          <div className="bg-muted p-4 rounded-lg">
            <p className="text-2xl font-semibold text-primary">{priceDisplay}</p>
            <p className="text-xs text-muted-foreground">ಒಂದು ಕಾಂಟ್ಯಾಕ್ಟ್ ಅನ್‌ಲಾಕ್ (UPI / Card / Net Banking)</p>
          </div>
          <Button
            onClick={handleUnlock}
            disabled={loading}
            className="w-full"
          >
            {loading ? (
              <>ಪ್ರಕ್ರಿಯೆ ಮಾಡಲಾಗುತ್ತಿದೆ...<LeafDots className="ml-1.5" /></>
            ) : (
              `${priceDisplay} ಪಾವತಿಸಿ (Pay ${priceDisplay})`
            )}
          </Button>
          <p className="text-[10px] text-muted-foreground">Powered by Razorpay • Secure Payment</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
