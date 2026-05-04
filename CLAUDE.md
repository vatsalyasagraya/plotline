# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project: Plotline

Property listing webapp for a single Jaipur property dealer. **Single-tenant, not SaaS.** See `PROJECT.md` for the full design doc.

The codebase is in early build — the Next.js scaffold and beyond will appear as Step 1 of the build order completes.

## Tech Stack

- **Next.js 15 (App Router)** + TypeScript + Tailwind CSS
- **Postgres on Neon** (managed) + **Drizzle** ORM
- **Cloudinary** for property images
- **Resend** for transactional email
- **NextAuth** (email magic link) for the single admin user
- **PapaParse** for CSV imports, **Leaflet** for the single map pin on detail pages

## Architectural Decisions Worth Knowing

- **Single-tenant by design.** No multi-tenancy, billing, or org/team models. The dealer is the only admin; everything else is public.
- **SSR/SSG is non-negotiable.** Public listing pages must be server-rendered for SEO — organic search is how Indian property buyers find listings. Don't accidentally make the listing or detail page client-only.
- **WhatsApp click-to-chat is the primary CTA**, not just a share button. Prefer prefilled `wa.me` links over the WhatsApp Business API for MVP.
- **Photos are the product.** Use Cloudinary transforms aggressively (responsive sizes, WebP, blur-up placeholders). Never serve raw uploads.
- **Price history is logged via a Postgres trigger**, not app code. Triggers fire on every price change to `properties` and insert into `price_history`.
- **CSV dedup hashes `locality + area + price + type`** — that's the duplicate key. Imports return a per-row error report rather than failing the whole batch.
- **Soft delete only.** `deleted_at` timestamp; never hard-delete properties.
- **Enquiry form is rate-limited** at 3 requests/hour per IP.

## Scope Discipline

These were explicitly cut from MVP — don't reintroduce them without asking:

- Side-by-side property comparison
- Similar-properties recommendation algorithm
- Price history charts on the public site
- Admin analytics dashboard
- Demand Low/Med/High field
- Clustered map list view

## Database Tables

`properties`, `price_history`, `users`, `enquiries`, `property_images`. See `PROJECT.md` §5 and field list in §4.

## Conventions

- App Router server components by default; opt into `"use client"` only when needed (forms, map, gallery interactions).
- Server actions for admin mutations; route handlers only when an external client (CSV upload, image upload callback) needs them.
- Mobile-first Tailwind: design at `sm` and scale up.
