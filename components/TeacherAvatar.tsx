// 실제 인물 사진 대신 쓰는 일러스트 아바타 (가상 강사이므로 실존 인물 얼굴을 쓰지 않습니다)
const symbols = ["∫", "x²", "Σ", "√"];

export default function TeacherAvatar({ hue, index, hair }: { hue: number; index: number; hair: "short" | "long" }) {
  const coat = `hsl(${hue} 45% 26%)`;
  const coatLight = `hsl(${hue} 40% 34%)`;
  const bg = `hsl(${hue} 35% 94%)`;
  return (
    <svg viewBox="0 0 240 260" className="h-full w-full" role="img" aria-label="강사 일러스트">
      <defs>
        <pattern id={`g${index}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke={`hsl(${hue} 40% 50% / .12)`} strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="240" height="260" fill={bg} />
      <rect width="240" height="260" fill={`url(#g${index})`} />
      <text x="186" y="62" textAnchor="middle" fontSize="34" fontWeight="700" fill={`hsl(${hue} 45% 40% / .35)`}>
        {symbols[index % symbols.length]}
      </text>
      {/* 어깨 */}
      <path d="M40 260c0-52 34-82 80-82s80 30 80 82z" fill={coat} />
      <path d="M104 182l16 30 16-30" fill="#fff" />
      <path d="M120 212l-12 48h24z" fill={coatLight} />
      {/* 목·얼굴 */}
      <rect x="108" y="150" width="24" height="34" rx="10" fill="#e9c9ae" />
      <ellipse cx="120" cy="122" rx="38" ry="42" fill="#f1d3b8" />
      {/* 머리 */}
      {hair === "short" ? (
        <path d="M82 118c-2-30 16-50 40-50 26 0 42 20 38 50-6-14-20-22-40-22-16 0-30 8-38 22z" fill="#1d2433" />
      ) : (
        <path d="M80 126c-4-36 16-58 42-58 28 0 44 22 40 58l2 44c-8 4-16 4-22 0l-2-46c-6-12-18-18-30-18-12 0-22 6-28 18l-2 46c-6 4-14 4-22 0z" fill="#1d2433" />
      )}
    </svg>
  );
}
