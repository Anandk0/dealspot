"use client";
import { useEffect, useState } from "react";
import { api, AdminCategoryResponse, CategoryRequestData } from "@/lib/api";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, ChevronDown, ChevronRight, Tag, X, Check, ArrowUpDown, ChevronUp, GripVertical, Folder, File } from "lucide-react";
import LeafLoader, { LeafDots, LoadingBlock } from "@/components/LeafLoader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUnlockPayments } from "@/lib/useUnlockPayments";

// ─── Form State ──────────────────────────────────────────

const EMPTY_FORM: CategoryRequestData = {
  name: "",
  nameEn: "",
  slug: "",
  icon: "",
  color: "bg-green-100",
  sortOrder: 0,
  active: true,
  moderationLevel: "CHECKER_ONLY",
  parentId: null,
  isFree: false,
  unlockPrice: null,
  visibleFields: null,
};

const COLORS = [
  "bg-blue-100", "bg-sky-100", "bg-green-100", "bg-emerald-100",
  "bg-amber-100", "bg-orange-100", "bg-pink-100", "bg-purple-100",
  "bg-red-100", "bg-gray-100",
];

const MODERATION_LEVELS = ["CHECKER_ONLY", "NO_AUTH", "ADMIN_ONLY"];

// Fields each category family's posting form collects (stored in details JSON).
// The admin ticks which of these buyers may see; unticked keys are stripped
// from the public details by the backend. Contact + full address are ALWAYS
// hidden regardless (handled by the private block), so they're not listed here.
const FIELD_CATALOG: { label: string; keys: { key: string; label: string }[] }[] = [
  {
    label: "Property (Rent / Lease / Sale)",
    keys: [
      { key: "propertyType", label: "Property Type" },
      { key: "bhk", label: "BHK / Rooms" },
      { key: "size", label: "Size" },
      { key: "areaUnit", label: "Area Unit" },
      { key: "furnishing", label: "Furnishing" },
      { key: "condition", label: "Condition" },
      { key: "deposit", label: "Deposit / Advance" },
      { key: "maintenance", label: "Maintenance" },
      { key: "leaseDuration", label: "Lease Duration" },
      { key: "negotiable", label: "Negotiable" },
      { key: "facilities", label: "Facilities" },
      { key: "houseRules", label: "House Rules" },
    ],
  },
  {
    label: "Agriculture Equipment",
    keys: [
      { key: "equipmentType", label: "Equipment Type" },
      { key: "brand", label: "Brand & Model" },
      { key: "year", label: "Manufacturing Year" },
      { key: "condition", label: "Condition" },
      { key: "rentType", label: "Rent Type" },
      { key: "deposit", label: "Deposit" },
      { key: "deliveryAvailable", label: "Delivery Available" },
      { key: "operatorAvailable", label: "Operator Included" },
      { key: "fuelIncluded", label: "Fuel Included" },
      { key: "negotiable", label: "Negotiable" },
    ],
  },
  {
    label: "Livestock / Pets",
    keys: [
      { key: "breed", label: "Breed" },
      { key: "age", label: "Age" },
      { key: "gender", label: "Gender" },
      { key: "weight", label: "Weight" },
      { key: "health", label: "Health" },
      { key: "pregnancy", label: "Pregnancy" },
      { key: "milkYield", label: "Milk / Day" },
      { key: "quantity", label: "Quantity" },
      { key: "vaccination", label: "Vaccination" },
      { key: "color", label: "Color" },
    ],
  },
  {
    label: "Vehicle",
    keys: [
      { key: "brand", label: "Brand" },
      { key: "fuel", label: "Fuel" },
      { key: "rentType", label: "Rate Basis" },
      { key: "condition", label: "Condition" },
    ],
  },
  {
    label: "Services",
    keys: [
      { key: "workType", label: "Work Type" },
      { key: "pricingBasis", label: "Pricing Basis" },
      { key: "homeVisit", label: "Home Visit" },
      { key: "workingHours", label: "Working Hours" },
      { key: "serviceTypes", label: "Service Types" },
    ],
  },
];

// ─── Component ───────────────────────────────────────────

