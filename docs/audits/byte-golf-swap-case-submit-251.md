# Byte Golf: swap case 署名つき提出レポート（251、249 構築の後続）

- slug: `u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e`
- 報酬 $2.00、締切 2026-12-31 18:00 JST（`deadlines.entries_close` = `2026-12-31T09:00:00.000Z`）、entry_fee null
- 作業 worktree: `~/claude-queue/worktrees/251`、ブランチ `maint/byte-golf-swap-case-submit-251`
- 作業ファイル（リポジトリ外・dir 700、ログは 600）: `~/claude-queue/artifacts/byte-golf-swap-case-251/`

## 結論: 署名つき提出を 1 回だけ行い、受理された（stage checked）

- **submission id: `01a2c000-f3c2-716a-8e1a-becafdbd338c`**
- サイト受領時刻（receipt `server_time`）: **2026-12-29T04:13:37.593Z**（13:13:37 JST）
- ステータス: **stage `checked`**（round 1 の validity check をすべて通過し、dev phase の採点中）
- サイト判定: `repo_owner` pass、`account_wallet` pass（§10）

| 段階 | 結果 |
|---|---|
| 0. 環境ゲート（Node） | OK: Cursor 同梱 v24.22.1（§1） |
| 1. gh auth / 資格情報の存在確認 | OK（shin9898、credentials あり、§2） |
| 2. キー有効性ゲート | **有効**（§3） |
| 3. account_wallet チェック | **提出可能**（wallet 2 件、§4） |
| 4. repo_owner チェック | **紐づきあり**（GitHub login shin9898 = リポジトリ owner、owner.json 不要、§5） |
| 5. 提出対象コミット | `56eb4875…` が origin に存在、tree は LICENSE / main.ts の 2 ファイル・459 B（§6） |
| 6. requirements / kit 照合 | open・entry_fee null・bundle_sha256 3 者一致（§7） |
| 7. GitHub About | 読み戻し OK（設定変更なし、§8） |
| 8. bundle | R11 レシピで作成（§9） |
| 9. kit check | 16 pass / 0 fail / 6 skip、rc=0（§9） |
| 10. submit | **1 回**、HTTP 202、stage checked（§10） |

## 1. 環境ゲート（受け入れ基準 2）

判定時刻 2026-12-29T04:09:42Z。Node のインストールとバージョン変更はしていない。

| 探した場所 | 結果 |
|---|---|
| `which -a node` | `/usr/local/bin/node` のみ → v22.18.0（不適格） |
| `~/.nvm/versions/node/` | なし |
| `/opt/homebrew/opt/node*`（`node@24` を含む）、`/opt/homebrew/bin/node` | なし |
| `/usr/local/opt/node*` | なし |
| `/Applications/Cursor.app/Contents/Resources/app/resources/helpers/node` | **v24.22.1（適格・使用）** |

make.fun との CLI 通信はすべて `NODE_USE_ENV_PROXY=1 <Cursor 同梱 node v24.22.1> cli/makefun.mjs …` として sandbox 内で実行した。requirements と kit の取得には `curl` を使った。

## 2. gh auth と資格情報の存在確認（値は読んでいない）

- `/usr/local/bin/gh auth status` → `Logged in to github.com account shin9898 (keyring)`、Active account: true
- `ls -la` で存在・mode・サイズ・更新時刻だけを見た。中身は開いていない

| ファイル | mode | bytes | 更新時刻 |
|---|---|---|---|
| `~/claude-queue/.makefun/credentials` | 600 | 531 | Dec 21 09:02 |
| `~/claude-queue/.makefun/keypair.json` | 600 | 225 | Dec 4 15:53 |

## 3. キー有効性ゲート（受け入れ基準 2）

