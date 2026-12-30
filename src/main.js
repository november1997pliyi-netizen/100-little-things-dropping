import { CATEGORIES } from './data/defaultItems.js';
import { getIllustrationSvg } from './data/illustrations.js';
import { DRAW_CARD_BACK_SVG, HERO_SCENE_SVG, MAP_PROPS, REGIONS, STAR_EXPLORER_SVG } from './data/regions.js?v=16';
import {
  MOOD_STAMPS,
  createDefaultState,
  exportStateAsJson,
  getTodayISO,
  loadLocalState,
  mergeStates,
  parseImportedJson,
  saveLocalState,
} from './lib/storage.js';
import {
  clearSupabaseConfig,
  getSupabaseConfig,
  pullRemoteState,
  pushRemoteState,
  saveSupabaseConfig,
  testSupabaseConnection,
} from './lib/supabase.js';

const REGION_BY_CAT = new Map(REGIONS.map((r) => [r.id, r]));

const FILTER_DEFS = [
  { id: 'all', label: '全部秘境', group: 'status' },
  { id: 'todo', label: '未探索', group: 'status' },
  { id: 'done', label: '已点亮', group: 'status' },
  ...REGIONS.map((r) => ({ id: `cat:${r.id}`, label: r.name, group: 'category' })),
  { id: 'quick', label: '10 分钟支线', group: 'category' },
];

let state = loadLocalState();
let activeTab = 'explore'; // 'explore' | 'memories'
let viewMode = 'map'; // 'map' | 'grid'
let activeFilter = 'all';
let activeTicketId = null;
let selectedStamp = '';
let drawnItemId = null;
let isFlipping = false;
let justLitId = null;
let syncTimer = null;
let toastTimer = null;

const els = {
  mapWorld: document.getElementById('map-world'),
  gridWall: document.getElementById('grid-wall'),
  viewMapBtn: document.getElementById('view-map-btn'),
  viewGridBtn: document.getElementById('view-grid-btn'),

  filterBar: document.getElementById('filter-bar'),
  filterSummary: document.getElementById('filter-summary'),
  emptyState: document.getElementById('empty-state'),
  emptyStateText: document.getElementById('empty-state-text'),
  emptyResetBtn: document.getElementById('empty-reset-btn'),

  completedCount: document.getElementById('completed-count'),
  progressPercent: document.getElementById('progress-percent'),
  stampMeter: document.getElementById('stamp-meter'),
  milestoneText: document.getElementById('milestone-text'),

  heroDrawBtn: document.getElementById('hero-draw-btn'),
  tabExplore: document.getElementById('tab-explore'),
  tabMemories: document.getElementById('tab-memories'),
  navTabExplore: document.getElementById('nav-tab-explore'),
  navCenterDraw: document.getElementById('nav-center-draw'),
  navTabMemories: document.getElementById('nav-tab-memories'),
  navMemoriesBadge: document.getElementById('nav-memories-badge'),
  passportAvatar: document.getElementById('passport-avatar'),
  passportRankBadge: document.getElementById('passport-rank-badge'),
  passportDoneNum: document.getElementById('passport-done-num'),
  passportRegionBars: document.getElementById('passport-region-bars'),
  memoriesCountHint: document.getElementById('memories-count-hint'),
  memoriesList: document.getElementById('memories-list'),
  memoriesEmpty: document.getElementById('memories-empty'),
  memoriesGoDrawBtn: document.getElementById('memories-go-draw-btn'),
  ticketCard: document.getElementById('ticket-card'),
  settingsCard: document.getElementById('settings-card'),

  drawModal: document.getElementById('draw-modal'),
  drawPoolNote: document.getElementById('draw-pool-note'),
  drawFlipCard: document.getElementById('draw-flip-card'),
  drawItemNumber: document.getElementById('draw-item-number'),
  drawItemCategory: document.getElementById('draw-item-category'),
  drawItemQuick: document.getElementById('draw-item-quick'),
  drawArtStage: document.getElementById('draw-art-stage'),
  drawModalTitle: document.getElementById('draw-modal-title'),
  drawAgainBtn: document.getElementById('draw-again-btn'),
  drawLocateBtn: document.getElementById('draw-locate-btn'),
  drawAcceptBtn: document.getElementById('draw-accept-btn'),

  ticketModal: document.getElementById('ticket-modal'),
  ticketSerial: document.getElementById('ticket-serial'),
  ticketCategoryChip: document.getElementById('ticket-category-chip'),
  ticketQuickChip: document.getElementById('ticket-quick-chip'),
  ticketEditItemBtn: document.getElementById('ticket-edit-item-btn'),
  ticketArtBox: document.getElementById('ticket-art-box'),
  ticketModalTitle: document.getElementById('ticket-modal-title'),

  ticketViewMode: document.getElementById('ticket-view-mode'),
  viewCompletedDate: document.getElementById('view-completed-date'),
  viewStampWrap: document.getElementById('view-stamp-wrap'),
  viewStampBadge: document.getElementById('view-stamp-badge'),
  viewNoteText: document.getElementById('view-note-text'),
  ticketUncheckBtn: document.getElementById('ticket-uncheck-btn'),
  ticketEditRecordBtn: document.getElementById('ticket-edit-record-btn'),

  ticketCheckinForm: document.getElementById('ticket-checkin-form'),
  checkinDateInput: document.getElementById('checkin-date-input'),
  checkinDateDisplay: document.getElementById('checkin-date-display'),
  stampPicker: document.getElementById('stamp-picker'),
  checkinNoteInput: document.getElementById('checkin-note-input'),
  checkinSubmitBtn: document.getElementById('checkin-submit-btn'),

  ticketItemForm: document.getElementById('ticket-item-form'),
  editTitleInput: document.getElementById('edit-title-input'),
  editCategorySelect: document.getElementById('edit-category-select'),
  editQuickCheckbox: document.getElementById('edit-quick-checkbox'),
  itemEditCancelBtn: document.getElementById('item-edit-cancel-btn'),

  openSettingsBtn: document.getElementById('open-settings-btn'),
  footerBackupBtn: document.getElementById('footer-backup-btn'),
  settingsModal: document.getElementById('settings-modal'),
  syncStatusDot: document.getElementById('sync-status-dot'),
  syncStatusLabel: document.getElementById('sync-status-label'),
  bannerDot: document.getElementById('banner-dot'),
  bannerText: document.getElementById('banner-text'),
  exportJsonBtn: document.getElementById('export-json-btn'),
  importJsonInput: document.getElementById('import-json-input'),
  resetDefaultBtn: document.getElementById('reset-default-btn'),

  supabaseForm: document.getElementById('supabase-form'),
  sbUrlInput: document.getElementById('sb-url-input'),
  sbKeyInput: document.getElementById('sb-key-input'),
  sbSyncKeyInput: document.getElementById('sb-sync-key-input'),
  sbDisconnectBtn: document.getElementById('sb-disconnect-btn'),
  sbSyncNowBtn: document.getElementById('sb-sync-now-btn'),
  sbSaveBtn: document.getElementById('sb-save-btn'),

  toast: document.getElementById('toast'),
  confettiCanvas: document.getElementById('confetti-canvas'),
  iosHapticSwitch: document.getElementById('ios-haptic-switch'),
  victoryModal: document.getElementById('victory-modal'),
  victoryExplorer: document.getElementById('victory-explorer'),
  victoryArtBadge: document.getElementById('victory-art-badge'),
  victoryTitle: document.getElementById('victory-title'),
  victoryPraise: document.getElementById('victory-praise'),
  victoryCount: document.getElementById('victory-count'),
  victoryContinueBtn: document.getElementById('victory-continue-btn'),
};