export default function AdminCategoriesPage() {
  const { enabled: paymentsEnabled } = useUnlockPayments();
  const [categories, setCategories] = useState<AdminCategoryResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<Set<number>>(new Set());

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<CategoryRequestData>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Reorder mode: a local copy of the top-level order the admin can rearrange,
  // then save. The saved order becomes the order every user sees on the home page.
  const [reordering, setReordering] = useState(false);
  const [order, setOrder] = useState<AdminCategoryResponse[]>([]);
  const [savingOrder, setSavingOrder] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const handleImageUpload = async (file: File | null) => {
    if (!file) return;
    setUploadingImage(true);
    try {
      const fd = new FormData();
      fd.append("image", file);
      const res = await api.adminUploadCategoryImage(fd);
      setForm((f) => ({ ...f, imageUrl: res.imageUrl }));
      toast.success("Image uploaded");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Image upload failed");
    } finally {
      setUploadingImage(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const data = await api.adminGetCategories();
      setCategories(data);
    } catch {
      toast.error("Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (id: number) => {
    setExpanded(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  // ─── Reorder top-level categories ──────────────────────
  const topLevel = categories.filter(c => !c.parentId);

  const enterReorder = () => {
    setOrder(topLevel);
    setReordering(true);
  };

  const cancelReorder = () => {
    setReordering(false);
    setOrder([]);
    setDragIndex(null);
  };

  const move = (from: number, to: number) => {
    if (to < 0 || to >= order.length) return;
    setOrder(prev => {
      const next = [...prev];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  };

  const saveOrder = async () => {
    setSavingOrder(true);
    try {
      await api.adminReorderCategories(order.map(c => c.id));
      toast.success("Category order saved — this is what all users now see");
      setReordering(false);
      setDragIndex(null);
      await fetchCategories();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save order");
    } finally {
      setSavingOrder(false);
    }
  };

  const openCreateParent = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, parentId: null });
    setShowForm(true);
  };

  const openCreateSub = (parentId: number) => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, parentId });
    setShowForm(true);
  };

  const openEdit = (cat: AdminCategoryResponse) => {
    setEditingId(cat.id);
    setForm({
      name: cat.name,
      nameEn: cat.nameEn,
      slug: cat.slug,
      icon: cat.icon || "",
      imageUrl: cat.imageUrl || "",
      color: cat.color || "bg-green-100",
      sortOrder: cat.sortOrder,
      active: cat.active,
      moderationLevel: cat.moderationLevel,
      parentId: cat.parentId ?? null,
      isFree: cat.isFree ?? false,
      unlockPrice: cat.unlockPrice ?? null,
      visibleFields: cat.visibleFields ?? null,
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleSave = async () => {
    if (!form.name.trim() || !form.nameEn.trim()) {
      toast.error("Name (Kannada) and English name are required");
      return;
    }
    setSaving(true);
    try {
      if (editingId) {
        await api.adminUpdateCategory(editingId, form);
        toast.success("Category updated");
      } else {
        await api.adminCreateCategory(form);
        toast.success("Category created");
      }
      closeForm();
      fetchCategories();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to save category");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (cat: AdminCategoryResponse) => {
    const hasSubcategories = cat.subcategories?.length > 0;
    if (hasSubcategories) {
      toast.error("Delete subcategories first before deleting this category");
      return;
    }
    if (!confirm(`Delete "${cat.name}"? This cannot be undone.`)) return;
    setDeletingId(cat.id);
    try {
      await api.adminDeleteCategory(cat.id);
      toast.success("Category deleted");
      fetchCategories();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to delete category");
    } finally {
      setDeletingId(null);
    }
  };

  // All top-level categories for the parent dropdown
  const topLevelCategories = categories.filter(c => !c.parentId);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <LoadingBlock size="sm" />
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Categories</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {reordering ? "Drag or use arrows to set the home-page order" : `${topLevel.length} top-level categories`}
          </p>
        </div>
        {reordering ? (
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={cancelReorder} disabled={savingOrder} className="flex items-center gap-2">
              <X size={16} strokeWidth={1.5} /> Cancel
            </Button>
            <Button onClick={saveOrder} disabled={savingOrder} className="flex items-center gap-2">
              {savingOrder ? <LeafLoader size={16} className="" /> : <Check size={16} strokeWidth={1.5} />} Save order
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={enterReorder} disabled={topLevel.length < 2} className="flex items-center gap-2">
              <ArrowUpDown size={16} strokeWidth={1.5} /> Reorder
            </Button>
            <Button onClick={openCreateParent} className="flex items-center gap-2">
              <Plus size={16} strokeWidth={1.5} /> New category
            </Button>
          </div>
        )}
      </div>

      {/* Reorder mode — draggable / arrow-sortable list of top-level categories */}
      {reordering ? (
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="px-4 py-3 bg-muted border-b border-border text-xs text-muted-foreground">
            The order here is the order every user sees on the home page. Subcategories keep their own order.
          </div>
          <div className="divide-y divide-border">
            {order.map((cat, idx) => (
              <div
                key={cat.id}
                draggable
                onDragStart={() => setDragIndex(idx)}
                onDragOver={(e) => { e.preventDefault(); if (dragIndex !== null && dragIndex !== idx) { move(dragIndex, idx); setDragIndex(idx); } }}
                onDragEnd={() => setDragIndex(null)}
                className={`flex items-center gap-3 px-4 py-3 transition-colors ${dragIndex === idx ? "bg-primary/10" : "hover:bg-accent"}`}
              >
                <GripVertical size={16} strokeWidth={1.5} className="text-muted-foreground cursor-grab shrink-0" />
                <span className="w-6 text-center text-xs font-mono text-muted-foreground shrink-0">{idx + 1}</span>
                <span className="text-xl w-7 flex items-center justify-center shrink-0">{cat.icon || <Folder size={18} strokeWidth={1.5} className="text-muted-foreground" />}</span>
                <div className="flex-1 min-w-0">
                  <span className="font-medium text-foreground text-sm">{cat.name}</span>
                  <span className="text-xs text-muted-foreground ml-2">{cat.nameEn}</span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => move(idx, idx - 1)}
                    disabled={idx === 0}
                    title="Move up"
                    aria-label="Move up"
                    className="p-2 rounded-lg text-muted-foreground hover:bg-accent transition-colors disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ChevronUp size={16} strokeWidth={1.5} />
                  </button>
                  <button
                    onClick={() => move(idx, idx + 1)}
                    disabled={idx === order.length - 1}
                    title="Move down"
                    aria-label="Move down"
                    className="p-2 rounded-lg text-muted-foreground hover:bg-accent transition-colors disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ChevronDown size={16} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
      /* Category Tree */
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        {categories.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <Tag size={32} strokeWidth={1.5} className="mx-auto mb-3 opacity-60" />
            <p>No categories yet. Create the first one.</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {categories.map((cat) => (
              <div key={cat.id}>
                {/* Parent Row */}
                <div className="flex items-center gap-3 px-4 py-3 hover:bg-accent transition-colors group">
                  {/* Expand toggle */}
                  <button
                    onClick={() => toggleExpand(cat.id)}
                    aria-label={expanded.has(cat.id) ? "Collapse" : "Expand"}
                    className="w-6 h-6 flex items-center justify-center text-muted-foreground hover:text-foreground shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {cat.subcategories?.length > 0
                      ? expanded.has(cat.id) ? <ChevronDown size={16} strokeWidth={1.5} /> : <ChevronRight size={16} strokeWidth={1.5} />
                      : <span className="w-4" />}
                  </button>

                  {/* Icon */}
                  <span className="text-xl w-7 flex items-center justify-center shrink-0">{cat.icon || <Folder size={18} strokeWidth={1.5} className="text-muted-foreground" />}</span>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-foreground text-sm">{cat.name}</span>
                      <span className="text-xs text-muted-foreground">{cat.nameEn}</span>
                      {!cat.active && (
                        <span className="text-xs bg-destructive/10 text-destructive px-2 py-0.5 rounded-full">Inactive</span>
                      )}
                      <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full font-mono">{cat.slug}</span>
                      {cat.subcategories?.length > 0 && (
                        <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                          {cat.subcategories.length} sub
                        </span>
                      )}
                      {cat.listingCount > 0 && (
                        <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                          {cat.listingCount} listings
                        </span>
                      )}
                      {cat.isFree && (
                        <span className="text-xs bg-primary/10 text-primary font-medium px-2 py-0.5 rounded-full">
                          Free
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions (always visible on touch; hover-reveal on desktop) */}
                  <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shrink-0">
                    <button
                      onClick={() => openCreateSub(cat.id)}
                      title="Add subcategory"
                      aria-label="Add subcategory"
                      className="p-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Plus size={16} strokeWidth={1.5} />
                    </button>
                    <button
                      onClick={() => openEdit(cat)}
                      title="Edit"
                      aria-label="Edit"
                      className="p-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Pencil size={16} strokeWidth={1.5} />
                    </button>
                    <button
                      onClick={() => handleDelete(cat)}
                      disabled={deletingId === cat.id}
                      title="Delete"
                      aria-label="Delete"
                      className="p-2 rounded-lg text-destructive hover:bg-destructive/10 transition-colors disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {deletingId === cat.id ? <LeafLoader size={16} className="" /> : <Trash2 size={16} strokeWidth={1.5} />}
                    </button>
                  </div>
                </div>

                {/* Subcategories */}
                {expanded.has(cat.id) && cat.subcategories?.length > 0 && (
                  <div className="bg-muted border-t border-border">
                    {cat.subcategories.map((sub) => (
                      <div key={sub.id} className="flex items-center gap-3 px-4 py-2.5 pl-14 hover:bg-accent transition-colors group border-b border-border last:border-0">
                        <span className="text-lg w-6 flex items-center justify-center shrink-0">{sub.icon || <File size={16} strokeWidth={1.5} className="text-muted-foreground" />}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-medium text-foreground text-sm">{sub.name}</span>
                            <span className="text-xs text-muted-foreground">{sub.nameEn}</span>
                            {!sub.active && (
                              <span className="text-xs bg-destructive/10 text-destructive px-2 py-0.5 rounded-full">Inactive</span>
                            )}
                            <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full font-mono">{sub.slug}</span>
                            {sub.listingCount > 0 && (
                              <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                                {sub.listingCount} listings
                              </span>
                            )}
                            {sub.isFree && (
                              <span className="text-xs bg-primary/10 text-primary font-medium px-2 py-0.5 rounded-full">
                                Free
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shrink-0">
                          <button
                            onClick={() => openEdit(sub)}
                            aria-label="Edit"
                            className="p-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <Pencil size={16} strokeWidth={1.5} />
                          </button>
                          <button
                            onClick={() => handleDelete(sub)}
                            disabled={deletingId === sub.id}
                            aria-label="Delete"
                            className="p-2 rounded-lg text-destructive hover:bg-destructive/10 transition-colors disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {deletingId === sub.id ? <LeafLoader size={16} className="" /> : <Trash2 size={16} strokeWidth={1.5} />}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card rounded-xl border border-border shadow-lg w-full max-w-lg max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h2 className="font-semibold text-foreground text-lg">
                {editingId ? "Edit category" : form.parentId ? "Add subcategory" : "New category"}
              </h2>
              <button onClick={closeForm} aria-label="Close" className="p-2 rounded-lg hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="px-6 py-5 space-y-4">
              {/* Parent selector (only when creating) */}
              {!editingId && (
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Type</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setForm(f => ({ ...f, parentId: null }))}
                      className={`flex-1 py-2 rounded-lg border text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        form.parentId === null
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:bg-accent"
                      }`}
                    >
                      Parent category
                    </button>
                    <button
                      onClick={() => {
                        const firstParent = topLevelCategories[0];
                        setForm(f => ({ ...f, parentId: firstParent?.id ?? null }));
                      }}
                      className={`flex-1 py-2 rounded-lg border text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        form.parentId !== null
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:bg-accent"
                      }`}
                    >
                      Subcategory
                    </button>
                  </div>
                </div>
              )}

              {/* Parent dropdown (shown when subcategory selected) */}
              {form.parentId !== null && (
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Parent category *</label>
                  <select
                    value={form.parentId ?? ""}
                    onChange={(e) => setForm(f => ({ ...f, parentId: Number(e.target.value) }))}
                    className="w-full border border-border rounded-lg px-3 py-2 text-sm bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    {topLevelCategories.map(p => (
                      <option key={p.id} value={p.id}>{p.icon} {p.name} ({p.nameEn})</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Name (Kannada) */}
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Name (Kannada) *</label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="ಕೃಷಿ ಉಪಕರಣ"
                />
              </div>

              {/* Name (English) */}
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Name (English) *</label>
                <Input
                  value={form.nameEn}
                  onChange={(e) => setForm(f => ({ ...f, nameEn: e.target.value }))}
                  placeholder="Agriculture Equipment"
                />
              </div>

              {/* Slug */}
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">
                  Slug <span className="text-muted-foreground/70 font-normal">(auto-generated if blank)</span>
                </label>
                <Input
                  value={form.slug}
                  onChange={(e) => setForm(f => ({ ...f, slug: e.target.value }))}
                  placeholder="agriculture-equipment"
                  className="font-mono text-sm"
                />
              </div>

              {/* Icon + Sort Order in row */}
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="text-sm font-medium text-foreground mb-1 block">Icon (emoji)</label>
                  <Input
                    value={form.icon}
                    onChange={(e) => setForm(f => ({ ...f, icon: e.target.value }))}
                    placeholder="🚜"
                    className="text-lg"
                  />
                </div>
                <div className="w-28">
                  <label className="text-sm font-medium text-foreground mb-1 block">Sort order</label>
                  <Input
                    type="number"
                    value={form.sortOrder}
                    onChange={(e) => setForm(f => ({ ...f, sortOrder: Number(e.target.value) }))}
                    placeholder="0"
                  />
                </div>
              </div>

              {/* Image upload — shown on category/subcategory tiles instead of the emoji */}
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">
                  Image <span className="text-muted-foreground/70 font-normal">(optional — shown instead of the emoji)</span>
                </label>
                {form.imageUrl ? (
                  <div className="relative inline-block mb-2">
                    <img src={form.imageUrl} alt="" className="w-28 h-20 object-cover rounded-lg border border-border" />
                    <button
                      type="button"
                      onClick={() => setForm(f => ({ ...f, imageUrl: "" }))}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      title="Remove image"
                      aria-label="Remove image"
                    >
                      <X size={12} strokeWidth={1.5} />
                    </button>
                  </div>
                ) : null}
                <Input
                  type="file"
                  accept="image/*"
                  disabled={uploadingImage}
                  onChange={(e) => handleImageUpload(e.target.files?.[0] || null)}
                  className="cursor-pointer"
                />
                {uploadingImage && (
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    Uploading <LeafDots />
                  </p>
                )}
              </div>

              {/* Color picker */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Color</label>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map(color => (
                    <button
                      key={color}
                      onClick={() => setForm(f => ({ ...f, color }))}
                      className={`w-8 h-8 rounded-lg ${color} border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        form.color === color ? "border-primary" : "border-transparent"
                      }`}
                      title={color}
                      aria-label={color}
                      aria-pressed={form.color === color}
                    >
                      {form.color === color && <Check size={16} strokeWidth={1.5} className="mx-auto text-gray-700" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Moderation Level */}
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Moderation level</label>
                <select
                  value={form.moderationLevel}
                  onChange={(e) => setForm(f => ({ ...f, moderationLevel: e.target.value }))}
                  className="w-full border border-border rounded-lg px-3 py-2 text-sm bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  {MODERATION_LEVELS.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              {/* Active toggle */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setForm(f => ({ ...f, active: !f.active }))}
                  role="switch"
                  aria-checked={form.active}
                  aria-label="Active"
                  className={`w-10 h-6 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${form.active ? "bg-primary" : "bg-muted-foreground/40"}`}
                >
                  <span className={`block w-4 h-4 bg-white rounded-full transition-transform mx-1 ${form.active ? "translate-x-4" : "translate-x-0"}`} />
                </button>
                <span className="text-sm text-foreground">{form.active ? "Active" : "Inactive"}</span>
              </div>

              {/* Free contact toggle */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setForm(f => ({ ...f, isFree: !f.isFree }))}
                  role="switch"
                  aria-checked={form.isFree}
                  aria-label="Free contact"
                  className={`w-10 h-6 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${form.isFree ? "bg-primary" : "bg-muted-foreground/40"}`}
                >
                  <span className={`block w-4 h-4 bg-white rounded-full transition-transform mx-1 ${form.isFree ? "translate-x-4" : "translate-x-0"}`} />
                </button>
                <div>
                  <span className="text-sm text-foreground">{form.isFree ? "Free contact" : "Paid contact"}</span>
                  <p className="text-xs text-muted-foreground">{form.isFree ? "Contact shown for free, no payment" : paymentsEnabled ? "Users pay to unlock contact" : "Inactive: paid unlock is off, so contact is free for everyone for now"}</p>
                </div>
              </div>
              {!paymentsEnabled && (
                <p className="text-xs text-muted-foreground bg-muted rounded-lg px-3 py-2">
                  Inactive: paid unlock is off. The free/paid setting and unlock price below are saved but have no effect until paid unlock is switched on.
                </p>
              )}

              {/* Unlock price (₹) — only for paid categories. Entered in rupees,
                  stored in paise. Blank = use the global default price. */}
              {!form.isFree && (
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">
                    Unlock price (₹) <span className="text-muted-foreground font-normal">— blank uses the global default</span>
                  </label>
                  <Input
                    type="number"
                    inputMode="numeric"
                    disabled={!paymentsEnabled}
                    value={form.unlockPrice != null ? String(form.unlockPrice / 100) : ""}
                    onChange={(e) => {
                      const rupees = e.target.value.replace(/[^0-9]/g, "");
                      setForm(f => ({ ...f, unlockPrice: rupees ? Number(rupees) * 100 : null }));
                    }}
                    placeholder="e.g. 50"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Price this category&apos;s buyers pay to unlock a seller&apos;s contact. Leave blank to use the platform default.
                  </p>
                </div>
              )}

              {/* Buyer-visible fields — admin controls which seller-entered
                  details appear to buyers (free). Contact & full address are
                  always hidden. Empty selection = show all (default). */}
              <div className="border-t border-border pt-4">
                <label className="text-sm font-medium text-foreground mb-1 block">
                  Fields shown to buyers
                </label>
                <p className="text-xs text-muted-foreground mb-3">
                  Tick the details buyers can see for this category. Owner contact &amp; full
                  address are always hidden until unlock. Leave everything unticked to show all.
                </p>
                {(() => {
                  const vf = form.visibleFields; // null/undefined = show all
                  const toggle = (key: string) => {
                    setForm((f) => {
                      const cur = Array.isArray(f.visibleFields) ? [...f.visibleFields] : [];
                      const next = cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key];
                      return { ...f, visibleFields: next.length ? next : [] };
                    });
                  };
                  const isShown = (key: string) => !Array.isArray(vf) || vf.length === 0 || vf.includes(key);
                  return (
                    <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                      {FIELD_CATALOG.map((group) => (
                        <div key={group.label}>
                          <p className="text-xs font-medium text-muted-foreground mb-2">{group.label}</p>
                          <div className="flex flex-wrap gap-1.5">
                            {group.keys.map(({ key, label }) => {
                              const on = isShown(key);
                              return (
                                <button
                                  key={group.label + key}
                                  type="button"
                                  onClick={() => toggle(key)}
                                  className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                                    on
                                      ? "border-primary bg-primary/10 text-primary"
                                      : "border-border bg-muted text-muted-foreground"
                                  }`}
                                >
                                  {on && <Check size={12} strokeWidth={1.5} />} {label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                      {Array.isArray(vf) && vf.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, visibleFields: [] }))}
                          className="text-xs text-primary hover:underline"
                        >
                          Reset (show all fields)
                        </button>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border">
              <Button variant="outline" onClick={closeForm} disabled={saving}>Cancel</Button>
              <Button onClick={handleSave} disabled={saving} className="min-w-[90px]">
                {saving ? <LeafLoader size={16} className="" /> : editingId ? "Update" : "Create"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
