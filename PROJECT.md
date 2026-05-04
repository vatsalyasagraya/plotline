# Plotline — Project Summary

A property listing webapp for a single Jaipur property dealer. Two surfaces: a public listing site for buyers, and an admin panel for the dealer to manage inventory via CSV uploads and track leads.

---

## 1. North Star

- One dealer, in production, in 4–6 weeks.
- The dealer already lives in spreadsheets — the CSV import pipeline is the wedge that makes data entry frictionless from day one.
- Built for mobile-first Indian property browsing. WhatsApp is the primary contact channel.

---

## 2. Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS |
| Database | Postgres on Neon (managed) |
| ORM | Drizzle |
| Images | Cloudinary |
| Email | Resend |
| Auth | NextAuth — email magic link |
| Maps | Leaflet (single pin on detail page only) |
| CSV | PapaParse |

**Why this stack vs the original Express + self-hosted Postgres plan:** Single-tenant production for one dealer doesn't justify the ops overhead. Next.js gives SSR/SSG for SEO (essential for property discovery), Neon removes DB maintenance, Cloudinary handles image transforms, Resend handles deliverability. NextAuth magic link beats JWT-with-refresh for one admin user.

---

## 3. MVP Scope

### Public site
- Filterable listings (locality, price range, type, facing, area)
- Property detail page: photo gallery, key facts, single map pin, WhatsApp click-to-chat CTA
- Enquiry form (rate-limited 3/hr/IP, no login)
- SEO: per-property OG tags, sitemap, schema.org `RealEstateListing`, locality landing pages
- Mobile-first, optimized for patchy networks

### Admin panel
- CSV upload — auto-parse, validate, dedupe by hash(locality + area + price + type), batch insert with error report
- Manual create / edit / soft-delete listings
- Photo upload (Cloudinary)
- Enquiry inbox: filter by date/property/status (New / Contacted / Closed)
- Email alert on new enquiry (Resend)

### Cut from MVP (deferred)
- Side-by-side property comparison
- "Similar properties" recommendation algorithm
- Price history charts on the public site (data is logged, UI deferred)
- Analytics dashboard
- Demand Low/Med/High field (dealer won't maintain it honestly)
- Clustered map list view

---

## 4. Property Fields

`title`, `locality`, `lat`, `lng`, `area_sqft`, `facing` (N/S/E/W/NE/NW/SE/SW), `price`, `price_per_sqft` (computed), `road_width_ft`, `listing_type` (Sale/Rent/BankAuction), `times_sold`, `status` (Active/Sold/Rented), `deleted_at` (soft delete)

---

## 5. Database (5 Tables)

- **properties** — listing fields + computed `price_per_sqft`
- **price_history** — auto-logged via Postgres trigger on price change
- **users** — admin/dealer accounts (one row in practice)
- **enquiries** — leads with channel + status
- **property_images** — Cloudinary URLs linked to properties

---

## 6. Build Order

| Step | What gets built |
|---|---|
| 1 | Next.js scaffold + Tailwind + TypeScript + Drizzle config |
| 2 | Neon DB + schema + price-change trigger |
| 3 | NextAuth magic link + admin route protection |
| 4 | Properties CRUD (server actions) + CSV import |
| 5 | Cloudinary photo upload |
| 6 | Public listings + filters + detail page + WhatsApp CTA |
| 7 | Enquiry form + admin inbox + Resend alert |
| 8 | SEO polish + sitemap + structured data |

---

## 7. Post-MVP Roadmap

- Multi-city expansion (year 2)
- Redis caching for filter queries (only if needed)
- WhatsApp Business API (currently click-to-chat is sufficient)
- Real-time enquiry notifications
- Price trend charts by locality
- Similar properties algorithm

---

*Build phase begins at Step 1.*
