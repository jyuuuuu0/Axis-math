import Link from "next/link";
import { AxisSymbol } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <AxisSymbol className="mx-auto size-16" />
        <p className="tnum mt-6 text-sm font-semibold text-blue">404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">페이지를 찾을 수 없어요</h1>
        <p className="mt-3 text-muted">주소가 바뀌었거나 삭제된 페이지입니다.</p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 font-semibold text-white">
          홈으로 가기
        </Link>
      </div>
    </section>
  );
}
