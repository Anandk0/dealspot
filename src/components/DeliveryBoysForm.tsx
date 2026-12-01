"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, Plus, X, Lock, FileText } from "lucide-react";
import { LeafDots } from "@/components/LeafLoader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useLang } from "@/lib/lang-context";
import LocationFields, { type LocationValue } from "@/components/LocationFields";
import { sanitizeByType } from "@/lib/fieldSanitize";

// ─── FORM 8: Delivery Boys (ಡೆಲಿವರಿ ಹುಡುಗರು) ────────────────────────────────

const GENDERS = [
  "Male / ಗಂಡು",
  "Female / ಹೆಣ್ಣು",
  "Other / ಇತರೆ",
];

const DELIVERY_TYPES = [
  { label: "ಆಹಾರ ಡೆಲಿವರಿ (Food Delivery)", icon: "🍕" },
  { label: "ದಿನಸಿ ಡೆಲಿವರಿ (Grocery Delivery)", icon: "🛒" },
  { label: "ಪಾರ್ಸಲ್ / ಕೊರಿಯರ್ (Parcel / Courier)", icon: "📦" },
  { label: "ಇ-ಕಾಮರ್ಸ್ ಡೆಲಿವರಿ (E-commerce Delivery)", icon: "🛍️" },
  { label: "ದಾಖಲೆ ಡೆಲಿವರಿ (Document Delivery)", icon: "📄" },
  { label: "ಸ್ಥಳೀಯ ಅಂಗಡಿ ಡೆಲಿವರಿ (Local Shop Delivery)", icon: "🏪" },
  { label: "ಇತರ (Other)", icon: "➕" },
];

const EXPERIENCE = [
  "ಹೊಸ / ಅನುಭವಿ (Fresher)",
  "1–3 ವರ್ಷ (1–3 Years)",
  "3–5 ವರ್ಷ (3–5 Years)",
  "5+ ವರ್ಷ (5+ Years)",
];

const VEHICLES = [
  "ಸ್ವಂತ ಬೈಕ್ (Own Bike)",
  "ಸ್ವಂತ ಸ್ಕೂಟಿ (Own Scooty)",
  "ಸೈಕಲ್ (Bicycle)",
  "ಕಂಪನಿ ವಾಹನ ಬೇಕು (Company Vehicle Required)",
];

const LICENCE_OPTS = ["ಹೌದು (Yes)", "ಇಲ್ಲ (No)", "ಅನ್ವಯಿಸುವುದಿಲ್ಲ (Not Applicable)"];

const WORK_TYPES = [
  "ಪೂರ್ಣ ಸಮಯ (Full-Time)",
  "ಅರೆ ಸಮಯ (Part-Time)",
  "ದಿನದ ಆಧಾರ (Daily Basis)",
  "ತಿಂಗಳ ಸಂಬಳ (Monthly Salary)",
  "ಆರ್ಡರ್ ಆಧಾರ (Order Basis)",
];

const PAYMENT_BASES = [
  "ಡೆಲಿವರಿಗೆ (Per Delivery)",
  "ದಿನಕ್ಕೆ (Per Day)",
  "ವಾರಕ್ಕೆ (Per Week)",
  "ತಿಂಗಳಿಗೆ (Per Month)",
];

const HOURS = [
  "ಬೆಳಿಗ್ಗೆ (Morning)",
  "ಮಧ್ಯಾಹ್ನ (Afternoon)",
  "ಸಂಜೆ (Evening)",
  "ರಾತ್ರಿ (Night)",
  "ಹೊಂದಾಣಿಕೆಯ ಸಮಯ (Flexible Hours)",
];

const MOBILE_RE = /^[6-9]\d{9}$/;