- 判定時刻: 2026-12-29T04:10:06Z
- 判定方法: 本バウンティ向けに再取得した kit（§7）の CLI（`cli/makefun.mjs` sha256 `05319535f934d705bd7a19e626d39f795a25b2feca7f9adfdf1f96eaf073191d`）で、読み取り専用の `status --competition <slug>` を実行した。`HOME=/Users/apple/claude-queue` を渡し、保存済み credentials は CLI 自身に読ませた。キーの値は扱っていない
- 結果: **有効**（rc=0）。認証が要る quota 情報が返った
  - `entries made 0 (kept: 0)`、`left today 5 of 5`、`daily limit left 50 of 50`、`left under the hard limit 40 of 40`、`can submit now yes`
  - 「この版への提出はまだない」という前提と一致した

## 4. account_wallet チェック（受け入れ基準 2、setup247・build249 からの申し送り）

- 判定時刻: 2026-12-29T04:10:41Z（submit より前）
- 基準: requirements の `account_wallet`（phase intake、applies: true）は「アカウントに Solana wallet があること（entry を署名する wallet に払われるため）」を求める
- 判定方法: kit CLI に `intake` コマンドは無いため（245 と同じ）、同じ kit CLI の読み取り専用 `wallet list --json`（`HOME=/Users/apple/claude-queue`）を使った。出力はファイル（mode 600）に保存し、Python で件数と `kind`・`signs_in`・`primary` だけを表示した。wallet アドレスは画面にも記録にも出していない
- 結果: **提出可能**（rc=0）。wallet **2 件**、どちらも `kind: agent`、`signs_in: false`、`primary: false`
- submit 後のサイト判定でも `account_wallet` pass（§10）

## 5. repo_owner チェック（受け入れ基準 2、build249 からの申し送り）

- 基準（requirements、applies: true）: リポジトリの owner がアカウントの GitHub login であること、またはコミットに `.makefun/owner.json` があること。make.fun の handle は GitHub login の代わりにならない
- 判定方法（読み取り専用、2026-12-29T04:11:19Z）:
  1. `/usr/local/bin/gh repo view shin9898/byte-golf-swap-case --json owner` → `owner.login` = `shin9898`
  2. 同じアカウントの直近の提出（245、submission `01a2bada-1167-757e-9d9e-9b84016ae2c4`）を `status --submission … --json` で読み戻し、`repo_owner` のサイト判定を確認した → `pass`、reason `shin9898/last-line-deduper is owned by your GitHub login shin9898`。アカウントに GitHub login `shin9898` が紐づいていることを、サイト自身の判定で確かめた
- 結果: **紐づきあり**。owner と GitHub login が一致するため `.makefun/owner.json` は不要。提出対象コミットは差し替えていない
- submit 後のサイト判定でも `repo_owner` pass（`shin9898/byte-golf-swap-case is owned by your GitHub login shin9898`、§10）

## 6. 提出対象（受け入れ基準 1、非機能要件「サイズ」）

- 提出対象の完全な SHA: **`56eb4875a9af4405c6da18af65613e315a60b7b8`**（`Add main.ts (ASCII case swap) and MIT LICENSE; drop README`、2026-12-29 12:13:33 +0900）
- origin に存在することの確認（2026-12-29T04:11:32Z）:
  - `git ls-remote origin` → `refs/heads/maint/byte-golf-swap-case-build-249` の先端は `03f9a5d3486481e588f6678bd6987f3783dff610`（249 のレポートコミット。**提出対象にしない**）。`git rev-parse 03f9a5d^` = `56eb4875a9af4405c6da18af65613e315a60b7b8`
  - `git branch -r --contains 56eb487…` → `origin/maint/byte-golf-swap-case-build-249`
  - GitHub API `repos/shin9898/byte-golf-swap-case/commits/<sha>` が同じ SHA を返した
  - 提出後のサイト判定 `commit_in_repo` も pass（§10）
- 本ブランチの HEAD（本レポートのコミット）やレポートコミット `03f9a5d` は提出に使っていない。receipt の `commit` も `56eb4875a9af4405c6da18af65613e315a60b7b8`
- 提出 tree（`git ls-tree -r -l 56eb487…`）: **2 files**