const PRAISE_LINES = [
  '又解锁了一个新鲜的自己，小星星为你起立鼓掌！',
  '生活就是由这些闪闪发光的小第一次拼起来的 ✨',
  '太酷啦！这一关从此正式染上你的专属颜色。',
  '干得漂亮！今天完全值得给自己加个小奖励。',
  '你真的去做了，而不是只想想而已——这超了不起！',
  '叮！日常探索经验值 +100，快乐值拉满！',
  '世界又对你温柔地打开了一扇小窗户。',
  '小星星在地图上欢呼着向前迈了一大步！',
  '把平凡的一天过成一场小冒险，你太会生活了。',
  '这一刻已经被妥帖收藏进你的百件人生图鉴里。',
  '微小的行动，正在悄悄把你的日子变得发光。',
  '解锁成功！顺便夸夸今天勇敢迈出一步的你。',
  '又收集到一枚独一无二的日常记忆碎片！',
  '生活不一定要宏大，这样一件小事就足够让人开心。',
  '恭喜通关！你离 100 关全制霸又近了一步。',
  '真棒！以后回看这一天，一定会忍不住笑出来。',
];

// 跨端触感反馈：Android 原生震动 + iOS 17.4+ Switch 触感兼容尝试
function triggerHaptic(kind = 'light') {
  try {
    if (navigator.vibrate) {
      if (kind === 'victory') navigator.vibrate([22, 45, 36, 48, 70]);
      else if (kind === 'medium') navigator.vibrate(18);
      else navigator.vibrate(10);
      return;
    }
    if (els.iosHapticSwitch) {
      els.iosHapticSwitch.click();
    }
  } catch {
    // ignore
  }
}

function padId(id) { return String(id).padStart(3, '0'); }
function formatDotDate(iso) { return iso ? iso.replace(/-/g, '.') : ''; }
function formatShortDate(iso) { return iso && iso.length >= 10 ? `${iso.slice(5, 7)}.${iso.slice(8, 10)}` : ''; }
function getRegionName(cat) { return REGION_BY_CAT.get(cat)?.name || cat; }

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('is-visible'), 2400);
}

function getMilestoneCopy(done) {
  if (done === 0) return '小星星已背好行囊，点亮第一关开启探险吧';
  if (done < 10) return '蘑菇星野已经亮起最初的几盏小灯';
  if (done < 25) return '探险路线越走越远，继续解锁新风景吧';
  if (done < 50) return '你已经走过不少弯道，平凡日子也在发光';
  if (done === 50) return '刚好过半！50 个日常关卡已收入囊中';
  if (done < 80) return '五大奇幻秘境越来越热闹啦';
  if (done < 100) return '离通关全部 100 个任务只差最后几步！';
  return '100 / 100 全部通关！你完成了这场温柔的大冒险';
}

function matchesFilter(item, filterId) {
  if (filterId === 'all') return true;
  if (filterId === 'done') return item.completed;
  if (filterId === 'todo') return !item.completed;
  if (filterId === 'quick') return item.quick;
  if (filterId.startsWith('cat:')) return item.category === filterId.slice(4);
  return true;
}

function getFilterLabel(filterId) {
  return FILTER_DEFS.find((f) => f.id === filterId)?.label || '全部秘境';
}

function persistAndScheduleSync() {
  state.updatedAt = Date.now();
  saveLocalState(state);

  const cfg = getSupabaseConfig();
  if (!cfg.configured) return;

  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => syncWithSupabase({ silent: true }), 700);
}

// 计算小星星探险家当前站立的关卡 ID（最后一个已完成项的下一关，或第 1 关）
function getExplorerTargetId(visibleItems) {
  if (visibleItems.length === 0) return null;
  const lastDoneIdx = [...visibleItems].map((i) => i.completed).lastIndexOf(true);
  if (lastDoneIdx === -1) return visibleItems[0].id;
  if (lastDoneIdx + 1 < visibleItems.length) return visibleItems[lastDoneIdx + 1].id;
  return visibleItems[lastDoneIdx].id;
}

// 渲染进度 HUD
function renderProgress() {
  const doneCount = state.items.filter((i) => i.completed).length;
  els.completedCount.textContent = String(doneCount).padStart(2, '0');
  els.progressPercent.textContent = `${doneCount}%`;
  els.stampMeter.setAttribute('aria-valuenow', String(doneCount));
  els.milestoneText.textContent = getMilestoneCopy(doneCount);

  const frag = document.createDocumentFragment();
  for (let i = 0; i < 10; i++) {
    const pip = document.createElement('div');
    pip.className = 'meter-pip';
    const fill = document.createElement('div');
    fill.className = 'meter-pip-fill';
    const chunk = Math.max(0, Math.min(10, doneCount - i * 10));
    fill.style.width = `${chunk * 10}%`;
    pip.appendChild(fill);
    frag.appendChild(pip);
  }
  els.stampMeter.replaceChildren(frag);
}

// 渲染传送/筛选条
function renderFilters() {
  const frag = document.createDocumentFragment();
  let lastGroup = 'status';

  for (const def of FILTER_DEFS) {
    if (def.group !== lastGroup) {
      const div = document.createElement('span');
      div.className = 'filter-divider';
      div.setAttribute('aria-hidden', 'true');
      frag.appendChild(div);
      lastGroup = def.group;
    }

    const count = state.items.filter((item) => matchesFilter(item, def.id)).length;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.role = 'tab';
    btn.className = `warp-pill${activeFilter === def.id ? ' is-active' : ''}`;
    btn.setAttribute('aria-selected', activeFilter === def.id ? 'true' : 'false');
    btn.innerHTML = `<span>${def.label}</span><span class="warp-pill-count">${count}</span>`;
    btn.addEventListener('click', () => {
      activeFilter = def.id;
      renderFilters();
      renderStage();
    });
    frag.appendChild(btn);
  }
  els.filterBar.replaceChildren(frag);
}

// ===================================================
// 渲染核心：5 大奇幻秘境蜿蜒探险地图
// ===================================================
function buildWindingPathD(points) {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const midY = (prev.y + curr.y) / 2;
    d += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
  }
  return d;
}

// 纯数学三次贝塞尔采样（等比像素坐标，保证石头/云朵/星星 1:1 不变形）
function sampleBezierSegments(pts, stepPx) {
  const samples = [];
  for (let i = 1; i < pts.length; i++) {
    const p0 = pts[i - 1];
    const p3 = pts[i];
    const midY = (p0.y + p3.y) / 2;
    const p1 = { x: p0.x, y: midY };
    const p2 = { x: p3.x, y: midY };
    const approxLen = Math.hypot(p3.x - p0.x, p3.y - p0.y) * 1.25;
    const steps = Math.max(3, Math.round(approxLen / stepPx));
    const segDone = Boolean(p0.done && p3.done);

    for (let s = 1; s < steps; s++) {
      const t = s / steps;
      const mt = 1 - t;
      const x = mt * mt * mt * p0.x + 3 * mt * mt * t * p1.x + 3 * mt * t * t * p2.x + t * t * t * p3.x;
      const y = mt * mt * mt * p0.y + 3 * mt * mt * t * p1.y + 3 * mt * t * t * p2.y + t * t * t * p3.y;
      const dx = 3 * mt * mt * (p1.x - p0.x) + 6 * mt * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x);
      const dy = 3 * mt * mt * (p1.y - p0.y) + 6 * mt * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y);
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
      samples.push({ x, y, angle, done: segDone, idx: samples.length });
    }
  }
  return samples;
}

