import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid-paper grid min-h-[60vh] place-items-center px-5 text-center">
      <div>
        <p className="tnum text-6xl font-extrabold text-navy">404</p>
        <h1 className="mt-4 text-2xl font-bold">페이지를 찾을 수 없어요</h1>
        <p className="mt-2 text-muted">주소가 바뀌었거나 삭제된 페이지입니다.</p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-navy px-6 py-3 font-semibold text-white">
          홈으로 가기
        </Link>
      </div>
    </section>
  );
}
