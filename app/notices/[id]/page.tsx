import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getNotice, getNotices } from "@/lib/notices";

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
    <article className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <Link href="/notices" className="text-sm font-semibold text-navy-soft hover:text-ink">
        공지사항 목록
      </Link>

      <header className="mt-6 border-b-2 border-ink pb-7">
        <p className="flex items-center gap-2 text-sm">
          <span className="font-semibold text-navy-soft">{notice.category}</span>
          <span className="text-line" aria-hidden="true">|</span>
          <time dateTime={notice.published_at} className="tnum text-muted">
            {formatDate(notice.published_at)}
          </time>
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-snug tracking-tight md:text-4xl">{notice.title}</h1>
      </header>

      <div className="space-y-5 py-10 text-[17px] leading-[1.85]">
        {notice.body.split(/\n{2,}/).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <nav aria-label="이전·다음 공지" className="divide-y divide-line border-y border-line text-[15px]">
        {[
          { label: "다음 글", item: next },
          { label: "이전 글", item: prev },
        ].map(({ label, item }) => (
          <div key={label} className="flex gap-6 py-4">
            <span className="w-14 shrink-0 text-muted">{label}</span>
            {item ? (
              <Link href={`/notices/${item.id}`} className="truncate font-medium hover:underline hover:underline-offset-4">
                {item.title}
              </Link>
            ) : (
              <span className="text-muted">없음</span>
            )}
          </div>
        ))}
      </nav>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/notices" className="rounded-full border border-line px-6 py-3 font-semibold hover:border-navy">
          목록으로
        </Link>
        <Link href="/consult" className="rounded-full bg-navy px-6 py-3 font-semibold text-white hover:bg-ink">
          상담 신청하기
        </Link>
      </div>
    </article>
  );
}
