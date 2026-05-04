import Link from "next/link";
import PropertyForm from "@/components/admin/PropertyForm";

export const metadata = { title: "New listing — Plotline" };

export default function NewPropertyPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <Link
        href="/admin"
        className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
      >
        ← Back to properties
      </Link>
      <h1 className="font-serif text-4xl text-[var(--foreground)] tracking-tight mt-4 mb-10">
        New listing
      </h1>
      <PropertyForm mode="create" />
    </div>
  );
}
