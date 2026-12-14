# AXIS 수학학원 — 가상 학원 홈페이지 (포트폴리오용)

> 외주 포트폴리오용으로 만든 **가상 학원** 사이트입니다. 학원명·강사·후기·주소는 모두 가상 정보이며, 후기에는 '예시 후기'로 표시했습니다.

여러 페이지 구성, 공지 목록/상세, 상담 신청 폼(검사·저장·알림)까지 갖춘 학원 홈페이지 예시입니다.

## 페이지

| 경로 | 내용 |
| --- | --- |
| `/` | 히어로, 3가지 원칙, 월간 리포트 화면 예시, 수업 흐름, 학년별 프로그램, 강사진, 시설, 예시 후기, 공지·FAQ, 상담 CTA |
| `/teachers` | 강사 4명 상세(담당 과목·반·약력), 강사진 운영 방식 |
| `/classes` | 과정별 커리큘럼(단계별 계획), 과정 필터가 있는 주간 시간표, 수강 안내·FAQ |
| `/notices`, `/notices/[id]` | 공지 목록(분류 필터·검색, 중요 공지 우선) + 상세(이전/다음 글) |
| `/consult` → `/consult/complete` | 상담 신청 폼 → 제출 완료 화면 |

## 기술

Next.js 15 (App Router, Server Actions) · Tailwind CSS v4 · Motion(애니메이션) · Lucide 아이콘 · React Hook Form + Zod · Supabase · Resend · Vercel

- **입력값 검사**: 같은 Zod 스키마(`lib/schema.ts`)를 브라우저와 서버에서 모두 사용합니다. 휴대폰 번호는 입력하면서 자동으로 하이픈이 들어갑니다.
- **저장 → 알림 순서**: 신청을 먼저 Supabase에 저장하고, 저장에 성공하면 메일(Resend)과 디스코드/슬랙 웹훅으로 알림을 보냅니다. 알림이 실패해도 신청은 사라지지 않습니다.
- **데모 모드**: 환경변수가 없으면 공지는 `data/notices.json`에서 읽고, 상담 신청은 서버 로그에만 남깁니다. 설정 없이 바로 실행해 볼 수 있어요.
- **애니메이션**: 첫 화면은 풀스크린 사진이 천천히 확대되며 교차하는 슬라이드와 줄 단위 헤드라인 등장, 스크롤 시 섹션 등장·숫자 카운트업·리포트 막대 채우기. 운영체제의 '동작 줄이기' 설정을 켜면 모두 멈춥니다.
- **접근성**: 키보드 포커스 표시, 본문 바로가기, 오류 메시지 `aria-describedby` 연결, 모바일 메뉴 Esc로 닫기, 모션 줄이기 설정 존중.

## 실행

```bash
npm install
npm run dev      # http://localhost:3000
```

## 실제로 저장·알림까지 연결하기

1. `.env.example`을 `.env.local`로 복사합니다.
2. **Supabase**: 새 프로젝트 → SQL Editor에서 `supabase/schema.sql` 실행 → Project Settings > API의 URL과 `service_role` 키를 넣습니다.
   - `service_role` 키는 서버에서만 쓰입니다. `NEXT_PUBLIC_`을 붙이지 마세요.
3. **Resend**: API 키 발급 후 `RESEND_API_KEY`, 알림 받을 주소 `NOTIFY_EMAIL_TO`를 넣습니다. 도메인 인증 전에는 `onboarding@resend.dev`에서 본인 계정 메일로만 보낼 수 있어요.
4. **디스코드 알림**: 채널 설정 > 연동 > 웹후크 URL을 `NOTIFY_WEBHOOK_URL`에 넣습니다. 슬랙 Incoming Webhook URL도 그대로 동작합니다.

## 배포 (Vercel)

GitHub에 올린 뒤 Vercel에서 Import → Environment Variables에 `.env.local` 값을 똑같이 넣고 Deploy.

## 포트폴리오 캡처 체크리스트

- [ ] 홈 (데스크톱 첫 화면)
- [ ] 수업 안내의 시간표 표
- [ ] 상담 폼 — 빈 채로 제출했을 때 오류 표시
- [ ] 상담 완료 화면
- [ ] 모바일 메뉴 열린 화면 (개발자 도구 기기 모드, 390px 정도)
- [ ] (선택) 디스코드/메일로 도착한 알림 캡처 — "실제로 동작한다"는 증거로 좋아요

## 사진 출처

모든 사진은 [Unsplash License](https://unsplash.com/license)(무료 상업적 이용 가능, 출처 표기 의무 없음) 사진이며, 원본 링크는 `lib/data.ts`의 `photos`에 함께 적어 두었습니다. 강사 프로필 사진도 Unsplash 사진이며 가상 강사에 임시로 쓴 것입니다. 실제 학원에 납품할 때는 강사 본인 사진으로 꼭 바꿔 주세요.

로고(`public/logo.svg`)는 'A'의 두 획을 좌표평면의 직선으로, 가로획을 x축 화살표로 표현한 자체 제작 심볼이며 배경이 없는 SVG입니다.
