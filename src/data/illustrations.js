// 32 枚现代剪纸拼贴风生活小物（Bold Cut-Paper / New Yorker Editorial 风格）
// 采用利落的几何色块结构：.cut-main（主剪纸形）、.cut-accent（撞色块）、.cut-detail（反白/墨黑细节）

const S = (content) =>
  `<svg class="obj-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${content}</svg>`;

export const ILLUSTRATIONS = {
  cinema: S(`
    <path class="cut-main" d="M8 20h48v7a5 5 0 0 0 0 10v7H8v-7a5 5 0 0 0 0-10v-7Z"/>
    <rect class="cut-accent" x="19" y="25" width="26" height="14" rx="2"/>
    <path class="cut-detail" d="M29 28.5l8 3.5-8 3.5v-7Z"/>
  `),

  window: S(`
    <rect class="cut-main" x="14" y="10" width="36" height="40" rx="2"/>
    <circle class="cut-accent" cx="39" cy="22" r="6"/>
    <rect class="cut-detail" x="30.5" y="10" width="3" height="40"/>
    <rect class="cut-detail" x="14" y="30" width="36" height="3"/>
    <rect class="cut-accent" x="10" y="50" width="44" height="5" rx="1"/>
  `),

  letter: S(`
    <rect class="cut-main" x="9" y="16" width="46" height="32" rx="2"/>
    <path class="cut-detail" d="M9 16l23 18 23-18H9Z" opacity="0.22"/>
    <circle class="cut-accent" cx="32" cy="34" r="7"/>
  `),

  coffee: S(`
    <path class="cut-main" d="M13 24h29v16a12 12 0 0 1-12 12h-5a12 12 0 0 1-12-12V24Z"/>
    <path class="cut-main" d="M42 28h5a6 6 0 0 1 0 12h-5v-4h5a2 2 0 0 0 0-4h-5v-4Z"/>
    <rect class="cut-accent" x="10" y="52" width="36" height="4" rx="2"/>
    <path class="cut-accent" d="M21 19c0-4 4-4 4-8h3c0 4-4 4-4 8h-3ZM30 19c0-4 4-4 4-8h3c0 4-4 4-4 8h-3Z"/>
  `),

  vinyl: S(`
    <circle class="cut-main" cx="32" cy="32" r="22"/>
    <circle class="cut-accent" cx="32" cy="32" r="9"/>
    <circle class="cut-detail" cx="32" cy="32" r="3"/>
  `),

  sunrise: S(`
    <path class="cut-accent" d="M16 40a16 16 0 0 1 32 0H16Z"/>
    <rect class="cut-main" x="8" y="42" width="48" height="12" rx="2"/>
    <rect class="cut-detail" x="18" y="46" width="16" height="3" rx="1.5"/>
    <rect class="cut-accent" x="30" y="10" width="4" height="8" rx="2"/>
    <rect class="cut-accent" x="13" y="18" width="4" height="8" rx="2" transform="rotate(-42 13 18)"/>
    <rect class="cut-accent" x="48" y="15" width="4" height="8" rx="2" transform="rotate(42 48 15)"/>
  `),

  book: S(`
    <path class="cut-main" d="M10 15c8 0 16 2 22 6v30c-6-4-14-6-22-6V15Z"/>
    <path class="cut-accent" d="M54 15c-8 0-16 2-22 6v30c6-4 14-6 22-6V15Z"/>
    <rect class="cut-detail" x="31" y="20" width="2" height="31"/>
  `),

  notebook: S(`
    <rect class="cut-main" x="15" y="11" width="34" height="42" rx="3"/>
    <rect class="cut-detail" x="21" y="11" width="3" height="42" opacity="0.25"/>
    <path class="cut-accent" d="M36 11h8v16l-4-3.5-4 3.5V11Z"/>
    <rect class="cut-detail" x="27" y="34" width="16" height="3" rx="1.5"/>
    <rect class="cut-detail" x="27" y="41" width="11" height="3" rx="1.5"/>
  `),

  moon: S(`
    <path class="cut-main" d="M40 12a19 19 0 1 0 12 33A15 15 0 0 1 40 12Z"/>
    <path class="cut-accent" d="M47 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z"/>
  `),

  bench: S(`
    <rect class="cut-main" x="10" y="21" width="44" height="10" rx="2"/>
    <rect class="cut-accent" x="8" y="34" width="48" height="7" rx="2"/>
    <rect class="cut-detail" x="14" y="41" width="4" height="12"/>
    <rect class="cut-detail" x="46" y="41" width="4" height="12"/>
  `),

  phone: S(`
    <rect class="cut-main" x="18" y="9" width="28" height="46" rx="5"/>
    <rect class="cut-detail" x="22" y="15" width="20" height="30" rx="2"/>
    <circle class="cut-accent" cx="32" cy="50" r="2.5"/>
  `),

  headphones: S(`
    <path class="cut-main" d="M14 34v-3a18 18 0 0 1 36 0v3h-5v-3a13 13 0 0 0-26 0v3h-5Z"/>
    <rect class="cut-accent" x="11" y="31" width="10" height="20" rx="5"/>
    <rect class="cut-accent" x="43" y="31" width="10" height="20" rx="5"/>
  `),

  rain: S(`
    <path class="cut-main" d="M19 34a11 11 0 0 1 20-6 9 9 0 0 1 11 9c0 4.5-3.5 7-8 7H21a8 8 0 0 1-2-10Z"/>
    <rect class="cut-accent" x="21" y="47" width="4" height="9" rx="2" transform="rotate(14 21 47)"/>
    <rect class="cut-accent" x="32" y="47" width="4" height="9" rx="2" transform="rotate(14 32 47)"/>
    <rect class="cut-accent" x="43" y="47" width="4" height="9" rx="2" transform="rotate(14 43 47)"/>
  `),

  frame: S(`
    <rect class="cut-main" x="11" y="12" width="42" height="40" rx="2"/>
    <rect class="cut-detail" x="17" y="18" width="30" height="28"/>
    <path class="cut-accent" d="M17 46l11-13 8 8 5-6 6 11H17Z"/>
    <circle class="cut-accent" cx="38" cy="25" r="3.5"/>
  `),

  flower: S(`
    <rect class="cut-detail" x="30" y="31" width="4" height="23" rx="2"/>
    <path class="cut-detail" d="M31 46c-8 0-12-4-12-10 7 0 12 4 12 10Z"/>
    <circle class="cut-main" cx="32" cy="15" r="7"/>
    <circle class="cut-main" cx="22" cy="23" r="7"/>
    <circle class="cut-main" cx="42" cy="23" r="7"/>
    <circle class="cut-main" cx="26" cy="32" r="7"/>
    <circle class="cut-main" cx="38" cy="32" r="7"/>
    <circle class="cut-accent" cx="32" cy="24" r="6"/>
  `),

  bus: S(`
    <rect class="cut-main" x="10" y="15" width="44" height="31" rx="4"/>
    <rect class="cut-detail" x="15" y="20" width="15" height="12" rx="1.5"/>
    <rect class="cut-detail" x="34" y="20" width="15" height="12" rx="1.5"/>
    <circle class="cut-accent" cx="20" cy="47" r="5"/>
    <circle class="cut-accent" cx="44" cy="47" r="5"/>
  `),

  basket: S(`
    <path class="cut-detail" d="M20 28c1-10 6-15 12-15s11 5 12 15h-4c-1-7-4-11-8-11s-7 4-8 11h-4Z"/>
    <circle class="cut-accent" cx="24" cy="25" r="6"/>
    <circle class="cut-accent" cx="38" cy="24" r="7"/>
    <path class="cut-main" d="M11 28h42l-5 23H16l-5-23Z"/>
  `),

  tree: S(`
    <rect class="cut-detail" x="29" y="37" width="6" height="17" rx="2"/>
    <circle class="cut-main" cx="32" cy="24" r="15"/>
    <circle class="cut-accent" cx="21" cy="30" r="9"/>
    <circle class="cut-main" cx="42" cy="30" r="10"/>
  `),

  bicycle: S(`
    <circle class="cut-main" cx="17" cy="43" r="10"/>
    <circle class="cut-detail" cx="17" cy="43" r="5"/>
    <circle class="cut-main" cx="47" cy="43" r="10"/>
    <circle class="cut-detail" cx="47" cy="43" r="5"/>
    <path class="cut-accent" d="M16 42l11-17h15l7 17h-4l-5-13H29l-9 13h-4Z"/>
    <rect class="cut-accent" x="23" y="20" width="9" height="4" rx="2"/>
  `),

  shop: S(`
    <path class="cut-accent" d="M10 15h44l4 12H6l4-12Z"/>
    <rect class="cut-main" x="12" y="27" width="40" height="25"/>
    <rect class="cut-detail" x="18" y="35" width="9" height="17"/>
    <rect class="cut-detail" x="31" y="33" width="15" height="11" rx="1"/>
  `),

  plant: S(`
    <path class="cut-accent" d="M20 36h24l-4 17H24l-4-17Z"/>
    <path class="cut-main" d="M32 36c-1-14-10-20-16-16-2 9 6 16 16 16Z"/>
    <path class="cut-main" d="M32 36c1-15 11-22 18-17 2 10-6 17-18 17Z"/>
    <path class="cut-detail" d="M30 12c4 0 6 10 2 24-4-14-2-24 0-24Z"/>
  `),

  bridge: S(`
    <path class="cut-main" d="M8 33c9-9 16-13 24-13s15 4 24 13v11H44a12 12 0 0 0-24 0H8V33Z"/>
    <rect class="cut-accent" x="8" y="47" width="48" height="6" rx="2"/>
  `),

  cat: S(`
    <path class="cut-main" d="M16 26l4-12 9 7h6l9-7 4 12v13c0 8-7 13-16 13s-16-5-16-13V26Z"/>
    <circle class="cut-detail" cx="25" cy="34" r="2.3"/>
    <circle class="cut-detail" cx="39" cy="34" r="2.3"/>
    <path class="cut-accent" d="M29 38h6l-3 4-3-4Z"/>
  `),

  fruit: S(`
    <circle class="cut-main" cx="32" cy="37" r="16"/>
    <path class="cut-accent" d="M32 21c3-8 10-10 15-7-3 7-9 10-15 7Z"/>
    <circle class="cut-detail" cx="25" cy="32" r="3" opacity="0.35"/>
  `),

  drink: S(`
    <circle class="cut-accent" cx="44" cy="22" r="7"/>
    <path class="cut-main" d="M18 22h28l-4 30H22l-4-30Z"/>
    <rect class="cut-detail" x="31" y="10" width="3.5" height="30" rx="1.5" transform="rotate(10 31 10)"/>
  `),

  ramen: S(`
    <path class="cut-main" d="M10 30h44a22 22 0 0 1-44 0Z"/>
    <rect class="cut-accent" x="20" y="50" width="24" height="4" rx="2"/>
    <rect class="cut-accent" x="18" y="17" width="32" height="3.5" rx="1.5" transform="rotate(10 18 17)"/>
    <rect class="cut-detail" x="19" y="12" width="32" height="3.5" rx="1.5" transform="rotate(15 19 12)"/>
  `),

  tea: S(`
    <path class="cut-main" d="M15 28a17 17 0 0 1 34 0v9a14 14 0 0 1-14 14h-6a14 14 0 0 1-14-14v-9Z"/>
    <rect class="cut-accent" x="23" y="18" width="18" height="5" rx="2.5"/>
    <path class="cut-accent" d="M49 31h5a5 5 0 0 1 0 10h-5v-3.5h5a1.5 1.5 0 0 0 0-3h-5V31Z"/>
    <path class="cut-accent" d="M15 35l-7-4v5l7 3v-4Z"/>
  `),

  croissant: S(`
    <path class="cut-main" d="M10 42c2-13 12-21 22-21s20 8 22 21c-6 4-12 3-15 0-3 3-11 3-14 0-3 3-9 4-15 0Z"/>
    <path class="cut-accent" d="M24 23l3 18h-4l-2-16 3-2ZM40 23l-3 18h4l2-16-3-2Z"/>
  `),

  pillow: S(`
    <rect class="cut-main" x="11" y="19" width="42" height="27" rx="9"/>
    <rect class="cut-accent" x="20" y="29" width="24" height="5" rx="2.5"/>
  `),

  candle: S(`
    <rect class="cut-main" x="22" y="28" width="20" height="24" rx="2"/>
    <path class="cut-accent" d="M32 10c5 6 6 10 3.5 14a4.5 4.5 0 0 1-7 0C26 20 27 16 32 10Z"/>
    <rect class="cut-detail" x="16" y="51" width="32" height="3.5" rx="1.5"/>
  `),

  camera: S(`
    <rect class="cut-main" x="9" y="20" width="46" height="31" rx="4"/>
    <path class="cut-main" d="M21 20l4-6h14l4 6H21Z"/>
    <circle class="cut-detail" cx="32" cy="35.5" r="10"/>
    <circle class="cut-accent" cx="32" cy="35.5" r="5"/>
    <circle class="cut-accent" cx="46" cy="26" r="2.5"/>
  `),

  crane: S(`
    <path class="cut-main" d="M10 38l19-10 15-14-4 19 15 4-21 6-6 10-5-12-13-3Z"/>
    <path class="cut-accent" d="M29 28l11 5-17 8 6-13Z"/>
  `),

  leaf: S(`
    <path class="cut-main" d="M50 14C30 14 16 25 14 46c20-1 33-13 36-32Z"/>
    <rect class="cut-accent" x="12" y="45" width="32" height="3.5" rx="1.5" transform="rotate(-43 12 45)"/>
  `),
};

export function getIllustrationSvg(key) {
  return ILLUSTRATIONS[key] || ILLUSTRATIONS.flower;
}
