import Link from "next/link";
import { db } from "@/db";
import { properties } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import PropertyForm from "@/components/admin/PropertyForm";

export const metadata = { title: "Edit listing — Plotline" };

export default async function EditPropertyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [p] = await db
    .select()
    .from(properties)
    .where(eq(properties.id, Number(id)));

  if (!p) notFound();

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <Link
        href="/admin"
        className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
      >
        ← Back to properties
      </Link>
      <h1 className="font-serif text-4xl text-[var(--foreground)] tracking-tight mt-4 mb-2">
        Edit listing
      </h1>
      <p className="text-sm text-[var(--muted)] mb-10">{p.title}</p>
      <PropertyForm
        mode="edit"
        initial={{
          id: p.id,
          title: p.title,
          locality: p.locality,
          lat: p.lat,
          lng: p.lng,
          areaSqft: p.areaSqft,
          facing: p.facing,
          price: p.price,
          roadWidthFt: p.roadWidthFt,
          listingType: p.listingType,
          status: p.status,
        }}
      />
    </div>
  );
}
