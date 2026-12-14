// 포트폴리오용 가상 학원 데이터입니다. 실제 학원·인물과 관계가 없습니다.

export const brand = {
  name: "AXIS 수학학원",
  short: "AXIS 수학",
  tagline: "풀이에는 기준선이 있습니다",
  phone: "062-000-0000",
  address: "광주광역시 북구 첨단과기로 000, 3층",
  hours: "평일 14:00–22:00, 토 10:00–18:00",
  closed: "일요일·공휴일 휴원",
};

// Unsplash License 사진 — 무료 상업적 이용 가능, 출처 표기 의무 없음 (https://unsplash.com/license)
// 모든 주소는 실제로 열리는지 확인했습니다. credit은 원본 페이지입니다.
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const photos = {
  heroMain: {
    src: u("1517971129774-8a2b38fa128e"),
    alt: "창가 책상에서 노트에 필기하는 학생",
    credit: "https://unsplash.com/photos/woman-sitting-in-front-of-black-table-writing-on-white-book-near-window-NXiIVnzBwZ8",
  },
  equations: {
    src: u("1509228468518-180dd4864904"),
    alt: "종이에 인쇄된 연립방정식",
    credit: "https://unsplash.com/photos/linear-equations-system-on-paper-05A-kdOH6Hw",
  },
  pencil: {
    src: u("1518133910546-b6c2fb7d79e3"),
    alt: "곱셈 문제지 위의 연필",
    credit: "https://unsplash.com/photos/brown-pencil-on-equation-paper-ViEBSoZH6M4",
  },
  writing: {
    src: u("1434030216411-0b793f4b4173"),
    alt: "나무 책상에서 노트에 필기하는 손",
    credit: "https://unsplash.com/photos/person-writing-on-brown-wooden-table-near-white-ceramic-mug-s9CC2SKySJM",
  },
  integral: {
    src: u("1596495577886-d920f1fb7238"),
    alt: "화이트보드에 적분식을 쓰는 손",
    credit: "https://unsplash.com/photos/person-writing-on-white-paper-hecib2an4T4",
  },
  board: {
    src: u("1635372722656-389f87a941b7"),
    alt: "수식이 가득 적힌 칠판",
    credit: "https://unsplash.com/photos/a-blackboard-with-a-lot-of-writing-on-it-OPpCbAAKWv8",
  },
  student: {
    src: u("1560785496-3c9d27877182"),
    alt: "문제지를 풀고 있는 학생",
    credit: "https://unsplash.com/photos/boy-writing-ORDz1m1-q0I",
  },
  focus: {
    src: u("1513258496099-48168024aec0"),
    alt: "헤드폰을 쓰고 집중하는 학생",
    credit: "https://unsplash.com/photos/man-wearing-headphones-while-sitting-on-chair-in-front-of-macbook-4-EeTnaC1S4",
  },
  classroom: {
    src: u("1580582932707-520aed937b7b"),
    alt: "칠판과 책상이 정돈된 밝은 강의실",
    credit: "https://unsplash.com/photos/empty-classroom-with-desks-and-chalkboard-PDRFeeDniCk",
  },
  studyRoom: {
    src: u("1564981797816-1043664bf78d"),
    alt: "큰 유리창과 책장이 있는 자습 공간",
    credit: "https://unsplash.com/photos/library-interior-with-bookshelves-and-tables-n4y3eiQSIoc",
  },
  lounge: {
    src: u("1630239037684-0753a96a082f"),
    alt: "창가 테이블과 책장이 있는 라운지",
    credit: "https://unsplash.com/photos/brown-wooden-chairs-and-table-near-window-533jd4Ew-Ww",
  },
  counsel: {
    src: u("1777896193454-8b4863264f0b"),
    alt: "책장과 책상이 있는 밝은 상담실",
    credit: "https://unsplash.com/photos/bright-room-with-bookshelves-and-two-desks-by-windows-Mb-lGau6K5U",
  },
  books: {
    src: u("1524995997946-a1c2e315a42f"),
    alt: "곡선 책장에 가득 꽂힌 책",
    credit: "https://unsplash.com/photos/books-on-brown-wooden-shelf-2JIvboGLeho",
  },
  calm: {
    src: u("1533090161767-e6ffed986c88"),
    alt: "흰 벽의 시계와 스탠드, 작은 화분",
    credit: "https://unsplash.com/photos/white-desk-lamp-beside-green-plant-BlIhVfXbi9s",
  },
  library: {
    src: u("1501503069356-3c6b82a17d89"),
    alt: "학생들이 공부하는 넓은 열람실",
    credit: "https://unsplash.com/photos/group-of-people-inside-the-library-CyvK_Z2pYXg",
  },
} as const;

