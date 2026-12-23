import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@tntt/core";
import { isDatabaseConfigured } from "@tntt/db";

export async function GET() {
  return NextResponse.json({
    ok: true,
    app: SITE_CONFIG.name,
    version: SITE_CONFIG.version,
    dataMode: isDatabaseConfigured() ? "supabase_postgres" : "local_demo_seed",
    supabaseAuthConfigured: Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ),
    defaultVideoProvider: process.env.NEXT_PUBLIC_DEFAULT_VIDEO_PROVIDER ?? "youtube",
    timestamp: new Date().toISOString(),
  });
}
