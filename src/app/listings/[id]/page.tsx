import { db } from "@/db";
import { properties } from "@/db/schema";
import { and, eq, isNull } from "drizzle-orm";
import { notFound } from "next/navigation";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { formatPrice, TYPE_LABEL, FACING_LABEL, gradientFor } from "@/lib/format";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919999999999";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [p] = await db
    .select()
    .from(properties)
    .where(and(eq(properties.id, Number(id)), isNull(properties.deletedAt)));

  if (!p) return { title: "Listing not found — Plotline" };

  return {
    title: `${p.title} — Plotline`,
    description: `${p.locality} · ${p.areaSqft.toLocaleString("en-IN")} sq ft · ${formatPrice(p.price, p.listingType)}`,
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [p] = await db
    .select()
    .from(properties)
    .where(and(eq(properties.id, Number(id)), isNull(properties.deletedAt)));

  if (!p) notFound();

  const waMessage = encodeURIComponent(
    `Hi, I'm interested in "${p.title}" (${p.locality}). Please share more details.`
  );
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`;
  const gradient = gradientFor(p.id);

  const facts: { label: string; value: string }[] = [
    { label: "Locality", value: p.locality },
    { label: "Area", value: `${p.areaSqft.toLocaleString("en-IN")} sq ft` },
  ];
  if (p.facing) facts.push({ label: "Facing", value: FACING_LABEL[p.facing] ?? p.facing });
  if (p.roadWidthFt) facts.push({ label: "Road width", value: `${p.roadWidthFt} ft` });
  if (p.pricePerSqft && p.listingType !== "Rent") {
    facts.push({ label: "Per sq ft", value: `₹${p.pricePerSqft.toLocaleString("en-IN")}` });
  }
  facts.push({ label: "Type", value: TYPE_LABEL[p.listingType] ?? p.listingType });

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="max-w-6xl mx-auto px-6 pt-8">
          <Link
            href="/listings"
            className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            ← Back to listings
          </Link>
        </div>

        {/* Hero */}
        <section className="max-w-6xl mx-auto px-6 pt-6 pb-10">
          <div
            className={`aspect-[16/9] md:aspect-[21/9] rounded-3xl bg-gradient-to-br ${gradient} relative overflow-hidden`}
          >
            <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_25%_25%,white,transparent_60%)]" />
            <div className="absolute top-6 left-6">
              <span className="text-[10px] uppercase tracking-[0.2em] bg-white/90 text-[var(--foreground)] px-3 py-1.5 rounded-full backdrop-blur-sm font-medium">
                {TYPE_LABEL[p.listingType] ?? p.listingType}
              </span>
            </div>
            <div className="absolute bottom-6 right-6 text-white/70 text-xs font-medium">
              Photos coming soon
            </div>
          </div>
        </section>

        {/* Title + price + WhatsApp */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-[var(--border)]">
            <div className="md:col-span-7">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] mb-3">
                {p.locality}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl text-[var(--foreground)] tracking-tight leading-[1.1]">
                {p.title}
              </h1>
              <p className="mt-6 text-[var(--muted)] max-w-xl leading-relaxed">
                {p.areaSqft.toLocaleString("en-IN")} sq ft
                {p.facing && ` · ${FACING_LABEL[p.facing] ?? p.facing} facing`}
                {p.roadWidthFt && ` · ${p.roadWidthFt} ft road`}
              </p>
            </div>
            <div className="md:col-span-5 md:text-right flex flex-col md:items-end gap-4">
              <div>
                <p className="font-serif text-4xl md:text-5xl text-[var(--foreground)] leading-none">
                  {formatPrice(p.price, p.listingType)}
                </p>
                {p.pricePerSqft && p.listingType !== "Rent" && (
                  <p className="text-sm text-[var(--muted)] mt-2">
                    ₹{p.pricePerSqft.toLocaleString("en-IN")} per sq ft
                  </p>
                )}
              </div>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-white px-6 py-3 rounded-full text-sm font-medium transition-colors w-fit"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Facts grid */}
        <section className="max-w-6xl mx-auto px-6 py-14">
          <h2 className="font-serif text-2xl text-[var(--foreground)] mb-8">Details</h2>
          <dl className="grid grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-8">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs uppercase tracking-[0.15em] text-[var(--muted)] mb-2">
                  {f.label}
                </dt>
                <dd className="font-serif text-xl text-[var(--foreground)]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Location placeholder */}
        {p.lat && p.lng && (
          <section className="max-w-6xl mx-auto px-6 py-14 border-t border-[var(--border)]">
            <h2 className="font-serif text-2xl text-[var(--foreground)] mb-2">Location</h2>
            <p className="text-sm text-[var(--muted)] mb-8">{p.locality}, Jaipur</p>
            <div className="aspect-[16/9] rounded-2xl bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center">
              <p className="text-sm text-[var(--muted)]">Map coming soon</p>
            </div>
          </section>
        )}

        {/* Closing CTA */}
        <section className="max-w-6xl mx-auto px-6 py-20 border-t border-[var(--border)]">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl md:text-4xl text-[var(--foreground)] tracking-tight leading-tight">
              Interested? <em className="italic text-[var(--accent)]">Let&apos;s talk.</em>
            </h2>
            <p className="mt-4 text-[var(--muted)] leading-relaxed">
              The fastest way to get more details, photos, or arrange a visit is a quick
              WhatsApp message.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 bg-[var(--foreground)] hover:bg-black text-[var(--background)] px-6 py-3 rounded-full text-sm font-medium transition-colors"
            >
              Send a WhatsApp message →
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-8">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between text-xs text-[var(--muted)]">
          <p>© 2026 Plotline · Jaipur</p>
          <p>Built quietly.</p>
        </div>
      </footer>
    </>
  );
}
