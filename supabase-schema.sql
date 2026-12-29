-- 「100 件没做过的小事」Supabase 同步建表脚本
-- 在 Supabase 控制台 -> SQL Editor 中执行以下 SQL 即可

create table if not exists public.little_things_sync (
  sync_key text primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

-- 开启行级安全（RLS）
alter table public.little_things_sync enable row level security;

-- 个人轻量使用策略：凭自定义 sync_key（建议设为较长随机短语）读写对应记录
-- 如需更严格隔离，可后续接入 Supabase Auth 并将条件改为 auth.uid()::text = sync_key
drop policy if exists "Allow personal sync by key" on public.little_things_sync;
create policy "Allow personal sync by key"
  on public.little_things_sync
  for all
  using (true)
  with check (char_length(sync_key) >= 6);