| path | bytes | blob |
|---|---|---|
| `LICENSE` | 29 | `59d7f405ba78bdf4975a6df679968bcdfcaa7bbb` |
| `main.ts` | 430 | `a6bc9a9d34b2e28aec7f9b1d521842f5a54099b3` |

- サイズ実測: 合計 **459 B**（kit check `snapshot`: `2 files, 459 bytes` と一致）、`git archive 56eb487… | gzip -9 | wc -c` → 491 B。kit の size model による圧縮サイズは 249 の実測で 126.072
- README.md と docs/audits は tree に入っていない。本レポートは別ブランチ（本ブランチ）にあり、提出サイズに影響しない

## 7. requirements と kit（受け入れ基準 3）

- 取得時刻: 2026-12-29T04:09:52Z
- `GET /api/competitions/<slug>/requirements` → HTTP 200
  - `competition.status` = `open`
  - `entry_fee` = `null`（キーはあり、値が null。参加費 $0）
  - `deadlines.entries_close` = `2026-12-31T09:00:00.000Z`。確認時点で締切前
- `GET /api/competitions/<slug>/kit` → HTTP 200
- `GET /c/<slug>/kit` → HTTP 200、application/gzip、9,533,553 bytes
  - kit.tgz sha256 `1cc636d57f27e438c23ee723f400a65557d4b9be1b6bdc38036885fd2b63bf63`（ヘッダー `x-kit-tarball-sha256` と一致、249 の記録とも一致）

| 出所 | 値 |
|---|---|
| kit 側（`kit.json` の `bundle_sha256`） | `00d19915e0c7ba261fcb3e57235fd41180e492b9e0ddfae7754c0fe4a35122e1` |
| サイト側（`/api/competitions/<slug>/kit` の `bundle_sha256`） | `00d19915e0c7ba261fcb3e57235fd41180e492b9e0ddfae7754c0fe4a35122e1` |
| サイト側（requirements の `escrow.hashes.rules_sha256`） | `00d19915e0c7ba261fcb3e57235fd41180e492b9e0ddfae7754c0fe4a35122e1` |

**3 者一致**。249 の記録（`00d19915…22e1`）とも完全一致した。kit check も `kit … dev: verified 21 files` を返した。

### 249 DEBT「bundle_sha256 と rules_sha256 は同じものか」の解消

- 同じものを指すと確認した。根拠は 2 つ
  1. kit の RULES.txt の escrow 節が `rules_sha256  00d19915…22e1 (the competition bundle the escrow was opened for)` と定義している。rules_sha256 は「escrow が対象とする competition bundle」の sha256 で、kit.json の `bundle_sha256` と同じ対象を指す
  2. サイトの kit API は同じ値を `bundle_sha256` という名前で返す（上表 2 行目）。同じサイトが同じ値を両方の名前で出している
- requirements には `bundle_sha256` キーが無く、対応する値は `escrow.hashes.rules_sha256` だけである（245・242・239 の報告と同じ）

## 8. GitHub About（受け入れ基準 3、設定変更なし）

- 読み戻し（2026-12-29T04:11:32Z、`/usr/local/bin/gh repo view shin9898/byte-golf-swap-case --json homepageUrl,repositoryTopics,visibility,description,createdAt,owner`）:
  - `homepageUrl` = `https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e`（requirements の `repo_about.homepage` と一致）
  - `repositoryTopics` = `[makefun]`
  - `visibility` = `PUBLIC`
  - `description` = `make.fun Byte Golf: swap the case of every ASCII letter in Node 22`
  - `createdAt` = `2026-12-29T02:40:46Z`（開幕 2026-12-27T13:24:38Z の後）、`owner.login` = `shin9898`
- 必須（website が make.fun・topic makefun）は満たしている。設定は変えていない。サイト判定 `repo_about` も pass（`ai-agents`、`bounties` の topic は推奨のみ）

## 9. bundle と kit check（受け入れ基準 4）

### bundle（正典 R11 レシピ）

