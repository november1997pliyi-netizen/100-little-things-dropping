import { CATEGORIES, DEFAULT_ITEMS } from '../data/defaultItems.js';

const STORAGE_KEY = 'hundred_little_things_v1';
const VALID_CATEGORIES = new Set(CATEGORIES.map((c) => c.id));

export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const MOOD_STAMPS = ['治愈', '新鲜', '满足', '松弛', '惊喜'];
const VALID_STAMPS = new Set(MOOD_STAMPS);

export function createDefaultState() {
  const now = Date.now();
  return {
    version: 1,
    updatedAt: now,
    items: DEFAULT_ITEMS.map((item) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      quick: Boolean(item.quick),
      art: item.art,
      completed: false,
      completedDate: null,
      note: '',
      stamp: '',
      updatedAt: now,
    })),
  };
}

export function normalizeState(raw) {
  const fallback = createDefaultState();
  if (!raw || typeof raw !== 'object' || !Array.isArray(raw.items)) {
    return fallback;
  }

  const byId = new Map();
  for (const entry of raw.items) {
    if (!entry || typeof entry !== 'object') continue;
    const id = Number(entry.id);
    if (!Number.isInteger(id) || id < 1 || id > 100) continue;
    byId.set(id, entry);
  }

  const items = DEFAULT_ITEMS.map((def) => {
    const saved = byId.get(def.id);
    if (!saved) {
      return {
        id: def.id,
        title: def.title,
        category: def.category,
        quick: Boolean(def.quick),
        art: def.art,
        completed: false,
        completedDate: null,
        note: '',
        stamp: '',
        updatedAt: 0,
      };
    }

    const title = typeof saved.title === 'string' && saved.title.trim()
      ? saved.title.trim().slice(0, 120)
      : def.title;
    const category = VALID_CATEGORIES.has(saved.category) ? saved.category : def.category;
    const completed = Boolean(saved.completed);
    const completedDate =
      completed && typeof saved.completedDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(saved.completedDate)
        ? saved.completedDate
        : completed
        ? getTodayISO()
        : null;
    const note = typeof saved.note === 'string' ? saved.note.slice(0, 500) : '';
    const stamp = completed && VALID_STAMPS.has(saved.stamp) ? saved.stamp : '';

    return {
      id: def.id,
      title,
      category,
      quick: Boolean(saved.quick),
      art: def.art,
      completed,
      completedDate,
      note,
      stamp,
      updatedAt: Number(saved.updatedAt) || 0,
    };
  });

  return {
    version: 1,
    updatedAt: Number(raw.updatedAt) || Date.now(),
    items,
  };
}

export function loadLocalState() {
  try {
    const text = localStorage.getItem(STORAGE_KEY);
    if (!text) return createDefaultState();
    const parsed = JSON.parse(text);
    return normalizeState(parsed);
  } catch {
    return createDefaultState();
  }
}

export function saveLocalState(state) {
  const payload = {
    ...state,
    version: 1,
    updatedAt: state.updatedAt || Date.now(),
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    console.warn('[storage] Failed to save to localStorage:', err);
  }
  return payload;
}

export function mergeStates(localState, remoteState) {
  const local = normalizeState(localState);
  const remote = normalizeState(remoteState);

  const mergedItems = local.items.map((lItem, idx) => {
    const rItem = remote.items[idx];
    if (!rItem) return lItem;
    if ((rItem.updatedAt || 0) > (lItem.updatedAt || 0)) {
      return rItem;
    }
    return lItem;
  });

  return {
    version: 1,
    updatedAt: Math.max(local.updatedAt || 0, remote.updatedAt || 0, Date.now()),
    items: mergedItems,
  };
}

export function exportStateAsJson(state) {
  const exportObj = {
    app: '100-little-things',
    exportedAt: new Date().toISOString(),
    version: 1,
    updatedAt: state.updatedAt,
    items: state.items,
  };
  const blob = new Blob([JSON.stringify(exportObj, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `100-little-things-backup-${getTodayISO()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function parseImportedJson(text) {
  const parsed = JSON.parse(text);
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.items)) {
    throw new Error('备份文件格式不正确：缺少 items 清单数组');
  }
  const normalized = normalizeState(parsed);
  normalized.updatedAt = Date.now();
  return normalized;
}
