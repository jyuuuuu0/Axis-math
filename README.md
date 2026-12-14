# AXIS 수학학원 — 가상 학원 홈페이지 (포트폴리오용)

> 실제 학원이 아닌 **포트폴리오용 가상 사이트**입니다. 강사·후기·주소는 모두 가상 정보이고, 화면 상단 안내 띠와 '예시 후기' 표시로 이를 밝히고 있습니다.

여러 페이지 구성, 공지 목록/상세, 상담 신청 폼(검사·저장·알림)까지 갖춘 학원 홈페이지 예시입니다.

## 페이지

| 경로 | 내용 |
| --- | --- |
| `/` | 히어로, 강점 3가지, 수업 흐름, 예시 후기, 최근 공지, 상담 CTA |
| `/teachers` | 강사 카드 4명 (일러스트 아바타) |
| `/classes` | 학년별 커리큘럼, 주간 시간표 표 |
| `/notices`, `/notices/[id]` | 공지 목록(고정 공지 우선) + 상세(이전/다음 글) |
| `/consult` → `/consult/complete` | 상담 신청 폼 → 제출 완료 화면 |

## 기술

Next.js 15 (App Router, Server Actions) · Tailwind CSS v4 · React Hook Form + Zod · Supabase · Resend · Vercel

- **입력값 검사**: 같은 Zod 스키마(`lib/schema.ts`)를 브라우저와 서버에서 모두 사용합니다. 휴대폰 번호는 입력하면서 자동으로 하이픈이 들어갑니다.
- **저장 → 알림 순서**: 신청을 먼저 Supabase에 저장하고, 저장에 성공하면 메일(Resend)과 디스코드/슬랙 웹훅으로 알림을 보냅니다. 알림이 실패해도 신청은 사라지지 않습니다.
- **데모 모드**: 환경변수가 없으면 공지는 `data/notices.json`에서 읽고, 상담 신청은 서버 로그에만 남깁니다. 설정 없이 바로 실행해 볼 수 있어요.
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

모든 사진은 [Unsplash License](https://unsplash.com/license)(무료 상업적 이용 가능, 출처 표기 의무 없음) 사진이며, 원본 링크는 `lib/data.ts`의 `photos`에 함께 적어 두었습니다. 강사는 실존 인물 사진 대신 직접 그린 SVG 일러스트를 사용했습니다.
