import { drizzle } from "drizzle-orm/node-postgres";
import pkg from "pg";
const { Pool } = pkg;
import * as schema from "@shared/schema";

const DATABASE_URL =
  process.env.DATABASE_URL ||
  "postgresql://postgresql://neondb_owner:npg_Gl2YoUQxnh3P@ep-lively-credit-ai9gsnp2-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

if (!DATABASE_URL) {
  throw new Error("DATABASE_URL missing");
}

export const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

export const db = drizzle(pool, { schema });
