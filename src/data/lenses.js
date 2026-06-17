/* ═══════════════════════════════════════════════════════════
   たからさがし — lenses.js
   レンズ定義と大人用の外部リンク
   ═══════════════════════════════════════════════════════════ */

const LENSES = [
  { id:'じぶん',   icon:'💛', name:'じぶん',
    kidDesc:'どんなかんじ？\nきみはどう おもう？',
    kidDescK:'どんな感じ？\nきみはどう思う？',
    cls:'lens-じぶん' },
  { id:'はかる',   icon:'📏', name:'はかる',
    kidDesc:'おおきさや かたちを はかってみよう！',
    kidDescK:'大きさや形をはかってみよう！',
    cls:'lens-はかる' },
  { id:'もしも',   icon:'🔬', name:'もしも',
    kidDesc:'もしも〇〇だったら？\nなんでだろう？',
    kidDescK:'もしも〇〇だったら？\nなんでだろう？',
    cls:'lens-もしも' },
  { id:'つながり', icon:'🗺', name:'つながり',
    kidDesc:'どこから きたの？\nだれがつくったの？',
    kidDescK:'どこから来たの？\nだれが作ったの？',
    cls:'lens-つながり' },
];

// ── ショップ（たからさがしアイテムショップ） ──
const SHOP_URL    = 'https://buy-roan.vercel.app/takarasagashi.html';
const SHOP_ORIGIN = 'https://buy-roan.vercel.app';

// ── 大人用：外部リンク定義 ──
const ADULT_LINKS = [
  { id:'enjoy',    label:'もっとたのしむ',       sublabel:'アプリ内アイテムを購入できます', emoji:'🎉', url:'' },
  { id:'terms',    label:'利用規約',             emoji:'📄', url:'' },
  { id:'privacy',  label:'プライバシーポリシー', emoji:'🔒', url:'' },
  { id:'about',    label:'たからさがしとは',     emoji:'🔍', url:'' },
];
