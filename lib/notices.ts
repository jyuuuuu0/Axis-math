import "server-only";
import fallback from "@/data/notices.json";
import { getSupabase } from "./supabase";

export type Notice = {
  id: string;
  title: string;
  category: string;
  pinned: boolean;
  published_at: string;
  body: string;
};

function sort(list: Notice[]) {
  return [...list].sort(
    (a, b) =>
      Number(b.pinned) - Number(a.pinned) ||
      b.published_at.localeCompare(a.published_at),
  );
}

export async function getNotices(): Promise<Notice[]> {
  const db = getSupabase();
  if (db) {
    const { data, error } = await db
      .from("notices")
      .select("id,title,category,pinned,published_at,body")
      .order("published_at", { ascending: false });
    if (!error && data) return sort(data as Notice[]);
    console.error("[notices] Supabase 조회 실패, JSON으로 대체합니다.", error);
  }
  return sort(fallback as Notice[]);
}

export async function getNotice(id: string) {
  const list = await getNotices();
  const index = list.findIndex((n) => n.id === id);
  if (index === -1) return null;
  return { notice: list[index], prev: list[index + 1] ?? null, next: list[index - 1] ?? null };
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-");
  return `${y}.${m}.${d}`;
}
