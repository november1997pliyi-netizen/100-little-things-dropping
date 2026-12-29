// 5 大奇幻探险秘境定义（100% 纯矢量手绘元素，零 AI 大图）

export const HERO_SCENE_SVG = `
<svg class="hero-vector-svg" viewBox="0 0 960 320" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- 左上角手绘流星 -->
  <g transform="translate(88 42)">
    <path d="M0 32c38-6 78-16 116-28M16 44c34-6 68-14 102-25M6 20c30-4 64-12 96-20" stroke="#221B18" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M128 2l5 10.5 11.5 1.8-8.3 8 2 11.5-10.2-5.4-10.2 5.4 2-11.5-8.3-8 11.5-1.8L128 2Z" fill="#F2D14B" stroke="#221B18" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="152" cy="24" r="3" fill="#FFFDF7" stroke="#221B18" stroke-width="1.6"/>
  </g>

  <!-- 远处柔和山坡 -->
  <path d="M0 245Q220 198 460 236T960 218V320H0V245Z" fill="#E8C64E" stroke="#221B18" stroke-width="2.4"/>
  <!-- 前景山坡曲线 -->
  <path d="M0 274Q280 236 560 268T960 248V320H0V274Z" fill="#F0D362" stroke="#221B18" stroke-width="2.4"/>

  <!-- 左侧三朵俏皮波点小蘑菇 -->
  <g transform="translate(115 204)">
    <path d="M22 40h12l2 26H20l2-26Z" fill="#FFFDF7" stroke="#221B18" stroke-width="2.4"/>
    <path d="M4 42c0-17 11-30 24-30s24 13 24 30H4Z" fill="#DE649C" stroke="#221B18" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="19" cy="28" r="4.5" fill="#C5D647" stroke="#221B18" stroke-width="1.8"/>
    <circle cx="35" cy="25" r="5" fill="#FFFDF7" stroke="#221B18" stroke-width="1.8"/>
  </g>
  <g transform="translate(184 228)">
    <path d="M14 26h8l1 18H13l1-18Z" fill="#F6E6CE" stroke="#221B18" stroke-width="2.2"/>
    <path d="M3 27c0-11 7-19 15-19s15 8 15 19H3Z" fill="#E66E33" stroke="#221B18" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="18" cy="18" r="3" fill="#F2D14B" stroke="#221B18" stroke-width="1.6"/>
  </g>

  <!-- 右侧标志性蓝绿大蘑菇 + 挥手小星星探险家 -->
  <g transform="translate(690 112)">
    <!-- 蘑菇粗柄 -->
    <path d="M62 114h42l8 96H54l8-96Z" fill="#F39B6D" stroke="#221B18" stroke-width="2.6"/>
    <path d="M72 132c8 12 8 34 0 54M94 128c-6 16-6 38 0 58" stroke="#DE649C" stroke-width="5" stroke-linecap="round"/>
    <!-- 巨型孔雀蓝蘑菇伞盖 -->
    <path d="M8 120c0-38 34-66 75-66s75 28 75 66H8Z" fill="#4BA3B8" stroke="#221B18" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- 伞盖上的橘色小星星花纹 -->
    <path d="M46 84l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-7Z" fill="#E66E33" stroke="#221B18" stroke-width="1.6"/>
    <path d="M116 86l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-7Z" fill="#E66E33" stroke="#221B18" stroke-width="1.6"/>
    <circle cx="83" cy="100" r="5" fill="#F2D14B" stroke="#221B18" stroke-width="1.8"/>

    <!-- 站在蘑菇顶上的小星星人 -->
    <g transform="translate(51 -8)">
      <path d="M22 44c0-4 4-6 10-6s10 2 10 6l2 14H20l2-14Z" fill="#DE649C" stroke="#221B18" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M21 47l-9-8M43 47l9-9" stroke="#221B18" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="11" cy="38" r="3.2" fill="#F2D14B" stroke="#221B18" stroke-width="2"/>
      <circle cx="53" cy="37" r="3.2" fill="#F2D14B" stroke="#221B18" stroke-width="2"/>
      <path d="M32 6l4.4 8.6 9.6-2.7-2.5 9.5 7.9 5.8-9.1 3.7 1.6 9.6-8.8-4.4-6.7 7.1-2.3-9.6-9.6-1.9 7.2-6.7-4.2-8.9 9.7 1.5L32 6Z" fill="#F2D14B" stroke="#221B18" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="28.5" cy="25.5" r="1.9" fill="#221B18"/>
      <circle cx="35.5" cy="25.5" r="1.9" fill="#221B18"/>
      <path d="M29.5 30c1.5 1.8 3.5 1.8 5 0" stroke="#221B18" stroke-width="2" stroke-linecap="round"/>
      <path d="M27 58v7M37 58v7" stroke="#221B18" stroke-width="2.6" stroke-linecap="round"/>
    </g>
  </g>
</svg>
`;

