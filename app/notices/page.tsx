import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { photos } from "@/lib/data";
import { formatDate, getNotices } from "@/lib/notices";

export const metadata: Metadata = { title: "공지사항" };
export const revalidate = 60;

export default async function NoticesPage() {
  const notices = await getNotices();

  return (
    <>
      <PageHeader
        title="공지사항"
        description="특강, 진단 평가, 휴원 일정 같은 학원 소식을 알려드립니다."
        photo={photos.books}
      />
      <section className="mx-auto max-w-4xl px-5 py-14 md:px-8 md:py-20">
        <p className="text-sm text-muted">
          전체 <span className="tnum font-semibold text-ink">{notices.length}</span>건
        </p>
        {notices.length === 0 ? (
          <p className="mt-6 rounded-2xl border border-dashed border-line py-16 text-center text-muted">
            아직 등록된 공지가 없어요.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-line border-y-2 border-t-ink border-b-line">
            {notices.map((n) => (
              <li key={n.id}>
                <Link
                  href={`/notices/${n.id}`}
                  className="group flex flex-col gap-2 px-1 py-6 transition-colors hover:bg-fog md:flex-row md:items-center md:gap-6 md:px-4"
                >
                  <span className="flex w-20 shrink-0 items-center gap-2">
                    {n.pinned ? (
                      <span className="rounded bg-navy px-2 py-0.5 text-xs font-semibold text-white">고정</span>
                    ) : (
                      <span className="text-sm font-semibold text-navy-soft">{n.category}</span>
                    )}
                  </span>
                  <span className="flex-1 text-[17px] font-medium group-hover:underline group-hover:underline-offset-4">
                    {n.title}
                  </span>
                  <time dateTime={n.published_at} className="tnum text-sm text-muted">
                    {formatDate(n.published_at)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
