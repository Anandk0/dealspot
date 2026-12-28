"use client";
import { useState, useEffect, useCallback } from "react";
import { Settings, IndianRupee, Image, Calendar, AlertTriangle, Handshake } from "lucide-react";
import LeafLoader, { LeafDots } from "@/components/LeafLoader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useAdminGuard } from "@/lib/useAdminGuard";
import { useUnlockPayments } from "@/lib/useUnlockPayments";

export default function SettingsPage() {
  const { isAuthorized, isLoading: guardLoading } = useAdminGuard("SUPER_ADMIN");
  const { enabled: paymentsEnabled } = useUnlockPayments();

  const [settings, setSettings] = useState<Record<string, string>>({
    contact_unlock_price: "",
    max_images_per_listing: "",
    listing_expiry_days: "",
    maintenance_mode: "false",
    referral_system_enabled: "true",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchSettings = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.adminGetSettings();
      setSettings({
        contact_unlock_price: data.contact_unlock_price || "",
        max_images_per_listing: data.max_images_per_listing || "",
        listing_expiry_days: data.listing_expiry_days || "",
        maintenance_mode: data.maintenance_mode || "false",
        referral_system_enabled: data.referral_system_enabled || "true",
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to load settings";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthorized) {
      fetchSettings();
    }
  }, [isAuthorized, fetchSettings]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const result = await api.adminUpdateSettings(settings);
      toast.success(result.message || "Settings saved successfully");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to save settings";
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  if (guardLoading || loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LeafLoader size={32} />
      </div>
    );
  }

  if (!isAuthorized) {
    return null;
  }

  const priceInRupees = settings.contact_unlock_price
    ? (parseInt(settings.contact_unlock_price, 10) / 100).toFixed(0)
    : "0";

  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <Settings className="h-[18px] w-[18px] text-foreground" strokeWidth={1.5} />
        <h1 className="text-2xl font-semibold text-foreground">Platform settings</h1>
      </div>

      <div className="bg-card rounded-xl p-6 border border-border max-w-2xl space-y-6">
        {/* Contact Unlock Price */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
            <label className="text-sm font-medium text-foreground">
              Contact unlock price (in paise)
            </label>
          </div>
          <Input
            type="number"
            min="0"
            disabled={!paymentsEnabled}
            value={settings.contact_unlock_price}
            onChange={(e) =>
              setSettings({ ...settings, contact_unlock_price: e.target.value })
            }
            className="h-11"
            placeholder="e.g., 5000"
          />
          <p className="text-xs text-muted-foreground">
            {settings.contact_unlock_price
              ? `${settings.contact_unlock_price} paise = ₹${priceInRupees}`
              : "Enter price in paise (100 paise = ₹1)"}
          </p>
          {!paymentsEnabled && (
            <p className="text-xs text-muted-foreground bg-muted rounded-lg px-3 py-2">
              Inactive: paid unlock is off. Contact unlock is free for everyone, so this price is not used.
            </p>
          )}
        </div>

        {/* Max Images per Listing */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Image className="h-4 w-4 text-muted-foreground" />
            <label className="text-sm font-medium text-foreground">
              Max images per listing
            </label>
          </div>
          <Input
            type="number"
            min="1"
            max="20"
            value={settings.max_images_per_listing}
            onChange={(e) =>
              setSettings({ ...settings, max_images_per_listing: e.target.value })
            }
            className="h-11"
            placeholder="e.g., 5"
          />
          <p className="text-xs text-muted-foreground">
            Maximum number of images a user can upload per listing
          </p>
        </div>

        {/* Listing Expiry Days */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <label className="text-sm font-medium text-foreground">
              Listing Expiry (days)
            </label>
          </div>
          <Input
            type="number"
            min="1"
            value={settings.listing_expiry_days}
            onChange={(e) =>
              setSettings({ ...settings, listing_expiry_days: e.target.value })
            }
            className="h-11"
            placeholder="e.g., 30"
          />
          <p className="text-xs text-muted-foreground">
            Number of days after which active listings automatically expire
          </p>
        </div>

        {/* Maintenance Mode */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            <label className="text-sm font-medium text-foreground">
              Maintenance mode
            </label>
          </div>
          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={settings.maintenance_mode === "true"}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  maintenance_mode: e.target.checked ? "true" : "false",
                })
              }
              className="h-5 w-5 rounded border-border text-primary focus:ring-primary cursor-pointer"
            />
            <span className="text-sm text-muted-foreground">
              {settings.maintenance_mode === "true"
                ? "Enabled — site shows maintenance page to users"
                : "Disabled — site is accessible to all users"}
            </span>
          </label>
          <p className="text-xs text-muted-foreground">
            When enabled, regular users will see a maintenance page instead of the site
          </p>
        </div>

        {/* Agent / Referral System */}
        <div className="space-y-1.5 border-t border-border pt-6">
          <div className="flex items-center gap-2">
            <Handshake className="h-4 w-4 text-muted-foreground" />
            <label className="text-sm font-medium text-foreground">
              Agent / referral system
            </label>
          </div>
          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={settings.referral_system_enabled === "true"}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  referral_system_enabled: e.target.checked ? "true" : "false",
                })
              }
              className="h-5 w-5 rounded border-border text-primary focus:ring-primary cursor-pointer"
            />
            <span className="text-sm text-muted-foreground">
              {settings.referral_system_enabled === "true"
                ? "Enabled — the Agents section and registration are visible to users"
                : "Disabled — the entire agent system is hidden from users"}
            </span>
          </label>
          <p className="text-xs text-muted-foreground">
            Master switch for the whole agent system. When off, the Agents category,
            the post-ad option, and the agent registration page are all hidden across the app.
          </p>
        </div>

        {/* Save Button */}
        <div className="pt-2">
          <Button
            onClick={handleSave}
            disabled={saving}
            className="bg-primary h-11 px-8"
          >
            {saving ? "Saving..." : "Save settings"}
            {saving && <LeafDots className="ml-1.5" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