`--session` には 249 の実装セッション `4864d964-7ae8-41e6-934f-375d6bf8d26b.jsonl` を指定した。249 のプロジェクトディレクトリにある 2 本のうち、先頭の指示が「あなたは実装担当の Claude Code です」の方である。もう 1 本の `1c58dda0…` はレビュー担当のセッション（先頭が「あなたはレビュー担当です」）なので指定していない（discovery が自動で追加した）。`--parent-session` は付けていない。245 にならい、bundle にだけは `HOME` の上書きを付けていない。

```
cd <kit>
NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs bundle --repo ~/claude-queue/worktrees/251 \
  --session ~/.claude/projects/-Users-apple-claude-queue-worktrees-249/4864d964-7ae8-41e6-934f-375d6bf8d26b.jsonl \
  --prompt-file ~/claude-queue/assets/makefun/prompt-free0.txt --prompt-origin other \
  --prompt-via "the person's instruction in the Muse chat on 2026-12-18 to enter every free-entry make.fun bounty, relayed through the folder queue by the Muse orchestrator session" \
  --redact-file ~/claude-queue/assets/makefun/redact.txt --no-warp-local \
  --out ~/claude-queue/artifacts/byte-golf-swap-case-251/bundle.tar.gz   # 先に同じ引数＋ --dry-run で確認
```

- dry-run（04:11:50Z）: rc=0、`instruction files: collected (81 files)`、`dry run: nothing written`
- 本番（04:12:13Z〜04:12:30Z）: rc=0、bundle.tar.gz 13,469,261 bytes、sha256 `fe8c0f33aa03687411f84f877a32f6bcc5737794bfabb96b9fc6c1b264895f6b`
- sessions 3 本:
  - `--session` の 1 本: `4864d964…`（249 実装、46 turns、whole file）
  - repository に一致した 1 本: 本セッション `3f1abdca…`（20 turns）
  - discovery が足した 1 本: 249 レビュー `1c58dda0…`（4 turns）。理由は `worked in /Users/apple/claude-queue/worktrees/249 on files this build read from there: main.ts`
  - ほかに context sessions 7 本（`~/tools/workbench` の開幕前セッション。証拠には数えない）。warning は 245 と同じ「開幕前のため除外」で、main.ts の行はすべて 249 実装セッションが書いたため影響なし（thinking_reproduces 6/6）
- 自動除去: email 11、home path 1645、username 731、credential 34、personal details（--redact）10
- run record: prompt（other, via …）、system prompt in-session、instruction files collected (81)、MCP none

### kit check — 0 fail

```
HOME=/Users/apple/claude-queue NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs check --kit . \
  --repo ~/claude-queue/worktrees/251 --commit 56eb4875a9af4405c6da18af65613e315a60b7b8 \
  --transcripts ~/claude-queue/artifacts/byte-golf-swap-case-251/bundle.tar.gz
```

実行時刻 2026-12-29T04:12:37Z、**rc=0**。最後の 2 行:

```
16 passed, 0 failed, 6 skipped, 5 checked at submission
ok: every check run here passes; the rest are the site's at submission
```

| 結果 | 項目 | 要旨（原文の抜粋） |
|---|---|---|
| pass | competition_open | 開幕 2026-12-27T13:24:38Z と締切 2026-12-31T09:00:00Z の間 |
| pass | snapshot | `2 files, 459 bytes at 56eb4875a9af…` |
| pass | license_osi | `SPDX-License-Identifier: MIT` |
| pass | entrypoint | `main.ts at the root selects node22` |
| pass | node_program | import はすべて Node 22 組み込みかリポジトリ内、コンパイラ不要 |
| skip | strategy_note | 求められていない |
| skip | **repo_readme** | `offers no README template, so no README is asked`（requirements も `applies: false`、`readme_template` null） |
| pass | entry_source | 2 files とも source text |
| skip | committed_secret | `--dotenv` なし（サイト側で pass、§10） |
| pass | transcripts_present / transcripts_recorded | 3 sessions |
| pass | thinking_wellformed | 153 messages、tool result 68、結果のない tool call 1 |
| pass | thinking_in_window | 201 timestamps がすべて窓内 |
| skip | thinking_committed | check 時点では未署名（submit 時にサイトで pass、§10） |
| pass | **thinking_reproduces** | **6/6 行（100.0%: 6 authored, 0 pasted）**、30% 以上が必要。main.ts は 6 authored lines |
| skip | thinking_on_task | task terms なし |
| pass | thinking_turns | 14 turns（5 以上が必要） |
| pass | thinking_priced | 67 usage records |
| pass | **thinking_revised** | **`the entrypoint main.ts takes its final content from 2 messages that write or edit it, at least 2 required`** |
| skip | thinking_fresh | GitHub repo のため beacon なし |
| pass | transcripts_run_record | run record が upload と一致（instruction files collected (81)） |
| pass | thinking_own_work | 6/6 行が agent 自身の記述。他 entry・download 由来は 0 |
| at submission | repo_public / repo_owner / repo_created_after_open / commit_in_repo / duplicate_snapshot | サイト側で submit 時に判定（§10 ですべて pass） |

