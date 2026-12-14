// 포트폴리오용 가상 학원 데이터입니다. 실제 학원·인물과 관계가 없습니다.

export const brand = {
  name: "AXIS 수학학원",
  short: "AXIS 수학",
  tagline: "풀이에는 기준선이 있습니다",
  phone: "062-000-0000",
  address: "광주광역시 ○○구 ○○로 00, 3층 (가상 주소)",
  hours: "평일 14:00–22:00 · 토 10:00–18:00",
};

// Unsplash 라이선스 사진 (무료 상업적 이용 가능, 출처 표기 의무 없음)
// https://unsplash.com/license
export const photos = {
  hero: {
    src: "https://images.unsplash.com/photo-1635424239131-32dc44986b56",
    alt: "창가 햇빛이 드는 빈 교실의 나무 책상들",
    credit: "https://unsplash.com/photos/an-empty-classroom-with-wooden-desks-and-windows-dFohf_GUZJ0",
  },
  writing: {
    src: "https://images.unsplash.com/photo-1596495577886-d920f1fb7238",
    alt: "흰 종이에 풀이를 적고 있는 손",
    credit: "https://unsplash.com/photos/person-writing-on-white-paper-hecib2an4T4",
  },
  equations: {
    src: "https://images.unsplash.com/photo-1509228468518-180dd4864904",
    alt: "종이에 인쇄된 연립방정식",
    credit: "https://unsplash.com/photos/linear-equations-system-on-paper-05A-kdOH6Hw",
  },
  board: {
    src: "https://images.unsplash.com/photo-1635372722656-389f87a941b7",
    alt: "수식이 가득 적힌 칠판",
    credit: "https://unsplash.com/photos/a-blackboard-with-a-lot-of-writing-on-it-OPpCbAAKWv8",
  },
  student: {
    src: "https://images.unsplash.com/photo-1588072432836-e10032774350",
    alt: "종이에 문제를 푸는 학생",
    credit: "https://unsplash.com/photos/boy-in-green-sweater-writing-on-white-paper-GDokEYnOfnE",
  },
  pencil: {
    src: "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3",
    alt: "수식이 적힌 종이 위의 연필",
    credit: "https://unsplash.com/photos/brown-pencil-on-equation-paper-ViEBSoZH6M4",
  },
  books: {
    src: "https://images.unsplash.com/photo-1457276587196-a9d53d84c58b",
    alt: "나무 책장에 꽂힌 책들",
    credit: "https://unsplash.com/photos/assorted-books-on-brown-wooden-shelf-at-daytime-DHk_mju83z0",
  },
  desk: {
    src: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88",
    alt: "초록 식물 옆의 흰 스탠드",
    credit: "https://unsplash.com/photos/white-desk-lamp-beside-green-plant-BlIhVfXbi9s",
  },
} as const;

export const strengths = [
  {
    title: "8명 정원 소수반",
    body: "한 반은 최대 8명입니다. 매 수업 끝에 강사가 한 명씩 풀이 노트를 확인합니다.",
    stat: "8",
    unit: "명",
  },
  {
    title: "주간 오답 클리닉",
    body: "틀린 문제는 그 주 토요일 클리닉에서 다시 풉니다. 같은 유형을 두 번 틀리지 않게 하는 게 목표입니다.",
    stat: "주 1",
    unit: "회",
  },
  {
    title: "월간 학부모 리포트",
    body: "매달 단원별 정답률과 강사 코멘트를 정리해 보내드립니다. 상담은 언제든 예약할 수 있어요.",
    stat: "월 1",
    unit: "회",
  },
];

export type Teacher = {
  name: string;
  role: string;
  grades: string;
  career: string[];
  quote: string;
  hue: number;
};

export const teachers: Teacher[] = [
  {
    name: "한서진",
    role: "대표 강사",
    grades: "고2–고3 · 수학Ⅰ·Ⅱ, 미적분",
    career: ["수학교육과 졸업", "입시 수학 지도 12년", "수능 대비 모의고사 출제 참여"],
    quote: "답보다 풀이의 첫 줄을 먼저 봅니다.",
    hue: 220,
  },
  {
    name: "박도윤",
    role: "고등부 강사",
    grades: "고1 · 공통수학",
    career: ["수학과 졸업", "고등부 내신 지도 7년", "내신 기출 분석 자료 집필"],
    quote: "고1 첫 학기가 3년을 정합니다.",
    hue: 205,
  },
  {
    name: "이하은",
    role: "중등부 강사",
    grades: "중1–중3 · 중등 수학",
    career: ["수학교육과 졸업", "중등부 지도 6년", "서술형 평가 대비반 운영"],
    quote: "서술형은 문장으로 생각하는 연습입니다.",
    hue: 235,
  },
  {
    name: "정우현",
    role: "클리닉 담당",
    grades: "전 학년 · 오답 클리닉",
    career: ["응용수학과 졸업", "1:1 클리닉 지도 5년", "개념 영상 300편 제작"],
    quote: "틀린 이유를 말로 설명할 수 있을 때까지.",
    hue: 195,
  },
];

