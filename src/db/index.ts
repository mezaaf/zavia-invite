import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { assertDefined } from "@/utils/assert-defined";
import * as schema from "./schema";

const databaseUrl = process.env.DATABASE_URL;

export const db = databaseUrl
  ? drizzle({ client: neon(databaseUrl), schema })
  : undefined;

export function requireDb() {
  return assertDefined(
    db,
    "DATABASE_URL is not configured. Copy .env.example to .env.local and paste your Neon pooler URL.",
  );
}
