# 249 build レポート: Byte Golf swap case

結果: PASS（bundle・kit check・submit は範囲外のため未実施）

## 提出対象コミット

- SHA: `56eb4875a9af4405c6da18af65613e315a60b7b8`（ブランチ maint/byte-golf-swap-case-build-249）
- tree: `LICENSE`（29 B）、`main.ts`（430 B）の 2 ファイルのみ。README.md は削除し、レポートも含まない
- 圧縮サイズ（kit の harness `sim/size-model.ts` の `compressedSizeMilli` で実測）: main.ts 単体 119.692、main.ts+LICENSE **126.072**。生バイト（ファイル＋パス）は 473

## 1. 事前確認

- `~/claude-queue/.makefun/credentials`: 存在のみ確認（中身は開いていない）
- `gh auth status`: shin9898 でログイン済み
- `node --version`: v22.18.0（Node 22 で main.ts を型除去つきでそのまま実行できる）
- requirements（`GET https://make.fun/api/competitions/<slug>/requirements`、HTTP 200）: status `open`、entries_close `2026-12-31T09:00:00.000Z`、entry_fee `null`
- kit（`https://make.fun/c/<slug>/kit` を再取得、tar.gz sha256 `1cc636d5…63bf63`）
  - kit.json bundle_sha256: `00d19915e0c7ba261fcb3e57235fd41180e492b9e0ddfae7754c0fe4a35122e1`
  - サイト側 requirements escrow の rules_sha256: `00d19915e0c7ba261fcb3e57235fd41180e492b9e0ddfae7754c0fe4a35122e1`
  - 一致。opens_at `2026-12-27T13:24:38Z`

## 2. エントリポイントと入出力（DEBT 1 の解消）

- main.ts に確定した。根拠: RULES「Your program is main.ts at the root of your repository. Node.js 22 … runs it as node /bot/main.ts, the one language of this bounty」、competition.yaml `runtimes: [node22]`、requirements Deliverables `main.ts`（"node22: main.ts"）。main.py は受け付けられない
- 入出力: `/input/<id>.in`（/input 内の唯一のファイル）を読み、`/output/<id>.out` に書く。標準入出力は判定対象外。grade-local の process driver では `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` が渡されるため、環境変数を読み、無ければ /input・/output に戻す（RULES「Grade locally」の指示どおり）
- 実装方式: ファイルを latin1 で読み、`/[a-z]/gi` に当たる 1 バイト文字だけを大小反転して latin1 で書き戻す。UTF-8 の多バイト文字のバイトは全て 0x80 以上なので ASCII 英字と衝突せず、BOM・制御文字・U+2028 などもバイトのまま残る。入力は必ず LF で終わるため、そのまま書けば出力も末尾 LF 1 つで終わる

## 3. 書き方の手順（R11）

1. Write で初版（require、1 バイトずつ `String.fromCharCode` + 正規表現で判定して XOR 32）→ テスト全合格、圧縮 135.172
2. Edit 1（変換部）: バイトループを latin1 文字列の `replace` に変更 → 全合格、131.307
3. scratch で表記違いの 8 案を size model で比較し、「import 文＋省略しない単語」が最小と判明（RULES の記述どおり、短縮名より予測しやすい表記の方が小さい）
4. Edit 2（先頭の import・変数名）と Edit 3（読み書き行・`c < 'a' ? toLowerCase : toUpperCase`）を別ステップで反映 → 全合格、119.692

## 4. 検証記録

- kit の公開例 5 件（ex1, ex2, p01, p02, p03）: 5/5 一致（cmp でバイト一致）
- 自作 8 件（期待値は Python でコードポイント単位に独立計算）: 8/8 一致
  - 0 バイト入力、LF のみ 3 行、小文字のみ、大文字のみ、数字・句読点・`@[\]^_\`{|}~`・DEL・タブ・空白の混在、空行を含む入力、BOM・ß・İ・ı・ſ・K（Kelvin）・ﬁ・ς・結合アクセント・絵文字・U+2028/2029/0085・NUL/VT/FF を含む入力、日本語と全角英字
- 0〜255 の全バイト値 ×3: ASCII 英字のバイトだけが XOR 32 され、他は不変
- 239 KB・1 行の大きめ入力: 正答、実行 0.06 秒（上限 4 秒）

## 5. LICENSE・README と size model

- size model: `harness.size.count: compressed-all-files`。リポジトリの全ファイルとそのパスを重みづけし、kit に starter は無いので除外されるファイルは無い（RULES）
- LICENSE: `SPDX-License-Identifier: MIT` の 1 行。RULES がこの形を例示し（加算 6.598）、実測の加算は 6.380。完全な MIT 本文は約 66 加算になる
- README: requirements の `how_to_submit.readme_template` は `null`、checks の `repo_readme` は `applies: false`（fix 文「does not run this check」）。バッジは不要と判断した。README は 89 B で単体 50.863 加算になるため、size model に従い提出対象コミットで削除した。置き換える placeholder は無い

## 6. 後続の提出チケットへの申し送り

- 最初に intake の `account_wallet` チェックを確かめる（setup247 からの未確認 DEBT）
- `repo_owner`（applies: true）: make.fun アカウントに GitHub ログイン shin9898 が紐づいていない場合は `.makefun/owner.json`（約 65 加算）が必要で、そのときは提出対象コミットを作り直すことになる。紐づきの有無を最初に確かめること
- bundle 経路（source bundle）の条件: opens_at（2026-12-27T13:24:38Z）以降に、コミットも LICENSE も無い新しいリポジトリで `makefun.mjs init` を実行して履歴を始める必要がある。このリポジトリは初期コミットがあるので init を通らない。GitHub 経路（`--repo-url https://github.com/shin9898/byte-golf-swap-case --commit 56eb487…`）が前提
- 提出前に kit を再取得し、bundle_sha256 を再照合すること
- grade-local（docker driver）と kit check はまだ流していない
