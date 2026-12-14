-- Supabase SQL Editor에 붙여 넣고 실행하세요.

create table if not exists public.notices (
  id text primary key,
  title text not null,
  category text not null default '운영',
  pinned boolean not null default false,
  published_at date not null default current_date,
  body text not null
);

create table if not exists public.consultations (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  grade text not null,
  message text not null
);

-- 서버(service role)만 접근하므로 RLS를 켜고 공개 정책은 만들지 않습니다.
alter table public.notices enable row level security;
alter table public.consultations enable row level security;

-- 예시 공지
insert into public.notices (id, title, category, pinned, published_at, body) values
  ('winter-intensive-2027', '2027 겨울방학 특강 시간표 안내', '수업', true, '2026-12-10',
   E'겨울방학 특강은 12월 29일(화)부터 2월 20일(토)까지 8주간 진행합니다.\n\n반별 정원이 8명이라 조기 마감될 수 있습니다.'),
  ('level-test-january', '1월 신규생 진단 평가 일정', '입학', true, '2026-12-05',
   E'1월 신규생 진단 평가는 매주 토요일 오전 11시에 진행합니다.\n\n필기구만 준비해 주세요.')
on conflict (id) do nothing;
