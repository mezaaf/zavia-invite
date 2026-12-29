import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const databaseUrl = process.env.DATABASE_URL;

export const db = databaseUrl
  ? drizzle({ client: neon(databaseUrl), schema })
  : (null as unknown as ReturnType<typeof drizzle<typeof schema>>);

export function requireDb() {
  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL is not configured. Copy .env.example to .env.local and set your Neon connection string.",
    );
  }
  return db;
}
