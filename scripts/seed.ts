import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import dotenv from "dotenv";
import * as schema from "../src/db/schema";

dotenv.config({ path: ".env.local" });

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });

const properties = [
  {
    title: "Prime Plot in Vaishali Nagar",
    locality: "Vaishali Nagar",
    lat: "26.9124",
    lng: "75.7318",
    areaSqft: 2700,
    facing: "E" as const,
    price: 9500000,
    roadWidthFt: 30,
    listingType: "Sale" as const,
    status: "Active" as const,
  },
  {
    title: "Corner Plot – Mansarovar Extension",
    locality: "Mansarovar Extension",
    lat: "26.8577",
    lng: "75.7577",
    areaSqft: 3600,
    facing: "N" as const,
    price: 14000000,
    roadWidthFt: 40,
    listingType: "Sale" as const,
    status: "Active" as const,
  },
  {
    title: "Residential Plot in Jagatpura",
    locality: "Jagatpura",
    lat: "26.8268",
    lng: "75.8407",
    areaSqft: 1800,
    facing: "NE" as const,
    price: 5400000,
    roadWidthFt: 24,
    listingType: "Sale" as const,
    status: "Active" as const,
  },
  {
    title: "Commercial Plot on Tonk Road",
    locality: "Tonk Road",
    lat: "26.8826",
    lng: "75.8069",
    areaSqft: 4500,
    facing: "S" as const,
    price: 32000000,
    roadWidthFt: 60,
    listingType: "Sale" as const,
    status: "Active" as const,
  },
  {
    title: "Plot for Rent – Malviya Nagar",
    locality: "Malviya Nagar",
    lat: "26.8608",
    lng: "75.8024",
    areaSqft: 2200,
    facing: "W" as const,
    price: 45000,
    roadWidthFt: 30,
    listingType: "Rent" as const,
    status: "Active" as const,
  },
  {
    title: "Bank Auction Plot – Pratap Nagar",
    locality: "Pratap Nagar",
    lat: "26.8451",
    lng: "75.8206",
    areaSqft: 3000,
    facing: "NW" as const,
    price: 7800000,
    roadWidthFt: 30,
    listingType: "BankAuction" as const,
    status: "Active" as const,
  },
];

async function main() {
  console.log("Seeding properties...");
  await db.insert(schema.properties).values(properties);
  console.log(`Inserted ${properties.length} properties.`);
}

main();
