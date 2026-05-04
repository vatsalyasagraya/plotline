import {
  pgTable,
  serial,
  text,
  integer,
  numeric,
  timestamp,
  pgEnum,
  index,
  primaryKey,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import type { AdapterAccountType } from "next-auth/adapters";

// ── Enums ──────────────────────────────────────────────────────────────────

export const facingEnum = pgEnum("facing", [
  "N", "S", "E", "W", "NE", "NW", "SE", "SW",
]);

export const listingTypeEnum = pgEnum("listing_type", [
  "Sale", "Rent", "BankAuction",
]);

export const statusEnum = pgEnum("status", ["Active", "Sold", "Rented"]);

export const enquiryStatusEnum = pgEnum("enquiry_status", [
  "New", "Contacted", "Closed",
]);

// ── Auth tables (NextAuth / Auth.js v5) ───────────────────────────────────

export const users = pgTable("users", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name"),
  email: text("email").unique(),
  emailVerified: timestamp("emailVerified", { mode: "date" }),
  image: text("image"),
});

export const accounts = pgTable(
  "accounts",
  {
    userId: text("userId")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").$type<AdapterAccountType>().notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("providerAccountId").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (t) => [primaryKey({ columns: [t.provider, t.providerAccountId] })]
);

export const verificationTokens = pgTable(
  "verificationTokens",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.identifier, t.token] })]
);

// ── App tables ─────────────────────────────────────────────────────────────

export const properties = pgTable(
  "properties",
  {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    locality: text("locality").notNull(),
    lat: numeric("lat", { precision: 10, scale: 7 }),
    lng: numeric("lng", { precision: 10, scale: 7 }),
    areaSqft: integer("area_sqft").notNull(),
    facing: facingEnum("facing"),
    price: integer("price").notNull(),
    pricePerSqft: integer("price_per_sqft").generatedAlwaysAs(
      sql`price / NULLIF(area_sqft, 0)`
    ),
    roadWidthFt: integer("road_width_ft"),
    listingType: listingTypeEnum("listing_type").notNull().default("Sale"),
    timesSold: integer("times_sold").default(0),
    status: statusEnum("status").notNull().default("Active"),
    deletedAt: timestamp("deleted_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [
    index("properties_locality_idx").on(t.locality),
    index("properties_status_idx").on(t.status),
    index("properties_listing_type_idx").on(t.listingType),
  ]
);

export const priceHistory = pgTable("price_history", {
  id: serial("id").primaryKey(),
  propertyId: integer("property_id")
    .notNull()
    .references(() => properties.id),
  oldPrice: integer("old_price").notNull(),
  newPrice: integer("new_price").notNull(),
  changedAt: timestamp("changed_at").defaultNow().notNull(),
});

export const enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  propertyId: integer("property_id").references(() => properties.id),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  message: text("message"),
  channel: text("channel").default("web"),
  status: enquiryStatusEnum("status").notNull().default("New"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const propertyImages = pgTable("property_images", {
  id: serial("id").primaryKey(),
  propertyId: integer("property_id")
    .notNull()
    .references(() => properties.id),
  cloudinaryId: text("cloudinary_id").notNull(),
  url: text("url").notNull(),
  altText: text("alt_text"),
  position: integer("position").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
