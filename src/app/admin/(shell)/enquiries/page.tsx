export const metadata = { title: "Enquiries — Plotline" };

export default function EnquiriesPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] mb-3">Inbox</p>
      <h1 className="font-serif text-4xl text-[var(--foreground)] tracking-tight mb-3">
        Enquiries
      </h1>
      <p className="text-[var(--muted)] mb-10 max-w-xl leading-relaxed">
        Buyer enquiries land here once the public enquiry form ships.
      </p>
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-16 text-center">
        <p className="font-serif text-2xl text-[var(--foreground)] mb-2">
          Coming next.
        </p>
        <p className="text-sm text-[var(--muted)]">
          Step 7 of the build — enquiry form, inbox, and email alerts.
        </p>
      </div>
    </div>
  );
}