export const DRAW_CARD_BACK_SVG = `
<svg class="card-back-svg" viewBox="0 0 360 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="360" height="400" fill="#3D99B0"/>
  <rect x="16" y="16" width="328" height="368" rx="16" stroke="#221B18" stroke-width="2.2" stroke-dasharray="6 6" opacity="0.45"/>
  <!-- 漂浮星星与小云 -->
  <path d="M74 72l5 11 11 5-11 5-5 11-5-11-11-5 11-5 5-11Z" fill="#F2D14B" stroke="#221B18" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M286 300l4 9 9 4-9 4-4 9-4-9-9-4 9-4 4-9Z" fill="#F2D14B" stroke="#221B18" stroke-width="2.2" stroke-linejoin="round"/>
  <circle cx="284" cy="84" r="12" fill="#DE649C" stroke="#221B18" stroke-width="2.2"/>
  <circle cx="84" cy="316" r="10" fill="#C5D647" stroke="#221B18" stroke-width="2.2"/>
  <!-- 居中手绘任务信封 -->
  <g transform="translate(80 128)">
    <rect width="200" height="136" rx="12" fill="#FFFDF7" stroke="#221B18" stroke-width="2.6"/>
    <path d="M6 10l94 74 94-74" stroke="#221B18" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="100" cy="82" r="20" fill="#E66E33" stroke="#221B18" stroke-width="2.4"/>
    <path d="M100 71l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9L100 71Z" fill="#F2D14B" stroke="#221B18" stroke-width="1.8" stroke-linejoin="round"/>
  </g>
</svg>
`;

