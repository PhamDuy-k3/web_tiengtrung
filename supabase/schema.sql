-- Chạy toàn bộ đoạn SQL này trong Supabase Dashboard -> SQL Editor

create table if not exists public.user_learning_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Cấp quyền truy cập bảng cho role authenticated (PostgREST)
grant usage on schema public to anon, authenticated;
grant select, insert, update on table public.user_learning_data to authenticated;

-- Bật Row Level Security (RLS)
alter table public.user_learning_data enable row level security;

drop policy if exists "Users can read own learning data" on public.user_learning_data;
create policy "Users can read own learning data"
  on public.user_learning_data
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own learning data" on public.user_learning_data;
create policy "Users can insert own learning data"
  on public.user_learning_data
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own learning data" on public.user_learning_data;
create policy "Users can update own learning data"
  on public.user_learning_data
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Bảng công khai cho Bảng xếp hạng (chỉ lưu thông tin hiển thị công khai, không lộ lịch sử chi tiết)
create table if not exists public.leaderboard_entries (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Học viên',
  total_xp integer not null default 0,
  streak integer not null default 1,
  completed_exams integer not null default 0,
  unlocked_levels_count integer not null default 1,
  game_shooter_best integer not null default 0,
  game_match_best integer not null default 0,
  game_listen_best integer not null default 0,
  game_total_score integer not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.leaderboard_entries
  add column if not exists game_shooter_best integer not null default 0,
  add column if not exists game_match_best integer not null default 0,
  add column if not exists game_listen_best integer not null default 0,
  add column if not exists game_total_score integer not null default 0;

grant select on table public.leaderboard_entries to anon, authenticated;
grant insert, update on table public.leaderboard_entries to authenticated;

alter table public.leaderboard_entries enable row level security;

drop policy if exists "Anyone can read leaderboard" on public.leaderboard_entries;
create policy "Anyone can read leaderboard"
  on public.leaderboard_entries
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Users can insert own leaderboard entry" on public.leaderboard_entries;
create policy "Users can insert own leaderboard entry"
  on public.leaderboard_entries
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own leaderboard entry" on public.leaderboard_entries;
create policy "Users can update own leaderboard entry"
  on public.leaderboard_entries
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Đồng bộ tất cả tài khoản hiện có (từ auth.users + user_learning_data) sang leaderboard_entries
insert into public.leaderboard_entries (
  user_id,
  display_name,
  total_xp,
  streak,
  completed_exams,
  unlocked_levels_count,
  updated_at
)
select
  au.id,
  coalesce(nullif(u.data->'profile'->>'name', ''), split_part(au.email, '@', 1), 'Học viên'),
  coalesce((u.data->'profile'->>'totalXp')::integer, 0),
  coalesce((u.data->'profile'->>'streak')::integer, 1),
  coalesce((select count(*)::integer from jsonb_object_keys(coalesce(u.data->'progress', '{}'::jsonb))), 0),
  coalesce(jsonb_array_length(coalesce(u.data->'profile'->'unlockedLevels', '["basic"]'::jsonb)), 1),
  coalesce(u.updated_at, au.created_at, now())
from auth.users au
left join public.user_learning_data u on u.user_id = au.id
on conflict (user_id) do update set
  display_name = excluded.display_name,
  total_xp = excluded.total_xp,
  streak = excluded.streak,
  completed_exams = excluded.completed_exams,
  unlocked_levels_count = excluded.unlocked_levels_count,
  updated_at = excluded.updated_at;

-- Tự động đồng bộ sang leaderboard_entries mỗi khi user_learning_data thay đổi
create or replace function public.sync_leaderboard_from_learning_data()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_email text;
  v_name text;
begin
  select email into v_email from auth.users where id = new.user_id;
  v_name := coalesce(
    nullif(nullif(new.data->'profile'->>'name', ''), 'Học viên Hanyu'),
    split_part(v_email, '@', 1),
    'Học viên'
  );

  insert into public.leaderboard_entries (
    user_id,
    display_name,
    total_xp,
    streak,
    completed_exams,
    unlocked_levels_count,
    updated_at
  )
  values (
    new.user_id,
    v_name,
    coalesce((new.data->'profile'->>'totalXp')::integer, 0),
    coalesce((new.data->'profile'->>'streak')::integer, 1),
    coalesce((select count(*)::integer from jsonb_object_keys(coalesce(new.data->'progress', '{}'::jsonb))), 0),
    coalesce(jsonb_array_length(coalesce(new.data->'profile'->'unlockedLevels', '["basic"]'::jsonb)), 1),
    coalesce(new.updated_at, now())
  )
  on conflict (user_id) do update set
    display_name = excluded.display_name,
    total_xp = excluded.total_xp,
    streak = excluded.streak,
    completed_exams = excluded.completed_exams,
    unlocked_levels_count = excluded.unlocked_levels_count,
    updated_at = excluded.updated_at;

  return new;
end;
$$;

drop trigger if exists trg_sync_leaderboard_from_learning_data on public.user_learning_data;
create trigger trg_sync_leaderboard_from_learning_data
  after insert or update on public.user_learning_data
  for each row execute function public.sync_leaderboard_from_learning_data();

-- Tự động thêm tài khoản mới đăng ký vào leaderboard_entries
create or replace function public.sync_leaderboard_on_user_created()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  insert into public.leaderboard_entries (user_id, display_name, total_xp, streak, completed_exams, unlocked_levels_count, updated_at)
  values (new.id, coalesce(split_part(new.email, '@', 1), 'Học viên'), 0, 1, 0, 1, now())
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists trg_sync_leaderboard_on_user_created on auth.users;
create trigger trg_sync_leaderboard_on_user_created
  after insert on auth.users
  for each row execute function public.sync_leaderboard_on_user_created();