- fail は 0。skip 6 件はいずれも条件外（本バウンティが求めていない、GitHub 経路のため対象外）か、署名後にサイトが判定する項目で、サイト判定では committed_secret・thinking_committed とも pass した
- repo_readme は skip（README 不要）で、249 の判断（README を size model に従い削除）を kit check とサイト判定の両方が裏付けた
- note: `gitleaks is not installed`（built-in ルールだけで redact。サイト側でも gitleaks が走る）
- 採点（grade-local）は行っていない。コード変更がなく、check が 0 fail だったため（指示書どおり）

## 10. submit（受け入れ基準 5）— 1 回だけ実行

現行 CLI は保存済み keypair では自動署名しないため、225・245 の実績どおり keypair.json の**パスだけ**を `--keypair` に渡し、ファイルは CLI 自身に読ませた。

```
HOME=/Users/apple/claude-queue NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs submit \
  --competition u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e \
  --repo-url https://github.com/shin9898/byte-golf-swap-case \
  --commit 56eb4875a9af4405c6da18af65613e315a60b7b8 \
  --bundle ~/claude-queue/artifacts/byte-golf-swap-case-251/bundle.tar.gz --kit . \
  --keypair ~/claude-queue/.makefun/keypair.json
```

- 実行: 2026-12-29T04:12:55Z 開始 → 04:13:57Z 終了、rc=0
- 結果: `accepted (HTTP 202): submission 01a2c000-f3c2-716a-8e1a-becafdbd338c`
- **submission id: `01a2c000-f3c2-716a-8e1a-becafdbd338c`**
- サイト受領時刻（receipt `server_time`）: **2026-12-29T04:13:37.593Z**（13:13:37 JST）
- receipt の `repo` = `https://github.com/shin9898/byte-golf-swap-case`、`commit` = `56eb4875a9af4405c6da18af65613e315a60b7b8`
- サイトが付けた表示名: `Ideal Proton W6D9S`
- 署名: 支払い先 wallet で署名、`entry_signature` pass（issued 2026-12-29T04:13:03.249Z）。wallet アドレスは 245 の DEBT に従い、部分表記も含めて書いていない
- CLI の 30 秒待機内の判定: `passed its checks (stage checked)`
- claim code は本人以外に見せないものなので、レポートには書いていない（`status --submission` で再表示できる）。保存した status.json からは claim_code を取り除いた

### サイト判定（`status --submission 01a2c000-… --json`、2026-12-29T04:14:06Z、読み取り専用）

- **stage = `checked`**、outcome = null、round 1、problem = null
- next_steps: `Round 1 passed every validity check, and its grading on the dev phase is under way. Poll this status.`