function renderRegionTrailSvg(svg, regionId, pxPoints) {
  const svgNS = 'http://www.w3.org/2000/svg';
  const mk = (tag, attrs) => {
    const el = document.createElementNS(svgNS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  };

  const pathD = buildWindingPathD(pxPoints);

  if (regionId === '独处') {
    // 1. 蘑菇星野：轻盈精致的手绘鹅卵石小径（低视觉重量，不抢节点风头）
    const stoneShapes = [
      'M -11 1.5 C -12 -5 -5 -8 3 -7.5 C 10 -6.5 12 -1.5 10 4 C 7.5 8 -8.5 8 -11 1.5 Z',
      'M -9.5 3 C -11.5 -3 -6 -7.5 1.5 -7 C 8.5 -6 11.5 -1 9 4.5 C 6 8 -7 7.5 -9.5 3 Z',
      'M -11.5 1 C -10.5 -5 -3 -7.5 4.5 -6 C 10.5 -4.5 11.5 1.5 8.5 5.5 C 4.5 8.5 -10 7 -11.5 1 Z',
    ];
    const stoneColors = ['#FFFDF7', '#F6E8D5', '#EFE0CA'];
    const stones = sampleBezierSegments(pxPoints, 42);

    for (const st of stones) {
      const g = mk('g', {
        transform: `translate(${st.x.toFixed(1)} ${st.y.toFixed(1)}) rotate(${((st.idx % 2 === 0 ? 1 : -1) * 7 + st.angle * 0.2).toFixed(1)})`,
      });
      const shapeD = stoneShapes[st.idx % stoneShapes.length];
      const fill = st.done ? '#F2D14B' : stoneColors[st.idx % stoneColors.length];

      g.appendChild(mk('path', {
        d: shapeD,
        fill,
        stroke: st.done ? '#221B18' : 'rgba(34,27,24,0.34)',
        'stroke-width': '1.35',
        'stroke-linejoin': 'round',
      }));
      if (st.idx % 3 === 0) {
        g.appendChild(mk('circle', {
          cx: '13', cy: '3.5', r: '2.2',
          fill: '#F6E8D5', stroke: 'rgba(34,27,24,0.3)', 'stroke-width': '1.1',
        }));
      }
      svg.appendChild(g);
    }
    return;
  }

  if (regionId === '出门探索') {
    // 2. 流星漫游谷：轻盈星尘轨迹 + 小星芒
    svg.appendChild(mk('path', {
      d: pathD, fill: 'none', stroke: 'rgba(242,209,75,0.42)', 'stroke-width': 8, 'stroke-linecap': 'round',
    }));
    svg.appendChild(mk('path', {
      d: pathD, fill: 'none', stroke: 'rgba(230,110,51,0.55)', 'stroke-width': 1.8, 'stroke-dasharray': '8 9', 'stroke-linecap': 'round',
    }));
    const stars = sampleBezierSegments(pxPoints, 46);
    for (const st of stars) {
      const r = st.idx % 2 === 0 ? 5.2 : 3.8;
      const d = `M ${st.x} ${st.y - r} L ${st.x + r * 0.35} ${st.y - r * 0.35} L ${st.x + r} ${st.y} L ${st.x + r * 0.35} ${st.y + r * 0.35} L ${st.x} ${st.y + r} L ${st.x - r * 0.35} ${st.y + r * 0.35} L ${st.x - r} ${st.y} L ${st.x - r * 0.35} ${st.y - r * 0.35} Z`;
      svg.appendChild(mk('path', {
        d,
        fill: st.done ? '#F2D14B' : '#FFFDF7',
        stroke: 'rgba(34,27,24,0.36)',
        'stroke-width': '1.2',
        'stroke-linejoin': 'round',
      }));
    }
    return;
  }

  if (regionId === '美食饮品') {
    // 3. 奇幻野餐镇：轻盈野餐缝线丝带
    svg.appendChild(mk('path', {
      d: pathD, fill: 'none', stroke: 'rgba(34,27,24,0.22)', 'stroke-width': 12, 'stroke-linecap': 'round',
    }));
    svg.appendChild(mk('path', {
      d: pathD, fill: 'none', stroke: '#FFFDF7', 'stroke-width': 9.5, 'stroke-linecap': 'round',
    }));
    svg.appendChild(mk('path', {
      d: pathD, fill: 'none', stroke: 'rgba(222,100,156,0.72)', 'stroke-width': 2.2, 'stroke-dasharray': '6 7', 'stroke-linecap': 'round',
    }));
    return;
  }

  if (regionId === '居家放松') {
    // 4. 云朵软绵岛：轻盈手绘小云朵阶梯
    svg.appendChild(mk('path', {
      d: pathD, fill: 'none', stroke: 'rgba(123,110,214,0.22)', 'stroke-width': 2, 'stroke-dasharray': '2 10', 'stroke-linecap': 'round',
    }));
    const puffs = sampleBezierSegments(pxPoints, 46);
    for (const pf of puffs) {
      const g = mk('g', {
        transform: `translate(${pf.x.toFixed(1)} ${pf.y.toFixed(1)}) scale(${pf.idx % 2 === 0 ? '0.82' : '0.7'})`,
      });
      g.appendChild(mk('path', {
        d: 'M -14 5 A 6.5 6.5 0 0 1 -11 -7 A 8.5 8.5 0 0 1 6 -8 A 6.5 6.5 0 0 1 14 5 Z',
        fill: pf.done ? '#F2D14B' : '#FFFDF7',
        stroke: pf.done ? '#221B18' : 'rgba(34,27,24,0.3)',
        'stroke-width': '1.5',
        'stroke-linejoin': 'round',
      }));
      svg.appendChild(g);
    }
    return;
  }

  // 5. 灵感涂鸦海：轻盈航海涂鸦航线
  svg.appendChild(mk('path', {
    d: pathD, fill: 'none', stroke: 'rgba(197,214,71,0.52)', 'stroke-width': 7, 'stroke-linecap': 'round',
  }));
  svg.appendChild(mk('path', {
    d: pathD, fill: 'none', stroke: 'rgba(34,27,24,0.35)', 'stroke-width': 1.6, 'stroke-dasharray': '3 9', 'stroke-linecap': 'round',
  }));
  const marks = sampleBezierSegments(pxPoints, 52);
  for (const m of marks) {
    if (m.idx % 2 === 0) {
      svg.appendChild(mk('circle', {
        cx: m.x.toFixed(1), cy: m.y.toFixed(1), r: '3.2',
        fill: m.done ? '#F2D14B' : '#FFFDF7', stroke: 'rgba(34,27,24,0.35)', 'stroke-width': '1.2',
      }));
    } else {
      const s = 3.2;
      svg.appendChild(mk('path', {
        d: `M ${m.x - s} ${m.y - s} L ${m.x + s} ${m.y + s} M ${m.x + s} ${m.y - s} L ${m.x - s} ${m.y + s}`,
        stroke: 'rgba(43,138,99,0.65)', 'stroke-width': '1.6', 'stroke-linecap': 'round',
      }));
    }
  }
}

function renderAdventureMap(visible) {
  const explorerId = getExplorerTargetId(visible);
  const frag = document.createDocumentFragment();
  const isMobile = window.innerWidth < 640;
  const boardW = Math.max(300, Math.min(1032, els.mapWorld.clientWidth || (isMobile ? window.innerWidth - 32 : 980)));
  const rowStep = isMobile ? 96 : 104;
  const padTop = 76;
  const padBottom = 64;

  for (const region of REGIONS) {
    const regionItems = visible.filter((item) => item.category === region.id);
    if (regionItems.length === 0) continue;

    const allInRegion = state.items.filter((i) => i.category === region.id);
    const doneInRegion = allInRegion.filter((i) => i.completed).length;

    const chapterEl = document.createElement('section');
    chapterEl.className = `region-chapter ${region.themeClass}`;
    chapterEl.id = `region-${region.id}`;

    // 纯矢量章节头（清爽留白 + 手绘标志徽章，零 AI 大图）
    const header = document.createElement('div');
    header.className = 'region-header';
    header.innerHTML = `
      <div class="region-header-main">
        <div class="region-header-top">
          <span class="region-chapter-tag">${region.chapter} · ${region.id}</span>
          <span class="region-progress-badge">${doneInRegion} / ${allInRegion.length}</span>
        </div>
        <h2 class="region-name">${region.name}</h2>
        <p class="region-tagline">${region.tagline}</p>
      </div>
      <div class="region-emblem" aria-hidden="true">${region.emblem}</div>
    `;
    chapterEl.appendChild(header);

    // 蜿蜒地图画布
    const boardHeight = padTop + Math.max(0, regionItems.length - 1) * rowStep + padBottom;
    const board = document.createElement('div');
    board.className = 'map-board';
    board.style.height = `${boardHeight}px`;

    // S 型蜿蜒坐标（节点严格对齐路线，内侧留足 50%+ 宽度的清晰气泡空间）
    const xPattern = isMobile ? [18, 82, 20, 80] : [24, 76, 28, 72];
    const points = regionItems.map((item, idx) => {
      const xPct = xPattern[idx % xPattern.length];
      const yPx = padTop + idx * rowStep;
      return { item, x: xPct, xPx: (xPct / 100) * boardW, yPx, done: item.completed };
    });

    // 等比 1:1 像素坐标 SVG（根据 5 个秘境各自渲染专属手绘路径！）
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'trail-svg');
    svg.setAttribute('viewBox', `0 0 ${boardW} ${boardHeight}`);
    svg.setAttribute('preserveAspectRatio', 'none');

    renderRegionTrailSvg(
      svg,
      region.id,
      points.map((p) => ({ x: p.xPx, y: p.yPx, done: p.done }))
    );
    board.appendChild(svg);

    // 散布在弯道空白处的手绘奇幻蘑菇/流星/云朵装饰
    points.forEach((pt, idx) => {
      if (idx % 3 === 1) {
        const prop = document.createElement('div');
        prop.className = 'map-prop';
        const oppositeX = pt.x > 50 ? 15 : 85;
        prop.style.left = `${oppositeX}%`;
        prop.style.top = `${pt.yPx - 16}px`;
        prop.innerHTML = MAP_PROPS[(idx + region.name.length) % MAP_PROPS.length];
        board.appendChild(prop);
      }
    });

    // 渲染每个任务关卡节点 + 气泡标题 + 小星星探险家
    for (const pt of points) {
      const { item, x, yPx } = pt;
      const isLeftSide = x < 50;

      const anchor = document.createElement('div');
      anchor.className = `map-node-anchor ${isLeftSide ? 'label-right' : 'label-left'}`;
      anchor.style.left = `${x}%`;
      anchor.style.top = `${yPx}px`;
      anchor.dataset.nodeId = String(item.id);

      const nodeBtn = document.createElement('button');
      nodeBtn.type = 'button';
      nodeBtn.className = `map-node-btn ${item.completed ? 'is-done' : ''}${justLitId === item.id ? ' just-lit' : ''}`;
      nodeBtn.dataset.id = String(item.id);
      nodeBtn.setAttribute('aria-label', `第 ${item.id} 关：${item.title}，${item.completed ? '已点亮' : '未探索'}`);

      nodeBtn.innerHTML = `
        <span class="node-num-badge">${padId(item.id)}</span>
        <div class="${item.completed ? 'is-colored' : 'is-sketch'}" style="width:100%;height:100%">
          ${getIllustrationSvg(item.art)}
        </div>
        ${item.completed ? `<span class="node-star-badge">${item.stamp || '★'}</span>` : ''}
      `;
      nodeBtn.addEventListener('click', () => openTicketModal(item.id));

      // 主角小星星人站在当前探险前沿！
      if (item.id === explorerId) {
        const avatar = document.createElement('div');
        avatar.className = 'explorer-avatar';
        avatar.setAttribute('title', '小星星探险家在这里！');
        avatar.innerHTML = STAR_EXPLORER_SVG;
        nodeBtn.appendChild(avatar);
      }

      const labelBtn = document.createElement('button');
      labelBtn.type = 'button';
      labelBtn.className = `map-node-label ${item.completed ? 'is-done' : ''}`;
      const metaText = item.completed
        ? `${formatShortDate(item.completedDate)}${item.note.trim() ? ' · ✎' : ''}`
        : item.quick
        ? '10分钟支线'
        : '';
      labelBtn.innerHTML = `<span class="node-label-title"></span>${metaText ? `<span class="node-label-meta">${metaText}</span>` : ''}`;
      labelBtn.querySelector('.node-label-title').textContent = item.title;
      labelBtn.addEventListener('click', () => openTicketModal(item.id));

      anchor.appendChild(nodeBtn);
      anchor.appendChild(labelBtn);
      board.appendChild(anchor);
    }

    chapterEl.appendChild(board);
    frag.appendChild(chapterEl);
  }

  els.mapWorld.replaceChildren(frag);
}