export const REGIONS = [
  {
    id: '独处',
    chapter: 'CHAPTER 01',
    name: '蘑菇星野',
    tagline: '坐在波点大蘑菇上，享受安静的独处宇宙',
    themeClass: 'region-mushroom',
    emblem: `<svg viewBox="0 0 64 64" fill="none"><path d="M26 36h12l2 20H24l2-20Z" fill="#FFFDF7" stroke="#221B18" stroke-width="2.4"/><path d="M8 38c0-16 11-26 24-26s24 10 24 26H8Z" fill="#3D99B0" stroke="#221B18" stroke-width="2.4" stroke-linejoin="round"/><circle cx="22" cy="26" r="4.5" fill="#F2D14B" stroke="#221B18" stroke-width="1.8"/><circle cx="40" cy="24" r="5" fill="#E66E33" stroke="#221B18" stroke-width="1.8"/></svg>`,
  },
  {
    id: '出门探索',
    chapter: 'CHAPTER 02',
    name: '流星漫游谷',
    tagline: '顺着流星划过的弯道走出去，看看没见过的风景',
    themeClass: 'region-comet',
    emblem: `<svg viewBox="0 0 64 64" fill="none"><path d="M8 38c11-2 21-6 31-11M12 46c9-2 19-5 28-9" stroke="#221B18" stroke-width="2.4" stroke-linecap="round"/><path d="M44 10l4 8 8.5 1.3-6.2 6 1.5 8.5-7.8-4.1-7.8 4.1 1.5-8.5-6.2-6 8.5-1.3L44 10Z" fill="#F2D14B" stroke="#221B18" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
  },
  {
    id: '美食饮品',
    chapter: 'CHAPTER 03',
    name: '奇幻野餐镇',
    tagline: '热气腾腾的茶杯小屋与可颂山坡，用味蕾收集快乐',
    themeClass: 'region-picnic',
    emblem: `<svg viewBox="0 0 64 64" fill="none"><path d="M12 44c2-14 11-22 20-22s18 8 20 22c-5 4-11 3-14 0-3 3-9 3-12 0-3 3-9 4-14 0Z" fill="#F2D14B" stroke="#221B18" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 24l2 18M40 24l-2 18" stroke="#221B18" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  },
  {
    id: '居家放松',
    chapter: 'CHAPTER 04',
    name: '云朵软绵岛',
    tagline: '漂浮在薄荷天空里的树屋与月亮，允许自己彻底松弛',
    themeClass: 'region-cloud',
    emblem: `<svg viewBox="0 0 64 64" fill="none"><path d="M14 44a10 10 0 0 1 2-19 13 13 0 0 1 25-2 9 9 0 0 1 5 17H14Z" fill="#FFFDF7" stroke="#221B18" stroke-width="2.4" stroke-linejoin="round"/><path d="M44 10a10 10 0 1 0 9 14A8 8 0 0 1 44 10Z" fill="#F2D14B" stroke="#221B18" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
  },
  {
    id: '创意小事',
    chapter: 'CHAPTER 05',
    name: '灵感涂鸦海',
    tagline: '纸鹤与珊瑚岛之间，随手造一点无用却好玩的东西',
    themeClass: 'region-doodle',
    emblem: `<svg viewBox="0 0 64 64" fill="none"><path d="M10 38l18-10 15-14-4 19 15 4-21 6-6 10-5-12-12-3Z" fill="#DE649C" stroke="#221B18" stroke-width="2.4" stroke-linejoin="round"/><path d="M28 28l11 5" stroke="#221B18" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  },
];

// 致敬用户最爱的「小星星头探险家」手绘 SVG 角色
export const STAR_EXPLORER_SVG = `
<svg class="explorer-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M22 40c0-4 4-6 10-6s10 2 10 6l2 13H20l2-13Z" fill="#DE649C" stroke="#221B18" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M21 43l-8-6M43 43l9-8" stroke="#221B18" stroke-width="2.6" stroke-linecap="round"/>
  <circle cx="12" cy="36" r="3" fill="#F2D14B" stroke="#221B18" stroke-width="2"/>
  <circle cx="53" cy="34" r="3" fill="#F2D14B" stroke="#221B18" stroke-width="2"/>
  <path d="M32 6l4.2 8.2 9.2-2.6-2.4 9.1 7.6 5.5-8.7 3.6 1.5 9.3-8.4-4.2-6.4 6.8-2.2-9.2-9.2-1.8 6.9-6.4-4-8.5 9.3 1.4L32 6Z" fill="#F2D14B" stroke="#221B18" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="28.5" cy="24.5" r="1.8" fill="#221B18"/>
  <circle cx="35.5" cy="24.5" r="1.8" fill="#221B18"/>
  <path d="M29.5 29c1.5 1.8 3.5 1.8 5 0" stroke="#221B18" stroke-width="2" stroke-linecap="round"/>
  <path d="M27 53v6M37 53v6" stroke="#221B18" stroke-width="2.6" stroke-linecap="round"/>
</svg>
`;

// 地图空白处点缀的怪趣手绘装饰（蘑菇 / 流星 / 小云 / 星星）
export const MAP_PROPS = [
  `<svg viewBox="0 0 64 64" fill="none"><path d="M26 36h12l2 20H24l2-20Z" fill="#F6E6CE" stroke="#221B18" stroke-width="2.2"/><path d="M10 36c0-14 10-24 22-24s22 10 22 24H10Z" fill="#4BA3B8" stroke="#221B18" stroke-width="2.2" stroke-linejoin="round"/><circle cx="23" cy="25" r="4" fill="#F2D14B" stroke="#221B18" stroke-width="1.6"/><circle cx="39" cy="22" r="5" fill="#E8753E" stroke="#221B18" stroke-width="1.6"/><circle cx="35" cy="31" r="2.8" fill="#DE649C" stroke="#221B18" stroke-width="1.5"/></svg>`,
  `<svg viewBox="0 0 64 64" fill="none"><path d="M10 34c10-2 20-5 30-9M14 42c9-2 18-4 27-8M8 26c8-1 17-3 25-6" stroke="#221B18" stroke-width="2.2" stroke-linecap="round"/><path d="M44 12l3.5 7 7.5 1.2-5.4 5.3 1.3 7.5-6.9-3.6-6.8 3.6 1.3-7.5-5.5-5.3 7.6-1.2L44 12Z" fill="#F2D14B" stroke="#221B18" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
  `<svg viewBox="0 0 64 64" fill="none"><path d="M27 38h10l1 18H26l1-18Z" fill="#E8753E" stroke="#221B18" stroke-width="2.2"/><path d="M14 38c0-12 8-22 18-22s18 10 18 22H14Z" fill="#DE649C" stroke="#221B18" stroke-width="2.2"/><circle cx="26" cy="28" r="3.5" fill="#C5D647" stroke="#221B18" stroke-width="1.6"/><circle cx="38" cy="26" r="3" fill="#FFFDF7" stroke="#221B18" stroke-width="1.6"/></svg>`,
  `<svg viewBox="0 0 64 64" fill="none"><path d="M16 42a10 10 0 0 1 2-19 13 13 0 0 1 25-2 9 9 0 0 1 5 17H16Z" fill="#FFFDF7" stroke="#221B18" stroke-width="2.2" stroke-linejoin="round"/><path d="M46 14l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5 1.5-4Z" fill="#F2D14B" stroke="#221B18" stroke-width="1.6"/></svg>`,
];
