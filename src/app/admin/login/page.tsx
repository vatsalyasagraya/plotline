import { signIn } from "@/auth";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[var(--background)] px-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <div className="flex items-baseline justify-center gap-1.5 mb-2">
            <span className="font-serif text-3xl text-[var(--foreground)]">Plotline</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mb-1.5" />
          </div>
          <p className="text-sm text-[var(--muted)]">Admin access</p>
        </div>

        <form
          action={async (formData) => {
            "use server";
            await signIn("resend", formData);
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-xs uppercase tracking-[0.15em] text-[var(--muted)] mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="you@example.com"
              className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--foreground)] transition-colors"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[var(--foreground)] text-[var(--background)] rounded-xl py-3 text-sm font-medium hover:bg-black transition-colors"
          >
            Send magic link
          </button>
        </form>

        <p className="text-center text-xs text-[var(--muted)] mt-8">
          A sign-in link will arrive in your inbox.
        </p>
      </div>
    </main>
  );
}
