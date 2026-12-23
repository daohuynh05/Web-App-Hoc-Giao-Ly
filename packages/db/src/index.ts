import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

export * from "./schema";

let cachedDb: PostgresJsDatabase<typeof schema> | null = null;

/**
 * Trả về kết nối Drizzle Postgres khi đã cấu hình DATABASE_URL.
 * Nếu chưa cấu hình (chế độ Local Demo 0đ), trả về null để tầng Repository
 * tự động chuyển sang kho dữ liệu mẫu cục bộ mà không bị crash.
 */
export function getDb(): PostgresJsDatabase<typeof schema> | null {
  const url = process.env.DATABASE_URL;
  if (!url) {
    return null;
  }
  if (!cachedDb) {
    const client = postgres(url, {
      prepare: false, // Tương thích Supabase Transaction Pooler (port 6543)
      max: 5,
    });
    cachedDb = drizzle(client, { schema });
  }
  return cachedDb;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}