export type Photo = { src: string; alt: string; credit?: string };

// 강사 프로필 사진 — Unsplash License. 가상 강사이므로 실제 운영 시에는 본인 사진으로 교체하세요.
export const teacherPhotos = {
  han: {
    src: u("1664382951821-8151535191e5"),
    alt: "안경을 쓴 한서진 강사 프로필",
    credit: "https://unsplash.com/photos/a-woman-wearing-glasses-Qk5kmiXJjYE",
  },
  park: {
    src: u("1544168190-79c17527004f"),
    alt: "데님 셔츠를 입은 박도윤 강사 프로필",
    credit: "https://unsplash.com/photos/man-in-denim-shirt-at-desk-WC7KIHo13Fc",
  },
  lee: {
    src: u("1758600587839-56ba05596c69"),
    alt: "흰 셔츠를 입은 이하은 강사 프로필",
    credit: "https://unsplash.com/photos/a-woman-with-glasses-smiles-against-a-gray-background-s3aDHKxHZSc",
  },
  jung: {
    src: u("1579420593648-0deba81fd762"),
    alt: "파란 셔츠를 입은 정우현 강사 프로필",
    credit: "https://unsplash.com/photos/man-in-blue-button-up-shirt-smiling-jIM8kVsFKlM",
  },
} as const;

export const strengths: { title: string; body: string; icon: "notebook" | "calendar" | "chart"; meta: string }[] = [
  {
    title: "한 반 8명, 노트까지 보는 수업",
    body: "정원을 8명으로 묶었습니다. 수업 마지막 10분은 강사가 한 명씩 풀이 노트를 확인하고 코멘트를 남깁니다.",
    icon: "notebook",
    meta: "정원 8명",
  },
  {
    title: "틀린 문제는 토요일에 다시",
    body: "그 주에 틀린 문제는 토요 클리닉에서 다시 풉니다. 틀린 이유를 말로 설명할 수 있어야 통과입니다.",
    icon: "calendar",
    meta: "주 1회 클리닉",
  },
  {
    title: "매달 숫자로 받는 리포트",
    body: "단원별 정답률, 과제 제출률, 강사 코멘트를 매달 정리해 학부모님께 보내드립니다.",
    icon: "chart",
    meta: "월 1회 리포트",
  },
];

export const flow = [
  { title: "개념 설명", time: "40분", body: "판서로 개념을 설명하고, 학생은 자기 말로 다시 정리합니다." },
  { title: "유형 풀이", time: "50분", body: "난도를 단계별로 올리며 같은 개념을 여러 유형으로 풉니다." },
  { title: "노트 확인", time: "20분", body: "강사가 한 명씩 풀이 노트를 보고 막힌 줄에 코멘트를 남깁니다." },
  { title: "토요 클리닉", time: "주말", body: "그 주의 오답을 다시 풀고, 틀린 이유를 말로 설명합니다." },
];

export const facilities = [
  { name: "강의실", body: "8인 정원에 맞춘 소형 강의실 4개", photo: photos.classroom },
  { name: "자습실", body: "재원생 전용 좌석, 평일 22시까지", photo: photos.studyRoom },
  { name: "라운지", body: "쉬는 시간과 질문 대기를 위한 공간", photo: photos.lounge },
  { name: "상담실", body: "학부모·학생 1:1 상담 전용", photo: photos.counsel },
];

// 리포트 화면 예시 — 가상 데이터
export const sampleReport = {
  student: "예시 학생",
  grade: "고1",
  month: "11월",
  units: [
    { name: "다항식의 연산", rate: 92 },
    { name: "나머지정리", rate: 84 },
    { name: "인수분해", rate: 76 },
    { name: "복소수", rate: 88 },
    { name: "이차방정식", rate: 69 },
  ],
  homework: 95,
  attendance: 100,
  comment: "이차방정식 판별식 활용에서 조건을 빠뜨리는 실수가 반복됩니다. 이번 주 클리닉에서 같은 유형 6문항을 다시 풉니다.",
};

