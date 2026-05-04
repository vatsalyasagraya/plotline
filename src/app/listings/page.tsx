import { db } from "@/db";
import { properties } from "@/db/schema";
import { and, asc, desc, eq, isNull, SQL } from "drizzle-orm";
import PropertyCard from "@/components/PropertyCard";
import SiteHeader from "@/components/SiteHeader";
import ListingFilters from "@/components/ListingFilters";

export const metadata = {
  title: "Listings — Plotline",
  description: "Browse plots, homes, and commercial properties across Jaipur.",
};

type SearchParams = Promise<{
  locality?: string;
  type?: string;
  sort?: string;
}>;

const VALID_TYPES = ["Sale", "Rent", "BankAuction"];

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;

  const conditions: SQL[] = [isNull(properties.deletedAt)];
  if (sp.locality) conditions.push(eq(properties.locality, sp.locality));
  if (sp.type && VALID_TYPES.includes(sp.type)) {
    conditions.push(eq(properties.listingType, sp.type as "Sale" | "Rent" | "BankAuction"));
  }

  const orderBy =
    sp.sort === "price-asc"
      ? asc(properties.price)
      : sp.sort === "price-desc"
        ? desc(properties.price)
        : sp.sort === "area-desc"
          ? desc(properties.areaSqft)
          : desc(properties.createdAt);

  const listings = await db
    .select()
    .from(properties)
    .where(and(...conditions))
    .orderBy(orderBy);

  // Get distinct localities (unfiltered) for the dropdown
  const allActive = await db
    .select({ locality: properties.locality })
    .from(properties)
    .where(isNull(properties.deletedAt));
  const localities = Array.from(new Set(allActive.map((r) => r.locality))).sort();

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-[var(--border)]">
          <div className="max-w-6xl mx-auto px-6 py-14 md:py-20">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] mb-4">
              {listings.length} {listings.length === 1 ? "listing" : "listings"} · Jaipur
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-[var(--foreground)] tracking-tight max-w-2xl leading-[1.1]">
              Properties, considered.
            </h1>
            <p className="mt-4 text-[var(--muted)] max-w-xl">
              Plots, homes, and commercial spaces — each one personally vetted before it appears here.
            </p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 pt-8 pb-2">
          <ListingFilters
            localities={localities}
            current={{ locality: sp.locality, type: sp.type, sort: sp.sort }}
          />
        </section>

        <section className="max-w-6xl mx-auto px-6 py-10 md:py-14">
          {listings.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-serif text-2xl text-[var(--foreground)] mb-2">
                Nothing matches.
              </p>
              <p className="text-sm text-[var(--muted)]">Try widening your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {listings.map((p) => (
                <PropertyCard key={p.id} p={p} />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-8 mt-10">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between text-xs text-[var(--muted)]">
          <p>© 2026 Plotline · Jaipur</p>
          <p>Built quietly.</p>
        </div>
      </footer>
    </>
  );
}
