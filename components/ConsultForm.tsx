"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { consultSchema, formatPhone, type ConsultInput } from "@/lib/schema";
import { gradeOptions } from "@/lib/data";
import { submitConsult } from "@/app/consult/actions";

const inputBase =
  "w-full rounded-2xl border bg-surface px-4 py-3.5 text-[16px] outline-none transition-colors placeholder:text-subtle focus:border-blue focus:bg-white focus:ring-4 focus:ring-blue/10";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 flex items-center gap-1.5 text-sm font-medium text-[#c2362f]">
      <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden="true">
        <circle cx="8" cy="8" r="7" fill="currentColor" />
        <path d="M8 4.5v4.2M8 11.2v.3" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      {message}
    </p>
  );
}

export default function ConsultForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ConsultInput>({
    resolver: zodResolver(consultSchema),
    mode: "onTouched",
    defaultValues: { name: "", phone: "", message: "" },
  });

  const messageLength = watch("message")?.length ?? 0;

  const onSubmit = async (values: ConsultInput) => {
    setServerError(null);
    const res = await submitConsult(values);
    if (!res.ok) {
      setServerError(res.message);
      Object.entries(res.fieldErrors ?? {}).forEach(([k, m]) =>
        setError(k as keyof ConsultInput, { message: m }),
      );
      return;
    }
    try {
      // 완료 화면에서 이름을 보여주기 위해 잠깐 저장 (URL에는 개인정보를 넣지 않습니다)
      sessionStorage.setItem("consult:last", JSON.stringify({ name: values.name, grade: values.grade }));
    } catch {}
    router.push("/consult/complete");
  };

  const border = (has: boolean) => (has ? "border-[#e0a19c] bg-[#fffafa]" : "border-transparent");

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-[15px] font-semibold">
            이름
          </label>
          <input
            id="name"
            autoComplete="name"
            placeholder="학생 또는 학부모 이름"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={`${inputBase} ${border(!!errors.name)}`}
            {...register("name")}
          />
          <FieldError id="name-error" message={errors.name?.message} />
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-[15px] font-semibold">
            연락처
          </label>
          <Controller
            control={control}
            name="phone"
            render={({ field }) => (
              <input
                id="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="010-1234-5678"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className={`${inputBase} tnum ${border(!!errors.phone)}`}
                {...field}
                onChange={(e) => field.onChange(formatPhone(e.target.value))}
              />
            )}
          />
          <FieldError id="phone-error" message={errors.phone?.message} />
        </div>
      </div>

      <fieldset aria-describedby={errors.grade ? "grade-error" : undefined}>
        <legend className="mb-2 text-[15px] font-semibold">학년</legend>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {gradeOptions.map((g) => (
            <label key={g} className="relative">
              <input type="radio" value={g} className="peer sr-only" {...register("grade")} />
              <span className="block cursor-pointer rounded-2xl border border-transparent bg-surface py-3 text-center text-[15px] font-semibold text-muted transition-colors hover:border-line peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-blue/20">
                {g}
              </span>
            </label>
          ))}
        </div>
        <FieldError id="grade-error" message={errors.grade?.message} />
      </fieldset>

      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <label htmlFor="message" className="text-[15px] font-semibold">
            문의 내용
          </label>
          <span className={`tnum text-sm ${messageLength > 1000 ? "text-[#c2362f]" : "text-muted"}`}>
            {messageLength.toLocaleString()} / 1,000
          </span>
        </div>
        <textarea
          id="message"
          rows={6}
          placeholder="현재 학교 진도, 최근 시험 점수, 궁금한 반이나 상담 희망 시간을 적어 주세요."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${inputBase} resize-y leading-relaxed ${border(!!errors.message)}`}
          {...register("message")}
        />
        <FieldError id="message-error" message={errors.message?.message} />
      </div>

      <div className="rounded-2xl border border-line p-5">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            className="mt-0.5 size-5 shrink-0 accent-[#0a1a3f]"
            aria-describedby="agree-detail"
            {...register("agree")}
          />
          <span className="text-[15px] font-semibold">개인정보 수집·이용에 동의합니다 (필수)</span>
        </label>
        <p id="agree-detail" className="mt-2 pl-8 text-sm leading-relaxed text-muted">
          수집 항목: 이름, 연락처, 학년, 문의 내용 · 목적: 상담 연락 · 보관: 상담 종료 후 1년
        </p>
        <FieldError id="agree-error" message={errors.agree?.message} />
      </div>

      {serverError && (
        <p role="alert" className="rounded-2xl border border-[#e0a19c] bg-[#fff5f4] p-4 text-[15px] font-medium text-[#a52b25]">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2.5 rounded-full bg-ink py-4 text-lg font-semibold text-white transition-colors hover:bg-navy disabled:cursor-wait disabled:opacity-70"
      >
        {isSubmitting && (
          <span className="size-5 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
        )}
        {isSubmitting ? "신청하는 중" : "상담 신청하기"}
      </button>
    </form>
  );
}
