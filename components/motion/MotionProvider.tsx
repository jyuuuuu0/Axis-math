"use client";

import { MotionConfig } from "motion/react";

/** 사용자가 '동작 줄이기'를 켜 두면 모든 애니메이션을 생략합니다. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
