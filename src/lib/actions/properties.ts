"use server";

import { db } from "@/db";
import { properties } from "@/db/schema";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";

const FACING = ["N", "S", "E", "W", "NE", "NW", "SE", "SW"] as const;
const TYPES = ["Sale", "Rent", "BankAuction"] as const;
const STATUSES = ["Active", "Sold", "Rented"] as const;

const PropertySchema = z.object({
  title: z.string().trim().min(3, "Title is too short").max(200),
  locality: z.string().trim().min(2, "Locality is required").max(100),
  lat: z
    .string()
    .optional()
    .transform((v) => (v?.trim() ? v.trim() : null)),
  lng: z
    .string()
    .optional()
    .transform((v) => (v?.trim() ? v.trim() : null)),
  areaSqft: z.coerce.number().int().positive("Area must be positive"),
  facing: z
    .string()
    .optional()
    .transform((v) => (v && FACING.includes(v as typeof FACING[number]) ? (v as typeof FACING[number]) : null)),
  price: z.coerce.number().int().positive("Price must be positive"),
  roadWidthFt: z.coerce
    .number()
    .int()
    .nonnegative()
    .optional()
    .transform((v) => (v && v > 0 ? v : null)),
  listingType: z.enum(TYPES),
  status: z.enum(STATUSES),
});

export type PropertyFormState = {
  errors?: Record<string, string>;
  message?: string;
};

async function requireAdmin() {
  const session = await auth();
  if (!session?.user?.email) throw new Error("Unauthorized");
  return session;
}

function parseForm(formData: FormData) {
  const raw = Object.fromEntries(formData.entries());
  return PropertySchema.safeParse(raw);
}

export async function createProperty(
  _: PropertyFormState,
  formData: FormData
): Promise<PropertyFormState> {
  await requireAdmin();
  const result = parseForm(formData);
  if (!result.success) {
    const errors: Record<string, string> = {};
    for (const issue of result.error.issues) {
      errors[issue.path.join(".")] = issue.message;
    }
    return { errors, message: "Please fix the errors below." };
  }

  await db.insert(properties).values(result.data);
  revalidatePath("/admin");
  revalidatePath("/listings");
  redirect("/admin");
}

export async function updateProperty(
  id: number,
  _: PropertyFormState,
  formData: FormData
): Promise<PropertyFormState> {
  await requireAdmin();
  const result = parseForm(formData);
  if (!result.success) {
    const errors: Record<string, string> = {};
    for (const issue of result.error.issues) {
      errors[issue.path.join(".")] = issue.message;
    }
    return { errors, message: "Please fix the errors below." };
  }

  await db
    .update(properties)
    .set({ ...result.data, updatedAt: new Date() })
    .where(eq(properties.id, id));
  revalidatePath("/admin");
  revalidatePath("/listings");
  revalidatePath(`/listings/${id}`);
  redirect("/admin");
}

export async function softDeleteProperty(id: number) {
  await requireAdmin();
  await db
    .update(properties)
    .set({ deletedAt: new Date() })
    .where(eq(properties.id, id));
  revalidatePath("/admin");
  revalidatePath("/listings");
}