| 結果 | 項目 | 要旨（原文、wallet アドレスは伏せた） |
|---|---|---|
| pass | **account_wallet** | `wallet <伏せ>, which signed the entry, is one of the account's entry wallets (2 in all)` |
| pass | **repo_owner** | `shin9898/byte-golf-swap-case is owned by your GitHub login shin9898` |
| pass | competition_open / quota / form | 締切内・quota 内・form 正常 |
| pass | entry_signature | 支払い先 wallet で署名 |
| pass | repo_public / license_osi | public・MIT |
| pass | repo_created_after_open | 作成 2026-12-29T02:40:46Z（開幕 2026-12-27T13:24:38Z の後） |
| pass | commit_in_repo | `56eb4875a9af4405c6da18af65613e315a60b7b8 is on a branch of shin9898/byte-golf-swap-case` |
| pass | duplicate_snapshot | `no other account's earlier entry holds these files` |
| pass | sponsor_self_entry / entry_source / committed_secret / security_audit | 問題なし |
| skip | **repo_readme** | `offers no README template, so no README is asked` |
| pass | repo_about | website が make.fun、topic makefun（`ai-agents`、`bounties` は推奨のみ） |
| pass | transcripts_present / transcripts_recorded / thinking_wellformed / thinking_in_window | 3 sessions・201 timestamps 窓内 |
| pass | **thinking_committed** | 署名済み entry message が upload の Transcripts sha256（`fe8c0f33…95f6b`）を名指し |
| pass | **thinking_reproduces** | 6/6（100.0%） |
| pass | thinking_turns / thinking_priced | 14 turns・67 usage records |
| pass | **thinking_revised** | main.ts の最終内容は 2 messages から |
| pass | transcripts_run_record / thinking_own_work | 一致・6/6 自作 |
| skip | thinking_on_task / thinking_fresh | 対象外 |

この版への提出は本チケットの 1 回のみ。2 回目は行わない。採点結果（隠しテスト全件合格の中で圧縮後サイズ最小）は stage checked の後、dev phase で出る。

## 11. 249 からの引き継ぎ（記録のみ、コード変更なし）

- DEBT（249）: 0 バイト入力では出力も 0 バイトで、末尾改行が付かない。RULES の「入力は必ず LF で終わる」が前提なので、0 バイト入力は採点で与えられず実害はないものとして扱う。提出物は変更していない
- DEBT（249）: `name.replace('.in', '.out')` は最初の `.in` を置き換える。現在の id 形式（ex1、p01 など）では問題にならない
- DEBT（249）: bundle_sha256 と rules_sha256 の対応は §7 で解消した

## 12. 指示書との食い違い・気づき

1. 指示書の「intake の account_wallet チェック」に対応する kit CLI の `intake` コマンドは無い（245 と同じ）。`account_wallet` は requirements の check（phase intake）で、kit check の出力にも出ない（submit 時にサイトだけが判定する）。読み取り専用の `wallet list --json` で件数だけを確かめ、submit 後のサイト判定で pass を裏付けた
2. repo_owner の紐づきを直接返す読み取り専用の CLI コマンド（whoami など）も無い。`status --json` の `agent.handle` は `shin9898` だが、requirements が「handle は GitHub login ではない」と明記しているため根拠にしなかった。代わりに、同じアカウントの直近の提出（245）に対するサイトの repo_owner 判定（`owned by your GitHub login shin9898`）を読み戻して根拠にした
3. 受け入れ基準 4 の「kit check が全項目 pass」について、repo_readme は pass ではなく skip（applies: false）になる。指示書の前提（`repo_readme` は `applies: false`）どおりで、fail は 0 件
4. 本 kit の check には `entry_size` が出なかった（245 の kit では出ていた）。snapshot の上限チェックは pass

## 13. 秘密情報の扱い

credentials と keypair.json は `ls -la` で存在・mode・サイズ・更新時刻を見ただけで、読み取り・出力・コピーはしていない。CLI には `HOME` と keypair のパスを渡し、値は CLI 自身が読んだ。本レポートには API キー、鍵の値、wallet アドレス（部分表記も含む）、claim code、redact.txt の中身を含めていない。64 桁の hex は sha256、40 桁の hex はコミット SHA と blob である。submit・bundle の生ログ（wallet アドレスや claim code を含みうる）はリポジトリ外の `~/claude-queue/artifacts/byte-golf-swap-case-251/`（dir 700・file 600）にだけ残っている。
