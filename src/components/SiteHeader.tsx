import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-baseline gap-1.5">
          <span className="font-serif text-2xl text-[var(--foreground)] tracking-tight">
            Plotline
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mb-1" />
        </Link>
        <nav className="flex items-center gap-7 text-sm">
          <Link
            href="/listings"
            className="text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
          >
            Listings
          </Link>
          <Link
            href="#contact"
            className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
