# たからさがし — プロジェクト概要（CLAUDE.md）

> このファイルは Claude Code が新しいセッションを開始するたびに自動的に読み込まれます。
> 作業前に必ず関連ファイルを Read ツールで確認してから編集してください。

---

## アプリ概要

**たからさがし** は 4〜11歳の子どもを対象とした知育・探究支援 PWA アプリ。
日常の「気づき」を「たから」として記録し、AI（Gemini）が子どもの思考を深掘りする。

---

## 技術スタック

| 要素 | 内容 |
|------|------|
| フロントエンド | Vanilla JavaScript（バンドラ不使用）、HTML5、CSS3 |
| AI | Google Gemini API（generativelanguage.googleapis.com） |
| デプロイ | Vercel（Edge Runtime） |
| PWA | Service Worker（現在 v19） |
| 状態管理 | グローバルオブジェクト `S` + localStorage（スキーマ v8） |

**重要：** スクリプトの読込順序は `index.html` で厳密に管理されている。
新しいファイルを追加する場合は必ず `index.html` の `<script>` タグの順序を確認・追記すること。

---

## ファイル構造

```
/
├─ index.html                        # エントリーポイント（script読込順序管理）
├─ manifest.json                     # PWA メタデータ
├─ vercel.json                       # キャッシュ制御設定
├─ sw.js                             # Service Worker（オフライン対応）
├─ CLAUDE.md                         # このファイル
│
├─ api/
│  ├─ chat.js                        # Gemini API ラッパー（Edge Function）
│  └─ photo-analyze.js               # 写真判定 Edge Function
│
└─ src/
   ├─ main.js                        # 起動・SW登録
   │
   ├─ data/                          # マスタデータ・定数（最初に読み込まれる）
   │  ├─ palette.js                  # 14色のカラーテーマ定義
   │  ├─ profile.js                  # 年齢別プロンプト、保護者選択肢
   │  ├─ badges.js                   # バッヂ定義（20種・進化型）
   │  ├─ odai.js                     # 探究テーマ68種（お題）
   │  ├─ lenses.js                   # 4つのレンズ定義＋ショップ設定
   │  └─ decorations.js              # 手帳テーマ、シール50種、付箋カラー
   │
   ├─ core/                          # 状態・永続化・ユーティリティ
   │  ├─ state.js                    # グローバル状態オブジェクト S（93プロパティ）
   │  ├─ persistence.js              # localStorage 保存/読込（マイグレーション対応）
   │  └─ utils.js                    # esc, aiText, fmtDate, pickRand, $id など
   │
   ├─ ai/                            # AI通信・プロンプト
   │  ├─ api.js                      # callAI, analyzePhoto 関数
   │  └─ prompts.js                  # 年齢別・レンズ別・フェーズ別プロンプト（21テンプレート）
   │
   ├─ app/                           # アプリケーション制御層
   │  ├─ controller.js               # ナビ・チャット・サマリー・設定の制御
   │  ├─ dom.js                      # DOM操作・render() パイプライン・イベントバインド
   │  ├─ theme.js                    # カラーテーマ・フォントサイズ適用
   │  ├─ stats.js                    # バッヂポイント計算・手帳枠・ストリーク管理
   │  ├─ notebook.controller.js      # 手帳編集ロジック
   │  └─ internals.js                # 内部ヘルパー
   │
   ├─ view/                          # 画面ごとの描画関数
   │  ├─ components.js               # 共通UIコンポーネント（ボタン、バッヂ、タブ等）
   │  ├─ onboard.view.js             # オンボーディング（3ステップ）
   │  ├─ home.view.js                # ホーム画面（ストリーク、統計、今週のたから）
   │  ├─ lens.view.js                # レンズ選択画面
   │  ├─ chat.view.js                # チャット画面（5フェーズインジケータ）
   │  ├─ summary.view.js             # サマリー画面（きょうのたから等）
   │  ├─ calendar.view.js            # カレンダー画面
   │  ├─ box.view.js                 # 記録一覧（ボックス）
   │  ├─ fav.view.js                 # おきにいり＋手帳セクション
   │  ├─ notebook.view.js            # 手帳編集エディタ
   │  ├─ takaraCard.view.js          # たからカード詳細表示
   │  └─ settings.view.js            # 設定画面（子ども/大人用）
   │
   └─ assets/
      ├─ style.css                   # 全体スタイル
      └─ stickers/                   # 手帳用ふせん画像
```

---

## コアアーキテクチャ

### 状態管理
- グローバルオブジェクト `S`（`src/core/state.js`）で全状態を一元管理
- `render()` を呼ぶたびに `S` から全画面を再描画（宣言的アプローチ）
- `save()` で localStorage に永続化

### チャットフロー（5フェーズ）
1. Phase 1: オープニング → 状況把握
2. Phase 2: レンズ別の観察ガイド
3. Phase 3: 深掘り（興味判定・文体変化・保護者連携など）
4. Phase 4: サマリー生成
5. 拡張オプション: 続行 or 終了

### 4つのレンズ（視点）
- **じぶん** — 感覚・感情
- **はかる** — 計測・比較
- **もしも** — 仮説・想像
- **つながり** — 関係性・因果

**重要：** レンズIDは `じぶん・はかる・もしも・つながり` の4つのみ。`ことば`・`かず` は廃止済み。
フェーズ3の深掘りプロンプトは `PROMPT_LENS_DEEP_VARIANTS`（`src/ai/prompts.js`）でバリアント管理している。新しいレンズ関連プロンプトを追加・変更する場合はこのオブジェクトを編集すること。

---

## 実装済み機能

- [x] オンボーディング（名前・好みのもの・年齢グループ・色選択）
- [x] お題選択（ランダム・フリーテキスト・写真判定）
- [x] レンズ選択
- [x] 5段階チャット（Gemini API連携）
- [x] サマリー生成（きょうのたから・AIのかんがえ・あしたやってみよう）
- [x] カレンダー表示
- [x] ストリーク管理
- [x] 記録一覧（ボックス）・おきにいり
- [x] バッヂシステム（20種・進化型）
- [x] 手帳機能（テーマ・シール・付箋）
- [x] シール（50種・チャット50回ごとに付与）
- [x] ショップ機能（外部iframe連携）
- [x] 14色カラーテーマ・フォントサイズ設定
- [x] PWA対応（Service Worker v19・オフライン・ホーム画面追加）
- [x] データエクスポート/インポート
- [x] localStorage マイグレーション（v8スキーマ）

---

## ブランチ運用ルール

- **常にmainブランチで作業すること**
- 新しいブランチを勝手に作らないこと
- 作業後は必ず `git add -A && git commit && git push origin main` でmainに反映すること

## 作業上の注意事項

1. **ファイル編集前に必ず Read で現在の内容を確認すること**
2. **新しいファイルを追加する場合は `index.html` の script タグ順序を更新すること**
3. **`S` オブジェクトのプロパティを追加した場合は `src/core/state.js` と `src/core/persistence.js` 両方を更新すること**
4. **Service Worker (`sw.js`) のバージョン番号を変更した場合は `manifest.json` も確認すること**
5. **Gemini API キーは環境変数 `GEMINI_API_KEY` から取得（`api/chat.js` 参照）**

---

## 環境・デプロイ

- **本番環境:** Vercel
- **ローカル開発:** `dev-server.js` を使用（または Vercel CLI）
- **APIキー:** Vercel 環境変数 `GEMINI_API_KEY` に設定済み