export default function DeliveryBoysForm({ categoryId }: { categoryId: string }) {
  const router = useRouter();
  const { t } = useLang();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const aadhaarRef = useRef<HTMLInputElement>(null);
  const licenceRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);
  const [loc, setLoc] = useState<LocationValue>({ pincode: "", district: "", taluk: "", area: "" });

  // ── Form state ──
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [gender, setGender] = useState("");
  const [age, setAge] = useState("");
  const [deliveryTypes, setDeliveryTypes] = useState<string[]>([]);
  const [experience, setExperience] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [licence, setLicence] = useState("");
  const [workType, setWorkType] = useState("");
  const [preferredLocation, setPreferredLocation] = useState("");
  const [charge, setCharge] = useState("");
  const [paymentBasis, setPaymentBasis] = useState("");
  const [hours, setHours] = useState<string[]>([]);
  const [description, setDescription] = useState("");

  // ── Images ──
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [aadhaar, setAadhaar] = useState<File | null>(null);
  const [aadhaarPreview, setAadhaarPreview] = useState("");
  const [licenceImage, setLicenceImage] = useState<File | null>(null);
  const [licencePreview, setLicencePreview] = useState("");

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (images.length + files.length > 5) { toast.error(t("ಗರಿಷ್ಠ 5 ಫೋಟೋ", "Max 5 photos")); return; }
    setImages((p) => [...p, ...files]);
    files.forEach((f) => {
      const r = new FileReader();
      r.onload = (ev) => setPreviews((p) => [...p, ev.target?.result as string]);
      r.readAsDataURL(f);
    });
    e.target.value = "";
  };

  const handlePrivateSelect = (setter: (f: File | null) => void, setPreview: (s: string) => void) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0];
      if (!f) return;
      setter(f);
      const r = new FileReader();
      r.onload = (ev) => setPreview(ev.target?.result as string);
      r.readAsDataURL(f);
    };

  const toggle = (list: string[], setList: (v: string[]) => void, s: string) =>
    setList(list.includes(s) ? list.filter((x) => x !== s) : [...list, s]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!api.getToken()) { toast.error(t("ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಮಾಡಿ", "Please login first")); router.push("/login"); return; }
    if (!name.trim()) { toast.error(t("ಅಭ್ಯರ್ಥಿಯ ಹೆಸರು ಅಗತ್ಯ (Applicant name is required)", "Applicant name is required")); return; }
    if (!MOBILE_RE.test(mobile.trim())) { toast.error(t("ಸರಿಯಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ನಂಬರ್ ನಮೂದಿಸಿ (Enter a valid 10-digit mobile number)", "Enter a valid 10-digit mobile number")); return; }
    if (whatsapp.trim() && !MOBILE_RE.test(whatsapp.trim())) { toast.error(t("ಸರಿಯಾದ 10 ಅಂಕಿಯ ವಾಟ್ಸ್‌ಆಪ್ ನಂಬರ್ ನಮೂದಿಸಿ (Enter a valid 10-digit WhatsApp number)", "Enter a valid 10-digit WhatsApp number")); return; }
    if (!gender) { toast.error(t("ಲಿಂಗ ಆಯ್ಕೆ ಮಾಡಿ (Select gender)", "Select gender")); return; }
    const ageNum = parseInt(age, 10);
    if (!ageNum || ageNum <= 0) { toast.error(t("ವಯಸ್ಸು ನಮೂದಿಸಿ (Enter age)", "Enter age")); return; }
    if (deliveryTypes.length === 0) { toast.error(t("ಡೆಲಿವರಿ ವಿಧ ಆಯ್ಕೆ ಮಾಡಿ (Select at least one delivery type)", "Select at least one delivery type")); return; }
    if (!experience) { toast.error(t("ಅನುಭವ ಆಯ್ಕೆ ಮಾಡಿ (Select experience)", "Select experience")); return; }
    if (!vehicle) { toast.error(t("ವಾಹನ ಲಭ್ಯತೆ ಆಯ್ಕೆ ಮಾಡಿ (Select vehicle availability)", "Select vehicle availability")); return; }
    if (!licence) { toast.error(t("ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್ ಆಯ್ಕೆ ಮಾಡಿ (Select driving licence status)", "Select driving licence status")); return; }
    if (!workType) { toast.error(t("ಕೆಲಸದ ರೀತಿ ಆಯ್ಕೆ ಮಾಡಿ (Select work type)", "Select work type")); return; }
    if (!preferredLocation.trim()) { toast.error(t("ಆದ್ಯತೆಯ ಕೆಲಸದ ಸ್ಥಳ ನಮೂದಿಸಿ (Enter preferred work location)", "Enter preferred work location")); return; }
    if (images.length === 0) { toast.error(t("ಪ್ರೊಫೈಲ್ ಫೋಟೋ ಅಗತ್ಯ (Profile photo is required)", "Profile photo is required")); return; }

    setLoading(true);
    try {
      const details = {
        gender,
        age,
        deliveryTypes,
        experience,
        vehicleAvailability: vehicle,
        drivingLicence: licence,
        workType,
        preferredLocation: preferredLocation.trim(),
        paymentBasis: paymentBasis || null,
        availableHours: hours.length > 0 ? hours : null,
        private: {
          ownerName: name.trim(),
          mobile: mobile.trim(),
          whatsapp: whatsapp.trim() || null,
        },
      };

      const rateInfo = charge ? `${charge.trim()} ${paymentBasis}`.trim() : null;

      await api.createListing(
        {
          title: name.trim(),
          category: categoryId,
          description: description.trim() || null,
          location: preferredLocation.trim(),
          district: loc.district,
          taluk: loc.taluk || null,
          pincode: loc.pincode || null,
          age: String(ageNum),
          experience,
          rateInfo,
          skill: deliveryTypes.join(", "),
          details: JSON.stringify(details),
        },
        images.length > 0 ? images : undefined,
        aadhaar ? [aadhaar] : undefined,
        licenceImage ? [licenceImage] : undefined
      );
      toast.success(t("ಅರ್ಜಿ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ (Application submitted successfully)", "Application submitted successfully"));
      setTimeout(() => router.push(`/category/${categoryId}`), 1200);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("ಸಲ್ಲಿಕೆ ವಿಫಲ (Submission failed)", "Submission failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* ── 1. Basic details ── */}
      <Section title={t("1. ಮೂಲ ವಿವರಗಳು", "1. Basic Details")}>
        <Field label={t("ಅಭ್ಯರ್ಥಿಯ ಹೆಸರು (Applicant Name)", "Applicant Name")} value={name} onChange={setName} required />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Field label={t("ಮೊಬೈಲ್ ನಂಬರ್ (Mobile Number)", "Mobile Number")} value={mobile} onChange={setMobile} type="tel" placeholder="10 ಅಂಕಿಯ ನಂಬರ್ / 10-digit number" required />
          <Field label={t("ವಾಟ್ಸ್‌ಆಪ್ ನಂಬರ್ (ಐಚ್ಛಿಕ) (WhatsApp Number - optional)", "WhatsApp Number (optional)")} value={whatsapp} onChange={setWhatsapp} type="tel" />
          <Field label={t("ವಯಸ್ಸು (Age)", "Age")} value={age} onChange={setAge} type="number" required />
        </div>
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2">{t("ಲಿಂಗ (Gender)", "Gender")} <span className="text-destructive">*</span></p>
          <div className="flex flex-wrap gap-2">
            {GENDERS.map((g) => (
              <button key={g} type="button" onClick={() => setGender(g)}
                className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition ${gender === g ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>{g}</button>
            ))}
          </div>
        </div>
      </Section>

      {/* ── 2. Delivery types ── */}
      <Section title={t("2. ಡೆಲಿವರಿ ವಿಧ (Delivery Type)", "2. Delivery Type")}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {DELIVERY_TYPES.map(({ label, icon }) => (
            <button key={label} type="button" onClick={() => toggle(deliveryTypes, setDeliveryTypes, label)}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-medium text-left transition ${deliveryTypes.includes(label) ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>
              <span className="text-base">{icon}</span>{label}
            </button>
          ))}
        </div>
      </Section>

      {/* ── 3. Experience & work type ── */}
      <Section title={t("3. ಅನುಭವ ಮತ್ತು ಕೆಲಸದ ರೀತಿ (Experience & Work Type)", "3. Experience & Work Type")}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <SelectField label={t("ಅನುಭವ (Experience)", "Experience")} value={experience} onChange={setExperience} options={EXPERIENCE} />
          <SelectField label={t("ಕೆಲಸದ ರೀತಿ (Work Type)", "Work Type")} value={workType} onChange={setWorkType} options={WORK_TYPES} />
        </div>
      </Section>

      {/* ── 4. Vehicle & licence ── */}
      <Section title={t("4. ವಾಹನ ಮತ್ತು ಲೈಸೆನ್ಸ್ (Vehicle & Licence)", "4. Vehicle & Licence")}>
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2">{t("ವಾಹನ ಲಭ್ಯತೆ (Vehicle Availability)", "Vehicle Availability")} <span className="text-destructive">*</span></p>
          <div className="flex flex-wrap gap-2">
            {VEHICLES.map((v) => (
              <button key={v} type="button" onClick={() => setVehicle(v)}
                className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition ${vehicle === v ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>{v}</button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2">{t("ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್ (Driving Licence)", "Driving Licence")} <span className="text-destructive">*</span></p>
          <div className="flex flex-wrap gap-2">
            {LICENCE_OPTS.map((o) => (
              <button key={o} type="button" onClick={() => setLicence(o)}
                className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition ${licence === o ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>{o}</button>
            ))}
          </div>
        </div>
        {licence === LICENCE_OPTS[0] && (
          <div>
            <p className="text-xs text-muted-foreground mb-2">{t("ಲೈಸೆನ್ಸ್ ಫೋಟೋ (ಐಚ್ಛಿಕ, ಖಾಸಗಿ) (Licence photo - optional, private)", "Licence photo (optional, private)")}</p>
            <label className="block w-28 h-20 border border-dashed border-border rounded-xl overflow-hidden cursor-pointer hover:border-primary">
              {licencePreview ? <img src={licencePreview} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-muted-foreground"><Camera size={20} /></div>}
              <input ref={licenceRef} type="file" accept="image/*" className="hidden" onChange={handlePrivateSelect(setLicenceImage, setLicencePreview)} />
            </label>
          </div>
        )}
      </Section>

      {/* ── 5. Location & payment ── */}
      <Section title={t("5. ಸ್ಥಳ ಮತ್ತು ಸಂಭಳ (Location & Payment)", "5. Location & Payment")}>
        <Field label={t("ಆದ್ಯತೆಯ ಕೆಲಸದ ಸ್ಥಳ — ಹಳ್ಳಿ/ಪಟ್ಟಣ/ಜಿಲ್ಲೆ (Preferred Work Location)", "Preferred Work Location (village/city/district)")} value={preferredLocation} onChange={setPreferredLocation} required />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label={t("ನಿರೀಕ್ಷಿತ ಸಂಬಳ / ಡೆಲಿವರಿ ಶುಲ್ಕ ₹ (Expected Salary / Delivery Charges ₹)", "Expected Salary / Delivery Charges ₹")} value={charge} onChange={setCharge} type="number" />
          <SelectField label={t("ಪಾವತಿ ಆಧಾರ (Payment Basis)", "Payment Basis")} value={paymentBasis} onChange={setPaymentBasis} options={PAYMENT_BASES} />
        </div>
        <LocationFields value={loc} onChange={setLoc} />
      </Section>

      {/* ── 6. Working hours ── */}
      <Section title={t("6. ಲಭ್ಯ ಕೆಲಸದ ಸಮಯ (Available Working Hours)", "6. Available Working Hours")}>
        <div className="flex flex-wrap gap-2">
          {HOURS.map((h) => (
            <button key={h} type="button" onClick={() => toggle(hours, setHours, h)}
              className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition ${hours.includes(h) ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>{h}</button>
          ))}
        </div>
      </Section>

      {/* ── 7. Photos ── */}
      <Section title={t("7. ಫೋಟೋಗಳು (Photos)", "7. Photos")}>
        <p className="text-xs text-muted-foreground -mt-1 mb-2">{t("ಪ್ರೊಫೈಲ್ ಫೋಟೋ (ಅಗತ್ಯ) ಮತ್ತು ವಾಹನ ಫೋಟೋ (ಐಚ್ಛಿಕ) — ಗರಿಷ್ಠ 5 (Profile photo required, vehicle photo optional — max 5)", "Profile photo required, vehicle photo optional — max 5")}</p>
        <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={handleImageSelect} className="hidden" />
        <div className="flex gap-2.5 flex-wrap">
          {previews.map((p, i) => (
            <div key={i} className="relative w-20 h-20">
              <img src={p} alt="" className="w-full h-full object-cover rounded-xl border border-border" />
              <button type="button" onClick={() => { setImages((a) => a.filter((_, j) => j !== i)); setPreviews((a) => a.filter((_, j) => j !== i)); }} className="absolute -top-2 -right-2 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center"><X size={12} /></button>
            </div>
          ))}
          {images.length < 5 && (
            <button type="button" onClick={() => fileInputRef.current?.click()} className="w-20 h-20 border border-dashed border-border rounded-xl flex flex-col items-center justify-center text-muted-foreground hover:border-primary hover:text-primary bg-muted/30 transition">
              {images.length === 0 ? <Camera size={22} /> : <Plus size={18} />}
              <span className="text-xs mt-1">{images.length === 0 ? t("ಸೇರಿಸಿ", "Add") : t("ಇನ್ನಷ್ಟು", "More")}</span>
            </button>
          )}
        </div>
        <div className="mt-4">
          <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
            <Lock size={11} className="shrink-0" />
            {t("ಆಧಾರ್ ಕಾರ್ಡ್ (ಐಚ್ಛಿಕ) — ಖಾಸಗಿ, ಇತರರಿಗೆ ಕಾಣಿಸುವುದಿಲ್ಲ (Aadhaar card - optional, private)", "Aadhaar card (optional) — private, not shown publicly")}
          </p>
          <label className="block w-28 h-20 border border-dashed border-border rounded-xl overflow-hidden cursor-pointer hover:border-primary">
            {aadhaarPreview ? <img src={aadhaarPreview} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-muted-foreground"><FileText size={20} /></div>}
            <input ref={aadhaarRef} type="file" accept="image/*" className="hidden" onChange={handlePrivateSelect(setAadhaar, setAadhaarPreview)} />
          </label>
        </div>
      </Section>

      {/* ── 8. Contact (locked) ── */}
      <Section title={t("8. ಸಂಪರ್ಕ ವಿವರ (ಪಾವತಿ ನಂತರ)", "8. Contact Details (after unlock)")}>
        <p className="text-xs text-muted-foreground -mt-1 mb-2 flex items-center gap-1">
          <Lock size={11} className="shrink-0" />
          {t("ಈ ವಿವರಗಳು ಗ್ರಾಹಕರಿಗೆ ಅನ್‌ಲಾಕ್ ನಂತರ ಮಾತ್ರ ಕಾಣಿಸುತ್ತವೆ (Shown to customers only after unlock)", "Shown to customers only after unlock")}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label={t("ಮೊಬೈಲ್ ನಂಬರ್ (Mobile Number)", "Mobile Number")} value={mobile} onChange={setMobile} type="tel" placeholder="+91 XXXXX XXXXX" />
          <Field label="WhatsApp" value={whatsapp} onChange={setWhatsapp} type="tel" placeholder="+91 XXXXX XXXXX" />
        </div>
      </Section>

      {/* ── 9. Additional details ── */}
      <Section title={t("9. ಹೆಚ್ಚಿನ ವಿವರಗಳು (ಐಚ್ಛಿಕ) (Additional Details - optional)", "9. Additional Details (Optional)")}>
        <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder={t("ಹೆಚ್ಚಿನ ಮಾಹಿತಿ... (Any additional information...)", "Any additional information...")} rows={3} />
      </Section>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={loading} className="bg-primary px-8 h-11 font-medium">
          {loading ? <>{t("ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...", "Submitting...")}<LeafDots className="ml-1.5" /></> : t("ಅರ್ಜಿ ಸಲ್ಲಿಸಿ (Apply Now)", "Apply Now")}
        </Button>
      </div>
    </form>
  );
}

// ── Small helpers (same as ServiceForm) ──────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-card rounded-xl p-4 sm:p-5 border border-border shadow-sm space-y-3">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      {children}
    </div>
  );
}

function Field({ label, value, onChange, type = "text", placeholder, required }: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; placeholder?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs sm:text-sm font-medium text-foreground mb-1 block">
        {label}{required && <span className="text-destructive"> *</span>}
      </label>
      <Input value={value} onChange={(e) => onChange(sanitizeByType(e.target.value, { type, key: label }))} type={type === "number" ? "text" : type} inputMode={type === "number" || type === "tel" ? "numeric" : undefined} placeholder={placeholder || label} className="h-10 sm:h-11" />
    </div>
  );
}

function SelectField({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: string[];
}) {
  return (
    <div>
      <label className="text-xs sm:text-sm font-medium text-foreground mb-1 block">{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full h-10 sm:h-11 rounded-md border border-border bg-card text-foreground px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30">
        <option value="">ಆಯ್ಕೆ ಮಾಡಿ / Select</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}
