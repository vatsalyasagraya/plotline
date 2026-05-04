import Link from "next/link";
import { db } from "@/db";
import { properties } from "@/db/schema";
import { desc, isNull, count, eq, and } from "drizzle-orm";
import { formatPrice, TYPE_LABEL } from "@/lib/format";
import DeletePropertyButton from "@/components/admin/DeletePropertyButton";

export const metadata = { title: "Admin — Plotline" };

export default async function AdminDashboard() {
  const list = await db
    .select()
    .from(properties)
    .where(isNull(properties.deletedAt))
    .orderBy(desc(properties.createdAt));

  const [{ value: activeCount }] = await db
    .select({ value: count() })
    .from(properties)
    .where(and(isNull(properties.deletedAt), eq(properties.status, "Active")));

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] mb-3">
            {activeCount} active · {list.length} total
          </p>
          <h1 className="font-serif text-4xl text-[var(--foreground)] tracking-tight">
            Properties
          </h1>
        </div>
        <Link
          href="/admin/properties/new"
          className="bg-[var(--foreground)] hover:bg-black text-[var(--background)] px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
        >
          + New listing
        </Link>
      </div>

      {list.length === 0 ? (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-16 text-center">
          <p className="font-serif text-2xl text-[var(--foreground)] mb-2">No listings yet</p>
          <p className="text-sm text-[var(--muted)] mb-6">
            Add your first property or import a CSV.
          </p>
          <div className="flex gap-3 justify-center">
            <Link
              href="/admin/properties/new"
              className="bg-[var(--foreground)] text-[var(--background)] px-5 py-2.5 rounded-full text-sm font-medium hover:bg-black transition-colors"
            >
              + New listing
            </Link>
            <Link
              href="/admin/import"
              className="border border-[var(--border)] text-[var(--foreground)] px-5 py-2.5 rounded-full text-sm font-medium hover:border-[var(--foreground)]/30 transition-colors"
            >
              Import CSV
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--border)] text-[10px] uppercase tracking-[0.15em] text-[var(--muted)]">
                <th className="text-left font-medium px-6 py-4">Title</th>
                <th className="text-left font-medium px-6 py-4">Locality</th>
                <th className="text-left font-medium px-6 py-4">Type</th>
                <th className="text-right font-medium px-6 py-4">Area</th>
                <th className="text-right font-medium px-6 py-4">Price</th>
                <th className="text-left font-medium px-6 py-4">Status</th>
                <th className="text-right font-medium px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {list.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--background)]/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <Link
                      href={`/admin/properties/${p.id}/edit`}
                      className="font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                    >
                      {p.title}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-sm text-[var(--muted)]">{p.locality}</td>
                  <td className="px-6 py-4 text-sm text-[var(--muted)]">
                    {TYPE_LABEL[p.listingType] ?? p.listingType}
                  </td>
                  <td className="px-6 py-4 text-sm text-[var(--muted)] text-right">
                    {p.areaSqft.toLocaleString("en-IN")} sq ft
                  </td>
                  <td className="px-6 py-4 text-sm text-[var(--foreground)] text-right font-medium">
                    {formatPrice(p.price, p.listingType)}
                  </td>
                  <td className="px-6 py-4">
                    <StatusPill status={p.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={`/listings/${p.id}`}
                        target="_blank"
                        className="text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                      >
                        View
                      </Link>
                      <Link
                        href={`/admin/properties/${p.id}/edit`}
                        className="text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                      >
                        Edit
                      </Link>
                      <DeletePropertyButton id={p.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    Active: "bg-green-50 text-green-700",
    Sold: "bg-gray-100 text-gray-600",
    Rented: "bg-blue-50 text-blue-700",
  };
  return (
    <span
      className={`text-[10px] uppercase tracking-[0.1em] px-2 py-1 rounded-full font-medium ${map[status] ?? "bg-gray-100 text-gray-600"}`}
    >
      {status}
    </span>
  );
}
