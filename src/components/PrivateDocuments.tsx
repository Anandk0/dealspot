"use client";
import { useEffect, useState } from "react";
import { Lock, FileText } from "lucide-react";
import { api } from "@/lib/api";
import { useLang } from "@/lib/lang-context";

/**
 * Owner/admin-only view of a listing's private identity documents
 * (Aadhaar card / driving licence). Fetches them from the dedicated
 * /private-images endpoint; the backend rejects everyone else with 403,
 * and these URLs never appear in the public listing response.
 */
export default function PrivateDocuments({ listingId }: { listingId: number }) {
  const { t } = useLang();
  const [docs, setDocs] = useState<{ aadhaar: string[]; licence: string[] } | null>(null);

  useEffect(() => {
    let cancelled = false;
    api.getPrivateImages(listingId)
      .then((r) => { if (!cancelled) setDocs(r); })
      .catch(() => { if (!cancelled) setDocs(null); });
    return () => { cancelled = true; };
  }, [listingId]);

  if (!docs || (docs.aadhaar.length === 0 && docs.licence.length === 0)) return null;

  return (
    <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
      <h3 className="text-base font-semibold text-foreground mb-1 flex items-center gap-2">
        <Lock size={16} strokeWidth={2} aria-hidden="true" />
        {t("ಖಾಸಗಿ ದಾಖಲೆಗಳು — ಮಾಲೀಕರಿಗೆ ಮಾತ್ರ (Private documents — owner only)", "Private documents — owner only")}
      </h3>
      <p className="text-xs text-muted-foreground mb-4">
        {t("ಈ ದಾಖಲೆಗಳು ಇತರ ಬಳಕೆದಾರರಿಗೆ ಕಾಣಿಸುವುದಿಲ್ಲ (These documents are not visible to other users)", "These documents are not visible to other users")}
      </p>
      <div className="space-y-4">
        {docs.aadhaar.length > 0 && (
          <DocRow title={t("ಆಧಾರ್ ಕಾರ್ಡ್ (Aadhaar Card)", "Aadhaar Card")} urls={docs.aadhaar} />
        )}
        {docs.licence.length > 0 && (
          <DocRow title={t("ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್ (Driving Licence)", "Driving Licence")} urls={docs.licence} />
        )}
      </div>
    </div>
  );
}

function DocRow({ title, urls }: { title: string; urls: string[] }) {
  return (
    <div>
      <p className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
        <FileText size={12} aria-hidden="true" /> {title}
      </p>
      <div className="flex gap-2.5 flex-wrap">
        {urls.map((u, i) => (
          <a key={i} href={u} target="_blank" rel="noreferrer" className="block">
            <img src={u} alt={title} className="w-28 h-20 object-cover rounded-xl border border-border hover:border-primary transition" />
          </a>
        ))}
      </div>
    </div>
  );
}
