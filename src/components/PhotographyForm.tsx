"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, Plus, X, Lock } from "lucide-react";
import { LeafDots } from "@/components/LeafLoader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useLang } from "@/lib/lang-context";
import LocationFields, { type LocationValue } from "@/components/LocationFields";
import { sanitizeByType } from "@/lib/fieldSanitize";

// ─── FORM 7: Photography / Photo Studio (ಫೋಟೋಗ್ರಫಿ / ಫೋಟೋ ಸ್ಟುಡಿಯೋ) ─────────

const WORK_CATEGORIES = [
  { label: "ಫೋಟೋಗ್ರಾಫರ್ (Photographer)", icon: "📷" },
  { label: "ವೀಡಿಯೋಗ್ರಾಫರ್ (Videographer)", icon: "🎥" },
  { label: "ಸ್ಟುಡಿಯೋ ಸಹಾಯಕ (Photo Studio Assistant)", icon: "🧑‍🤝‍🧑" },
  { label: "ಫೋಟೋ ಎಡಿಟರ್ (Photo Editor)", icon: "🖥️" },
  { label: "ಆಲ್ಬಮ್ ಡಿಸೈನರ್ (Album Designer)", icon: "📔" },
  { label: "ಮದುವೆ ಫೋಟೋಗ್ರಾಫರ್ (Wedding Photographer)", icon: "💍" },
  { label: "ಡ್ರೋನ್ ಆಪರೇಟರ್ (Drone Operator)", icon: "🚁" },
  { label: "ಇತರ (Other)", icon: "➕" },
];

const EXPERIENCE = [
  "ಹೊಸ / ಅನುಭವಿ (Fresher)",
  "1–3 ವರ್ಷ (1–3 Years)",
  "3–5 ವರ್ಷ (3–5 Years)",
  "5+ ವರ್ಷ (5+ Years)",
];

const SKILLS = [
  "ಮದುವೆ ಫೋಟೋಗ್ರಫಿ (Wedding Photography)",
  "ಸಂಬಂಧ ಫೋಟೋಗ್ರಫಿ (Engagement Photography)",
  "ಹುಟ್ಟುಹಬ್ಬ ಫೋಟೋಗ್ರಫಿ (Birthday Photography)",
  "ಕಾರ್ಯಕ್ರಮ ಫೋಟೋಗ್ರಫಿ (Event Photography)",
  "ವೀಡಿಯೊ ಶೂಟಿಂಗ್ (Video Shooting)",
  "ಫೋಟೋ ಎಡಿಟಿಂಗ್ (Photo Editing)",
  "ಆಲ್ಬಮ್ ಡಿಸೈನಿಂಗ್ (Album Designing)",
];

const WORK_TYPES = [
  "ಪೂರ್ಣ ಸಮಯ ಕೆಲಸ (Full-Time Job)",
  "ಅರೆ ಸಮಯ ಕೆಲಸ (Part-Time Job)",
  "ದಿನದ ಆಧಾರ (Daily Basis)",
  "ಕಾರ್ಯಕ್ರಮ ಆಧಾರ (Event Basis)",
  "ತಿಂಗಳ ಸಂಬಳ (Monthly Salary)",
];

const PAYMENT_BASES = [
  "ದಿನಕ್ಕೆ (Per Day)",
  "ಕಾರ್ಯಕ್ರಮಕ್ಕೆ (Per Event)",
  "ತಿಂಗಳಿಗೆ (Per Month)",
  "ಪ್ರಾಜೆಕ್ಟ್‌ಗೆ (Per Project)",
];

const EQUIPMENT = [
  { key: "ownCamera", label: "ಸ್ವಂತ ಕ್ಯಾಮೆರಾ (Own Camera)", icon: "📷" },
  { key: "ownLaptop", label: "ಸ್ವಂತ ಲ್ಯಾಪ್‌ಟಾಪ್ (Own Laptop)", icon: "💻" },
  { key: "ownDrone", label: "ಸ್ವಂತ ಡ್ರೋನ್ (Own Drone)", icon: "🚁" },
  { key: "editingSoftware", label: "ಎಡಿಟಿಂಗ್ ಸಾಫ್ಟ್‌ವೇರ್ ಜ್ಞಾನ (Editing Software Knowledge)", icon: "🖥️" },
];

const YES_NO = ["ಹೌದು (Yes)", "ಇಲ್ಲ (No)"];

const MOBILE_RE = /^[6-9]\d{9}$/;

