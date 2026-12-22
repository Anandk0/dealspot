import { notFound } from "next/navigation";
import CategoryPageClient from "./CategoryPageClient";
import { categories as fallbackCategories } from "@/lib/categories";
import type { CategoryPublicResponse } from "@/lib/api";

// Backend URL (server-side only) — same resolution order as next.config.ts
// rewrites, so this matches what the browser's relative /api/* calls hit.
const BACKEND_URL =
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8081";

// Slugs that exist in the hardcoded fallback list always render; they are
// shown even when the backend is unreachable.
const FALLBACK_SLUGS = new Set(fallbackCategories.map((c) => c.id));

// Collect every slug in the API's category tree (parents + subcategories).
function collectSlugs(cats: CategoryPublicResponse[], out: Set<string> = new Set()): Set<string> {
  for (const c of cats) {
    out.add(c.slug);
    collectSlugs(c.subcategories ?? [], out);
  }
  return out;
}

/**
 * Resolves whether a category slug exists. Returns `null` when the backend
 * could not be reached or answered unusably — in that case we render the
 * client page (which has its own fallback handling) instead of 404ing a page
 * that might be valid.
 */
const FETCH_TIMEOUT_MS = 3000;

async function fetchSlugs(fresh: boolean): Promise<Set<string> | null> {
  try {
    const res = await fetch(`${BACKEND_URL}/api/categories`, {
      ...(fresh ? { cache: "no-store" as const } : { next: { revalidate: 300 } }),
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const cats = (await res.json()) as CategoryPublicResponse[];
    if (!Array.isArray(cats)) return null;
    return collectSlugs(cats);
  } catch {
    return null;
  }
}

async function categoryExists(slug: string): Promise<boolean | null> {
  // The category tree is cached for 5 minutes so navigations don't each wait on
  // the backend. A slug missing from the cached tree is re-checked against a
  // fresh fetch before we 404, so a just-created category is never 404'd.
  const cached = await fetchSlugs(false);
  if (cached === null) return null;
  if (cached.has(slug)) return true;
  const fresh = await fetchSlugs(true);
  if (fresh === null) return null;
  return fresh.has(slug);
}
// Soft-404 fix: an unknown category slug must return a real 404, not a blank
// 200 page. The server validates the slug against the backend category tree
// and calls notFound() before rendering anything.
export default async function CategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (FALLBACK_SLUGS.has(id)) return <CategoryPageClient />;
  const exists = await categoryExists(id);
  if (exists === false) notFound();
  return <CategoryPageClient />;
}
