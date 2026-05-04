"use client";

import { useActionState } from "react";
import {
  createProperty,
  updateProperty,
  type PropertyFormState,
} from "@/lib/actions/properties";
import Link from "next/link";

type Property = {
  id?: number;
  title?: string;
  locality?: string;
  lat?: string | null;
  lng?: string | null;
  areaSqft?: number;
  facing?: string | null;
  price?: number;
  roadWidthFt?: number | null;
  listingType?: string;
  status?: string;
};

const FACING_OPTIONS = [
  { value: "", label: "—" },
  { value: "N", label: "North" },
  { value: "S", label: "South" },
  { value: "E", label: "East" },
  { value: "W", label: "West" },
  { value: "NE", label: "North-East" },
  { value: "NW", label: "North-West" },
  { value: "SE", label: "South-East" },
  { value: "SW", label: "South-West" },
];

export default function PropertyForm({
  initial,
  mode,
}: {
  initial?: Property;
  mode: "create" | "edit";
}) {
  const action = mode === "edit" && initial?.id
    ? updateProperty.bind(null, initial.id)
    : createProperty;

  const [state, formAction, pending] = useActionState<PropertyFormState, FormData>(
    action,
    {}
  );

  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="space-y-8">
      {state.message && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
          {state.message}
        </div>
      )}

      <Section title="Basics">
        <Field label="Title" error={errors.title} required>
          <input
            name="title"
            defaultValue={initial?.title}
            placeholder="Prime Plot in Vaishali Nagar"
            className={inputClass}
          />
        </Field>
        <Field label="Locality" error={errors.locality} required>
          <input
            name="locality"
            defaultValue={initial?.locality}
            placeholder="Vaishali Nagar"
            className={inputClass}
          />
        </Field>
      </Section>

      <Section title="Numbers">
        <div className="grid grid-cols-2 gap-6">
          <Field label="Area (sq ft)" error={errors.areaSqft} required>
            <input
              type="number"
              name="areaSqft"
              defaultValue={initial?.areaSqft}
              placeholder="2700"
              className={inputClass}
            />
          </Field>
          <Field label="Price (₹)" error={errors.price} required>
            <input
              type="number"
              name="price"
              defaultValue={initial?.price}
              placeholder="9500000"
              className={inputClass}
            />
          </Field>
          <Field label="Road width (ft)" error={errors.roadWidthFt}>
            <input
              type="number"
              name="roadWidthFt"
              defaultValue={initial?.roadWidthFt ?? ""}
              placeholder="30"
              className={inputClass}
            />
          </Field>
          <Field label="Facing" error={errors.facing}>
            <select
              name="facing"
              defaultValue={initial?.facing ?? ""}
              className={inputClass}
            >
              {FACING_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </Section>

      <Section title="Listing">
        <div className="grid grid-cols-2 gap-6">
          <Field label="Type" error={errors.listingType} required>
            <select
              name="listingType"
              defaultValue={initial?.listingType ?? "Sale"}
              className={inputClass}
            >
              <option value="Sale">For Sale</option>
              <option value="Rent">For Rent</option>
              <option value="BankAuction">Bank Auction</option>
            </select>
          </Field>
          <Field label="Status" error={errors.status} required>
            <select
              name="status"
              defaultValue={initial?.status ?? "Active"}
              className={inputClass}
            >
              <option value="Active">Active</option>
              <option value="Sold">Sold</option>
              <option value="Rented">Rented</option>
            </select>
          </Field>
        </div>
      </Section>

      <Section title="Location (optional)">
        <div className="grid grid-cols-2 gap-6">
          <Field label="Latitude" error={errors.lat}>
            <input
              name="lat"
              defaultValue={initial?.lat ?? ""}
              placeholder="26.9124"
              className={inputClass}
            />
          </Field>
          <Field label="Longitude" error={errors.lng}>
            <input
              name="lng"
              defaultValue={initial?.lng ?? ""}
              placeholder="75.7318"
              className={inputClass}
            />
          </Field>
        </div>
      </Section>

      <div className="flex items-center gap-4 pt-6 border-t border-[var(--border)]">
        <button
          type="submit"
          disabled={pending}
          className="bg-[var(--foreground)] hover:bg-black disabled:opacity-50 text-[var(--background)] px-6 py-3 rounded-full text-sm font-medium transition-colors"
        >
          {pending ? "Saving..." : mode === "edit" ? "Save changes" : "Create listing"}
        </button>
        <Link
          href="/admin"
          className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}

const inputClass =
  "w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--foreground)] transition-colors";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xs uppercase tracking-[0.2em] text-[var(--muted)] mb-4">{title}</h2>
      <div className="space-y-5">{children}</div>
    </div>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm text-[var(--foreground)] mb-1.5">
        {label}
        {required && <span className="text-[var(--accent)] ml-1">*</span>}
      </span>
      {children}
      {error && <span className="block text-xs text-red-600 mt-1.5">{error}</span>}
    </label>
  );
}
