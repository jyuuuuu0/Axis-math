"use server";

import { Resend } from "resend";
import { consultSchema, type ConsultInput } from "@/lib/schema";
import { getSupabase } from "@/lib/supabase";
import { brand } from "@/lib/data";

export type ConsultResult =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: Partial<Record<keyof ConsultInput, string>> };

export async function submitConsult(input: unknown): Promise<ConsultResult> {
  // 클라이언트 검사를 우회한 요청도 서버에서 한 번 더 검사합니다.
  const parsed = consultSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ConsultInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ConsultInput;
      fieldErrors[key] ??= issue.message;
    }
    return { ok: false, message: "입력값을 다시 확인해 주세요.", fieldErrors };
  }

  const { name, phone, grade, message } = parsed.data;

  // 1) 저장 — 저장이 실패하면 신청이 사라지므로 사용자에게 오류를 알립니다.
  const db = getSupabase();
  if (db) {
    const { error } = await db.from("consultations").insert({ name, phone, grade, message });
    if (error) {
      console.error("[consult] 저장 실패", error);
      return {
        ok: false,
        message: `신청을 저장하지 못했어요. 잠시 후 다시 시도하거나 ${brand.phone}로 전화해 주세요.`,
      };
    }
  } else {
    console.info("[consult] 데모 모드 — Supabase 미설정, 신청 내용:", { name, phone, grade });
  }

  // 2) 알림 — 저장은 끝났으니 알림이 실패해도 신청은 성공으로 처리합니다.
  await Promise.allSettled([
    notifyEmail({ name, phone, grade, message }),
    notifyWebhook({ name, phone, grade, message }),
  ]).then((results) =>
    results.forEach((r) => r.status === "rejected" && console.error("[consult] 알림 실패", r.reason)),
  );

  return { ok: true };
}

type Payload = Omit<ConsultInput, "agree">;

async function notifyEmail(p: Payload) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL_TO;
  if (!key || !to) return;

  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from: process.env.NOTIFY_EMAIL_FROM || `${brand.short} <onboarding@resend.dev>`,
    to,
    subject: `[상담 신청] ${p.grade} ${p.name}`,
    text: [
      `새 상담 신청이 들어왔습니다.`,
      ``,
      `이름: ${p.name}`,
      `연락처: ${p.phone}`,
      `학년: ${p.grade}`,
      ``,
      `문의 내용:`,
      p.message,
    ].join("\n"),
  });
  if (error) throw error;
}

async function notifyWebhook(p: Payload) {
  const url = process.env.NOTIFY_WEBHOOK_URL;
  if (!url) return;

  const text = `📮 새 상담 신청\n이름: ${p.name}\n연락처: ${p.phone}\n학년: ${p.grade}\n내용: ${p.message}`;
  // Slack 웹훅은 text, Discord 웹훅은 content 필드를 씁니다.
  const body = url.includes("hooks.slack.com") ? { text } : { content: text };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`웹훅 응답 ${res.status}`);
}
