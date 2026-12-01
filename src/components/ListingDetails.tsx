"use client";
import { useLang } from "@/lib/lang-context";

/**
 * Generic renderer for a listing's `details` JSON (non-property categories:
 * services, livestock, vehicles, pets, equipment). Shows all meaningful public
 * attributes, arrays (service types, facilities) as chips, and the locked
 * owner-contact block from details.private exactly like PropertyDetails —
 * contact only appears when the backend returned the private block (unlocked).
 */

// Human labels for known detail keys (kn / en). Unknown keys fall back to a
// prettified version of the key, so nothing is silently dropped.
const LABELS: Record<string, [string, string]> = {
  mode: ["ಪ್ರಕಾರ", "Type"],
  listingType: ["ಪ್ರಕಾರ", "Type"],
  propertyType: ["ಆಸ್ತಿ ವಿಧ", "Property Type"],
  bhk: ["BHK", "BHK"],
  size: ["ವಿಸ್ತೀರ್ಣ", "Size"],
  areaUnit: ["ಘಟಕ", "Area Unit"],
  furnishing: ["ಸಜ್ಜೀಕರಣ", "Furnishing"],
  condition: ["ಸ್ಥಿತಿ", "Condition"],
  deposit: ["ಠೇವಣಿ", "Deposit"],
  maintenance: ["ನಿರ್ವಹಣೆ", "Maintenance"],
  availableFrom: ["ಲಭ್ಯ ದಿನಾಂಕ", "Available From"],
  leaseDuration: ["ಅವಧಿ", "Lease Duration"],
  leaseStart: ["ಆರಂಭ", "Lease Start"],
  leaseEnd: ["ಕೊನೆ", "Lease End"],
  negotiable: ["ಚೌಕಾಸಿ", "Negotiable"],
  // livestock
  teeth: ["ಹಲ್ಲಿನ ವಿವರ", "Teeth"],
  gender: ["ಲಿಂಗ", "Gender"],
  quantity: ["ಸಂಖ್ಯೆ", "Quantity"],
  weight: ["ತೂಕ", "Weight"],
  health: ["ಆರೋಗ್ಯ", "Health"],
  pregnancy: ["ಗರ್ಭಿಣಿ", "Pregnancy"],
  milkYield: ["ಹಾಲು/ದಿನ", "Milk/Day"],
  calvings: ["ಕರು ಹಾಕಿದ ಸಂಖ್ಯೆ", "Calvings"],
  farmWork: ["ಕೃಷಿ ಕೆಲಸ", "Farm Work"],
  sellerType: ["ಮಾರಾಟಗಾರ ವಿಧ", "Seller Type"],
  priceType: ["ಬೆಲೆ ವಿಧ", "Price Type"],
  totalPrice: ["ಒಟ್ಟು ಬೆಲೆ", "Total Price"],
  // pets
  color: ["ಬಣ್ಣ", "Color"],
  vaccination: ["ಲಸಿಕೆ", "Vaccination"],
  // services
  workType: ["ಕೆಲಸದ ರೀತಿ", "Work Type"],
  hasLicence: ["ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್", "Driving Licence"],
  materialBy: ["ಸಾಮಗ್ರಿ", "Material Supplied By"],
  cameraType: ["ಕ್ಯಾಮೆರಾ ವಿಧ", "Camera Type"],
  pricingBasis: ["ದರ ಆಧಾರ", "Pricing Basis"],
  homeVisit: ["ಮನೆ ಭೇಟಿ", "Home Visit"],
  workingHours: ["ಕೆಲಸದ ಸಮಯ", "Working Hours"],
  // delivery boys (FORM 8) + photography (FORM 7)
  age: ["ವಯಸ್ಸು", "Age"],
  vehicleAvailability: ["ವಾಹನ ಲಭ್ಯತೆ", "Vehicle Availability"],
  drivingLicence: ["ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್", "Driving Licence"],
  preferredLocation: ["ಆದ್ಯತೆಯ ಕೆಲಸದ ಸ್ಥಳ", "Preferred Work Location"],
  paymentBasis: ["ಪಾವತಿ ಆಧಾರ", "Payment Basis"],
  workCategory: ["ಕೆಲಸದ ವಿಧ", "Work Category"],
  workLocation: ["ಕೆಲಸದ ಸ್ಥಳ", "Work Location"],
  // vehicle
  brand: ["ಬ್ರ್ಯಾಂಡ್", "Brand"],
  vehicleNumber: ["ವಾಹನ ಸಂಖ್ಯೆ", "Vehicle No."],
  fuel: ["ಇಂಧನ", "Fuel"],
  rentType: ["ದರ ಆಧಾರ", "Rent Type"],
  // equipment
  year: ["ವರ್ಷ", "Year"],
  deliveryAvailable: ["ಡೆಲಿವರಿ", "Delivery"],
  operatorAvailable: ["ಆಪರೇಟರ್", "Operator"],
  fuelIncluded: ["ಇಂಧನ ಸೇರಿದೆ", "Fuel Included"],
};

// Keys handled specially or not worth showing as a plain row.
const SKIP = new Set(["private", "serviceTypes", "facilities", "houseRules", "agriLand", "fullAddress", "deliveryTypes", "skills", "availableHours", "equipmentAvailability"]);

function prettify(key: string): string {
  return key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
}

