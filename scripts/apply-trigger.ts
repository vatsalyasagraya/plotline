import { neon } from "@neondatabase/serverless";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const createFunction = `
CREATE OR REPLACE FUNCTION log_price_change()
RETURNS TRIGGER AS $$
BEGIN
  IF OLD.price IS DISTINCT FROM NEW.price THEN
    INSERT INTO price_history (property_id, old_price, new_price)
    VALUES (NEW.id, OLD.price, NEW.price);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
`;

const createTrigger = `
CREATE OR REPLACE TRIGGER price_change_trigger
AFTER UPDATE ON properties
FOR EACH ROW
EXECUTE FUNCTION log_price_change();
`;

async function main() {
  const sql = neon(process.env.DATABASE_URL!);
  await sql.query(createFunction);
  await sql.query(createTrigger);
  console.log("Price-change trigger applied.");
}

main();
