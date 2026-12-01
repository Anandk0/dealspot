"use client";
import { useParams, useRouter } from "next/navigation";
import { Camera, Plus, X, MapPin, LocateFixed, Check, Handshake } from "lucide-react";
import LeafLoader, { LeafDots, LoadingBlock } from "@/components/LeafLoader";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useCategories } from "@/lib/useCategories";
import { useLocation } from "@/lib/location-context";
import { api } from "@/lib/api";
import AppLayout from "@/components/AppLayout";
import AgentRegistration from "@/components/AgentRegistration";
import PropertyForm from "@/components/PropertyForm";
import PropertyRentForm from "@/components/PropertyRentForm";
import ServiceForm from "@/components/ServiceForm";
import DeliveryBoysForm from "@/components/DeliveryBoysForm";
import PhotographyForm from "@/components/PhotographyForm";
import LivestockForm from "@/components/LivestockForm";
import VehicleRentForm from "@/components/VehicleRentForm";
import PetForm from "@/components/PetForm";
import AgricultureEquipmentForm from "@/components/AgricultureEquipmentForm";
import LocationFields, { type LocationValue } from "@/components/LocationFields";
import { sanitizeByType } from "@/lib/fieldSanitize";
import { useAgentSystem } from "@/lib/useAgentSystem";
import { useRef, useState } from "react";

