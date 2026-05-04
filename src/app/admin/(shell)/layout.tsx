import Link from "next/link";
import { auth, signOut } from "@/auth";

const NAV = [
  { href: "/admin", label: "Properties" },
  { href: "/admin/import", label: "Import CSV" },
  { href: "/admin/enquiries", label: "Enquiries" },
];

export default async function AdminShellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <header className="border-b border-[var(--border)] bg-[var(--surface)] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link href="/admin" className="flex items-baseline gap-1.5">
              <span className="font-serif text-xl text-[var(--foreground)] tracking-tight">
                Plotline
              </span>
              <span className="w-1 h-1 rounded-full bg-[var(--accent)] mb-0.5" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)] ml-2">
                Admin
              </span>
            </Link>
            <nav className="flex items-center gap-7 text-sm">
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/listings"
              target="_blank"
              className="text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              View site ↗
            </Link>
            {session?.user?.email && (
              <div className="flex items-center gap-3">
                <span className="text-xs text-[var(--muted)]">{session.user.email}</span>
                <form
                  action={async () => {
                    "use server";
                    await signOut({ redirectTo: "/admin/login" });
                  }}
                >
                  <button
                    type="submit"
                    className="text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                  >
                    Sign out
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
