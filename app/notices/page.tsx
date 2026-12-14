import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import NoticeList from "@/components/NoticeList";
import { photos } from "@/lib/data";
import { getNotices } from "@/lib/notices";

export const metadata: Metadata = { title: "공지사항" };
export const revalidate = 60;

export default async function NoticesPage() {
  const notices = await getNotices();
  return (
    <>
      <PageHeader
        crumb="공지사항"
        title="공지사항"
        description="특강, 진단 평가, 휴원 일정 같은 학원 소식을 알려드립니다."
        photo={photos.books}
      />
      <section className="container-x max-w-5xl py-14 md:py-20">
        <NoticeList notices={notices} />
      </section>
    </>
  );
}
