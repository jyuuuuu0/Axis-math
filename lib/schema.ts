import { z } from "zod";
import { gradeOptions } from "./data";

export const consultSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "이름을 2자 이상 입력해 주세요.")
    .max(20, "이름은 20자까지 입력할 수 있어요."),
  phone: z
    .string()
    .trim()
    .regex(/^01[016789]-\d{3,4}-\d{4}$/, "휴대폰 번호를 010-1234-5678 형식으로 입력해 주세요."),
  grade: z.enum(gradeOptions, { message: "학년을 선택해 주세요." }),
  message: z
    .string()
    .trim()
    .min(10, "문의 내용을 10자 이상 적어 주세요.")
    .max(1000, "문의 내용은 1,000자까지 적을 수 있어요."),
  agree: z.literal(true, { message: "개인정보 수집·이용에 동의해 주세요." }),
});

export type ConsultInput = z.infer<typeof consultSchema>;

/** 숫자만 받아 010-1234-5678 형태로 하이픈을 넣습니다. */
export function formatPhone(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length < 4) return d;
  if (d.length < 8) return `${d.slice(0, 3)}-${d.slice(3)}`;
  if (d.length === 10) return `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`;
  return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
}