export type Teacher = {
  name: string;
  photo: Photo;
  role: string;
  grades: string;
  subjects: string[];
  classes: string[];
  career: string[];
  quote: string;
};

export const teachers: Teacher[] = [
  {
    name: "한서진",
    photo: teacherPhotos.han,
    role: "대표 강사",
    grades: "고2–고3",
    subjects: ["수학Ⅰ", "수학Ⅱ", "미적분"],
    classes: ["고2 실전반", "고3 실전반"],
    career: ["수학교육과 졸업", "입시 수학 지도 12년", "수능 대비 모의고사 출제 참여"],
    quote: "답보다 풀이의 첫 줄을 먼저 봅니다.",
  },
  {
    name: "박도윤",
    photo: teacherPhotos.park,
    role: "고등부 강사",
    grades: "고1",
    subjects: ["공통수학1", "공통수학2"],
    classes: ["고1 내신반"],
    career: ["수학과 졸업", "고등부 내신 지도 7년", "학교별 내신 기출 분석 자료 집필"],
    quote: "고1 첫 학기가 3년의 습관을 정합니다.",
  },
  {
    name: "이하은",
    photo: teacherPhotos.lee,
    role: "중등부 강사",
    grades: "중1–중3",
    subjects: ["중등 수학", "서술형"],
    classes: ["중1·중2 개념반", "중3 연결반", "중등 서술형"],
    career: ["수학교육과 졸업", "중등부 지도 6년", "서술형 평가 대비반 운영"],
    quote: "서술형은 문장으로 생각하는 연습입니다.",
  },
  {
    name: "정우현",
    photo: teacherPhotos.jung,
    role: "클리닉 담당",
    grades: "전 학년",
    subjects: ["오답 클리닉", "1:1 질문"],
    classes: ["토요 오답 클리닉"],
    career: ["응용수학과 졸업", "1:1 클리닉 지도 5년", "개념 해설 영상 300편 제작"],
    quote: "틀린 이유를 말로 설명할 수 있을 때까지.",
  },
];

export type Course = {
  id: string;
  grade: string;
  level: "중등부" | "고등부";
  title: string;
  goal: string;
  schedule: string;
  plan: { term: string; content: string }[];
};

export const courses: Course[] = [
  {
    id: "middle-concept",
    grade: "중1–중2",
    level: "중등부",
    title: "개념 정착반",
    goal: "교과 개념을 자기 말로 설명하고, 서술형 답안을 끝까지 쓰는 습관을 만듭니다.",
    schedule: "주 2회 · 15:00–17:00",
    plan: [
      { term: "1–4주", content: "개념 설명 노트 작성, 교과서 예제 완벽 풀이" },
      { term: "5–8주", content: "유형별 기본·응용 문제, 단원 평가" },
      { term: "시험 대비", content: "학교별 서술형 답안 첨삭, 실전 모의 평가" },
    ],
  },
  {
    id: "middle-bridge",
    grade: "중3",
    level: "중등부",
    title: "고등 선행 연결반",
    goal: "중3 내신을 마무리하고 고1 공통수학으로 자연스럽게 넘어갑니다.",
    schedule: "주 2회 · 17:30–19:30",
    plan: [
      { term: "1학기", content: "중3 교과 내신 대비, 제곱근·이차방정식 심화" },
      { term: "2학기", content: "다항식·방정식과 부등식 선행" },
      { term: "겨울방학", content: "고1 공통수학1 1회독, 고1 진단 평가" },
    ],
  },
  {
    id: "high-school",
    grade: "고1",
    level: "고등부",
    title: "공통수학 내신반",
    goal: "학교별 기출을 분석해 내신 1등급 범위의 문제까지 다룹니다.",
    schedule: "주 2회 · 17:30–19:30",
    plan: [
      { term: "1–6주", content: "단원별 개념 정리와 심화 유형 훈련" },
      { term: "7–8주", content: "학교별 기출 분석, 서술형 대비" },
      { term: "시험 2주 전", content: "파이널 모의고사 3회, 오답 정리" },
    ],
  },
  {
    id: "high-csat",
    grade: "고2–고3",
    level: "고등부",
    title: "수능 실전반",
    goal: "수학Ⅰ·Ⅱ와 선택과목을 완성하고, 시간 안에 푸는 실전 감각을 기릅니다.",
    schedule: "주 2회 · 20:00–22:00",
    plan: [
      { term: "개념 완성", content: "수학Ⅰ·Ⅱ 핵심 개념과 기출 분석" },
      { term: "고난도", content: "준킬러·킬러 문항 단원별 훈련" },
      { term: "실전", content: "주간 실전 모의고사, 개인별 오답 리포트" },
    ],
  },
];