export type Course = {
  grade: string;
  level: "중등부" | "고등부";
  title: string;
  goal: string;
  steps: string[];
};

export const courses: Course[] = [
  {
    grade: "중1–중2",
    level: "중등부",
    title: "개념 정착반",
    goal: "교과 개념을 자기 말로 설명하고, 서술형 답안을 끝까지 쓰는 습관을 만듭니다.",
    steps: ["개념 설명 노트 작성", "유형별 기본 문제", "서술형 답안 첨삭"],
  },
  {
    grade: "중3",
    level: "중등부",
    title: "고등 선행 연결반",
    goal: "중3 내신을 마무리하고 고1 공통수학으로 자연스럽게 넘어갑니다.",
    steps: ["중3 내신 대비", "다항식·방정식 선행", "고1 진단 평가"],
  },
  {
    grade: "고1",
    level: "고등부",
    title: "공통수학 내신반",
    goal: "학교별 기출을 분석해 내신 1등급 범위의 문제까지 다룹니다.",
    steps: ["학교별 기출 분석", "심화 유형 훈련", "시험 2주 전 파이널"],
  },
  {
    grade: "고2–고3",
    level: "고등부",
    title: "수능 실전반",
    goal: "수학Ⅰ·Ⅱ와 선택과목을 완성하고, 시간 안에 푸는 실전 감각을 기릅니다.",
    steps: ["단원별 고난도 문항", "주간 실전 모의고사", "개인별 오답 리포트"],
  },
];

export const days = ["월", "화", "수", "목", "금", "토"] as const;
export type Day = (typeof days)[number];

export type Slot = {
  time: string;
  classes: Partial<Record<Day, { name: string; level: "중등부" | "고등부" | "클리닉" }>>;
};

export const timetable: Slot[] = [
  {
    time: "15:00–17:00",
    classes: {
      월: { name: "중1 개념", level: "중등부" },
      수: { name: "중1 개념", level: "중등부" },
      화: { name: "중2 개념", level: "중등부" },
      목: { name: "중2 개념", level: "중등부" },
      토: { name: "오답 클리닉", level: "클리닉" },
    },
  },
  {
    time: "17:30–19:30",
    classes: {
      월: { name: "중3 연결", level: "중등부" },
      수: { name: "중3 연결", level: "중등부" },
      화: { name: "고1 내신", level: "고등부" },
      목: { name: "고1 내신", level: "고등부" },
      금: { name: "중등 서술형", level: "중등부" },
      토: { name: "오답 클리닉", level: "클리닉" },
    },
  },
  {
    time: "20:00–22:00",
    classes: {
      월: { name: "고2 실전", level: "고등부" },
      수: { name: "고2 실전", level: "고등부" },
      화: { name: "고3 실전", level: "고등부" },
      목: { name: "고3 실전", level: "고등부" },
      금: { name: "주간 모의고사", level: "고등부" },
    },
  },
];

// 예시 후기 — 가상 데이터임을 화면에 반드시 표시합니다.
export const sampleReviews = [
  {
    who: "고2 학부모 (예시)",
    body: "매달 오는 리포트에 단원별 정답률이 나와서 아이와 이야기하기가 훨씬 쉬워졌어요.",
  },
  {
    who: "중3 학생 (예시)",
    body: "토요일 클리닉에서 틀린 걸 다시 푸니까 시험 때 같은 유형이 덜 무서웠어요.",
  },
  {
    who: "고1 학생 (예시)",
    body: "8명이라 질문하기 편해요. 풀이 노트를 매번 봐주셔서 정리하는 습관이 생겼어요.",
  },
];

export const gradeOptions = [
  "초6",
  "중1",
  "중2",
  "중3",
  "고1",
  "고2",
  "고3",
  "N수",
] as const;
