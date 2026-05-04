import ImportForm from "@/components/admin/ImportForm";

export const metadata = { title: "Import CSV — Plotline" };

const SAMPLE = `title,locality,area_sqft,facing,price,road_width_ft,listing_type,status,lat,lng
Prime Plot in Vaishali Nagar,Vaishali Nagar,2700,E,9500000,30,Sale,Active,26.9124,75.7318
Corner Plot Mansarovar,Mansarovar Extension,3600,N,14000000,40,Sale,Active,26.8577,75.7577`;

export default function ImportPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] mb-3">Bulk upload</p>
      <h1 className="font-serif text-4xl text-[var(--foreground)] tracking-tight mb-3">
        Import CSV
      </h1>
      <p className="text-[var(--muted)] mb-10 max-w-xl leading-relaxed">
        Upload a CSV of properties. Duplicate rows (same locality, area, price, type) are
        skipped silently — you&apos;ll get a per-row report.
      </p>

      <ImportForm />

      <details className="mt-10 bg-[var(--surface)] border border-[var(--border)] rounded-2xl">
        <summary className="cursor-pointer px-6 py-4 text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors">
          CSV format & sample
        </summary>
        <div className="px-6 pb-6 pt-2 space-y-4">
          <div>
            <p className="text-xs uppercase tracking-[0.15em] text-[var(--muted)] mb-2">
              Required columns
            </p>
            <p className="text-sm text-[var(--foreground)] font-mono">
              title, locality, area_sqft, price
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.15em] text-[var(--muted)] mb-2">
              Optional columns
            </p>
            <p className="text-sm text-[var(--foreground)] font-mono">
              facing, road_width_ft, listing_type, status, lat, lng
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.15em] text-[var(--muted)] mb-2">Example</p>
            <pre className="text-xs bg-[var(--background)] border border-[var(--border)] rounded-lg p-4 overflow-x-auto font-mono text-[var(--foreground)]">
              {SAMPLE}
            </pre>
          </div>
        </div>
      </details>
    </div>
  );
}
