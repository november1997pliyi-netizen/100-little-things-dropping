// 轻量 Supabase REST 同步层（零第三方依赖）
// 未配置时自动静默回退到 localStorage，不报错。

const CONFIG_STORAGE_KEY = 'hundred_little_things_supabase_cfg_v1';
const TABLE_NAME = 'little_things_sync';

export function getSupabaseConfig() {
  const envCfg = (typeof window !== 'undefined' && window.__APP_CONFIG__) || {};
  let localCfg = {};
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (raw) localCfg = JSON.parse(raw);
  } catch {
    localCfg = {};
  }

  const supabaseUrl = (localCfg.supabaseUrl || envCfg.supabaseUrl || '').trim().replace(/\/+$/, '');
  const supabaseAnonKey = (localCfg.supabaseAnonKey || envCfg.supabaseAnonKey || '').trim();
  const syncKey = (localCfg.syncKey || envCfg.supabaseSyncKey || '').trim();

  return {
    supabaseUrl,
    supabaseAnonKey,
    syncKey,
    configured: Boolean(supabaseUrl && supabaseAnonKey && syncKey),
    source: localCfg.supabaseUrl ? 'local' : envCfg.supabaseUrl ? 'env' : 'none',
  };
}

export function saveSupabaseConfig({ supabaseUrl, supabaseAnonKey, syncKey }) {
  const clean = {
    supabaseUrl: (supabaseUrl || '').trim().replace(/\/+$/, ''),
    supabaseAnonKey: (supabaseAnonKey || '').trim(),
    syncKey: (syncKey || '').trim(),
  };
  try {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // ignore
  }
  return getSupabaseConfig();
}

export function clearSupabaseConfig() {
  try {
    localStorage.removeItem(CONFIG_STORAGE_KEY);
  } catch {
    // ignore
  }
  return getSupabaseConfig();
}

function buildHeaders(anonKey) {
  return {
    apikey: anonKey,
    Authorization: `Bearer ${anonKey}`,
    'Content-Type': 'application/json',
  };
}

export async function pullRemoteState(cfg = getSupabaseConfig()) {
  if (!cfg.configured) return { ok: false, skipped: true };

  const url = `${cfg.supabaseUrl}/rest/v1/${TABLE_NAME}?sync_key=eq.${encodeURIComponent(cfg.syncKey)}&select=payload,updated_at`;
  const res = await fetch(url, {
    method: 'GET',
    headers: buildHeaders(cfg.supabaseAnonKey),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Supabase 读取失败 (${res.status}) ${text.slice(0, 120)}`);
  }

  const rows = await res.json();
  if (!Array.isArray(rows) || rows.length === 0) {
    return { ok: true, state: null };
  }

  return { ok: true, state: rows[0].payload || null };
}

export async function pushRemoteState(state, cfg = getSupabaseConfig()) {
  if (!cfg.configured) return { ok: false, skipped: true };

  const url = `${cfg.supabaseUrl}/rest/v1/${TABLE_NAME}?on_conflict=sync_key`;
  const body = {
    sync_key: cfg.syncKey,
    payload: state,
    updated_at: new Date(state.updatedAt || Date.now()).toISOString(),
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      ...buildHeaders(cfg.supabaseAnonKey),
      Prefer: 'resolution=merge-duplicates,return=minimal',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Supabase 写入失败 (${res.status}) ${text.slice(0, 120)}`);
  }

  return { ok: true };
}

export async function testSupabaseConnection(cfg) {
  if (!cfg.supabaseUrl || !cfg.supabaseAnonKey || !cfg.syncKey) {
    throw new Error('请填写完整的 Supabase URL、Anon Key 和同步空间码');
  }
  await pullRemoteState({ ...cfg, configured: true });
  return true;
}
