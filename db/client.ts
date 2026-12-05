import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

/** Lazily creates the connection so the dashboard can render without a local database. */
export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is required for data mutations.");
  return drizzle(postgres(url, { prepare: false }), { schema });
}
