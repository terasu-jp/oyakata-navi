# 一人親方の安全教育ナビ

建設業の一人親方向けに、2027年4月の特別教育義務化で必要な講習を診断し、全国の講習日程と受講先を探せる静的サイト（Astro）。
公開先: https://oyakata.terasu.jpn.com （GitHub Pages）

## しくみ

```
毎日 05:43（日本時間）に .github/workflows/daily.yml が動く
  1. scripts/fetch-kensaibou.mjs  建災防の公開講習日程を取得し src/data/raw/ を更新
  2. データの変更をコミット
  3. astro build                 全ページを作り直す（終了した日程はここで外れる）
  4. GitHub Pages に公開
  5. 取得に失敗したら Issue で通知（サイトは前回のデータのまま公開）
```

- 都道府県×講習のページは、日程が2件以上ある組み合わせだけ作る（src/data/combos.ts の MIN_COMBO）。
- 講習機関は労働局・厚労省の公表一覧から建設業に関係の深いものを抜粋（src/data/providers.ts）。

## 手元で動かす

```
npm install
npm run dev                 # http://localhost:4321
npm run fetch:schedules     # 日程を取り直す
npm run build
```

## データ

- src/data/courses.ts                 講習（特別教育11・技能講習5）
- src/data/trades.ts                  業種
- src/data/providers.ts               都道府県と講習機関
- src/data/raw/kensaibou-schedules.txt 講習日程（自動更新）
- src/data/raw/kensaibou-branches.json 建災防支部の電話・サイト（自動更新）
- src/content/kiji/                   解説記事（毎朝 Claude が追加。手順は content-plan/ROUTINE.md）
- content-plan/backlog.yml            記事の優先リスト

## 初回の公開手順

1. リポジトリの Settings → Pages → Source を「GitHub Actions」にする
2. Settings → Pages → Custom domain に oyakata.terasu.jpn.com を入れる
3. DNS に CNAME レコード `oyakata` → `<GitHubのユーザー名または組織名>.github.io` を追加
4. Actions の「毎日の日程更新と公開」を手動実行（Run workflow）
