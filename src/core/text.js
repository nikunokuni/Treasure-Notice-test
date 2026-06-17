/* ═══════════════════════════════════════════════════════════
   たからさがし — text.js
   年齢別テキスト切り替えヘルパー
   ═══════════════════════════════════════════════════════════ */

/**
 * 年齢グループに応じてひらがな／漢字を切り替える
 * age45・age67 → ひらがな（kana）
 * age89・age10 → 小1-3年生の漢字（kanji）
 */
function tx(kana, kanji) {
  const g = (typeof S !== 'undefined') ? S?.user?.ageGroup : null;
  return (g === 'age89' || g === 'age10') ? kanji : kana;
}
