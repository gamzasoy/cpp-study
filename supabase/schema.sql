-- C++ 퀘스트 진행 상황 저장 테이블
-- Supabase 대시보드 → SQL Editor 에 붙여 넣고 한 번 실행하세요.

create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- 로그인한 사용자가 이 테이블에 접근할 수 있게 허락한다.
-- (요즘 Supabase 프로젝트는 새 테이블에 이 권한을 자동으로 주지 않아서 꼭 필요하다)
-- 실제로 어떤 행을 볼 수 있는지는 아래 행 수준 보안 규칙이 정한다.
grant select, insert, update on table public.progress to authenticated;

-- 행 수준 보안: 로그인한 사용자는 자기 진행 상황만 읽고 쓸 수 있다
alter table public.progress enable row level security;

drop policy if exists "본인 진행 상황 읽기" on public.progress;
create policy "본인 진행 상황 읽기" on public.progress
  for select using (auth.uid() = user_id);

drop policy if exists "본인 진행 상황 만들기" on public.progress;
create policy "본인 진행 상황 만들기" on public.progress
  for insert with check (auth.uid() = user_id);

drop policy if exists "본인 진행 상황 고치기" on public.progress;
create policy "본인 진행 상황 고치기" on public.progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
