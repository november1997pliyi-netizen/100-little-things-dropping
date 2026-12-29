# 100 件没做过的小事 · 生活票根集

一款极简纸感、复古小票根风格的个人打卡网页应用，支持手机端 PWA「添加到主屏幕」，默认使用 `localStorage` 开箱即用，并预留了轻量的 **Supabase 跨端同步层**。

## 本地预览

无需安装任何依赖，在项目目录下直接启动静态服务即可：

```bash
npm run dev
# 或 python3 -m http.server 4173
```

打开浏览器访问 `http://localhost:4173`。

## 一键部署上线（任选一种）

项目为零依赖纯静态架构，支持直接部署到任意静态托管平台：

1. **Vercel**（推荐）：
   - 将本目录推送到 GitHub 仓库，在 Vercel 导入项目。
   - Build Command 填 `npm run build`（可选，用于注入环境变量），Output Directory 留空（根目录 `.`）。
2. **Cloudflare Pages / Netlify**：
   - 导入仓库，Build Command 填 `npm run build`，发布目录填 `.`。
3. **GitHub Pages**：
   - 在仓库 `Settings -> Pages` 选择 `main` 分支根目录即可直接发布。

> 手机端在 Safari（iOS）点击「分享 -> 添加到主屏幕」，或在 Chrome（Android）点击「添加到主屏幕」，即可作为独立小应用使用。

## 开启 Supabase 手机电脑实时同步（可选）

未配置 Supabase 时，应用自动使用本地存储，完全不报错。如需手机和电脑跨端互通：

### 第 1 步：创建 Supabase 数据表
1. 在 [Supabase](https://supabase.com/) 创建一个免费项目。
2. 打开左侧 **SQL Editor**，复制并执行项目中的 `supabase-schema.sql`：

```sql
create table if not exists public.little_things_sync (
  sync_key text primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.little_things_sync enable row level security;

drop policy if exists "Allow personal sync by key" on public.little_things_sync;
create policy "Allow personal sync by key"
  on public.little_things_sync
  for all
  using (true)
  with check (char_length(sync_key) >= 6);
```

3. 在项目 **Project Settings -> API** 中复制 `Project URL` 和 `anon public` Key。

### 第 2 步：配置前端连接（两种方式二选一）

- **方式 A（最简单，页面内直接填写）**：
  打开网页右上角「本地存储 / 数据与同步」-> 切换到「Supabase 同步」-> 填入 `Project URL`、`Anon Key` 和一个你自定义的 **个人空间码（Sync Key，至少 6 位）** -> 点击「测试并连接」。手机和电脑填同一个空间码即可自动按最新时间合并同步。
- **方式 B（部署环境变量自动注入）**：
  在 Vercel / Netlify / Cloudflare Pages 的环境变量中添加：
  - `SUPABASE_URL`
  - `SUPABASE_ANON_KEY`
  - `SUPABASE_SYNC_KEY`（可选，也可留空在页面填写）
  部署时运行 `npm run build`（即 `node scripts/generate-config.mjs`）会自动生成 `config.js`。
