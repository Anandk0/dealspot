"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { api, ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { useLang } from "@/lib/lang-context";
import { LocateFixed, MapPin, Check, AlertCircle, Smartphone, Eye, EyeOff } from "lucide-react";
import LeafLoader, { LeafDots } from "@/components/LeafLoader";
import GoogleSignInButton from "@/components/GoogleSignInButton";
import { lookupPincode } from "@/lib/pincode";
import ConsentBlock, { EMPTY_CONSENT, buildConsentPayload, consentErrorMessage, type ConsentValue } from "@/components/ConsentBlock";
import Link from "next/link";

// Registration steps: form → phone (SMS OTP) → done
type RegStep = "form" | "phone";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { lang, setLang, t } = useLang();
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  // Password/phone auth is the secondary option, collapsed by default so
  // Google remains the primary call to action.
  const [showPasswordAuth, setShowPasswordAuth] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    phone: "",
    password: "",
    name: "",
    email: "",
    location: "",
  });

  // GPS-detected location for registration (replaces the manual location field).
  // Registration is blocked until `geo` is successfully populated.
  const [geo, setGeo] = useState<{ district: string; taluk: string; area: string } | null>(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  const [regStep, setRegStep] = useState<RegStep>("form");

  // Phone OTP state (SMS code is never shown; it only arrives on the phone)
  const [phoneCode, setPhoneCode] = useState("");
  // Proof from a successful phone verify; kept so a failed register can be retried without a new SMS.
  const [phoneToken, setPhoneToken] = useState<string | null>(null);
  const [phoneSending, setPhoneSending] = useState(false);
  const [phoneVerifying, setPhoneVerifying] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  const resendActive = resendIn > 0;

  // Resend countdown (ticks once a second while active).
  useEffect(() => {
    if (!resendActive) return;
    const id = setInterval(() => setResendIn((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [resendActive]);

  const inOtpFlow = isRegister && regStep === "phone";
  // Consent (Terms/Privacy/Disclaimer + risk acknowledgment). Required before any sign-up.
  const [consent, setConsent] = useState<ConsentValue>(EMPTY_CONSENT);
  const [consentShowError, setConsentShowError] = useState(false);
  const consentOk = consent.accepted && consent.risk;
  // New Google user: the idToken is kept in memory only until consent is given. No account exists yet.
  const [googleToken, setGoogleToken] = useState<string | null>(null);
  const [googleConsent, setGoogleConsent] = useState<ConsentValue>(EMPTY_CONSENT);
  const [googleShowError, setGoogleShowError] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const cleanPhone = () => {
    const digitsOnly = form.phone.replace(/\D/g, "");
    return digitsOnly.length > 10 ? digitsOnly.slice(-10) : digitsOnly;
  };

  const validateBaseFields = () => {
    const phone = cleanPhone();
    if (phone.length !== 10) {
      toast.error(t("ದಯವಿಟ್ಟು 10 ಅಂಕಿಗಳ ಸರಿಯಾದ ಮೊಬೈಲ್ ನಂಬರ್ ನಮೂದಿಸಿ", "Please enter a valid 10-digit mobile number"));
      return false;
    }
    if (form.password.length < 6) {
      toast.error(t("ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳು ಇರಬೇಕು", "Password must be at least 6 characters"));
      return false;
    }
    return true;
  };

  // ── GPS location detection (mandatory for registration) ──
  // Gets device GPS, reverse-geocodes via OpenStreetMap, then resolves the
  // district + taluk. When OSM returns a postcode we feed it to the India Post
  // lookup for a taluk that matches our backend vocabulary; otherwise we fall
  // back to the OSM district name. Registration cannot proceed without this.
  const detectLocation = () => {
    if (!("geolocation" in navigator)) {
      setGeoError(t("ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಲೊಕೇಶನ್ ಲಭ್ಯವಿಲ್ಲ", "Location is not available in this browser"));
      return;
    }
    setGeoLoading(true);
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=12&addressdetails=1`,
            { headers: { "Accept-Language": "en" } }
          );
          const data = await res.json();
          const addr = data?.address || {};

          const osmDistrict: string = (addr.state_district || addr.county || addr.city_district || addr.city || "")
            .toString()
            .replace(/\s*district$/i, "")
            .trim();
          const area: string = (addr.suburb || addr.village || addr.town || addr.city || addr.hamlet || "")
            .toString()
            .trim();
          const postcode: string = (addr.postcode || "").toString().replace(/\D/g, "");

          let district = osmDistrict;
          let taluk = "";

          // Prefer the India Post lookup (gives a taluk from our vocabulary).
          if (/^\d{6}$/.test(postcode)) {
            const pin = await lookupPincode(postcode, (d) => api.getTaluks(d));
            if (pin) {
              district = pin.district || district;
              taluk = pin.taluk || "";
            }
          }

          if (!district) {
            setGeoError(t("ಜಿಲ್ಲೆ ಪತ್ತೆಯಾಗಲಿಲ್ಲ, ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ", "Couldn't determine your district — please try again"));
            setGeo(null);
            return;
          }

          setGeo({ district, taluk, area });
        } catch {
          setGeoError(t("ಲೊಕೇಶನ್ ಪತ್ತೆ ವಿಫಲವಾಗಿದೆ, ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ", "Location detection failed — please try again"));
          setGeo(null);
        } finally {
          setGeoLoading(false);
        }
      },
      () => {
        setGeoLoading(false);
        setGeo(null);
        setGeoError(t("ಲೊಕೇಶನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ನೋಂದಣಿಗೆ ಲೊಕೇಶನ್ ಅಗತ್ಯ.", "Location permission denied. Location is required to register."));
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  };

  // ── Registration: Step 1 — validate details, then send the SMS code ──
  const handleStartRegistration = async () => {
    if (!form.name.trim()) {
      toast.error(t("ಹೆಸರು ಅಗತ್ಯ", "Name is required"));
      return;
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      toast.error(t("ಸರಿಯಾದ ಇಮೇಲ್ ನಮೂದಿಸಿ ಅಥವಾ ಖಾಲಿ ಬಿಡಿ", "Enter a valid email or leave it empty"));
      return;
    }
    if (!validateBaseFields()) return;
    // Consent is mandatory: no OTP is sent and no account is created until both boxes are ticked.
    if (!consentOk) {
      setConsentShowError(true);
      toast.error(t("ಮುಂದುವರಿಯಲು ಎರಡೂ ಪೆಟ್ಟಿಗೆಗಳನ್ನು ಟಿಕ್ ಮಾಡಿ", "Tick both boxes to continue"));
      return;
    }
    // Location is mandatory for registration — must be detected via GPS.
    if (!geo) {
      setGeoError(t("ಮುಂದುವರಿಯಲು ನಿಮ್ಮ ಲೊಕೇಶನ್ ಪತ್ತೆ ಮಾಡಿ", "Please detect your location to continue"));
      toast.error(t("ನೋಂದಣಿಗೆ ಲೊಕೇಶನ್ ಅಗತ್ಯ", "Location is required to register"));
      return;
    }

    await handleSendPhoneOtp();
  };

  // ── Registration: Step 2 — send SMS code to the phone ──
  const handleSendPhoneOtp = async () => {
    setPhoneSending(true);
    try {
      const res = await api.sendPhoneOtp(`+91${cleanPhone()}`);
      setPhoneCode(""); setPhoneToken(null);
      setResendIn(res.resendAfterSeconds || 60);
      setRegStep("phone");
      toast.success(t("ನಿಮ್ಮ ಮೊಬೈಲ್‌ಗೆ OTP ಕಳುಹಿಸಲಾಗಿದೆ", "OTP sent to your mobile number"));
    } catch (err: unknown) {
      if (err instanceof ApiError && err.status === 429 && err.retryAfterSeconds) {
        setResendIn(err.retryAfterSeconds);
        // The previous code may still be valid, so let the user enter it.
        setRegStep("phone");
      }
      toast.error(err instanceof Error ? err.message : t("OTP ಕಳುಹಿಸಲು ವಿಫಲವಾಗಿದೆ", "Failed to send OTP"));
    } finally {
      setPhoneSending(false);
    }
  };

  // ── Registration: Step 3 — verify the SMS code, then register ──
  const handleVerifyPhoneOtp = async () => {
    if (!phoneToken && phoneCode.trim().length !== 6) {
      toast.error(t("6 ಅಂಕಿಗಳ OTP ನಮೂದಿಸಿ", "Enter the 6-digit OTP"));
      return;
    }
    setPhoneVerifying(true);
    try {
      if (phoneToken) {
        await completeRegistration(phoneToken);
        return;
      }
      const res = await api.verifyPhoneOtp(`+91${cleanPhone()}`, phoneCode.trim());
      if (res.verified && res.phoneVerificationToken) {
        setPhoneToken(res.phoneVerificationToken);
        toast.success(t("ಮೊಬೈಲ್ ಪರಿಶೀಲಿಸಲಾಗಿದೆ", "Mobile number verified"));
        await completeRegistration(res.phoneVerificationToken);
      } else {
        toast.error(t("ತಪ್ಪಾದ ಅಥವಾ ಅವಧಿ ಮೀರಿದ OTP", "Invalid or expired OTP"));
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : t("ಪರಿಶೀಲನೆ ವಿಫಲವಾಗಿದೆ", "Verification failed"));
    } finally {
      setPhoneVerifying(false);
    }
  };

  // ── Registration: Step 4 — create account ──
  const completeRegistration = async (phoneVerificationToken?: string) => {
    setLoading(true);
    const fullPhone = `+91${cleanPhone()}`;
    try {
      const res = await api.register({
        phone: fullPhone,
        password: form.password,
        name: form.name.trim(),
        email: form.email.trim() || undefined,
        // GPS-detected location (mandatory). `location` carries the area label.
        location: geo?.area || undefined,
        district: geo?.district || undefined,
        taluk: geo?.taluk || undefined,
        phoneVerificationToken,
        consent: buildConsentPayload(lang),
      });
      login(res);
      toast.success(t("ನೋಂದಣಿ ಆಗಿದೆ", "Registered"));
      router.push("/home");
    } catch (err: unknown) {
      const consentMsg = err instanceof ApiError ? consentErrorMessage(err.code, t) : null;
      if (consentMsg) {
        // Consent was rejected before the phone proof was used, so the proof is still valid.
        toast.error(consentMsg);
        return;
      }
      // The proof is spent or rejected: the user has to verify the number again.
      if (err instanceof Error && /verif/i.test(err.message)) setPhoneToken(null);
      if (err instanceof Error && /e-?mail/i.test(err.message)) {
        toast.error(/(use|exist|taken|registered|duplicate)/i.test(err.message)
          ? t("ಈ ಇಮೇಲ್ ಈಗಾಗಲೇ ಬಳಕೆಯಲ್ಲಿದೆ", "This email is already in use")
          : t("ಸರಿಯಾದ ಇಮೇಲ್ ನಮೂದಿಸಿ ಅಥವಾ ಖಾಲಿ ಬಿಡಿ", "Enter a valid email or leave it empty"));
        return;
      }
      toast.error(err instanceof Error ? err.message : t("ಏನೋ ತಪ್ಪಾಗಿದೆ", "Something went wrong"));
    } finally {
      setLoading(false);
    }
  };

  // ── Google sign-in / sign-up ──
  const handleGoogle = async (idToken: string) => {
    setLoading(true);
    try {
      const res = await api.loginWithGoogle(idToken);
      login(res);
      toast.success(t("ಸೈನ್ ಇನ್ ಆಗಿದೆ", "Signed in"));
      // New Google users with no phone yet → onboarding; otherwise home.
      router.push(res.needsOnboarding ? "/onboarding" : "/home");
    } catch (err: unknown) {
      // New Google user with no consent yet: nothing was created. Ask for consent, then repeat the call.
      if (err instanceof ApiError && (err.code === "CONSENT_REQUIRED" || err.code === "CONSENT_VERSION_MISMATCH")) {
        setGoogleToken(idToken);
        setGoogleConsent(EMPTY_CONSENT);
        setGoogleShowError(false);
        return;
      }
      toast.error(err instanceof Error ? err.message : t("Google ಸೈನ್ ಇನ್ ವಿಫಲ", "Google sign-in failed"));
    } finally {
      setLoading(false);
    }
  };
  // New Google user accepted: repeat the call with the same idToken plus consent.
  const handleGoogleConsentContinue = async () => {
    if (!googleToken) return;
    if (!(googleConsent.accepted && googleConsent.risk)) {
      setGoogleShowError(true);
      return;
    }
    setLoading(true);
    try {
      const res = await api.loginWithGoogle(googleToken, buildConsentPayload(lang));
      setGoogleToken(null);
      login(res);
      toast.success(t("ಸೈನ್ ಇನ್ ಆಗಿದೆ", "Signed in"));
      router.push(res.needsOnboarding ? "/onboarding" : "/home");
    } catch (err: unknown) {
      const consentMsg = err instanceof ApiError ? consentErrorMessage(err.code, t) : null;
      if (consentMsg) {
        toast.error(consentMsg);
      } else {
        // Most likely the Google token expired: start again.
        setGoogleToken(null);
        toast.error(t("ದಯವಿಟ್ಟು ಮತ್ತೆ Google ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ", "Please sign in with Google again"));
      }
    } finally {
      setLoading(false);
    }
  };

  // ── Login ──
  const handleLogin = async () => {
    if (!form.phone || !form.password) {
      toast.error(t("ಫೋನ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಅಗತ್ಯ", "Phone and password required"));
      return;
    }
    if (!validateBaseFields()) return;

    setLoading(true);
    const fullPhone = `+91${cleanPhone()}`;
    try {
      const res = await api.login(fullPhone, form.password);
      login(res);
      toast.success(t("ಲಾಗಿನ್ ಆಗಿದೆ", "Logged in"));
      router.push("/home");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : t("ಏನೋ ತಪ್ಪಾಗಿದೆ", "Something went wrong"));
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsRegister(!isRegister);
    setRegStep("form");
    setPhoneCode(""); setPhoneToken(null);
    setResendIn(0);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-8 sm:py-12 overflow-hidden bg-background" suppressHydrationWarning>

      {/* Language toggle — fixed to top-right corner */}
      <div className="absolute top-4 right-4 z-10">
        <div className="flex items-center gap-1 bg-card border border-border rounded-full p-0.5">
          <button
            onClick={() => setLang("kn")}
            className={`px-3 py-1 rounded-full text-xs font-medium transition ${lang === "kn" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
          >
            ಕನ್ನಡ
          </button>
          <button
            onClick={() => setLang("en")}
            className={`px-3 py-1 rounded-full text-xs font-medium transition ${lang === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
          >
            English
          </button>
        </div>
      </div>

      {/* Brand */}
      <div className="relative mb-5 flex flex-col items-center">
        <img src="/logo.png" alt="Dealspot Connect" className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border border-border mb-4" />
        <h1 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
          Dealspot <span className="text-primary">connect</span>
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">{t("ಗ್ರಾಮೀಣ ಮಾರುಕಟ್ಟೆ", "Rural Marketplace")}</p>
      </div>

      <div className="relative w-full max-w-sm space-y-4 bg-card p-6 sm:p-8 rounded-2xl shadow-md border border-border" suppressHydrationWarning>

        {/* ─── GOOGLE — the hero sign-in (always the main attraction) ─── */}
        <div className="text-center space-y-1.5">
          <h2 className="font-semibold text-foreground text-xl">
            {t("ಸ್ವಾಗತ", "Welcome")}
          </h2>
          <p className="text-sm text-muted-foreground px-2">
            {t("Google ಖಾತೆಯೊಂದಿಗೆ ಕ್ಷಣದಲ್ಲಿ ಪ್ರಾರಂಭಿಸಿ", "Sign in instantly with your Google account")}
          </p>
        </div>

        {googleToken && (
          <div className="space-y-4 py-1" data-testid="google-consent">
            <p className="text-sm text-foreground text-center">
              {t("ಹೊಸ ಖಾತೆ ರಚಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಒಪ್ಪಿಗೆ ಬೇಕು", "Your consent is needed before we create your account")}
            </p>
            <ConsentBlock value={googleConsent} onChange={setGoogleConsent} showError={googleShowError} />
            <Button
              onClick={handleGoogleConsentContinue}
              disabled={loading || !(googleConsent.accepted && googleConsent.risk)}
              className="w-full h-11 bg-primary text-base"
              data-testid="google-consent-continue"
            >
              {loading ? <>{t("ದಯವಿಟ್ಟು ನಿರೀಕ್ಷಿಸಿ...", "Please wait...")}<LeafDots className="ml-1.5" /></> : t("ಮುಂದುವರಿಸಿ", "Continue")}
            </Button>
            <button
              onClick={() => setGoogleToken(null)}
              disabled={loading}
              className="w-full text-center text-xs text-muted-foreground hover:underline"
            >
              {t("ರದ್ದುಮಾಡಿ (ಖಾತೆ ರಚಿಸಲಾಗುವುದಿಲ್ಲ)", "Cancel (no account will be created)")}
            </button>
          </div>
        )}
        {!googleToken && !inOtpFlow && !showPasswordAuth && (
          <div className="space-y-4 py-1">

            <div className="flex justify-center">
              <GoogleSignInButton onCredential={handleGoogle} text="continue_with" />
            </div>
            {loading && (
              <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5">
                {t("ಸೈನ್ ಇನ್ ಆಗುತ್ತಿದೆ...", "Signing in...")} <LeafDots />
              </p>
            )}
            <p className="text-center text-xs text-muted-foreground px-4 leading-relaxed">
              <Link href="/terms" className="underline underline-offset-2 hover:text-primary">{t("ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು", "Terms & Conditions")}</Link>
              {" · "}
              <Link href="/privacy" className="underline underline-offset-2 hover:text-primary">{t("ಗೌಪ್ಯತಾ ನೀತಿ", "Privacy Policy")}</Link>
              {" · "}
              <Link href="/disclaimer" className="underline underline-offset-2 hover:text-primary">{t("ಹಕ್ಕುತ್ಯಾಗ", "Disclaimer")}</Link>
            </p>

            {/* Secondary: reveal phone/password login */}
            <div className="pt-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs text-muted-foreground">{t("ಅಥವಾ", "or")}</span>
                <div className="flex-1 h-px bg-border" />
              </div>
              <button
                onClick={() => setShowPasswordAuth(true)}
                className="w-full h-11 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted/50 transition-colors flex items-center justify-center gap-2"
              >
                <Smartphone size={16} strokeWidth={1.5} /> {t("ಫೋನ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್‌ನೊಂದಿಗೆ ಲಾಗಿನ್", "Use phone & password instead")}
              </button>
            </div>
          </div>
        )}

        {/* ─── Phone/password auth (collapsed by default) ─── */}
        {!googleToken && (showPasswordAuth || inOtpFlow) && (
        <>
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-foreground text-base">
            {isRegister ? t("ನೋಂದಣಿ", "Register") : t("ಲಾಗಿನ್", "Login")}
          </h2>
          {!inOtpFlow && (
            <button onClick={() => { setShowPasswordAuth(false); setIsRegister(false); }} className="text-xs text-muted-foreground hover:text-primary">
              ← {t("Google ಬಳಸಿ", "Use Google")}
            </button>
          )}
        </div>

        {/* ─── Phone (SMS) OTP verification step ─── */}
        {isRegister && regStep === "phone" ? (
          <div className="space-y-4">
            <div className="text-center">
              <Smartphone className="mx-auto text-primary mb-2" size={36} />
              <p className="text-sm font-medium text-foreground">{t("ಮೊಬೈಲ್ OTP ನಮೂದಿಸಿ", "Enter mobile OTP")}</p>
              <p className="text-xs text-muted-foreground mt-1 px-2">+91 {cleanPhone()}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {t("ಗೆ SMS ಮೂಲಕ ಕಳುಹಿಸಿದ 6-ಅಂಕಿಯ ಕೋಡ್", "6-digit code sent by SMS to this number")}
              </p>
            </div>

            <input
              name="phoneCode"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={phoneCode}
              onChange={(e) => setPhoneCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="000000"
              maxLength={6}
              className="w-full h-14 rounded-lg border border-input bg-background text-center text-3xl font-semibold tracking-[0.4em] text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground/40 placeholder:tracking-[0.4em]"
            />

            <Button
              onClick={handleVerifyPhoneOtp}
              disabled={phoneVerifying || loading}
              className="w-full h-11 bg-primary text-sm sm:text-base"
            >
              {(phoneVerifying || loading) ? (
                <>{t("ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...", "Verifying...")}<LeafDots className="ml-1.5" /></>
              ) : (
                <span className="truncate">{t("ಪರಿಶೀಲಿಸಿ & ನೋಂದಾಯಿಸಿ", "Verify & Register")}</span>
              )}
            </Button>

            <button
              onClick={handleSendPhoneOtp}
              disabled={phoneSending || resendActive}
              className="w-full text-center text-sm text-primary hover:underline disabled:opacity-60 disabled:no-underline"
            >
              {phoneSending
                ? t("ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...", "Sending...")
                : resendActive
                  ? t(`${resendIn} ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಮತ್ತೆ ಕಳುಹಿಸಿ`, `Resend OTP in ${resendIn}s`)
                  : t("OTP ಮತ್ತೆ ಕಳುಹಿಸಿ", "Resend OTP")}
            </button>
            <button
              onClick={() => { setRegStep("form"); setPhoneCode(""); setPhoneToken(null); }}
              className="w-full text-center text-xs text-muted-foreground hover:underline"
            >
              ← {t("ವಿವರ ಬದಲಾಯಿಸಿ", "Edit details")}
            </button>
          </div>
        ) : (
          <>
            {/* ─── Register-only fields ─── */}
            {isRegister && (
              <>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">{t("ಹೆಸರು", "Name")} *</label>
                  <Input name="name" value={form.name} onChange={handleChange} placeholder={t("ನಿಮ್ಮ ಹೆಸರು", "Your name")} className="h-11" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">{t("ಇಮೇಲ್ (ಐಚ್ಛಿಕ)", "Email (optional)")}</label>
                  <Input name="email" type="email" value={form.email} onChange={handleChange} placeholder="email@example.com" className="h-11" />
                </div>
              </>
            )}

            {/* Phone */}
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">{t("ಫೋನ್ ನಂಬರ್", "Phone Number")} *</label>
              <div className="flex gap-2">
                <div className="w-14 h-11 border rounded-md flex items-center justify-center text-sm bg-muted">+91</div>
                <Input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="98765 43210" className="h-11 flex-1" maxLength={10} />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">{t("ಪಾಸ್‌ವರ್ಡ್", "Password")} *</label>
              <div className="relative">
            <Input name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleChange} placeholder={t("ಕನಿಷ್ಠ 6 ಅಕ್ಷರ", "At least 6 characters")} className="h-11 pr-11" />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? t("ಪಾಸ್‌ವರ್ಡ್ ಮರೆಮಾಡಿ", "Hide password") : t("ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ", "Show password")}
              aria-pressed={showPassword}
              data-testid="toggle-password"
              className="absolute right-0 top-0 h-11 w-11 flex items-center justify-center text-muted-foreground hover:text-foreground"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            </div>
            </div>

            {/* Location (register only) — GPS detected, mandatory */}
            {isRegister && (
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">
                  {t("ಸ್ಥಳ", "Location")} <span className="text-destructive">*</span>
                </label>
                {geo ? (
                  <div className="rounded-lg border border-primary/30 bg-primary/5 p-3">
                    <div className="flex items-start gap-2">
                      <Check size={16} className="text-primary shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-foreground">
                          {geo.district}
                          {geo.taluk ? ` • ${geo.taluk}` : ""}
                        </p>
                        {geo.area && <p className="text-xs text-muted-foreground truncate">{geo.area}</p>}
                      </div>
                      <button
                        type="button"
                        onClick={detectLocation}
                        disabled={geoLoading}
                        className="text-xs text-primary hover:underline shrink-0"
                      >
                        {t("ಬದಲಾಯಿಸಿ", "Change")}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={detectLocation}
                    disabled={geoLoading}
                    className="w-full h-11 rounded-lg border border-primary/40 text-primary hover:bg-primary/5 transition flex items-center justify-center gap-2 text-sm font-medium disabled:opacity-60"
                  >
                    {geoLoading ? (
                      <>{t("ಪತ್ತೆ ಮಾಡಲಾಗುತ್ತಿದೆ...", "Detecting...")}<LeafDots className="ml-1.5" /></>
                    ) : (
                      <><LocateFixed size={16} /> {t("ನನ್ನ ಲೊಕೇಶನ್ ಪತ್ತೆ ಮಾಡಿ", "Detect my location")}</>
                    )}
                  </button>
                )}
                {geoError && (
                  <p className="text-xs text-destructive mt-1.5 flex items-center gap-1">
                    <AlertCircle size={12} className="shrink-0" /> {geoError}
                  </p>
                )}
                {!geo && !geoError && (
                  <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1">
                    <MapPin size={11} className="shrink-0" />
                    {t("ನಿಮ್ಮ ಜಿಲ್ಲೆ/ತಾಲೂಕು ಸ್ವಯಂ ತುಂಬಲು GPS ಬಳಸಲಾಗುತ್ತದೆ", "We use GPS to auto-fill your district & taluk")}
                  </p>
                )}
              </div>
            )}

            {isRegister && <ConsentBlock value={consent} onChange={setConsent} showError={consentShowError} />}
            {/* Submit */}
            <Button
              onClick={isRegister ? handleStartRegistration : handleLogin}
              disabled={loading || phoneSending || (isRegister && !consentOk)}
              data-testid="submit-btn"
              className="w-full h-11 bg-primary text-base"
            >
              {(loading || phoneSending) ? (
                <>{t("ದಯವಿಟ್ಟು ನಿರೀಕ್ಷಿಸಿ...", "Please wait...")}<LeafDots className="ml-1.5" /></>
              ) : (
                isRegister ? t("OTP ಕಳುಹಿಸಿ", "Send OTP") : t("ಲಾಗಿನ್", "Login")
              )}
            </Button>
          </>
        )}

        <button
          onClick={switchMode}
          className="w-full text-center text-sm text-primary hover:underline"
        >
          {isRegister
            ? t("ಈಗಾಗಲೇ ಖಾತೆ ಇದೆ? ಲಾಗಿನ್ ಮಾಡಿ", "Already have an account? Login")
            : t("ಹೊಸ ಖಾತೆ? ನೋಂದಣಿ ಮಾಡಿ", "New here? Create an account")}
        </button>
        </>
        )}
      </div>
      <p className="relative mt-4 text-center text-xs text-muted-foreground" data-testid="legal-footer">
        <Link href="/terms" className="hover:text-primary hover:underline">{t("ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು", "Terms & Conditions")}</Link>
        {" · "}
        <Link href="/privacy" className="hover:text-primary hover:underline">{t("ಗೌಪ್ಯತಾ ನೀತಿ", "Privacy Policy")}</Link>
        {" · "}
        <Link href="/disclaimer" className="hover:text-primary hover:underline">{t("ಹಕ್ಕುತ್ಯಾಗ", "Disclaimer")}</Link>
        {" · "}
        <Link href="/delete-account" className="hover:text-primary hover:underline">{t("ಖಾತೆ ಅಳಿಸಿ", "Delete account")}</Link>
      </p>
    </div>
  );
}
