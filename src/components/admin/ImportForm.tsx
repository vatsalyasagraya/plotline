"use client";

import { useActionState } from "react";
import { importCsv, type ImportReport } from "@/lib/actions/import";

type State = ImportReport | { fatal: string } | null;

export default function ImportForm() {
  const [state, formAction, pending] = useActionState<State, FormData>(
    async (_prev, formData) => importCsv(_prev, formData),
    null
  );

  return (
    <div className="space-y-6">
      <form action={formAction} className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6">
        <label className="block">
          <span className="text-xs uppercase tracking-[0.15em] text-[var(--muted)] mb-3 block">
            CSV file
          </span>
          <input
            type="file"
            name="file"
            accept=".csv,text/csv"
            required
            className="block w-full text-sm text-[var(--foreground)] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border file:border-[var(--border)] file:text-sm file:font-medium file:bg-[var(--background)] file:text-[var(--foreground)] hover:file:border-[var(--foreground)]/30 file:cursor-pointer file:transition-colors"
          />
        </label>
        <div className="mt-6 pt-6 border-t border-[var(--border)]">
          <button
            type="submit"
            disabled={pending}
            className="bg-[var(--foreground)] hover:bg-black disabled:opacity-50 text-[var(--background)] px-6 py-3 rounded-full text-sm font-medium transition-colors"
          >
            {pending ? "Importing..." : "Upload & import"}
          </button>
        </div>
      </form>

      {state && "fatal" in state && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-2xl px-5 py-4">
          {state.fatal}
        </div>
      )}

      {state && "total" in state && <ImportReportView report={state} />}
    </div>
  );
}

function ImportReportView({ report }: { report: ImportReport }) {
  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl overflow-hidden">
      <div className="px-6 py-5 border-b border-[var(--border)]">
        <h2 className="font-serif text-2xl text-[var(--foreground)]">Import report</h2>
      </div>
      <div className="grid grid-cols-3 divide-x divide-[var(--border)]">
        <Stat label="Total rows" value={report.total} />
        <Stat label="Inserted" value={report.inserted} accent="green" />
        <Stat label="Duplicates" value={report.duplicates} accent="muted" />
      </div>

      {report.errors.length > 0 && (
        <div className="border-t border-[var(--border)]">
          <div className="px-6 py-4 border-b border-[var(--border)] bg-red-50/40">
            <p className="text-xs uppercase tracking-[0.15em] text-red-700">
              {report.errors.length} {report.errors.length === 1 ? "error" : "errors"}
            </p>
          </div>
          <ul className="divide-y divide-[var(--border)]">
            {report.errors.map((e) => (
              <li key={e.row} className="px-6 py-3 text-sm">
                <span className="font-mono text-xs text-[var(--muted)] mr-3">
                  Row {e.row}
                </span>
                <span className="text-[var(--foreground)]">{e.message}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: "green" | "muted";
}) {
  const color =
    accent === "green"
      ? "text-green-700"
      : accent === "muted"
        ? "text-[var(--muted)]"
        : "text-[var(--foreground)]";
  return (
    <div className="px-6 py-5">
      <p className="text-xs uppercase tracking-[0.15em] text-[var(--muted)] mb-2">{label}</p>
      <p className={`font-serif text-3xl ${color}`}>{value}</p>
    </div>
  );
}
