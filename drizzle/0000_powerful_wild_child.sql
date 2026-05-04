CREATE TYPE "public"."enquiry_status" AS ENUM('New', 'Contacted', 'Closed');--> statement-breakpoint
CREATE TYPE "public"."facing" AS ENUM('N', 'S', 'E', 'W', 'NE', 'NW', 'SE', 'SW');--> statement-breakpoint
CREATE TYPE "public"."listing_type" AS ENUM('Sale', 'Rent', 'BankAuction');--> statement-breakpoint
CREATE TYPE "public"."status" AS ENUM('Active', 'Sold', 'Rented');--> statement-breakpoint
CREATE TABLE "enquiries" (
	"id" serial PRIMARY KEY NOT NULL,
	"property_id" integer,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"message" text,
	"channel" text DEFAULT 'web',
	"status" "enquiry_status" DEFAULT 'New' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "price_history" (
	"id" serial PRIMARY KEY NOT NULL,
	"property_id" integer NOT NULL,
	"old_price" integer NOT NULL,
	"new_price" integer NOT NULL,
	"changed_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "properties" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"locality" text NOT NULL,
	"lat" numeric(10, 7),
	"lng" numeric(10, 7),
	"area_sqft" integer NOT NULL,
	"facing" "facing",
	"price" integer NOT NULL,
	"price_per_sqft" integer GENERATED ALWAYS AS (price / NULLIF(area_sqft, 0)) STORED,
	"road_width_ft" integer,
	"listing_type" "listing_type" DEFAULT 'Sale' NOT NULL,
	"times_sold" integer DEFAULT 0,
	"status" "status" DEFAULT 'Active' NOT NULL,
	"deleted_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "property_images" (
	"id" serial PRIMARY KEY NOT NULL,
	"property_id" integer NOT NULL,
	"cloudinary_id" text NOT NULL,
	"url" text NOT NULL,
	"alt_text" text,
	"position" integer DEFAULT 0,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"name" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "enquiries" ADD CONSTRAINT "enquiries_property_id_properties_id_fk" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "price_history" ADD CONSTRAINT "price_history_property_id_properties_id_fk" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "property_images" ADD CONSTRAINT "property_images_property_id_properties_id_fk" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "properties_locality_idx" ON "properties" USING btree ("locality");--> statement-breakpoint
CREATE INDEX "properties_status_idx" ON "properties" USING btree ("status");--> statement-breakpoint
CREATE INDEX "properties_listing_type_idx" ON "properties" USING btree ("listing_type");