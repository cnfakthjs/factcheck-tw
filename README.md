# 爭議查核 factcheck-tw

把台灣的公共爭議攤開來：每個說法都附上判定結果，以及可以點進去核對的來源。

- **前台**：讀者瀏覽議題 → 爭議點 → 證據與來源 → 更正紀錄
- **後台**（`/admin`）：編輯登入後用表單新增、修改內容，不用碰程式碼
- 技術：Next.js 16 + Payload CMS 3 + PostgreSQL + TypeScript

---

## 一、第一次在自己電腦上跑起來

需要先安裝：[Node.js 22 以上](https://nodejs.org/)、[Docker Desktop](https://www.docker.com/products/docker-desktop/)。

```bash
# 1. 安裝套件
npm install

# 2. 建立環境變數檔，然後打開 .env 改密碼和 PAYLOAD_SECRET
cp .env.example .env

# 3. 用 Docker 啟動資料庫（第一次會下載映像檔，要等一下）
docker compose up -d

# 4. 灌入示範內容（核電 8 則、預算刪凍 9 則爭議點）和第一個管理員帳號
npm run seed

# 5. 啟動開發伺服器
npm run dev
```

打開 <http://localhost:3000> 看前台，<http://localhost:3000/admin> 用 `.env` 裡的 `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` 登入後台。

> 如果你的路徑有空白（例如 `My Projects/`），Next.js 有時會出錯，建議放在沒有空白的資料夾。

---

## 二、推到 GitHub

這個資料夾已經是一個 Git repo，有初始 commit。在 GitHub 建一個**空的** repo（不要勾選建立 README），然後：

```bash
git remote add origin https://github.com/你的帳號/factcheck-tw.git
git push -u origin main
```

`.env`（裡面有密碼）已經寫在 `.gitignore`，不會被推上去。

---

## 三、這個專案怎麼運作

### 資料夾地圖

```
src/
├── payload.config.ts      ← 總設定：有哪些資料表、用什麼資料庫、後台語言
├── collections/           ← 資料表的定義（= 資料庫結構 + 後台表單）
│   ├── Topics.ts          議題，例如「核電」
│   ├── Claims.ts          爭議點（最核心），包含更正紀錄的自動規則
│   ├── Evidence.ts        證據：某個來源對某個爭議點說了什麼
│   ├── Sources.ts         來源：報導、判決、政府報告…
│   ├── Corrections.ts     更正紀錄：只能由系統自動寫入
│   └── Users.ts           編輯帳號
├── access/index.ts        ← 權限規則：誰能讀、誰能改
├── lib/
│   ├── labels.ts          ← 所有選項的中文名稱（查證結果、政黨…）
│   └── data.ts            ← 前台拿資料的函式
├── components/ui.tsx      ← 前台小元件（徽章、段落…）
├── app/(frontend)/        ← 前台頁面
│   ├── page.tsx           首頁 /
│   ├── topics/[slug]/     議題頁 /topics/nuclear-power
│   ├── claims/[slug]/     爭議點頁 /claims/xxx
│   └── method/            查核方法頁 /method
├── app/(payload)/         ← Payload 自動產生的後台和 API，通常不用動
└── seed/                  ← 示範內容和灌資料的腳本
```

### 資料之間的關係

```
議題 Topic ──< 爭議點 Claim ──< 證據 Evidence >── 來源 Source
                    │
                    └──< 更正紀錄 Correction
```

`──<` 代表「一對多」：一個議題有很多爭議點，一個爭議點有很多證據。
證據是一座「橋」：一頭連爭議點、一頭連來源。同一份來源（例如中選會開票結果）可以被很多爭議點引用，只要建一次。

### 三個值得理解的設計

**1. Payload 會根據 collections 自動產生三樣東西**
你在 `collections/Claims.ts` 寫下欄位，Payload 就會：建立資料庫表格、產生後台表單、產生 API（`/api/claims`）。想加一個欄位，只要在 `fields` 裡加一段，重新啟動就好。

**2. 草稿和權限（`access/index.ts`）**
每篇議題、爭議點都有「發布狀態」。沒登入的讀者只看得到「已發布」的內容。
⚠️ 重要：伺服器端的 Local API 預設會略過權限檢查，所以 `lib/data.ts` 每個查詢都明確加上 `status = published` 和 `overrideAccess: false`，雙重保險。

**3. 更正紀錄不能被偷偷改（`collections/Claims.ts` 裡的 hooks）**
- `requireChangeNote`（存檔前）：已發布的爭議點改了查證結果，卻沒寫「修改原因」→ 擋下來
- `logCorrection`（存檔後）：自動在「更正紀錄」新增一筆，然後清空修改原因
- 更正紀錄這個表，任何人都不能從後台新增或修改，只有管理員能刪除誤建的紀錄

---

## 四、日常會用到的指令

| 指令 | 做什麼 |
| --- | --- |
| `npm run dev` | 開發模式啟動，改程式會自動重新整理 |
| `npm run seed` | 灌示範資料（可重複執行，已存在的會跳過） |
| `npm run generate:types` | 改了 collections 之後執行，更新 TypeScript 型別 |
| `npm run typecheck` | 檢查型別錯誤 |
| `npm run test:int` | 測試更正紀錄、草稿權限等規則（需要資料庫在跑） |
| `npm run test:e2e` | 開瀏覽器自動點網站測試（需要先 seed） |
| `npm run build` | 建置正式版 |

---

## 五、新增一個議題的流程（不用寫程式）

> 也可以寫成程式資料：在 `src/seed/` 新增一個檔案（參考 `budget.ts`），再加進 `src/seed/index.ts` 的 `TOPICS` 清單，執行 `npm run seed` 就會只新增還不存在的內容。
>
> 目前的議題檔：`nuclear.ts`（核電）、`budget.ts`（預算刪凍，一般預算）、`defense.ts`（國防預算與採購）、`judiciary.ts`（司法與羈押）、`migrants.ts`（移工與移民）。
>
> `npm run seed` 重複執行時有兩個例外：議題的標題、摘要、背景說明以檔案為準，會被更新（所以要改議題說明，請改檔案，不要只在後台改）；爭議點如果在檔案裡換了議題，會被改掛到新議題。爭議點的內容和證據不會被覆蓋，要修改請在後台改，才會留下更正紀錄。
>
> 已發布的爭議點有新進展時（例如立法院審完），寫在 `src/seed/updates.ts`：每筆更新會被套用一次，並以「修改原因」留下公開的更新紀錄。`npm run seed` 最後會自動套用，重複執行也只會跳過。

1. 後台 →「來源」：先把要引用的報導、判決、政府資料建好
2. 後台 →「議題」：建立議題，狀態先選「草稿」
3. 後台 →「爭議點」：一句話寫出說法、選誰提出的、判定結果、結論摘要
4. 後台 →「證據」：每筆證據選一個爭議點和一個來源，標示支持／反駁／脈絡，用自己的話寫摘要
5. 找另一位不同立場的編輯審稿，沒問題再把狀態改成「已發布」

---

### 證據欄位怎麼用

| 欄位 | 用途 |
| --- | --- |
| 摘要 | 必填，用自己的話寫這份來源說了什麼 |
| 關鍵原文 | 選填，措辭很重要時才引用。中文最多 60 字、外文最多 25 個字（系統會自動檢查） |
| 原文語言＋中文翻譯 | 外文引文要附上翻譯，讀者可以對照原文檢查我們翻得對不對 |
| 我們的解讀 | 說明這段資料怎麼讀：圖表單位、數字怎麼算、法條是什麼意思 |
| 截圖＋出處與授權 | 只上傳授權允許轉載的圖片（見下方） |
| 在來源中的位置 | 第幾頁、第幾條、哪一節，方便讀者自己核對 |

**系統怎麼把關截圖**：每個「來源」都有「可否截圖」欄位（可以／需要確認／不可以），預設是「需要確認」。只有連到「可以截圖」來源的證據才能上傳截圖，其他情況存檔時會被擋下來。

**截圖的著作權原則**：可以放的有 CC BY 授權的資料（例如 Our World in Data 的圖表，註明出處即可）、政府開放資料（依政府資料開放授權條款可利用，注意註明出處）、法規條文和判決書（著作權法第 9 條規定不得為著作權標的）。一般新聞網站或付費期刊的截圖可能侵權，請改用文字摘要加連結。

**引用法條的小技巧**：寫明條號（例如「公民投票法第 30 條第 1 項第 3 款」），在「我們的解讀」用白話說明條文意思；如果引用大法官解釋，注意解釋當時的條號可能和現行法不同（例如釋字 645 的第 16 條就是現在的第 15 條）。

---

## 六、之後要上線時

目前資料庫結構是在開發模式下自動同步（Payload 的 push 模式）。正式上線前：

1. 執行 `npm run payload migrate:create` 產生資料庫遷移檔，並 commit
2. 正式環境用 `npm run payload migrate` 套用
3. 可以考慮 Vercel（網站）+ Neon 或 Supabase（PostgreSQL），兩者都有免費方案
4. 記得在正式環境設定一組新的 `PAYLOAD_SECRET`

## 授權與內容

程式碼：MIT。示範內容中的證據摘要為自行撰寫，原文引用皆在 60 字以內，並附原始連結。