export default function ListingDetails({ detailsJson }: { detailsJson?: string }) {
  const { t, lang } = useLang();

  let d: Record<string, unknown> | null = null;
  try {
    d = detailsJson ? (JSON.parse(detailsJson) as Record<string, unknown>) : null;
  } catch {
    d = null;
  }
  if (!d) return null;

  const label = (k: string) => {
    const l = LABELS[k];
    return l ? (lang === "en" ? l[1] : l[0]) : prettify(k);
  };

  // Plain scalar rows (string/number, non-empty, not skipped).
  const rows: [string, string][] = [];
  for (const [k, v] of Object.entries(d)) {
    if (SKIP.has(k)) continue;
    if (v == null || v === "") continue;
    if (typeof v === "object") continue;
    rows.push([label(k), String(v)]);
  }

  const serviceTypes = Array.isArray(d.serviceTypes) ? (d.serviceTypes as string[]) : [];
  const facilities = Array.isArray(d.facilities) ? (d.facilities as string[]) : [];
  const houseRules = (d.houseRules as Record<string, string> | null) || null;
  const deliveryTypes = Array.isArray(d.deliveryTypes) ? (d.deliveryTypes as string[]) : [];
  const skills = Array.isArray(d.skills) ? (d.skills as string[]) : [];
  const availableHours = Array.isArray(d.availableHours) ? (d.availableHours as string[]) : [];
  const equipment = (d.equipmentAvailability as Record<string, string> | null) || null;

  const EQUIPMENT_LABELS: Record<string, [string, string]> = {
    ownCamera: ["ಸ್ವಂತ ಕ್ಯಾಮೆರಾ (Own Camera)", "Own Camera"],
    ownLaptop: ["ಸ್ವಂತ ಲ್ಯಾಪ್‌ಟಾಪ್ (Own Laptop)", "Own Laptop"],
    ownDrone: ["ಸ್ವಂತ ಡ್ರೋನ್ (Own Drone)", "Own Drone"],
    editingSoftware: ["ಎಡಿಟಿಂಗ್ ಸಾಫ್ಟ್‌ವೇರ್ ಜ್ಞಾನ (Editing Software)", "Editing Software"],
  };

  return (
    <div className="space-y-4">
      {/* Attribute rows */}
      {rows.length > 0 && (
        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
          <h3 className="text-base font-semibold text-foreground mb-4">{t("ವಿವರಗಳು (Details)", "Details")}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {rows.map(([lbl, v], i) => (
              <div key={i} className="flex items-center justify-between gap-2 p-3 bg-muted rounded-lg">
                <span className="text-xs text-muted-foreground">{lbl}</span>
                <span className="text-sm font-medium text-card-foreground text-right">{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Service types */}
      {serviceTypes.length > 0 && (
        <ChipBlock title={t("ಸೇವೆಯ ವಿಧ (Service Types)", "Service Types")} items={serviceTypes} />
      )}

      {/* Delivery types (FORM 8) */}
      {deliveryTypes.length > 0 && (
        <ChipBlock title={t("ಡೆಲಿವರಿ ವಿಧ (Delivery Types)", "Delivery Types")} items={deliveryTypes} />
      )}

      {/* Skills (FORM 7) */}
      {skills.length > 0 && (
        <ChipBlock title={t("ಕೌಶಲಗಳು (Skills)", "Skills")} items={skills} />
      )}

      {/* Available working hours (FORM 8) */}
      {availableHours.length > 0 && (
        <ChipBlock title={t("ಲಭ್ಯ ಕೆಲಸದ ಸಮಯ (Available Hours)", "Available Hours")} items={availableHours} />
      )}

      {/* Equipment availability (FORM 7) */}
      {equipment && Object.values(equipment).some(Boolean) && (
        <ChipBlock
          title={t("ಸಲಕರಣೆ ಲಭ್ಯತೆ (Equipment Availability)", "Equipment Availability")}
          items={Object.entries(equipment)
            .filter(([, v]) => v)
            .map(([k, v]) => {
              const l = EQUIPMENT_LABELS[k];
              const label = l ? (lang === "en" ? l[1] : l[0]) : k;
              return `${label}: ${v}`;
            })}
          highlight
        />
      )}

      {/* Facilities */}
      {facilities.length > 0 && (
        <ChipBlock title={t("ಸೌಲಭ್ಯಗಳು (Facilities)", "Facilities")} items={facilities} highlight />
      )}

      {/* House rules */}
      {houseRules && Object.values(houseRules).some(Boolean) && (
        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
          <h3 className="text-base font-semibold text-foreground mb-4">{t("ಮನೆ ನಿಯಮಗಳು (House Rules)", "House Rules")}</h3>
          <div className="flex flex-wrap gap-2">
            {houseRules.familyAllowed && <Chip label={`${t("ಕುಟುಂಬ", "Family")}: ${houseRules.familyAllowed}`} />}
            {houseRules.bachelorsAllowed && <Chip label={`${t("ಬ್ಯಾಚುಲರ್ಸ್", "Bachelors")}: ${houseRules.bachelorsAllowed}`} />}
            {houseRules.petsAllowed && <Chip label={`${t("ಸಾಕುಪ್ರಾಣಿ", "Pets")}: ${houseRules.petsAllowed}`} />}
          </div>
        </div>
      )}

      {/* NOTE: Owner contact is intentionally NOT rendered here. Contact is
          shown only through the seller card's unlock flow (ContactUnlockModal),
          so it never appears for free until the buyer clicks "Unlock". */}
    </div>
  );
}

function ChipBlock({ title, items, highlight }: { title: string; items: string[]; highlight?: boolean }) {
  return (
    <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
      <h3 className="text-base font-semibold text-foreground mb-4">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((it, i) => <Chip key={i} label={it} highlight={highlight} />)}
      </div>
    </div>
  );
}

function Chip({ label, highlight }: { label: string; highlight?: boolean }) {
  return (
    <span className={`text-xs px-2.5 py-1 rounded-full border ${highlight ? "border-green-300 dark:border-green-800 bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400" : "border-border bg-muted text-card-foreground"}`}>
      {label}
    </span>
  );
}


