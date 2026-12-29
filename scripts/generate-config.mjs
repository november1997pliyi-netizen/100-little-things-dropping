// 部署构建脚本：在 Vercel / Netlify / Cloudflare Pages 上将环境变量注入 config.js
// 本地直接打开或未配置环境变量时，默认输出空配置并自动回退到 localStorage。
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const config = {
  supabaseUrl:
    process.env.SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    '',
  supabaseAnonKey:
    process.env.SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    '',
  supabaseSyncKey:
    process.env.SUPABASE_SYNC_KEY ||
    process.env.VITE_SUPABASE_SYNC_KEY ||
    '',
};

const content = `// Auto-generated at build time. Safe to edit locally or leave empty for localStorage-only mode.
window.__APP_CONFIG__ = ${JSON.stringify(config, null, 2)};
`;

writeFileSync(resolve(process.cwd(), 'config.js'), content, 'utf-8');
console.log('[build] Generated config.js', {
  hasSupabaseUrl: Boolean(config.supabaseUrl),
  hasSupabaseAnonKey: Boolean(config.supabaseAnonKey),
  hasSyncKey: Boolean(config.supabaseSyncKey),
});
