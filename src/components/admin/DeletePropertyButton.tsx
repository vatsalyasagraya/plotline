"use client";

import { useTransition } from "react";
import { softDeleteProperty } from "@/lib/actions/properties";

export default function DeletePropertyButton({ id }: { id: number }) {
  const [pending, startTransition] = useTransition();

  function onDelete() {
    if (!confirm("Soft-delete this listing? It will be hidden from the public site.")) {
      return;
    }
    startTransition(() => softDeleteProperty(id));
  }

  return (
    <button
      onClick={onDelete}
      disabled={pending}
      className="text-xs text-red-600 hover:text-red-700 disabled:opacity-40 transition-colors"
    >
      {pending ? "..." : "Delete"}
    </button>
  );
}
