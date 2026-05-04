import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 flex items-center">
        <div className="max-w-6xl mx-auto px-6 py-24 md:py-32 w-full grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] mb-6">
              Jaipur · Est. 2026
            </p>
            <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] tracking-tight text-[var(--foreground)]">
              A quieter way to find{" "}
              <em className="italic text-[var(--accent)]">your plot.</em>
            </h1>
            <p className="mt-7 text-lg text-[var(--muted)] max-w-lg leading-relaxed">
              Curated plots, homes, and commercial spaces across Jaipur — handpicked,
              transparently priced, and a WhatsApp away.
            </p>
            <div className="mt-9 flex items-center gap-4">
              <Link
                href="/listings"
                className="bg-[var(--foreground)] text-[var(--background)] px-6 py-3 rounded-full text-sm font-medium hover:bg-black transition-colors"
              >
                Browse listings
              </Link>
              <Link
                href="#contact"
                className="text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
              >
                Talk to us →
              </Link>
            </div>
          </div>

          <div className="md:col-span-5 hidden md:block">
            <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-[#D4C5A9] via-[#C9B896] to-[#8B7355] relative overflow-hidden">
              <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_30%_20%,white,transparent_50%)]" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="font-serif text-2xl leading-snug">
                  &ldquo;The dealer my father trusts, now online.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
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