// 模式 2：清单墙视图
function renderGrid(visible) {
  const frag = document.createDocumentFragment();
  for (const item of visible) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.role = 'listitem';
    btn.className = `stamp-tile${item.completed ? ' is-done' : ''}${justLitId === item.id ? ' just-lit' : ''}`;
    btn.dataset.cat = item.category;
    btn.dataset.id = String(item.id);
    btn.setAttribute('aria-label', `第 ${item.id} 关：${item.title}，${item.completed ? '已点亮' : '未探索'}`);

    const topRight = item.completed
      ? `<span class="stamp-postmark-tag">${item.stamp || '★'}</span>`
      : `<span></span>`;
    const footContent = item.completed
      ? `<span>${formatShortDate(item.completedDate)}</span>${item.note.trim() ? ' ✎' : ''}`
      : '';

    btn.innerHTML = `
      <div class="stamp-inner-frame">
        <div class="stamp-tile-top">
          <span>${padId(item.id)}</span>
          ${topRight}
        </div>
        <div class="stamp-art-wrap ${item.completed ? 'is-colored' : 'is-sketch'}">
          ${getIllustrationSvg(item.art)}
        </div>
        <div class="stamp-title"></div>
        <div class="stamp-foot-meta">${footContent}</div>
      </div>
    `;
    btn.querySelector('.stamp-title').textContent = item.title;
    btn.addEventListener('click', () => openTicketModal(item.id));
    frag.appendChild(btn);
  }
  els.gridWall.replaceChildren(frag);
}