export default function CreateListingPage() {
  const params = useParams();
  const router = useRouter();
  const categoryId = params.id as string;
  const { getCategory, getParent, loading: catsLoading } = useCategories();
  const category = getCategory(categoryId);
  const parentCategory = getParent(categoryId);
  const fieldCategoryId = parentCategory?.id ?? categoryId;
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ── All hooks must be before any early return ──
  const { enabled: agentSystemEnabled } = useAgentSystem();
  const { setCoords: setBuyerCoords } = useLocation();
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [loc, setLoc] = useState<LocationValue>({ pincode: "", district: "", taluk: "", area: "" });
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [pinning, setPinning] = useState(false);

  // Early returns AFTER all hooks
  if (categoryId === "agents" || categoryId === "agent") {
    if (!agentSystemEnabled) {
      return (
        <AppLayout>
          <div className="max-w-xl mx-auto px-4 py-20 text-center">
            <Handshake size={32} strokeWidth={1.5} className="mx-auto mb-4 text-muted-foreground" aria-hidden="true" />
            <h1 className="text-lg font-semibold text-foreground">ಏಜೆಂಟ್ ಸೇವೆ ಸದ್ಯಕ್ಕೆ ಲಭ್ಯವಿಲ್ಲ (Agents unavailable)</h1>
            <p className="text-sm text-muted-foreground mt-2">
              ಈ ವೈಶಿಷ್ಟ್ಯವನ್ನು ಆಫ್ ಮಾಡಲಾಗಿದೆ. (This feature has been turned off.)
            </p>
            <Link href="/home" className="inline-block mt-5">
              <Button variant="outline">ಮುಖಪುಟಕ್ಕೆ (Back to Home)</Button>
            </Link>
          </div>
        </AppLayout>
      );
    }
    return (
      <AppLayout>
        <AgentRegistration />
      </AppLayout>
    );
  }

  if (catsLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <LoadingBlock size="sm" />
        </div>
      </AppLayout>
    );
  }

  // Detailed property form for property categories (sales + rent) and all their
  // subcategories (property-sales-house, property-rent-shop, etc.). Match on the
  // slug prefix so it works regardless of parent resolution.
  const isProperty =
    categoryId.startsWith("property") || fieldCategoryId.startsWith("property");
  if (isProperty) {
    // Rent/lease if either the current slug or its parent is the rent family.
    const rent = categoryId.includes("rent") || fieldCategoryId.includes("rent");
    return (
      <AppLayout>
        <div className="max-w-3xl mx-auto px-4 py-4 sm:p-6 pb-28 lg:pb-8">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground mb-4 overflow-x-auto">
            <Link href="/home" className="hover:text-primary shrink-0">ಹೋಮ್</Link>
            <span>/</span>
            {parentCategory && (
              <>
                <Link href={`/category/${parentCategory.id}`} className="hover:text-primary shrink-0">{parentCategory.nameEn}</Link>
                <span>/</span>
              </>
            )}
            <Link href={`/category/${categoryId}`} className="hover:text-primary shrink-0">{category?.nameEn}</Link>
            <span>/</span>
            <span className="text-foreground font-medium shrink-0">ಹೊಸ ಜಾಹೀರಾತು</span>
          </div>
          <h1 className="text-lg sm:text-xl font-semibold text-foreground mb-1">
            {rent ? "ಆಸ್ತಿ ಬಾಡಿಗೆ / ಲೀಸ್ (Property Rent / Lease)" : "ಆಸ್ತಿ ಮಾರಾಟ (Property Sale)"}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mb-5">
            {category?.name} • {category?.nameEn}
          </p>
          {rent ? <PropertyRentForm categoryId={categoryId} /> : <PropertyForm categoryId={categoryId} rent={false} />}
        </div>
      </AppLayout>
    );
  }

  // ── Services (electrician, plumber, carpenter, painter, CCTV, vehicle drivers) ──
  const SERVICE_SLUGS = ["service-electrician", "service-plumber", "service-carpenter", "service-painter", "service-cctv", "Vehicle-Drivers-Hire"];
  if (SERVICE_SLUGS.includes(categoryId) || SERVICE_SLUGS.includes(fieldCategoryId)) {
    const slug = SERVICE_SLUGS.includes(categoryId) ? categoryId : fieldCategoryId;
    return (
      <AppLayout>
        <div className="max-w-3xl mx-auto px-4 py-4 sm:p-6 pb-28 lg:pb-8">
          <FormHeader categoryId={slug} category={category} parentCategory={parentCategory} />
          <ServiceForm categoryId={slug} />
        </div>
      </AppLayout>
    );
  }

  // ── Delivery Boys (FORM 8) ──
  const DELIVERY_SLUGS = ["service-delivery"];
  if (DELIVERY_SLUGS.includes(categoryId) || DELIVERY_SLUGS.includes(fieldCategoryId)) {
    const slug = DELIVERY_SLUGS.includes(categoryId) ? categoryId : fieldCategoryId;
    return (
      <AppLayout>
        <div className="max-w-3xl mx-auto px-4 py-4 sm:p-6 pb-28 lg:pb-8">
          <FormHeader categoryId={slug} category={category} parentCategory={parentCategory} />
          <DeliveryBoysForm categoryId={slug} />
        </div>
      </AppLayout>
    );
  }

  // ── Photography / Photo Studio (FORM 7) ──
  const PHOTO_SLUGS = ["service-photography"];
  if (PHOTO_SLUGS.includes(categoryId) || PHOTO_SLUGS.includes(fieldCategoryId)) {
    const slug = PHOTO_SLUGS.includes(categoryId) ? categoryId : fieldCategoryId;
    return (
      <AppLayout>
        <div className="max-w-3xl mx-auto px-4 py-4 sm:p-6 pb-28 lg:pb-8">
          <FormHeader categoryId={slug} category={category} parentCategory={parentCategory} />
          <PhotographyForm categoryId={slug} />
        </div>
      </AppLayout>
    );
  }

  // ── Livestock (cow, bull, buffalo, goat, sheep) ──
  const LIVESTOCK_SLUGS = ["livestock-cow", "livestock-bull", "livestock-buffalo", "livestock-goat", "livestock-sheep", "ram"];
  if (LIVESTOCK_SLUGS.includes(categoryId) || LIVESTOCK_SLUGS.includes(fieldCategoryId)) {
    const slug = LIVESTOCK_SLUGS.includes(categoryId) ? categoryId : fieldCategoryId;
    return (
      <AppLayout>
        <div className="max-w-3xl mx-auto px-4 py-4 sm:p-6 pb-28 lg:pb-8">
          <FormHeader categoryId={slug} category={category} parentCategory={parentCategory} />
          <LivestockForm categoryId={slug} />
        </div>
      </AppLayout>
    );
  }

  // ── Vehicle rent (car, auto, tempo, mini truck) ──
  const VEHICLE_SLUGS = ["vehicle-car", "vehicle-auto", "vehicle-tempo", "vehicle-mini-truck"];
  if (VEHICLE_SLUGS.includes(categoryId) || VEHICLE_SLUGS.includes(fieldCategoryId)) {
    const slug = VEHICLE_SLUGS.includes(categoryId) ? categoryId : fieldCategoryId;
    return (
      <AppLayout>
        <div className="max-w-3xl mx-auto px-4 py-4 sm:p-6 pb-28 lg:pb-8">
          <FormHeader categoryId={slug} category={category} parentCategory={parentCategory} />
          <VehicleRentForm categoryId={slug} />
        </div>
      </AppLayout>
    );
  }

  // ── Pets (dog, cat) ──
  const PET_SLUGS = ["pets-dogs-wanted", "pets-pet-cats"];
  if (PET_SLUGS.includes(categoryId) || PET_SLUGS.includes(fieldCategoryId)) {
    const slug = PET_SLUGS.includes(categoryId) ? categoryId : fieldCategoryId;
    return (
      <AppLayout>
        <div className="max-w-3xl mx-auto px-4 py-4 sm:p-6 pb-28 lg:pb-8">
          <FormHeader categoryId={slug} category={category} parentCategory={parentCategory} />
          <PetForm categoryId={slug} />
        </div>
      </AppLayout>
    );
  }

  // ── Agriculture equipment (all agri-* subcategories) ──
  const isAgriEquipment = categoryId.startsWith("agri-") || fieldCategoryId.startsWith("agri-") || categoryId === "agriculture-equipment" || fieldCategoryId === "agriculture-equipment";
  if (isAgriEquipment) {
    const slug = categoryId.startsWith("agri-") || categoryId === "agriculture-equipment" ? categoryId : fieldCategoryId;
    return (
      <AppLayout>
        <div className="max-w-3xl mx-auto px-4 py-4 sm:p-6 pb-28 lg:pb-8">
          <FormHeader categoryId={slug} category={category} parentCategory={parentCategory} />
          <AgricultureEquipmentForm categoryId={slug} />
        </div>
      </AppLayout>
    );
  }

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (images.length + files.length > 5) {
      toast.error("ಗರಿಷ್ಠ 5 ಫೋಟೋಗಳು ಮಾತ್ರ (Max 5 photos)");
      return;
    }
    const newImages = [...images, ...files];
    setImages(newImages);

    // Generate previews
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviews((prev) => [...prev, e.target?.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
    setPreviews(previews.filter((_, i) => i !== index));
  };

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const pinLocation = () => {
    if (!("geolocation" in navigator)) {
      toast.error("ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಲೊಕೇಶನ್ ಲಭ್ಯವಿಲ್ಲ (Location not available)");
      return;
    }
    setPinning(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const c = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setCoords(c);
        // Also remember the poster's own coords for their own distance view.
        setBuyerCoords(c);
        setPinning(false);
        toast.success("ಲೊಕೇಶನ್ ಪಿನ್ ಮಾಡಲಾಗಿದೆ (Location pinned)");
      },
      () => {
        setPinning(false);
        toast.error("ಲೊಕೇಶನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ (Permission denied)");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const getFields = (): { key: string; label: string }[] => {
    // Resolve to parent for subcategories — fieldCategoryId is already the parent slug
    const resolvedId = fieldCategoryId;

    if (resolvedId === "property-sales" || resolvedId === "property") {
      return [
        { key: "title", label: "ಆಸ್ತಿ ವಿವರ / ಶೀರ್ಷಿಕೆ (Property Title)" },
        { key: "area", label: "ವಿಸ್ತೀರ್ಣ (Area / Sq.ft / Acres)" },
        { key: "price", label: "ಮಾರಾಟ ಬೆಲೆ (Selling Price ₹)" },
        { key: "location", label: "ಸ್ಥಳ / ಗ್ರಾಮ (Location / Village)" },
        { key: "district", label: "ಜಿಲ್ಲೆ (District)" },
      ];
    }
    if (resolvedId === "property-rent") {
      return [
        { key: "title", label: "ಆಸ್ತಿ ವಿವರ (Property Title)" },
        { key: "rateInfo", label: "ತಿಂಗಳ ಬಾಡಿಗೆ (Monthly Rent ₹/mo)" },
        { key: "price", label: "ಅಡ್ವಾನ್ಸ್ / ಡೆಪಾಸಿಟ್ (Deposit ₹)" },
        { key: "location", label: "ಸ್ಥಳ (Location)" },
        { key: "district", label: "ಜಿಲ್ಲೆ (District)" },
      ];
    }
    if (resolvedId === "agriculture-equipment" || resolvedId === "farm-equipment" || resolvedId === "tractor-rental") {
      return [
        { key: "title", label: "ಉಪಕರಣ ಹೆಸರು (Equipment Name)" },
        { key: "condition", label: "ಸ್ಥಿತಿ (Condition - New/Used)" },
        { key: "price", label: "ಬೆಲೆ / ಬಾಡಿಗೆ ದರ (Price/Rate ₹)" },
        { key: "location", label: "ಸ್ಥಳ (Location)" },
        { key: "district", label: "ಜಿಲ್ಲೆ (District)" },
      ];
    }
    if (resolvedId === "agents" || resolvedId === "agent" || resolvedId === "labor") {
      return [
        { key: "title", label: "ಏಜೆಂಟ್ ಹೆಸರು (Agent Name)" },
        { key: "skill", label: "ಸೇವೆ ಪ್ರಕಾರ (Specialization / Domain)" },
        { key: "experience", label: "ಅನುಭವ (Experience)" },
        { key: "location", label: "ಸ್ಥಳ / ವ್ಯಾಪ್ತಿ (Service Location)" },
      ];
    }
    if (resolvedId === "danakarugalu" || resolvedId === "livestock") {
      return [
        { key: "title", label: "ದನಕರು ವಿವರ (Cattle - Cow/Bull/Buffalo)" },
        { key: "breed", label: "ತಳಿ (Breed)" },
        { key: "age", label: "ವಯಸ್ಸು / ಹಾಲು (Age / Details)" },
        { key: "price", label: "ಬೆಲೆ (Price ₹)" },
        { key: "location", label: "ಸ್ಥಳ (Location)" },
        { key: "district", label: "ಜಿಲ್ಲೆ (District)" },
      ];
    }
    if (resolvedId === "pets" || resolvedId === "animals-pets") {
      return [
        { key: "title", label: "ಪೆಟ್ ಹೆಸರು (Pet Name / Type)" },
        { key: "breed", label: "ತಳಿ (Breed)" },
        { key: "age", label: "ವಯಸ್ಸು (Age)" },
        { key: "price", label: "ಬೆಲೆ (Price ₹)" },
        { key: "location", label: "ಸ್ಥಳ (Location)" },
        { key: "district", label: "ಜಿಲ್ಲೆ (District)" },
      ];
    }
    if (resolvedId === "vehicle-rent" || resolvedId === "car-auto-rent" || resolvedId === "vehicle-rental") {
      return [
        { key: "title", label: "ವಾಹನ ಹೆಸರು (Vehicle Name / Model)" },
        { key: "vehicleType", label: "ವಿಧ (Car / Auto / Van)" },
        { key: "rateInfo", label: "ಬಾಡಿಗೆ ದರ (Rate ₹/km or ₹/day)" },
        { key: "location", label: "ಸ್ಥಳ (Location)" },
        { key: "district", label: "ಜಿಲ್ಲೆ (District)" },
      ];
    }
    if (resolvedId === "services" || resolvedId === "house-construction") {
      return [
        { key: "title", label: "ಸೇವೆ ಹೆಸರು (Service)" },
        { key: "rateInfo", label: "ದರ (Rate Info)" },
        { key: "experience", label: "ಅನುಭವ (Experience)" },
        { key: "location", label: "ಸ್ಥಳ (Location)" },
        { key: "district", label: "ಜಿಲ್ಲೆ (District)" },
      ];
    }
    // Default — generic fields for any other category or subcategory
    return [
      { key: "title", label: "ಹೆಸರು (Name / Title)" },
      { key: "price", label: "ಬೆಲೆ (Price ₹)" },
      { key: "condition", label: "ಸ್ಥಿತಿ (Condition - New/Used)" },
      { key: "location", label: "ಸ್ಥಳ (Location)" },
      { key: "district", label: "ಜಿಲ್ಲೆ (District)" },
    ];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!api.getToken()) {
      toast.error("ಜಾಹೀರಾತು ಹಾಕಲು ದಯವಿಟ್ಟು ಮೊದಲು ಲಾಗಿನ್ ಮಾಡಿ (Please login first to post an ad)");
      router.push("/login");
      return;
    }

    // Validation
    const fields = getFields();
    const titleField = fields[0].key;
    if (!formData[titleField]) {
      toast.error(`${fields[0].label} ಅಗತ್ಯ (${fields[0].label} is required)`);
      return;
    }

    setLoading(true);
    try {
      const rawPrice = formData.price ? String(formData.price).replace(/[^0-9.]/g, "") : "";
      const parsedPrice = rawPrice ? parseFloat(rawPrice) : null;

      // Compose a human-readable location string from the connected fields.
      const locationStr = [loc.area, loc.taluk].filter(Boolean).join(", ");

      const listingData: Record<string, unknown> = {
        title: (formData.title || formData[titleField] || "").trim(),
        category: categoryId,
        description: formData.description?.trim() || "",
        location: locationStr || formData.location?.trim() || "",
        district: loc.district || formData.district?.trim() || "",
        taluk: loc.taluk || null,
        pincode: loc.pincode || null,
        latitude: coords?.lat ?? null,
        longitude: coords?.lng ?? null,
        price: parsedPrice && !isNaN(parsedPrice) ? parsedPrice : null,
        priceUnit: formData.priceUnit?.trim() || "",
        breed: formData.breed?.trim() || null,
        age: formData.age?.trim() || null,
        condition: formData.condition?.trim() || null,
        hp: formData.hp?.trim() || null,
        area: loc.area?.trim() || formData.area?.trim() || null,
        skill: formData.skill?.trim() || null,
        experience: formData.experience?.trim() || null,
        vehicleType: formData.vehicleType?.trim() || null,
        rateInfo: formData.rateInfo?.trim() || null,
      };

      await api.createListing(listingData, images.length > 0 ? images : undefined);
      toast.success("ಲಿಸ್ಟಿಂಗ್ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ! (Listing Submitted Successfully)");
      setTimeout(() => router.push(`/category/${categoryId}`), 1500);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "ಸಲ್ಲಿಕೆ ವಿಫಲವಾಗಿದೆ";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto px-4 py-4 sm:p-6 pb-28 lg:pb-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6 overflow-x-auto">
          <Link href="/home" className="hover:text-primary shrink-0">ಹೋಮ್</Link>
          <span>/</span>
          {parentCategory && (
            <>
              <Link href={`/category/${parentCategory.id}`} className="hover:text-primary shrink-0">{parentCategory.nameEn}</Link>
              <span>/</span>
            </>
          )}
          <Link href={`/category/${categoryId}`} className="hover:text-primary shrink-0">{category?.nameEn}</Link>
          <span>/</span>
          <span className="text-foreground font-medium shrink-0">ಹೊಸ ಜಾಹೀರಾತು</span>
        </div>

        <div className="bg-card rounded-xl p-4 sm:p-8 shadow-sm border border-border">
          <h1 className="text-lg sm:text-xl font-semibold text-foreground mb-1">ಹೊಸ ಜಾಹೀರಾತು (New Listing)</h1>
          <p className="text-xs sm:text-sm text-muted-foreground mb-5 sm:mb-6">
            {parentCategory && <span>{parentCategory.name} → </span>}
            {category?.name} • {category?.nameEn}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Photo upload */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                ಫೋಟೋಗಳು (Photos) — ಗರಿಷ್ಠ 5
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageSelect}
                className="hidden"
              />
              <div className="flex gap-2.5 sm:gap-3 flex-wrap">
                {previews.map((preview, i) => (
                  <div key={i} className="relative w-20 h-20 sm:w-24 sm:h-24">
                    <img src={preview} alt="" className="w-full h-full object-cover rounded-xl border border-border" />
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute -top-2 -right-2 w-5 h-5 sm:w-6 sm:h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
                {images.length < 5 && (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-20 h-20 sm:w-24 sm:h-24 border border-dashed border-border rounded-xl flex flex-col items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition bg-muted/30"
                  >
                    {images.length === 0 ? <Camera size={22} /> : <Plus size={18} />}
                    <span className="text-xs mt-1">{images.length === 0 ? "ಸೇರಿಸಿ" : "ಇನ್ನಷ್ಟು"}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Dynamic Fields (location/district/area handled by LocationFields below) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {getFields()
                .filter((field) => !["district", "location", "area"].includes(field.key))
                .map((field) => (
                  <div key={field.key}>
                    <label className="text-xs sm:text-sm font-medium text-foreground mb-1 block">{field.label}</label>
                    <Input
                      value={formData[field.key] || ""}
                      onChange={(e) => handleChange(field.key, sanitizeByType(e.target.value, { key: field.key }))}
                      placeholder={field.label}
                      className="h-10 sm:h-11"
                      inputMode={field.key === "price" ? "numeric" : undefined}
                    />
                  </div>
                ))}
            </div>

            {/* Connected location: Pincode → District → Taluk → Area */}
            <LocationFields value={loc} onChange={setLoc} />

            {/* Pin location for distance */}
            <div>
              <label className="text-xs sm:text-sm font-medium text-foreground mb-1.5 block">
                ನಿಖರ ಲೊಕೇಶನ್ (Exact Location) <span className="text-muted-foreground font-normal">— {`ಐಚ್ಛಿಕ (optional)`}</span>
              </label>
              <button
                type="button"
                onClick={pinLocation}
                disabled={pinning}
                className={`flex items-center gap-2 w-full sm:w-auto px-4 h-10 sm:h-11 rounded-xl border text-sm transition ${
                  coords
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-border bg-background text-foreground hover:border-primary/50"
                }`}
              >
                {pinning ? (
                  <>ಪತ್ತೆ ಮಾಡಲಾಗುತ್ತಿದೆ...<LeafDots className="ml-1.5" /></>
                ) : coords ? (
                  <><Check size={16} /> ಲೊಕೇಶನ್ ಪಿನ್ ಆಗಿದೆ (Location pinned)</>
                ) : (
                  <><LocateFixed size={16} /> ನನ್ನ ಲೊಕೇಶನ್ ಪಿನ್ ಮಾಡಿ (Pin my location)</>
                )}
              </button>
              <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1">
                <MapPin size={11} className="shrink-0" />
                ಇದು ಖರೀದಿದಾರರಿಗೆ ದೂರ (km) ತೋರಿಸುತ್ತದೆ — This shows buyers the distance in km.
              </p>
            </div>

            {/* Description */}
            <div>
              <label className="text-xs sm:text-sm font-medium text-foreground mb-1 block">
                ವಿವರಣೆ (Description)
              </label>
              <Textarea
                value={formData.description || ""}
                onChange={(e) => handleChange("description", e.target.value)}
                placeholder="ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ..."
                rows={4}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-3">
              <Button type="submit" disabled={loading} className="bg-primary w-full sm:w-auto px-8 h-11 text-sm font-medium">
                {loading ? (
                  <>ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...<LeafDots className="ml-1.5" /></>
                ) : (
                  "ಸಲ್ಲಿಸಿ (Submit Listing)"
                )}
              </Button>
              <Link href={`/category/${categoryId}`} className="w-full sm:w-auto">
                <Button type="button" variant="outline" className="w-full h-11 text-sm">
                  ರದ್ದುಮಾಡಿ (Cancel)
                </Button>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}

// ── Shared breadcrumb + title block for new dedicated forms ─────────────────
function FormHeader({
  categoryId,
  category,
  parentCategory,
}: {
  categoryId: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  category: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  parentCategory: any;
}) {
  return (
    <>
      <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground mb-4 overflow-x-auto">
        <Link href="/home" className="hover:text-primary shrink-0">ಹೋಮ್</Link>
        <span>/</span>
        {parentCategory && (
          <>
            <Link href={`/category/${parentCategory.id}`} className="hover:text-primary shrink-0">
              {parentCategory.nameEn}
            </Link>
            <span>/</span>
          </>
        )}
        <Link href={`/category/${categoryId}`} className="hover:text-primary shrink-0">
          {category?.nameEn}
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium shrink-0">ಹೊಸ ಜಾಹೀರಾತು</span>
      </div>
      <h1 className="text-lg sm:text-xl font-semibold text-foreground mb-1">
        {category?.name}{" "}
        <span className="text-sm font-normal text-muted-foreground">({category?.nameEn})</span>
      </h1>
      <p className="text-xs sm:text-sm text-muted-foreground mb-5">
        ಹೊಸ ಜಾಹೀರಾತು ಹಾಕಿ — Post a new listing
      </p>
    </>
  );
}
