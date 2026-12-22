import { notFound } from "next/navigation";
import ItemPageClient from "./ItemPageClient";

// Backend URL (server-side only) — same resolution order as next.config.ts
// rewrites, so this matches what the browser's relative /api/* calls hit.
const BACKEND_URL =
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8081";

// Soft-404 fix: a listing URL whose id is not numeric, or whose listing the
// backend reports as missing (HTTP 404), must return a real 404. Any other
// backend problem (5xx / network error) renders the client page so its own
// error handling applies instead of 404ing a possibly-valid page.
// Resolve the listing's existence server-side. "notfound" → render 404,
// "unknown" → backend unusable (render the client page, which has its own
// handling), "ok" → valid listing.
async function listingStatus(listingId: number): Promise<"ok" | "notfound" | "unknown"> {
  try {
    const res = await fetch(`${BACKEND_URL}/api/listings/${listingId}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(3000), // slow/cold backend: render the client page instead of hanging
    });
    if (res.status === 404) return "notfound";
    if (res.ok) {
      const listing = await res.json();
      if (!listing || Array.isArray(listing) || Object.keys(listing).length === 0) return "notfound";
      return "ok";
    }
    // The backend reports missing listings as 400 with {"error":"Listing not found"}.
    const body = await res.json().catch(() => null);
    if (body?.error && String(body.error).toLowerCase().includes("not found")) return "notfound";
    return "unknown";
  } catch {
    return "unknown";
  }
}

export default async function ItemPage({
  params,
}: {
  params: Promise<{ id: string; itemId: string }>;
}) {
  const { itemId } = await params;
  const listingId = Number.parseInt(itemId, 10);
  if (Number.isNaN(listingId)) notFound();

  if ((await listingStatus(listingId)) === "notfound") notFound();

  return <ItemPageClient />;
}