function renderStage() {
  const visible = state.items.filter((item) => matchesFilter(item, activeFilter));

  if (activeFilter === 'all') {
    els.filterSummary.classList.add('hidden');
  } else {
    const doneInView = visible.filter((i) => i.completed).length;
    els.filterSummary.classList.remove('hidden');
    els.filterSummary.innerHTML = `
      <span>当前筛选「${getFilterLabel(activeFilter)}」· 共 ${visible.length} 关（已点亮 ${doneInView} 关）</span>
      <button type="button" class="text-link-btn" id="inline-reset-filter">全部秘境</button>
    `;
    document.getElementById('inline-reset-filter')?.addEventListener('click', () => {
      activeFilter = 'all';
      renderFilters();
      renderStage();
    });
  }

  if (visible.length === 0) {
    els.mapWorld.classList.add('hidden');
    els.gridWall.classList.add('hidden');
    els.emptyState.classList.remove('hidden');
    els.emptyStateText.textContent =
      activeFilter === 'done'
        ? '还没有点亮的关卡，点一下「随机触发任务」开启第一关吧'
        : '当前筛选下没有符合条件的任务';
    return;
  }

  els.emptyState.classList.add('hidden');

  if (viewMode === 'map') {
    els.gridWall.classList.add('hidden');
    els.mapWorld.classList.remove('hidden');
    renderAdventureMap(visible);
  } else {
    els.mapWorld.classList.add('hidden');
    els.gridWall.classList.remove('hidden');
    renderGrid(visible);
  }

  if (justLitId !== null) {
    setTimeout(() => { justLitId = null; }, 680);
  }
}

function setViewMode(nextMode) {
  viewMode = nextMode;
  els.viewMapBtn.classList.toggle('is-active', viewMode === 'map');
  els.viewMapBtn.setAttribute('aria-pressed', viewMode === 'map' ? 'true' : 'false');
  els.viewGridBtn.classList.toggle('is-active', viewMode === 'grid');
  els.viewGridBtn.setAttribute('aria-pressed', viewMode === 'grid' ? 'true' : 'false');
  renderStage();
}

function getExplorerRank(done) {
  if (done === 0) return 'Lv.1 初来乍到';
  if (done < 10) return 'Lv.2 好奇漫游者';
  if (done < 30) return 'Lv.3 日常收藏家';
  if (done < 60) return 'Lv.4 秘境大探险家';
  if (done < 100) return 'Lv.5 闪光生活家';
  return 'MAX 百事全能王';
}

const REGION_BAR_COLORS = {
  '独处': '#3D99B0',
  '出门探索': '#E66E33',
  '美食饮品': '#DE649C',
  '居家放松': '#7B6ED6',
  '创意小事': '#2B8A63',
};

function renderMemories() {
  const doneItems = state.items
    .filter((i) => i.completed)
    .sort((a, b) => {
      const da = a.completedDate || '';
      const db = b.completedDate || '';
      if (db !== da) return db.localeCompare(da);
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });

  const doneCount = doneItems.length;
  els.passportDoneNum.textContent = String(doneCount);
  els.passportRankBadge.textContent = getExplorerRank(doneCount);
  els.memoriesCountHint.textContent = `${doneCount} 条记录`;
  els.navMemoriesBadge.textContent = String(doneCount);
  els.navMemoriesBadge.classList.toggle('hidden', doneCount === 0);

  // 5 大秘境进度条
  const regFrag = document.createDocumentFragment();
  for (const reg of REGIONS) {
    const allInReg = state.items.filter((i) => i.category === reg.id);
    const doneInReg = allInReg.filter((i) => i.completed).length;
    const pct = allInReg.length ? Math.round((doneInReg / allInReg.length) * 100) : 0;
    const div = document.createElement('div');
    div.className = 'passport-reg-item';
    div.innerHTML = `
      <div class="passport-reg-top">
        <span>${reg.name}</span>
        <span class="mono">${doneInReg}/${allInReg.length}</span>
      </div>
      <div class="passport-reg-track">
        <div class="passport-reg-fill" style="width:${pct}%;background:${REGION_BAR_COLORS[reg.id] || '#3D99B0'}"></div>
      </div>
    `;
    regFrag.appendChild(div);
  }
  els.passportRegionBars.replaceChildren(regFrag);

  if (doneCount === 0) {
    els.memoriesList.replaceChildren();
    els.memoriesEmpty.classList.remove('hidden');
    return;
  }

  els.memoriesEmpty.classList.add('hidden');
  const listFrag = document.createDocumentFragment();
  for (const item of doneItems) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'memory-card';
    card.innerHTML = `
      <div class="memory-card-art is-colored" data-cat="${item.category}">
        ${getIllustrationSvg(item.art)}
      </div>
      <div class="memory-card-body">
        <div class="memory-card-meta">
          <span class="mono">${formatDotDate(item.completedDate)}</span>
          <span>·</span>
          <span>${getRegionName(item.category)}</span>
          ${item.stamp ? `<span class="memory-mood-chip">${item.stamp}</span>` : ''}
        </div>
        <h4 class="memory-card-title"></h4>
        ${item.note.trim() ? `<p class="memory-card-note"></p>` : ''}
      </div>
    `;
    card.querySelector('.memory-card-title').textContent = item.title;
    const noteEl = card.querySelector('.memory-card-note');
    if (noteEl) noteEl.textContent = item.note.trim();
    card.addEventListener('click', () => openTicketModal(item.id, 'view'));
    listFrag.appendChild(card);
  }
  els.memoriesList.replaceChildren(listFrag);
}

