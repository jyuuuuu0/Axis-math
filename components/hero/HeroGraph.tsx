"use client";

import { motion, useReducedMotion, useTime, useTransform } from "motion/react";
import { BookOpen, Calculator, PencilRuler, Sigma } from "lucide-react";

// 좌표 변환: 수학 좌표 → SVG 좌표 (1칸 = 50px, 원점 (180, 330))
const O = { x: 180, y: 330 };
const S = 50;
const sx = (x: number) => O.x + x * S;
const sy = (y: number) => O.y - y * S;
const f = (x: number) => (x - 1) ** 2 - 2; // 꼭짓점 (1, -2)

const curve = (() => {
  const pts: string[] = [];
  for (let x = -1.7; x <= 3.7; x += 0.05) pts.push(`${sx(x).toFixed(1)},${sy(f(x)).toFixed(1)}`);
  return "M" + pts.join(" L");
})();

const ease = [0.65, 0, 0.35, 1] as const;

function Chip({
  children,
  className,
  delay,
  float = 8,
  duration = 5,
}: {
  children: React.ReactNode;
  className: string;
  delay: number;
  float?: number;
  duration?: number;
}) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, scale: 0.85, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <motion.div
        animate={{ y: [0, -float, 0] }}
        transition={{ delay: delay + 0.6, duration, repeat: Infinity, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function HeroGraph() {
  const reduce = useReducedMotion();
  const time = useTime();
  // 2.8초 뒤부터 점이 곡선을 따라 좌우로 움직입니다
  const x = useTransform(time, (t) => (reduce ? 2.6 : 1 + 2.3 * Math.sin(Math.max(0, t - 2800) / 1700 + 0.77)));
  const cx = useTransform(x, (v) => sx(v));
  const cy = useTransform(x, (v) => sy(f(v)));
  const slope = useTransform(x, (v) => 2 * (v - 1));
  const t1x = useTransform(x, (v) => sx(v - 1.2));
  const t1y = useTransform(x, (v) => sy(f(v) - 1.2 * 2 * (v - 1)));
  const t2x = useTransform(x, (v) => sx(v + 1.2));
  const t2y = useTransform(x, (v) => sy(f(v) + 1.2 * 2 * (v - 1)));
  const label = useTransform(slope, (m) => `기울기 ${m >= 0 ? "+" : "−"}${Math.abs(m).toFixed(1)}`);
  const lx = useTransform(cx, (v) => v + 14);
  const ly = useTransform(cy, (v) => v - 16);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      {/* 그래프 패널 */}
      <motion.div
        className="absolute inset-[6%] rounded-[36px] border border-white/10 bg-white/[0.04] backdrop-blur-sm"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
      />
      <svg viewBox="0 0 520 520" className="absolute inset-0 h-full w-full" role="img" aria-label="이차함수 y=(x−1)²−2 그래프와 접선이 움직이는 애니메이션">
        <defs>
          <clipPath id="panel">
            <rect x="31" y="31" width="458" height="458" rx="34" />
          </clipPath>
          <linearGradient id="curveGrad" x1="0" x2="1">
            <stop offset="0" stopColor="#8fb0ff" />
            <stop offset="1" stopColor="#ffffff" />
          </linearGradient>
        </defs>

        <g clipPath="url(#panel)">
          {/* 모눈 */}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }}>
            {Array.from({ length: 11 }, (_, i) => (
              <line key={`v${i}`} x1={30 + i * 50} y1="0" x2={30 + i * 50} y2="520" stroke="white" strokeOpacity="0.06" />
            ))}
            {Array.from({ length: 11 }, (_, i) => (
              <line key={`h${i}`} x1="0" y1={30 + i * 50} x2="520" y2={30 + i * 50} stroke="white" strokeOpacity="0.06" />
            ))}
          </motion.g>

          {/* 축 */}
          <motion.path
            d={`M40 ${O.y} H480`}
            stroke="white"
            strokeOpacity="0.55"
            strokeWidth="1.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.35, duration: 0.8, ease }}
          />
          <motion.path
            d={`M${O.x} 480 V40`}
            stroke="white"
            strokeOpacity="0.55"
            strokeWidth="1.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease }}
          />
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} fill="white" fillOpacity="0.55" fontSize="13" fontWeight="600">
            <path d={`M480 ${O.y} l-8 -5 v10z`} />
            <path d={`M${O.x} 40 l-5 8 h10z`} />
            <text x="470" y={O.y + 22}>x</text>
            <text x={O.x + 10} y="52">y</text>
            <text x={O.x - 16} y={O.y + 18}>O</text>
          </motion.g>

          {/* 포물선 */}
          <motion.path
            d={curve}
            fill="none"
            stroke="url(#curveGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1.0, duration: 1.5, ease }}
          />

          {/* 꼭짓점 */}
          <motion.g initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.3, type: "spring", stiffness: 300, damping: 18 }} style={{ transformOrigin: `${sx(1)}px ${sy(-2)}px` }}>
            <line x1={sx(1)} y1={sy(-2)} x2={sx(1)} y2={O.y} stroke="white" strokeOpacity="0.3" strokeDasharray="4 5" />
            <circle cx={sx(1)} cy={sy(-2)} r="6" fill="#0a1a3f" stroke="white" strokeWidth="2.5" />
          </motion.g>

          {/* 움직이는 접선과 점 */}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.7, duration: 0.5 }}>
            <motion.line x1={t1x} y1={t1y} x2={t2x} y2={t2y} stroke="#8fb0ff" strokeWidth="2" strokeLinecap="round" />
            <motion.circle cx={cx} cy={cy} r="14" fill="#2f5bea" fillOpacity="0.25" />
            <motion.circle cx={cx} cy={cy} r="6.5" fill="#2f5bea" stroke="white" strokeWidth="2.5" />
            <motion.text x={lx} y={ly} fill="white" fontSize="13" fontWeight="700">
              {label}
            </motion.text>
          </motion.g>
        </g>
      </svg>

      {/* 수식 칩 */}
      <Chip className="left-[2%] top-[14%]" delay={2.2} duration={5.5}>
        <div className="rounded-2xl bg-white px-4 py-3 text-ink shadow-lift">
          <p className="text-[11px] font-semibold text-muted">오늘의 개념</p>
          <p className="mt-0.5 font-bold tracking-tight">
            y = (x − 1)<sup>2</sup> − 2
          </p>
        </div>
      </Chip>
      <Chip className="bottom-[10%] right-[0%]" delay={2.6} duration={6.5} float={10}>
        <div className="rounded-2xl bg-white px-4 py-3 text-ink shadow-lift">
          <p className="text-[11px] font-semibold text-muted">꼭짓점</p>
          <p className="tnum mt-0.5 font-bold">(1, −2)</p>
        </div>
      </Chip>
      <Chip className="bottom-[22%] left-[0%]" delay={3.0} duration={6}>
        <div className="flex items-center gap-2 rounded-full bg-blue px-4 py-2.5 text-sm font-semibold text-white shadow-lift">
          <span className="size-2 rounded-full bg-white" />
          풀이 노트 확인 7/8
        </div>
      </Chip>

      {/* 떠다니는 교재·도구 아이콘 */}
      {[
        { Icon: BookOpen, cls: "right-[6%] top-[4%]", d: 1.6, dur: 6 },
        { Icon: Calculator, cls: "right-[-2%] top-[40%]", d: 1.8, dur: 7 },
        { Icon: PencilRuler, cls: "left-[30%] bottom-[0%]", d: 2.0, dur: 5.5 },
        { Icon: Sigma, cls: "left-[-3%] top-[46%]", d: 1.9, dur: 6.5 },
      ].map(({ Icon, cls, d, dur }, i) => (
        <Chip key={i} className={cls} delay={d} duration={dur} float={12}>
          <span className="grid size-12 place-items-center rounded-2xl border border-white/15 bg-white/10 text-white backdrop-blur-md md:size-14">
            <Icon className="size-6" strokeWidth={1.8} />
          </span>
        </Chip>
      ))}
    </div>
  );
}