export const days = ["월", "화", "수", "목", "금", "토"] as const;
export type Day = (typeof days)[number];
export type Level = "중등부" | "고등부" | "클리닉";

export type Slot = {
  time: string;
  classes: Partial<Record<Day, { name: string; level: Level; room: string }>>;
};

export const timetable: Slot[] = [
  {
    time: "15:00–17:00",
    classes: {
      월: { name: "중1 개념", level: "중등부", room: "A" },
      수: { name: "중1 개념", level: "중등부", room: "A" },
      화: { name: "중2 개념", level: "중등부", room: "A" },
      목: { name: "중2 개념", level: "중등부", room: "A" },
      토: { name: "오답 클리닉", level: "클리닉", room: "B" },
    },
  },
  {
    time: "17:30–19:30",
    classes: {
      월: { name: "중3 연결", level: "중등부", room: "B" },
      수: { name: "중3 연결", level: "중등부", room: "B" },
      화: { name: "고1 내신", level: "고등부", room: "C" },
      목: { name: "고1 내신", level: "고등부", room: "C" },
      금: { name: "중등 서술형", level: "중등부", room: "A" },
      토: { name: "오답 클리닉", level: "클리닉", room: "B" },
    },
  },
  {
    time: "20:00–22:00",
    classes: {
      월: { name: "고2 실전", level: "고등부", room: "C" },
      수: { name: "고2 실전", level: "고등부", room: "C" },
      화: { name: "고3 실전", level: "고등부", room: "D" },
      목: { name: "고3 실전", level: "고등부", room: "D" },
      금: { name: "주간 모의고사", level: "고등부", room: "D" },
    },
  },
];

// 예시 후기 — 화면에 '예시'임을 표시합니다.
export const sampleReviews = [
  {
    who: "고2 학부모",
    body: "매달 오는 리포트에 단원별 정답률이 나와서 아이와 이야기하기가 훨씬 쉬워졌어요. 막연히 '열심히 해'가 아니라 어디를 다시 볼지 같이 정할 수 있어요.",
  },
  {
    who: "중3 학생",
    body: "토요일 클리닉에서 틀린 걸 다시 푸니까 시험 때 같은 유형이 덜 무서웠어요.",
  },
  {
    who: "고1 학생",
    body: "8명이라 질문하기 편해요. 풀이 노트를 매번 봐주셔서 정리하는 습관이 생겼어요.",
  },
];

export const enrollSteps = [
  { title: "상담 신청", body: "온라인 또는 전화로 신청합니다." },
  { title: "진단 평가", body: "토요일 오전 11시, 50분 평가" },
  { title: "결과 상담", body: "담당 강사와 15분 결과 상담" },
  { title: "반 배정·등원", body: "진도에 맞는 반에서 수업 시작" },
];

export const faqs = [
  {
    q: "진단 평가는 꼭 봐야 하나요?",
    a: "네. 같은 학년이어도 진도와 약한 단원이 달라서, 평가 결과를 보고 반을 정합니다. 평가 비용은 없습니다.",
  },
  {
    q: "수업에 빠지면 보강이 있나요?",
    a: "미리 말씀해 주시면 같은 진도의 다른 시간대 수업에 들어가거나, 토요 클리닉에서 1:1로 보충합니다.",
  },
  {
    q: "학교 시험 기간에는 어떻게 운영하나요?",
    a: "시험 2주 전부터 학교별로 나눠 기출 위주로 수업하고, 토요 클리닉 시간을 18시까지 늘립니다.",
  },
  {
    q: "수강료는 얼마인가요?",
    a: "학년과 반에 따라 다릅니다. 상담 때 교재비를 포함한 전체 비용을 안내해 드립니다.",
  },
];

export const gradeOptions = ["초6", "중1", "중2", "중3", "고1", "고2", "고3", "N수"] as const;