function setActiveTab(nextTab) {
  activeTab = nextTab;
  const isExplore = activeTab === 'explore';
  els.tabExplore.classList.toggle('hidden', !isExplore);
  els.tabMemories.classList.toggle('hidden', isExplore);

  els.navTabExplore.classList.toggle('is-active', isExplore);
  els.navTabExplore.setAttribute('aria-current', isExplore ? 'page' : 'false');
  els.navTabMemories.classList.toggle('is-active', !isExplore);
  els.navTabMemories.setAttribute('aria-current', !isExplore ? 'page' : 'false');

  if (!isExplore) renderMemories();
  else renderStage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderAll() {
  renderProgress();
  renderFilters();
  renderStage();
  renderMemories();
}

// 弹窗管理
function hasOpenModal() {
  return (
    !els.drawModal.classList.contains('hidden') ||
    !els.ticketModal.classList.contains('hidden') ||
    !els.settingsModal.classList.contains('hidden') ||
    !els.victoryModal.classList.contains('hidden')
  );
}

function updateBodyModalState() {
  const open = hasOpenModal();
  document.body.style.overflow = open ? 'hidden' : '';
}

function closeModal(modalEl) {
  modalEl.classList.add('hidden');
  updateBodyModalState();
}

// ===== 1. 随机触发今日支线任务 =====
function getDrawPool() {
  const inFilter = state.items.filter((i) => !i.completed && matchesFilter(i, activeFilter));
  if (inFilter.length > 0 && activeFilter !== 'all' && activeFilter !== 'todo') {
    return {
      pool: inFilter,
      note: `从「${getFilterLabel(activeFilter)}」未探索中抽取（剩 ${inFilter.length} 关）`,
    };
  }
  const allTodo = state.items.filter((i) => !i.completed);
  return {
    pool: allTodo,
    note: `从全部未探索关卡中抽取（剩 ${allTodo.length} 关）`,
  };
}

function pickRandomFromPool(pool, excludeId = null) {
  if (pool.length === 0) return null;
  if (pool.length === 1) return pool[0];
  const candidates = excludeId ? pool.filter((i) => i.id !== excludeId) : pool;
  const arr = candidates.length > 0 ? candidates : pool;
  return arr[Math.floor(Math.random() * arr.length)];
}

function fillDrawCard(item) {
  drawnItemId = item.id;
  els.drawItemNumber.textContent = `QUEST ${padId(item.id)}`;
  els.drawItemCategory.textContent = getRegionName(item.category);
  els.drawItemCategory.dataset.cat = item.category;
  els.drawItemQuick.classList.toggle('hidden', !item.quick);
  els.drawArtStage.innerHTML = getIllustrationSvg(item.art);
  els.drawModalTitle.textContent = item.title;
}

function openDrawModal() {
  triggerHaptic('medium');
  const { pool, note } = getDrawPool();
  if (pool.length === 0) {
    showToast('太厉害了！全部 100 关已通关！');
    return;
  }

  const picked = pickRandomFromPool(pool, null);
  els.drawPoolNote.textContent = note;
  els.drawAgainBtn.disabled = pool.length <= 1;
  els.drawFlipCard.classList.remove('is-flipped');
  fillDrawCard(picked);

  els.drawModal.classList.remove('hidden');
  updateBodyModalState();

  requestAnimationFrame(() => {
    setTimeout(() => els.drawFlipCard.classList.add('is-flipped'), 100);
  });
}

function redrawTicket() {
  if (isFlipping) return;
  const { pool, note } = getDrawPool();
  if (pool.length <= 1) {
    showToast('只剩这最后一关未探索啦');
    return;
  }

  isFlipping = true;
  els.drawPoolNote.textContent = note;
  els.drawFlipCard.classList.remove('is-flipped');

  setTimeout(() => {
    const next = pickRandomFromPool(pool, drawnItemId);
    if (next) fillDrawCard(next);
    els.drawFlipCard.classList.add('is-flipped');
    setTimeout(() => { isFlipping = false; }, 320);
  }, 300);
}

function locateQuestOnMap(itemId) {
  closeModal(els.drawModal);
  if (activeTab !== 'explore') setActiveTab('explore');
  if (viewMode !== 'map') setViewMode('map');
  if (activeFilter !== 'all') {
    activeFilter = 'all';
    renderFilters();
    renderStage();
  }
  requestAnimationFrame(() => {
    const nodeBtn = els.mapWorld.querySelector(`.map-node-btn[data-id="${itemId}"]`);
    if (nodeBtn) {
      nodeBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
      nodeBtn.classList.remove('is-pulse');
      void nodeBtn.offsetWidth;
      nodeBtn.classList.add('is-pulse');
      showToast(`已定位到第 ${padId(itemId)} 关`);
    }
  });
}

// ===== 2. 极简打卡 / 回看纪念卡 =====
function updateDatePillLabel(iso) {
  els.checkinDateDisplay.textContent = !iso || iso === getTodayISO() ? '今天 ▾' : `${formatDotDate(iso)} ▾`;
}

function renderStampPicker(current) {
  selectedStamp = current || '';
  const frag = document.createDocumentFragment();
  for (const word of MOOD_STAMPS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `stamp-option${selectedStamp === word ? ' is-selected' : ''}`;
    btn.setAttribute('aria-pressed', selectedStamp === word ? 'true' : 'false');
    btn.textContent = word;
    btn.addEventListener('click', () => {
      selectedStamp = selectedStamp === word ? '' : word;
      renderStampPicker(selectedStamp);
    });
    frag.appendChild(btn);
  }
  els.stampPicker.replaceChildren(frag);
}

function syncTicketHeader(item) {
  els.ticketSerial.textContent = padId(item.id);
  els.ticketCategoryChip.textContent = `${getRegionName(item.category)} · ${item.category}`;
  els.ticketQuickChip.classList.toggle('hidden', !item.quick);
  els.ticketModalTitle.textContent = item.title;
  els.ticketArtBox.innerHTML = getIllustrationSvg(item.art);
  els.ticketArtBox.className = `sheet-art-box ${item.completed ? 'is-colored' : 'is-editorial-color'}`;
  els.ticketArtBox.dataset.cat = item.category;
}

function showTicketMode(mode) {
  els.ticketViewMode.classList.toggle('hidden', mode !== 'view');
  els.ticketCheckinForm.classList.toggle('hidden', mode !== 'checkin');
  els.ticketItemForm.classList.toggle('hidden', mode !== 'edit-item');
  els.ticketEditItemBtn.classList.toggle('hidden', mode === 'edit-item');
}

function openTicketModal(itemId, forceMode = null) {
  triggerHaptic('light');
  const item = state.items.find((i) => i.id === itemId);
  if (!item) return;

  activeTicketId = item.id;
  syncTicketHeader(item);

  const mode = forceMode || (item.completed ? 'view' : 'checkin');
  if (mode === 'view') {
    els.viewCompletedDate.textContent = formatDotDate(item.completedDate || getTodayISO());
    if (item.stamp) {
      els.viewStampWrap.classList.remove('hidden');
      els.viewStampBadge.textContent = item.stamp;
    } else {
      els.viewStampWrap.classList.add('hidden');
    }
    if (item.note && item.note.trim()) {
      els.viewNoteText.textContent = item.note.trim();
      els.viewNoteText.classList.remove('is-empty');
    } else {
      els.viewNoteText.textContent = '这一关已被小星星温柔点亮。';
      els.viewNoteText.classList.add('is-empty');
    }
  } else if (mode === 'checkin') {
    const dateVal = item.completedDate || getTodayISO();
    els.checkinDateInput.value = dateVal;
    updateDatePillLabel(dateVal);
    els.checkinNoteInput.value = item.note || '';
    renderStampPicker(item.stamp || '');
    els.checkinSubmitBtn.textContent = item.completed ? '保存修改' : '点亮这一关';
  } else if (mode === 'edit-item') {
    els.editTitleInput.value = item.title;
    els.editCategorySelect.value = item.category;
    els.editQuickCheckbox.checked = Boolean(item.quick);
  }

  showTicketMode(mode);
  els.ticketModal.classList.remove('hidden');
  updateBodyModalState();
}

const CONFETTI_COLORS = ['#3D99B0', '#E66E33', '#DE649C', '#F2D14B', '#C5D647', '#7B6ED6', '#2B8A63'];

// 全屏 60fps 物理重力大彩带礼炮（手机全屏震撼可见！）
function launchVictoryConfetti() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = els.confettiCanvas;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const particles = [];
  const total = 88;
  for (let i = 0; i < total; i++) {
    const fromLeft = i % 2 === 0;
    const startX = fromLeft ? w * 0.14 : w * 0.86;
    const startY = h * 0.72;
    const spread = (fromLeft ? -Math.PI * 0.34 : -Math.PI * 0.66) + (Math.random() - 0.5) * 0.7;
    const speed = 11 + Math.random() * 13;
    particles.push({
      x: startX,
      y: startY,
      vx: Math.cos(spread) * speed,
      vy: Math.sin(spread) * speed - 3,
      w: 8 + Math.random() * 9,
      h: 6 + Math.random() * 7,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      shape: i % 4 === 0 ? 'circle' : i % 3 === 0 ? 'star' : 'ribbon',
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.24,
      tilt: Math.random() * Math.PI,
      vTilt: 0.1 + Math.random() * 0.14,
      alpha: 1,
    });
  }

  let frame = 0;
  function tick() {
    frame++;
    ctx.clearRect(0, 0, w, h);
    let alive = 0;

    for (const p of particles) {
      p.vx *= 0.985;
      p.vy += 0.36; // 重力
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      p.tilt += p.vTilt;
      if (frame > 78) p.alpha = Math.max(0, p.alpha - 0.028);

      if (p.alpha <= 0 || p.y > h + 40) continue;
      alive++;

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, Math.cos(p.tilt));
      ctx.fillStyle = p.color;

      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'star') {
        const r = p.w * 0.55;
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const rad = k % 2 === 0 ? r : r * 0.42;
          const a = (k * Math.PI) / 4;
          if (k === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
          else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    }

    if (alive > 0 && frame < 150) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, w, h);
    }
  }
  requestAnimationFrame(tick);
}

