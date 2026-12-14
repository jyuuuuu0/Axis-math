import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getNotice, getNotices } from "@/lib/notices";
import { brand } from "@/lib/data";
import { ArrowIcon } from "@/components/Section";

export const revalidate = 60;

export async function generateStaticParams() {
  return (await getNotices()).map((n) => ({ id: n.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const data = await getNotice(id);
  return { title: data?.notice.title ?? "공지사항" };
}

export default async function NoticeDetail({ params }: Props) {
  const { id } = await params;
  const data = await getNotice(id);
  if (!data) notFound();
  const { notice, prev, next } = data;

  return (
    <div className="container-x max-w-4xl py-12 md:py-20">
      <Link href="/notices" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-ink">
        <ArrowIcon className="size-4 rotate-180" /> 공지사항 목록
      </Link>

      <article className="mt-8">
        <header className="border-b border-line pb-8">
          <div className="flex items-center gap-3 text-sm">
            <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${notice.pinned ? "bg-blue text-white" : "bg-surface text-muted"}`}>
              {notice.pinned ? "중요" : notice.category}
            </span>
            <time dateTime={notice.published_at} className="tnum text-muted">
              {formatDate(notice.published_at)}
            </time>
          </div>
          <h1 className="mt-4 text-[2rem] font-bold leading-snug tracking-[-0.02em] md:text-[2.5rem]">{notice.title}</h1>
          <p className="mt-3 text-sm text-muted">{brand.name} 운영팀</p>
        </header>

        <div className="space-y-6 py-10 text-[17px] leading-[1.9] text-[#26324d]">
          {notice.body.split(/\n{2,}/).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <aside className="flex flex-col gap-4 rounded-[24px] bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold">이 공지와 관련해 궁금한 점이 있나요?</p>
            <p className="tnum mt-1 text-sm text-muted">
              {brand.phone} · {brand.hours}
            </p>
          </div>
          <Link href="/consult" className="shrink-0 rounded-full bg-ink px-6 py-3 text-center font-semibold text-white hover:bg-navy">
            상담 신청하기
          </Link>
        </aside>
      </article>

      <nav aria-label="이전·다음 공지" className="mt-12 grid gap-3 sm:grid-cols-2">
        {[
          { label: "이전 글", item: prev, align: "" },
          { label: "다음 글", item: next, align: "sm:text-right" },
        ].map(({ label, item, align }) =>
          item ? (
            <Link key={label} href={`/notices/${item.id}`} className={`rounded-[20px] border border-line p-5 transition-colors hover:border-ink ${align}`}>
              <span className="text-xs font-semibold text-subtle">{label}</span>
              <span className="mt-1 block truncate font-semibold">{item.title}</span>
            </Link>
          ) : (
            <div key={label} className={`rounded-[20px] border border-dashed border-line p-5 text-subtle ${align}`}>
              <span className="text-xs font-semibold">{label}</span>
              <span className="mt-1 block">없음</span>
            </div>
          ),
        )}
      </nav>
    </div>
  );
}
