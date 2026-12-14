import type { Metadata } from "next";
import CompleteMessage from "./CompleteMessage";

export const metadata: Metadata = { title: "상담 신청 완료" };

export default function CompletePage() {
  return <CompleteMessage />;
}