function showVictoryCelebration(item) {
  const doneCount = state.items.filter((i) => i.completed).length;
  els.victoryExplorer.innerHTML = STAR_EXPLORER_SVG;
  els.victoryArtBadge.innerHTML = getIllustrationSvg(item.art);
  els.victoryArtBadge.dataset.cat = item.category;
  els.victoryTitle.textContent = item.title;
  els.victoryPraise.textContent = PRAISE_LINES[Math.floor(Math.random() * PRAISE_LINES.length)];
  els.victoryCount.textContent = `${String(doneCount).padStart(2, '0')} / 100`;

  els.victoryModal.classList.remove('hidden');
  updateBodyModalState();
  triggerHaptic('victory');
  launchVictoryConfetti();
}

function handleCheckinSubmit(e) {
  e.preventDefault();
  const item = state.items.find((i) => i.id === activeTicketId);
  if (!item) return;

  const wasCompleted = item.completed;
  item.completed = true;
  item.completedDate = els.checkinDateInput.value || getTodayISO();
  item.note = els.checkinNoteInput.value.trim().slice(0, 500);
  item.stamp = selectedStamp;
  item.updatedAt = Date.now();

  if (!wasCompleted) justLitId = item.id;

  persistAndScheduleSync();
  closeModal(els.ticketModal);
  renderAll();
  if (!wasCompleted) {
    showVictoryCelebration(item);
  } else {
    triggerHaptic('light');
    showToast(`已更新第 ${padId(item.id)} 关记录`);
  }
}

function handleUncheckItem() {
  const item = state.items.find((i) => i.id === activeTicketId);
  if (!item) return;

  item.completed = false;
  item.completedDate = null;
  item.stamp = '';
  item.updatedAt = Date.now();

  persistAndScheduleSync();
  closeModal(els.ticketModal);
  renderAll();
  showToast(`已取消第 ${padId(item.id)} 关的点亮状态`);
}

function handleItemEditSubmit(e) {
  e.preventDefault();
  const item = state.items.find((i) => i.id === activeTicketId);
  if (!item) return;

  const nextTitle = els.editTitleInput.value.trim();
  if (!nextTitle) {
    showToast('任务标题不能为空');
    return;
  }

  item.title = nextTitle.slice(0, 120);
  item.category = els.editCategorySelect.value;
  item.quick = els.editQuickCheckbox.checked;
  item.updatedAt = Date.now();

  persistAndScheduleSync();
  syncTicketHeader(item);
  renderAll();
  openTicketModal(item.id, item.completed ? 'view' : 'checkin');
  showToast(`已保存第 ${padId(item.id)} 关内容`);
}

// ===== 3. 备份与 Supabase 同步 =====
function setSyncIndicator(mode, text) {
  els.syncStatusDot.className = `status-dot is-${mode}`;
  els.syncStatusLabel.textContent = text;
  els.bannerDot.className = `status-dot is-${mode}`;
  if (mode === 'local') els.bannerText.textContent = '当前处于本地存储模式（未配置云端同步）';
  else if (mode === 'synced') els.bannerText.textContent = `已连接 Supabase 云端同步（空间码：${getSupabaseConfig().syncKey}）`;
  else if (mode === 'syncing') els.bannerText.textContent = '正在与 Supabase 同步数据...';
  else els.bannerText.textContent = '云端连接异常，当前已自动保留本地存储';
}

async function syncWithSupabase({ silent = false } = {}) {
  const cfg = getSupabaseConfig();
  if (!cfg.configured) {
    setSyncIndicator('local', '本地存储');
    return false;
  }
  setSyncIndicator('syncing', '同步中...');
  try {
    const pulled = await pullRemoteState(cfg);
    if (pulled.state) {
      state = mergeStates(state, pulled.state);
      saveLocalState(state);
      renderAll();
    }
    await pushRemoteState(state, cfg);
    setSyncIndicator('synced', '云端已同步');
    if (!silent) showToast('手机与电脑数据已同步');
    return true;
  } catch (err) {
    console.warn('[supabase] Sync fallback:', err);
    setSyncIndicator('error', '本地暂存');
    if (!silent) showToast(err.message || '云端同步失败，已保留本地数据');
    return false;
  }
}

function openSettingsModal(defaultTab = 'backup') {
  const cfg = getSupabaseConfig();
  els.sbUrlInput.value = cfg.supabaseUrl;
  els.sbKeyInput.value = cfg.supabaseAnonKey;
  els.sbSyncKeyInput.value = cfg.syncKey;
  switchSettingsTab(defaultTab);
  els.settingsModal.classList.remove('hidden');
  updateBodyModalState();
}