export default function PhotographyForm({ categoryId }: { categoryId: string }) {
  const router = useRouter();
  const { t } = useLang();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);
  const [loc, setLoc] = useState<LocationValue>({ pincode: "", district: "", taluk: "", area: "" });

  // ── Form state ──
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [workCategory, setWorkCategory] = useState("");
  const [experience, setExperience] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [equipment, setEquipment] = useState<Record<string, string>>({});
  const [workType, setWorkType] = useState("");
  const [charge, setCharge] = useState("");
  const [paymentBasis, setPaymentBasis] = useState("");
  const [workLocation, setWorkLocation] = useState("");
  const [description, setDescription] = useState("");

  // ── Images (profile + portfolio, public) ──
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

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

  const toggleSkill = (s: string) =>
    setSkills((p) => p.includes(s) ? p.filter((x) => x !== s) : [...p, s]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!api.getToken()) { toast.error(t("ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಮಾಡಿ", "Please login first")); router.push("/login"); return; }
    if (!name.trim()) { toast.error(t("ಅಭ್ಯರ್ಥಿಯ ಹೆಸರು ಅಗತ್ಯ (Applicant name is required)", "Applicant name is required")); return; }
    if (!MOBILE_RE.test(mobile.trim())) { toast.error(t("ಸರಿಯಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ನಂಬರ್ ನಮೂದಿಸಿ (Enter a valid 10-digit mobile number)", "Enter a valid 10-digit mobile number")); return; }
    if (whatsapp.trim() && !MOBILE_RE.test(whatsapp.trim())) { toast.error(t("ಸರಿಯಾದ 10 ಅಂಕಿಯ ವಾಟ್ಸ್‌ಆಪ್ ನಂಬರ್ ನಮೂದಿಸಿ (Enter a valid 10-digit WhatsApp number)", "Enter a valid 10-digit WhatsApp number")); return; }
    if (!workCategory) { toast.error(t("ಕೆಲಸದ ವಿಧ ಆಯ್ಕೆ ಮಾಡಿ (Select work category)", "Select work category")); return; }
    if (!experience) { toast.error(t("ಅನುಭವ ಆಯ್ಕೆ ಮಾಡಿ (Select experience)", "Select experience")); return; }
    if (skills.length === 0) { toast.error(t("ಕನಿಷ್ಠ ಒಂದು ಕೌಶಲ ಆಯ್ಕೆ ಮಾಡಿ (Select at least one skill)", "Select at least one skill")); return; }
    if (!workType) { toast.error(t("ಕೆಲಸದ ರೀತಿ ಆಯ್ಕೆ ಮಾಡಿ (Select work type)", "Select work type")); return; }
    if (!workLocation.trim()) { toast.error(t("ಕೆಲಸದ ಸ್ಥಳ ನಮೂದಿಸಿ (Enter work location)", "Enter work location")); return; }

    setLoading(true);
    try {
      const equipmentAvailability: Record<string, string | null> = {};
      EQUIPMENT.forEach((eq) => {
        equipmentAvailability[eq.key] = equipment[eq.key] || null;
      });

      const details = {
        workCategory,
        skills,
        experience,
        equipmentAvailability,
        workType,
        workLocation: workLocation.trim(),
        paymentBasis: paymentBasis || null,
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
          location: workLocation.trim(),
          district: loc.district,
          taluk: loc.taluk || null,
          pincode: loc.pincode || null,
          experience,
          rateInfo,
          skill: [workCategory, ...skills].join(", "),
          details: JSON.stringify(details),
        },
        images.length > 0 ? images : undefined
      );
      toast.success(t("ಪೋಸ್ಟ್ ಯಶಸ್ವಿಯಾಗಿ ಮಾಡಲಾಗಿದೆ (Posted successfully)", "Posted successfully"));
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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label={t("ಮೊಬೈಲ್ ನಂಬರ್ (Mobile Number)", "Mobile Number")} value={mobile} onChange={setMobile} type="tel" placeholder="10 ಅಂಕಿಯ ನಂಬರ್ / 10-digit number" required />
          <Field label={t("ವಾಟ್ಸ್‌ಆಪ್ ನಂಬರ್ (ಐಚ್ಛಿಕ) (WhatsApp Number - optional)", "WhatsApp Number (optional)")} value={whatsapp} onChange={setWhatsapp} type="tel" />
        </div>
      </Section>

      {/* ── 2. Work category ── */}
      <Section title={t("2. ಕೆಲಸದ ವಿಧ (Work Category)", "2. Work Category")}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {WORK_CATEGORIES.map(({ label, icon }) => (
            <button key={label} type="button" onClick={() => setWorkCategory(label)}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-medium text-left transition ${workCategory === label ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>
              <span className="text-base">{icon}</span>{label}
            </button>
          ))}
        </div>
      </Section>

      {/* ── 3. Experience ── */}
      <Section title={t("3. ಅನುಭವ (Experience)", "3. Experience")}>
        <div className="flex flex-wrap gap-2">
          {EXPERIENCE.map((x) => (
            <button key={x} type="button" onClick={() => setExperience(x)}
              className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition ${experience === x ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>{x}</button>
          ))}
        </div>
      </Section>

      {/* ── 4. Skills ── */}
      <Section title={t("4. ಕೌಶಲಗಳು (Skills)", "4. Skills")}>
        <div className="flex flex-wrap gap-2">
          {SKILLS.map((s) => (
            <button key={s} type="button" onClick={() => toggleSkill(s)}
              className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition ${skills.includes(s) ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>{s}</button>
          ))}
        </div>
      </Section>

      {/* ── 5. Equipment ── */}
      <Section title={t("5. ಸಲಕರಣೆ ಲಭ್ಯತೆ (Equipment Availability)", "5. Equipment Availability")}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {EQUIPMENT.map((eq) => (
            <div key={eq.key} className="p-3 rounded-xl border border-border">
              <p className="text-xs sm:text-sm font-medium text-foreground mb-2">{eq.icon} {eq.label}</p>
              <div className="flex gap-2">
                {YES_NO.map((o) => (
                  <button key={o} type="button" onClick={() => setEquipment((p) => ({ ...p, [eq.key]: o }))}
                    className={`flex-1 h-9 rounded-lg border text-sm font-medium transition ${(equipment[eq.key] || "") === o ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>{o}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── 6. Work type & payment ── */}
      <Section title={t("6. ಕೆಲಸದ ರೀತಿ ಮತ್ತು ಸಂಭಳ (Work Type & Payment)", "6. Work Type & Payment")}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <SelectField label={t("ಕೆಲಸದ ರೀತಿ (Work Type)", "Work Type")} value={workType} onChange={setWorkType} options={WORK_TYPES} />
          <SelectField label={t("ಪಾವತಿ ಆಧಾರ (Payment Basis)", "Payment Basis")} value={paymentBasis} onChange={setPaymentBasis} options={PAYMENT_BASES} />
        </div>
        <Field label={t("ನಿರೀಕ್ಷಿತ ಸಂಬಳ / ಶುಲ್ಕ ₹ (Expected Salary / Charges ₹)", "Expected Salary / Charges ₹")} value={charge} onChange={setCharge} type="number" />
      </Section>

      {/* ── 7. Work location ── */}
      <Section title={t("7. ಕೆಲಸದ ಸ್ಥಳ (Work Location)", "7. Work Location")}>
        <Field label={t("ಕೆಲಸದ ಸ್ಥಳ — ಹಳ್ಳಿ/ಪಟ್ಟಣ/ಜಿಲ್ಲೆ (Work Location)", "Work Location (village/city/district)")} value={workLocation} onChange={setWorkLocation} required />
        <LocationFields value={loc} onChange={setLoc} />
      </Section>

      {/* ── 8. Photos ── */}
      <Section title={t("8. ಫೋಟೋಗಳು (Photos)", "8. Photos")}>
        <p className="text-xs text-muted-foreground -mt-1 mb-2">{t("ಪ್ರೊಫೈಲ್ ಫೋಟೋ (ಐಚ್ಛಿಕ) ಮತ್ತು ಹಿಂದಿನ ಕೆಲಸದ ಫೋಟೋಗಳು / ಪೋರ್ಟ್‌ಫೋಲಿಯೊ — ಗರಿಷ್ಠ 5 (Profile photo optional + portfolio — max 5)", "Profile photo (optional) + portfolio / previous work photos — max 5")}</p>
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
      </Section>

      {/* ── 9. Contact (locked) ── */}
      <Section title={t("9. ಸಂಪರ್ಕ ವಿವರ (ಪಾವತಿ ನಂತರ)", "9. Contact Details (after unlock)")}>
        <p className="text-xs text-muted-foreground -mt-1 mb-2 flex items-center gap-1">
          <Lock size={11} className="shrink-0" />
          {t("ಈ ವಿವರಗಳು ಗ್ರಾಹಕರಿಗೆ ಅನ್‌ಲಾಕ್ ನಂತರ ಮಾತ್ರ ಕಾಣಿಸುತ್ತವೆ (Shown to customers only after unlock)", "Shown to customers only after unlock")}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label={t("ಮೊಬೈಲ್ ನಂಬರ್ (Mobile Number)", "Mobile Number")} value={mobile} onChange={setMobile} type="tel" placeholder="+91 XXXXX XXXXX" />
          <Field label="WhatsApp" value={whatsapp} onChange={setWhatsapp} type="tel" placeholder="+91 XXXXX XXXXX" />
        </div>
      </Section>

      {/* ── 10. Additional details ── */}
      <Section title={t("10. ಹೆಚ್ಚಿನ ವಿವರಗಳು (ಐಚ್ಛಿಕ) (Additional Details - optional)", "10. Additional Details (Optional)")}>
        <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder={t("ಹೆಚ್ಚಿನ ಮಾಹಿತಿ... (Any additional information...)", "Any additional information...")} rows={3} />
      </Section>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={loading} className="bg-primary px-8 h-11 font-medium">
          {loading ? <>{t("ಪೋಸ್ಟ್ ಆಗುತ್ತಿದೆ...", "Posting...")}<LeafDots className="ml-1.5" /></> : t("ಪೋಸ್ಟ್ ಮಾಡಿ (Post Now)", "Post Now")}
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
