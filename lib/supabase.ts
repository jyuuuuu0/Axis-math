import "server-only";
import { createClient } from "@supabase/supabase-js";

/** 환경변수가 없으면 null — 데모 모드로 동작합니다. */
export function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
