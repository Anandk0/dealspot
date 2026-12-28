"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import AppLayout from "@/components/AppLayout";
import LeafLoader from "@/components/LeafLoader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api, ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { useLang } from "@/lib/lang-context";
import {
  ADMIN_NOTICE,
  DELETED_LIST,
  DELETE_ERRORS,
  DELETE_TIMING,
  KEPT_LIST,
  REAUTH_NOTE,
} from "@/lib/delete-account-content";

export default function DeleteAccountPage() {
  const router = useRouter();
  const { t } = useLang();
  const { user, isLoggedIn, isLoading, logout } = useAuth();

  const [modeChoice, setModeChoice] = useState<"password" | "otp" | null>(null);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  const [sending, setSending] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isLoading && !isLoggedIn) router.replace("/login");
  }, [isLoading, isLoggedIn, router]);

  const hasPassword = user?.hasPassword === true;
  const hasPhone = !!user?.phone;
  const mode: "password" | "otp" = modeChoice ?? (hasPassword ? "password" : "otp");
  const setMode = setModeChoice;

  useEffect(() => {
    if (resendIn <= 0) return;
    const id = setInterval(() => setResendIn((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [resendIn]);

  if (isLoading || !user) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-64"><LeafLoader size={32} /></div>
      </AppLayout>
    );
  }

  const isAdmin = user.role === "ADMIN" || user.role === "SUPER_ADMIN";

  const errText = (err: unknown, fallback: string) => {
    if (err instanceof ApiError) {
      const m = err.code ? DELETE_ERRORS[err.code] : undefined;
      if (m) return t(m.kn, m.en);
      return err.message || fallback;
    }
    return fallback;
  };

  const sendOtp = async () => {
    if (!user.phone) return;
    setSending(true);
    try {
      const res = await api.sendPhoneOtp(user.phone);
      setOtpSent(true);
      setResendIn(res.resendAfterSeconds || 60);
      toast.success(t("ನಿಮ್ಮ ಮೊಬೈಲ್ಗೆ OTP ಕಳುಹಿಸಲಾಗಿದೆ", "OTP sent to your mobile number"));
    } catch (err) {
      if (err instanceof ApiError && err.retryAfterSeconds) setResendIn(err.retryAfterSeconds);
      toast.error(errText(err, t("OTP ಕಳುಹಿಸಲು ವಿಫಲವಾಗಿದೆ", "Failed to send OTP")));
    } finally {
      setSending(false);
    }
  };

  const confirmed = confirmText.trim().toUpperCase() === "DELETE";
  const proofReady = mode === "password" ? password.length > 0 : otp.length === 6;

  const handleDelete = async () => {
    if (!confirmed || !proofReady || submitting) return;
    setSubmitting(true);
    try {
      let body: { password?: string; phoneVerificationToken?: string; confirmText: string };
      if (mode === "password") {
        body = { password, confirmText: confirmText.trim() };
      } else {
        const v = await api.verifyPhoneOtp(user.phone, otp);
        body = { phoneVerificationToken: v.phoneVerificationToken, confirmText: confirmText.trim() };
      }
      await api.deleteAccount(body);
      toast.success(t("ನಿಮ್ಮ ಖಾತೆಯನ್ನು ಅಳಿಸಲಾಗಿದೆ", "Your account has been deleted"));
      await logout();
      router.replace("/login");
    } catch (err) {
      toast.error(errText(err, t("ಖಾತೆ ಅಳಿಸಲು ವಿಫಲವಾಗಿದೆ", "Failed to delete account")));
      setSubmitting(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto px-4 py-5 sm:p-6 pb-28 lg:pb-8">
        <h1 className="text-xl font-semibold text-foreground mb-4">{t("ಖಾತೆ ಅಳಿಸಿ (Delete Account)", "Delete Account")}</h1>
        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border space-y-5 text-sm">
          <div className="flex items-start gap-2 text-destructive">
            <AlertTriangle size={18} className="shrink-0 mt-0.5" />
            <p className="font-medium">{t(DELETE_TIMING.kn, DELETE_TIMING.en)}</p>
          </div>
          <section className="space-y-1.5">
            <h2 className="font-semibold text-foreground">{t("ಅಳಿಸಲಾಗುವ ಮಾಹಿತಿ", "What is deleted")}</h2>
            <ul className="list-disc pl-5 space-y-1 text-foreground/80">
              {DELETED_LIST.map((li, i) => <li key={i}>{t(li.kn, li.en)}</li>)}
            </ul>
          </section>
          <section className="space-y-1.5">
            <h2 className="font-semibold text-foreground">{t("ಉಳಿಸಿಕೊಳ್ಳಲಾಗುವ ಮಾಹಿತಿ", "What is kept")}</h2>
            <ul className="list-disc pl-5 space-y-1 text-foreground/80">
              {KEPT_LIST.map((li, i) => <li key={i}>{t(li.kn, li.en)}</li>)}
            </ul>
          </section>
          <p className="text-xs text-muted-foreground">
            <Link href="/delete-account" className="underline">{t("ಹೆಚ್ಚಿನ ವಿವರ", "More details")}</Link>
          </p>

          {isAdmin ? (
            <div className="rounded-lg border border-border bg-muted/50 p-3" data-testid="admin-notice">
              {t(ADMIN_NOTICE.kn, ADMIN_NOTICE.en)}
            </div>
          ) : !hasPassword && !hasPhone ? (
            <div className="rounded-lg border border-border bg-muted/50 p-3">
              {t(DELETE_ERRORS.REAUTH_UNAVAILABLE.kn, DELETE_ERRORS.REAUTH_UNAVAILABLE.en)}
            </div>
          ) : (
            <section className="space-y-3 border-t border-border pt-4">
              <p className="text-muted-foreground">{t(REAUTH_NOTE.kn, REAUTH_NOTE.en)}</p>
              {mode === "password" ? (
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground" htmlFor="del-password">{t("ಪಾಸ್‌ವರ್ಡ್", "Password")}</label>
                  <div className="relative">
                    <Input
                      id="del-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      className="h-11 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? t("ಪಾಸ್‌ವರ್ಡ್ ಮರೆಮಾಡಿ", "Hide password") : t("ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ", "Show password")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {hasPhone && (
                    <button type="button" onClick={() => setMode("otp")} className="text-xs text-primary underline">
                      {t("ಬದಲಿಗೆ OTP ಬಳಸಿ", "Use OTP instead")}
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-foreground">
                    {t("OTP ಕಳುಹಿಸಲಾಗುವ ಸಂಖ್ಯೆ:", "OTP will be sent to:")} <span className="font-medium">{user.phone}</span>
                  </p>
                  <Button type="button" variant="outline" onClick={sendOtp} disabled={sending || resendIn > 0}>
                    {resendIn > 0
                      ? t(`ಮರು ಕಳುಹಿಸಿ (${resendIn}s)`, `Resend in ${resendIn}s`)
                      : otpSent ? t("OTP ಮರು ಕಳುಹಿಸಿ", "Resend OTP") : t("OTP ಕಳುಹಿಸಿ", "Send OTP")}
                  </Button>
                  {otpSent && (
                    <Input
                      inputMode="numeric"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                      placeholder={t("6 ಅಂಕಿಗಳ OTP", "6-digit OTP")}
                      aria-label="OTP"
                      autoComplete="one-time-code"
                      className="h-11"
                    />
                  )}
                  {hasPassword && (
                    <button type="button" onClick={() => setMode("password")} className="block text-xs text-primary underline">
                      {t("ಬದಲಿಗೆ ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ", "Use password instead")}
                    </button>
                  )}
                </div>
              )}
              <div className="space-y-1.5">
                <label className="font-medium text-foreground" htmlFor="del-confirm">
                  {t("ದೃಢೀಕರಿಸಲು DELETE ಎಂದು ಟೈಪ್ ಮಾಡಿ", "Type DELETE to confirm")}
                </label>
                <Input
                  id="del-confirm"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  autoComplete="off"
                  className="h-11"
                  placeholder="DELETE"
                />
              </div>
              <Button
                type="button"
                variant="destructive"
                className="w-full"
                disabled={!confirmed || !proofReady || submitting}
                onClick={handleDelete}
              >
                {submitting
                  ? t("ಅಳಿಸಲಾಗುತ್ತಿದೆ...", "Deleting...")
                  : t("ನನ್ನ ಖಾತೆಯನ್ನು ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಿ (Delete my account permanently)", "Delete my account permanently")}
              </Button>
            </section>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
