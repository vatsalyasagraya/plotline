"use server";

import { db } from "@/db";
import { properties } from "@/db/schema";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { and, eq, isNull, inArray } from "drizzle-orm";
import Papa from "papaparse";
import { z } from "zod";

const FACING = ["N", "S", "E", "W", "NE", "NW", "SE", "SW"] as const;
const TYPES = ["Sale", "Rent", "BankAuction"] as const;
const STATUSES = ["Active", "Sold", "Rented"] as const;

const RowSchema = z.object({
  title: z.string().trim().min(3),
  locality: z.string().trim().min(2),
  lat: z.string().trim().optional(),
  lng: z.string().trim().optional(),
  area_sqft: z.coerce.number().int().positive(),
  facing: z.string().trim().optional(),
  price: z.coerce.number().int().positive(),
  road_width_ft: z.coerce.number().int().nonnegative().optional(),
  listing_type: z.enum(TYPES).optional().default("Sale"),
  status: z.enum(STATUSES).optional().default("Active"),
});

export type ImportReport = {
  total: number;
  inserted: number;
  duplicates: number;
  errors: { row: number; message: string }[];
};

function dedupHash(row: { locality: string; areaSqft: number; price: number; listingType: string }) {
  return `${row.locality.trim().toLowerCase()}|${row.areaSqft}|${row.price}|${row.listingType}`;
}

export async function importCsv(_: unknown, formData: FormData): Promise<ImportReport | { fatal: string }> {
  const session = await auth();
  if (!session?.user?.email) return { fatal: "Unauthorized" };

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { fatal: "Please choose a CSV file." };
  }

  const text = await file.text();
  const parsed = Papa.parse<Record<string, string>>(text, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h) => h.trim().toLowerCase().replace(/\s+/g, "_"),
  });

  if (parsed.errors.length > 0) {
    return { fatal: `CSV parse error: ${parsed.errors[0].message}` };
  }

  const rows = parsed.data;
  const report: ImportReport = {
    total: rows.length,
    inserted: 0,
    duplicates: 0,
    errors: [],
  };

  const valid: { hash: string; data: typeof properties.$inferInsert }[] = [];

  rows.forEach((raw, idx) => {
    const result = RowSchema.safeParse(raw);
    if (!result.success) {
      report.errors.push({
        row: idx + 2, // header is row 1, data starts at row 2
        message: result.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "),
      });
      return;
    }

    const r = result.data;
    const facing = r.facing && FACING.includes(r.facing as typeof FACING[number])
      ? (r.facing as typeof FACING[number])
      : null;

    const data: typeof properties.$inferInsert = {
      title: r.title,
      locality: r.locality,
      lat: r.lat || null,
      lng: r.lng || null,
      areaSqft: r.area_sqft,
      facing,
      price: r.price,
      roadWidthFt: r.road_width_ft && r.road_width_ft > 0 ? r.road_width_ft : null,
      listingType: r.listing_type,
      status: r.status,
    };

    valid.push({ hash: dedupHash(data as never), data });
  });

  if (valid.length === 0) {
    return report;
  }

  // Look up existing rows that share the dedup key (only among non-deleted)
  const localities = Array.from(new Set(valid.map((v) => v.data.locality)));
  const existing = await db
    .select({
      locality: properties.locality,
      areaSqft: properties.areaSqft,
      price: properties.price,
      listingType: properties.listingType,
    })
    .from(properties)
    .where(and(isNull(properties.deletedAt), inArray(properties.locality, localities)));

  const existingHashes = new Set(existing.map((e) => dedupHash(e as never)));
  const seenInBatch = new Set<string>();
  const toInsert: (typeof properties.$inferInsert)[] = [];

  for (const v of valid) {
    if (existingHashes.has(v.hash) || seenInBatch.has(v.hash)) {
      report.duplicates += 1;
      continue;
    }
    seenInBatch.add(v.hash);
    toInsert.push(v.data);
  }

  if (toInsert.length > 0) {
    await db.insert(properties).values(toInsert);
    report.inserted = toInsert.length;
  }

  revalidatePath("/admin");
  revalidatePath("/listings");
  return report;
}
