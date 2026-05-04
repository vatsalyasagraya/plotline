"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

type Props = {
  localities: string[];
  current: {
    locality?: string;
    type?: string;
    sort?: string;
  };
};

const TYPES = [
  { value: "", label: "All types" },
  { value: "Sale", label: "For Sale" },
  { value: "Rent", label: "For Rent" },
  { value: "BankAuction", label: "Bank Auction" },
];

const SORTS = [
  { value: "", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "area-desc", label: "Largest first" },
];

export default function ListingFilters({ localities, current }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  function update(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    startTransition(() => {
      router.push(`/listings?${params.toString()}`, { scroll: false });
    });
  }

  function clearAll() {
    startTransition(() => {
      router.push("/listings", { scroll: false });
    });
  }

  const hasFilters = !!(current.locality || current.type || current.sort);

  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${pending ? "opacity-60" : ""} transition-opacity`}
    >
      <FilterSelect
        label="Locality"
        value={current.locality ?? ""}
        onChange={(v) => update("locality", v)}
        options={[
          { value: "", label: "All localities" },
          ...localities.map((l) => ({ value: l, label: l })),
        ]}
      />
      <FilterSelect
        label="Type"
        value={current.type ?? ""}
        onChange={(v) => update("type", v)}
        options={TYPES}
      />
      <FilterSelect
        label="Sort"
        value={current.sort ?? ""}
        onChange={(v) => update("sort", v)}
        options={SORTS}
      />
      {hasFilters && (
        <button
          onClick={clearAll}
          className="text-xs uppercase tracking-[0.15em] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors px-2"
        >
          Clear all
        </button>
      )}
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="relative inline-block">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-[var(--surface)] border border-[var(--border)] rounded-full pl-4 pr-9 py-2 text-sm text-[var(--foreground)] hover:border-[var(--foreground)]/30 focus:outline-none focus:border-[var(--foreground)] transition-colors cursor-pointer"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <svg
        className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-[var(--muted)] pointer-events-none"
        viewBox="0 0 12 12"
        fill="none"
      >
        <path
          d="M3 5L6 8L9 5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </label>
  );
}