function switchSettingsTab(tabName) {
  document.querySelectorAll('[data-settings-tab]').forEach((btn) => {
    const active = btn.dataset.settingsTab === tabName;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  document.getElementById('settings-panel-backup').classList.toggle('hidden', tabName !== 'backup');
  document.getElementById('settings-panel-supabase').classList.toggle('hidden', tabName !== 'supabase');
}

function populateCategorySelect() {
  const frag = document.createDocumentFragment();
  for (const cat of CATEGORIES) {
    const opt = document.createElement('option');
    opt.value = cat.id;
    opt.textContent = `${getRegionName(cat.id)}（${cat.label}）`;
    frag.appendChild(opt);
  }
  els.editCategorySelect.replaceChildren(frag);
}

function bindEvents() {
  els.viewMapBtn.addEventListener('click', () => setViewMode('map'));
  els.viewGridBtn.addEventListener('click', () => setViewMode('grid'));

  els.navTabExplore.addEventListener('click', () => {
    triggerHaptic('light');
    setActiveTab('explore');
  });
  els.navTabMemories.addEventListener('click', () => {
    triggerHaptic('light');
    setActiveTab('memories');
  });
  els.navCenterDraw.addEventListener('click', openDrawModal);
  els.memoriesGoDrawBtn.addEventListener('click', openDrawModal);

  els.heroDrawBtn.addEventListener('click', openDrawModal);
  els.drawAgainBtn.addEventListener('click', redrawTicket);
  els.drawLocateBtn.addEventListener('click', () => {
    if (drawnItemId) locateQuestOnMap(drawnItemId);
  });
  els.drawAcceptBtn.addEventListener('click', () => {
    const id = drawnItemId;
    closeModal(els.drawModal);
    if (id) openTicketModal(id, 'checkin');
  });

  // 底部抽屉手势：在手机端顶部下拉即可顺滑关闭
  function attachSwipeDownToClose(sheetEl, modalEl) {
    let startY = 0;
    let deltaY = 0;
    let dragging = false;

    sheetEl.addEventListener('touchstart', (e) => {
      if (window.innerWidth >= 640 || sheetEl.scrollTop > 4) return;
      startY = e.touches[0].clientY;
      deltaY = 0;
      dragging = true;
      sheetEl.style.transition = 'none';
    }, { passive: true });

    sheetEl.addEventListener('touchmove', (e) => {
      if (!dragging) return;
      deltaY = e.touches[0].clientY - startY;
      if (deltaY > 0) {
        sheetEl.style.transform = `translateY(${Math.min(deltaY, 260)}px)`;
      }
    }, { passive: true });

    sheetEl.addEventListener('touchend', () => {
      if (!dragging) return;
      dragging = false;
      sheetEl.style.transition = 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)';
      if (deltaY > 85) {
        sheetEl.style.transform = 'translateY(100%)';
        setTimeout(() => {
          closeModal(modalEl);
          sheetEl.style.transform = '';
          sheetEl.style.transition = '';
        }, 180);
      } else {
        sheetEl.style.transform = '';
      }
    });
  }
  attachSwipeDownToClose(els.ticketCard, els.ticketModal);
  attachSwipeDownToClose(els.settingsCard, els.settingsModal);

  els.emptyResetBtn.addEventListener('click', () => {
    activeFilter = 'all';
    renderFilters();
    renderStage();
  });

  els.ticketCheckinForm.addEventListener('submit', handleCheckinSubmit);
  els.checkinDateInput.addEventListener('change', (e) => updateDatePillLabel(e.target.value));
  els.ticketEditRecordBtn.addEventListener('click', () => {
    if (activeTicketId) openTicketModal(activeTicketId, 'checkin');
  });
  els.ticketUncheckBtn.addEventListener('click', handleUncheckItem);
  els.ticketEditItemBtn.addEventListener('click', () => {
    if (activeTicketId) openTicketModal(activeTicketId, 'edit-item');
  });
  els.ticketItemForm.addEventListener('submit', handleItemEditSubmit);
  els.itemEditCancelBtn.addEventListener('click', () => {
    const item = state.items.find((i) => i.id === activeTicketId);
    if (item) openTicketModal(item.id, item.completed ? 'view' : 'checkin');
  });

  els.openSettingsBtn.addEventListener('click', () => openSettingsModal('backup'));
  els.footerBackupBtn.addEventListener('click', () => openSettingsModal('backup'));
  document.querySelectorAll('[data-settings-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchSettingsTab(btn.dataset.settingsTab));
  });

  els.exportJsonBtn.addEventListener('click', () => {
    exportStateAsJson(state);
    showToast('已导出 JSON 备份文件');
  });

  els.importJsonInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const imported = parseImportedJson(await file.text());
      const doneCount = imported.items.filter((i) => i.completed).length;
      if (!window.confirm(`确认导入备份？包含 100 关任务（已点亮 ${doneCount} 关），将覆盖当前本地记录。`)) return;
      state = imported;
      persistAndScheduleSync();
      renderAll();
      closeModal(els.settingsModal);
      showToast(`已恢复备份（已点亮 ${doneCount} / 100）`);
    } catch (err) {
      showToast(err.message || '导入失败，请检查 JSON 文件');
    }
  });

  els.resetDefaultBtn.addEventListener('click', () => {
    if (!window.confirm('确定恢复默认 100 关清单并清空所有探险进度吗？')) return;
    state = createDefaultState();
    persistAndScheduleSync();
    renderAll();
    closeModal(els.settingsModal);
    showToast('已恢复默认 100 关清单');
  });

  els.supabaseForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const cfgInput = {
      supabaseUrl: els.sbUrlInput.value.trim(),
      supabaseAnonKey: els.sbKeyInput.value.trim(),
      syncKey: els.sbSyncKeyInput.value.trim(),
    };
    if (cfgInput.syncKey.length < 6) {
      showToast('个人空间码请至少设置 6 位字符');
      return;
    }
    els.sbSaveBtn.disabled = true;
    els.sbSaveBtn.textContent = '连接中...';
    try {
      await testSupabaseConnection(cfgInput);
      saveSupabaseConfig(cfgInput);
      await syncWithSupabase({ silent: false });
    } catch (err) {
      showToast(err.message || '连接失败，请检查配置与建表 SQL');
    } finally {
      els.sbSaveBtn.disabled = false;
      els.sbSaveBtn.textContent = '测试并连接';
    }
  });

  els.sbSyncNowBtn.addEventListener('click', () => {
    if (!getSupabaseConfig().configured) return showToast('请先填写并连接 Supabase 配置');
    syncWithSupabase({ silent: false });
  });

  els.sbDisconnectBtn.addEventListener('click', () => {
    clearSupabaseConfig();
    els.sbUrlInput.value = '';
    els.sbKeyInput.value = '';
    els.sbSyncKeyInput.value = '';
    setSyncIndicator('local', '本地存储');
    showToast('已断开云端同步，切换回本地存储');
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.closeModal);
      if (target) closeModal(target);
    });
  });

  [els.drawModal, els.ticketModal, els.settingsModal, els.victoryModal].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  els.victoryContinueBtn.addEventListener('click', () => {
    triggerHaptic('light');
    closeModal(els.victoryModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!els.victoryModal.classList.contains('hidden')) closeModal(els.victoryModal);
    else if (!els.drawModal.classList.contains('hidden')) closeModal(els.drawModal);
    else if (!els.ticketModal.classList.contains('hidden')) closeModal(els.ticketModal);
    else if (!els.settingsModal.classList.contains('hidden')) closeModal(els.settingsModal);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && getSupabaseConfig().configured) {
      syncWithSupabase({ silent: true });
    }
  });

  // 窗口跨端尺寸切换时重新计算蜿蜒坐标（仅在宽度变化时重绘，避免手机地址栏收起触发重绘卡顿！）
  let lastWidth = window.innerWidth;
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    if (activeTab !== 'explore' || viewMode !== 'map') return;
    if (Math.abs(window.innerWidth - lastWidth) < 8) return;
    lastWidth = window.innerWidth;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => renderStage(), 180);
  });
}

function registerPWA() {
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

function init() {
  const heroArt = document.getElementById('world-hero-art');
  if (heroArt) heroArt.innerHTML = HERO_SCENE_SVG;
  const drawBack = document.getElementById('draw-card-back');
  if (drawBack) drawBack.innerHTML = DRAW_CARD_BACK_SVG;
  if (els.passportAvatar) els.passportAvatar.innerHTML = STAR_EXPLORER_SVG;

  populateCategorySelect();
  bindEvents();
  renderAll();
  registerPWA();

  if (getSupabaseConfig().configured) syncWithSupabase({ silent: true });
  else setSyncIndicator('local', '本地存储');
}

init();
