/**
 * 已發布爭議點的「後續更新」。
 *
 * 為什麼需要這個檔案？
 *   seed 只會「建立」還不存在的爭議點，不會覆蓋已經存在的（以免蓋掉在後台做的修改）。
 *   所以爭議點發布之後，如果有新的事實（例如立法院審完了），就寫在這裡，
 *   由 applyUpdates() 用 Payload API 去改，並自動填「修改原因」，網站就會留下更新紀錄。
 *
 * 怎麼用？
 *   1. 在 UPDATES 最後面加一筆（id 用「日期-slug」，寫了就不要改）。
 *   2. 執行 npm run seed（seed 最後會自動套用）。
 *   重複執行沒關係：內容已經一樣的欄位會跳過，已經加過的證據也不會重複加。
 *
 * 注意：seed 檔（defense.ts 等）保留爭議點「第一次發布」的版本，
 *      新內容只寫在這裡，這樣新裝的資料庫也會有完整的更新紀錄。
 */
import type { Payload } from 'payload'
import { defenseClaims } from './defense'
import type { SeedClaim, SeedSource } from './nuclear'

type Evidence = SeedClaim['evidence'][number]

export type ClaimUpdate = {
  id: string
  slug: string
  date: string // 這次更新根據的資料日期，也當作新來源的查閱日期
  changeNote: string // 會公開在「更正與更新紀錄」
  set?: Partial<Pick<SeedClaim, 'verdict' | 'verdictSummary' | 'context'>>
  newSources?: Record<string, SeedSource>
  addEvidence?: Evidence[] // source 可以是 newSources 的 key，或是已存在來源的網址
}

const DEFENSE_116_SUMMARY =
  '「500 多億」是國民黨立委馬文君一個人的「提案」金額，其中約 459 億是凍結、約 50 億是刪除。委員會 12 月 3 日完成第一輪初審：公開預算部分實際凍結約 214.5 億元、刪除約 7,641 萬元，另有 59 案保留，約兩週後第二輪審查。最後結果要等第二輪和三讀。'

const DEFENSE_116_CONTEXT = `這個說法把三件不同的事混在一起了：

第一，「提案」和「通過」不一樣。立委可以提出任何刪凍案，但要經過委員會討論、表決，很多會在協商後被撤回、改成凍結或保留。

第二，「凍結」和「刪除」不一樣。凍結的錢還在，只是要先滿足解凍條件（例如向立法院報告）才能用；刪除才是真的沒了（見爭議點「凍結就等於刪除」）。

第三，審查還沒結束。第一輪初審在 2026 年 12 月 2、3 日完成，公開預算部分的結果是：
1. 凍結約 214.5 億元（至少 140 案），金額最大的是軍事裝備設施養護費通案凍結一成、約 53 億元。
2. 刪除（減列）約 7,641 萬元，大約是國防部主管預算 6,919 億元的 0.01%。
3. 59 案保留，其中 45 案是馬文君提的；保留案合計提案刪除約 26.5 億元、凍結約 14.2 億元，約兩週後第二輪審查。機密預算另外處理。

兩邊對同一組數字的解讀完全相反：民進黨批評國民黨連清泉崗機場跑道整建、空軍老舊掛彈車汰換都要刪凍，會影響國軍建軍備戰；民眾黨主席黃國昌則批評首輪只刪了 0.0068%（以北約標準約 1.1 兆元的國防預算計算），形同照單全收。馬文君則說原始提案數字還沒經過審查，把刪除和凍結混在一起講是帶風向。

不過要公平地說，國民黨的刪凍提案數量確實很多：國防部主管預算共 631 件提案，其中 510 件是國民黨立委提的，首輪凍結金額也有七成以上來自馬文君主提的案子。等第二輪和三讀後，我們會再更新。`

const DIO_SUMMARY =
  '99.8% 是「國防創新小組」這一個單位、約 2.5 億元預算的「提案」刪凍比例，不是整個國防預算，也還沒通過。委員會 12 月 3 日完成第一輪初審時，這幾案仍在保留之列，約兩週後第二輪審查。2.5 億元約占 116 年度國防部主管預算 6,919 億元的 0.04%。'

const DIO_CONTEXT = `「國防創新小組預算被提案刪凍約 99.8%」這句話是對的；把它說成「國防預算被刪了 99.8%」就錯了，錯在兩個地方：

一、範圍：只有國防創新小組（DIO）的幾個案子。DIO 負責把民間的新科技（例如各種無人機）小量買進來測試，再決定要不要大量採購。

二、進度：只是提案，還沒有決定。委員會在 12 月 2 日把這幾案「保留」，3 日第一輪初審結束時仍未處理，約兩週後第二輪審查。

99.8% 這個數字，媒體報導中以大紀元的標題「馬文君提案刪凍 DIO 99.8% 預算」最明確；報導內容講的也是「提案」。

數字有兩個版本：一說 5 案、編列約 2.49 億元，提案刪除約 2.445 億元、凍結 400 萬元，只留 50 萬元；另一說 6 案、約 2.56 億元，提案刪除約 2.515 億元、凍結 400 萬元。兩種算法的刪凍比例都約 99.8%（只算刪除約 98%）。另有報導指出，馬文君在會中同意「手持式化學戰劑偵檢器」先買一具，刪除金額由 1,000 萬元降為 600 萬元；如果這個調整算進去，比例會略低一些。

雙方的理由：
1. 馬文君：她表示不反對國防創新，但這些案子的規格、數量、必要性交代不清。例如地面無人運輸載具依法不能在一般道路行駛、遙控距離只有 300 公尺；多軸旋翼遊蕩彈藥一次買 20 架、每架超過 432 萬元，效果還沒驗證；無人機訊號偵測與攻擊系統可能和各軍種既有的反無人機建案重複。她的說法是「國防創新不是預算提款機」。
2. 民進黨立委王定宇：DIO 本質就是科研、創新，本來就有實驗性質，批評動輒全刪全凍。

比較公允的看法是，國防部有責任說明這些測試採購的必要性和成果，提案刪除的一方也應說明刪除後要怎麼驗證新技術。第二輪結果出來後，我們會更新。`

// 從 seed 檔取出某則爭議點「第一次發布」的內容，只替換其中一段（避免整段複製貼上）
function replaceInOriginal(
  slug: string,
  field: 'context' | 'verdictSummary',
  from: string,
  to: string,
) {
  const original = defenseClaims.find((c) => c.slug === slug)?.[field]
  if (!original || !original.includes(from)) {
    throw new Error(`updates.ts：在 ${slug} 的 ${field} 找不到要替換的文字`)
  }
  return original.replace(from, to)
}

const APACHE_CONTEXT = replaceInOriginal(
  'apache-simulator-overspent-586x',
  'context',
  '目前還不清楚的關鍵：115 年度這個案子為什麼只有 14.8 萬元？是行政院原本就只編這麼多，還是被立法院刪減的？如果是後者，依主計總處的執行原則，被立法院刪減的「特定業務或計畫項目」也在不得流用的範圍內，國防部「沒違法」的說法就比較站不住腳。我們查到的報導都沒有交代這一點，所以「是否違法」我們判定為尚無定論，等審計部的結果出來再更新。',
  `關鍵問題：115 年度這個案子為什麼只有 14.8 萬元？是國防部自己只編這麼多，還是被立法院刪減的？

2026 年 12 月 5 日，國民黨文傳會主委陳以信表示，14.8 萬元是國防部自行編列，不是立法院大幅刪減的結果（截至查閱日，我們還沒看到國防部或預算書直接證實這一點）。如果屬實：
1. 「被立法院刪減的項目不得流用」這條限制就不適用，國防部「沒有違反預算法」的說法比較站得住腳。
2. 但問題會轉成「國防部為什麼把預算編得這麼不準」。陳以信質疑，一個項目少編 8,000 多萬，同科目其他項目卻有錢可以勻支，不是這邊低編就是那邊浮編，並要求國防部公布經費來源和簽核紀錄。

值得注意的是，馬文君和多數媒體一開始的說法是「立法院僅通過 14.8 萬元」，容易讓人以為是立法院刪出來的；國民黨方面後來的說明澄清了這一點。是否違法，目前仍以「尚無定論」處理，等國防部的書面報告或審計部結果出來再更新。`,
)

export const UPDATES: ClaimUpdate[] = [
  {
    id: '2026-12-04-defense-budget-116-cut-50-billion',
    slug: 'defense-budget-116-cut-50-billion',
    date: '2026-12-04',
    changeNote:
      '補上 12 月 3 日委員會第一輪初審的結果（凍結約 214.5 億元、刪除約 7,641 萬元、59 案保留），以及朝野對這組數字的不同解讀。',
    set: { verdictSummary: DEFENSE_116_SUMMARY, context: DEFENSE_116_CONTEXT },
    newSources: {
      'ltn-2026-first-round-done': {
        title: '國防預算初審 凍結逾 214 億',
        publisher: '自由時報',
        type: 'news',
        screenshotPolicy: 'forbidden',
        url: 'https://news.ltn.com.tw/news/politics/paper/1780934',
        publishedAt: '2026-12-04',
      },
      'cna-2026-ma-response': {
        title: '民進黨批藍委刪凍國防預算 馬文君：難道立院問錢怎麼花都不行嗎',
        publisher: '中央社',
        type: 'news',
        screenshotPolicy: 'forbidden',
        url: 'https://www.cna.com.tw/news/aipl/202612040124.aspx',
        publishedAt: '2026-12-04',
      },
      'voco-2026-huang-0068': {
        title: '台灣國防預算初審馬文君提 266 案！刪凍金額逾新台幣 500 億元',
        publisher: 'VOCO News',
        type: 'news',
        screenshotPolicy: 'forbidden',
        url: 'https://news.vocofm.com/%E6%99%82%E6%94%BF/215470/',
        publishedAt: '2026-12-04',
      },
    },
    addEvidence: [
      {
        source: 'ltn-2026-first-round-done',
        stance: 'refutes',
        summary:
          '委員會 12 月 3 日完成國防部主管預算首輪初審，公開部分兩天共凍結約 214.5 億元、減列約 7,640.6 萬元，另有 59 案保留（45 案為馬文君所提），約兩週後第二輪審查；保留案合計提案減列約 26.5 億元、凍結約 14.2 億元。',
      },
      {
        source: 'cna-2026-ma-response',
        stance: 'context',
        summary:
          '民進黨發言人李坤城批評國民黨連清泉崗機場跑道整建經費也要凍結；馬文君回應，原始提案的減列約 50.2 億元、凍結約 458.6 億元都還沒經過委員會審查，首輪實際減列約 7,640 萬元、凍結約 214.5 億元。',
      },
      {
        source: 'voco-2026-huang-0068',
        stance: 'context',
        summary:
          '行政院長卓榮泰表示，預算若編列不實歡迎審議，但每一條都全刪會讓國防空洞；民眾黨主席黃國昌則批評首輪只刪 0.0068%，形同照單全收。',
      },
    ],
  },
  {
    id: '2026-12-04-defense-budget-cut-99-8-percent',
    slug: 'defense-budget-cut-99-8-percent',
    date: '2026-12-04',
    changeNote:
      '補上第一輪初審結束時的狀態（仍保留、約兩週後第二輪審查）、99.8% 說法的出處，以及雙方對國防創新小組預算的理由。',
    set: { verdictSummary: DIO_SUMMARY, context: DIO_CONTEXT },
    newSources: {
      'epochtimes-2026-dio-998': {
        title: '藍委大砍國軍創新小組預算',
        publisher: '大紀元時報（台灣）',
        type: 'news',
        screenshotPolicy: 'forbidden',
        url: 'https://www.epochtimes.com.tw/n519576/%E8%97%8D%E5%A7%94%E5%A4%A7%E7%A0%8D%E5%9C%8B%E8%BB%8D%E5%89%B5%E6%96%B0%E5%B0%8F%E7%B5%84%E9%A0%90%E7%AE%97.html',
        publishedAt: '2026-12-02',
      },
      'ltn-2026-ma-dio-reasons': {
        title: '刪凍預算挨批阻國防創新 馬文君列 5 大疑點反擊：DIO 不是提款機',
        publisher: '自由時報',
        type: 'news',
        screenshotPolicy: 'forbidden',
        url: 'https://news.ltn.com.tw/news/politics/breakingnews/5662399',
        publishedAt: '2026-12-03',
      },
      'taisounds-2026-dio': {
        title: '國防創新小組預算擬全砍！馬文君質疑說明不清 王義川裁示全數保留',
        publisher: '太報',
        type: 'news',
        screenshotPolicy: 'forbidden',
        url: 'https://www.taisounds.com/news/content/70/313098',
        publishedAt: '2026-12-02',
      },
    },
    addEvidence: [
      {
        source: 'epochtimes-2026-dio-998',
        stance: 'context',
        summary:
          '報導以 6 案、約 2.56 億元計算，馬文君提案刪除約 2.515 億元、凍結 400 萬元，換算約 99.8% 被提案刪除或凍結；召委裁示暫時保留。',
      },
      {
        source: 'ltn-2026-first-round-done',
        stance: 'refutes',
        summary:
          '12 月 3 日首輪初審結束時，共有 59 案保留、約兩週後第二輪審查；公開部分實際減列只有約 7,640.6 萬元。',
      },
      {
        source: 'ltn-2026-ma-dio-reasons',
        stance: 'context',
        summary:
          '馬文君在臉書列出刪凍理由：地面無人運輸載具依法不能在一般道路行駛、遙控距離僅 300 公尺；遊蕩彈藥一次採購 20 架、每架逾 432 萬元，效果未驗證；反無人機系統可能與各軍種既有建案重疊。她表示不反對國防創新，但「國防創新不是預算提款機」。',
      },
      {
        source: 'taisounds-2026-dio',
        stance: 'context',
        summary:
          '報導指出，針對「手持式化學戰劑偵檢器」，馬文君在會中同意先買一具，刪除金額由 1,000 萬元減為 600 萬元；這幾案最後由召委裁示保留。',
      },
    ],
  },
  {
    id: '2026-12-05-apache-simulator-overspent-586x',
    slug: 'apache-simulator-overspent-586x',
    date: '2026-12-05',
    changeNote:
      '補上國民黨文傳會主委陳以信「14.8 萬元是國防部自行編列、非立法院刪減」的說法，並說明這對「是否違法」的判斷有什麼影響（尚待國防部或預算書證實）。',
    set: { context: APACHE_CONTEXT },
    newSources: {
      'newtalk-2026-chen-yixin-apache': {
        title: '阿帕契模擬器預算 14 萬元卻支出 8 千萬 國民黨要求公布簽核記錄',
        publisher: '新頭殼 Newtalk',
        type: 'news',
        screenshotPolicy: 'forbidden',
        url: 'https://newtalk.tw/news/view/2026-12-05/1075545',
        publishedAt: '2026-12-05',
      },
    },
    addEvidence: [
      {
        source: 'newtalk-2026-chen-yixin-apache',
        stance: 'context',
        summary:
          '國民黨文傳會主委陳以信表示，14 萬 8,000 元是國防部自行編列，並非立法院大幅刪減所致；他質疑國防部是不知道要花多少錢，還是明知卻未如實編列，並要求公布經費來源及簽核紀錄、全面清查類似案件。',
      },
    ],
  },
]

/**
 * 套用 UPDATES。可以重複執行：已經一樣的內容會跳過。
 * 證據的 source 可以寫 newSources 的 key，或已存在來源的網址；新來源用網址判斷，沒有才建立。
 */
export async function applyUpdates(payload: Payload, log: (msg: string) => void) {
  log('── 套用後續更新 ──')
  // 所有更新裡出現過的新來源，先集中起來（後面的更新可以引用前面更新的來源 key）
  const sourceDefs: Record<string, { source: SeedSource; date: string }> = {}
  for (const u of UPDATES) {
    for (const [key, source] of Object.entries(u.newSources ?? {})) {
      sourceDefs[key] = { source, date: u.date }
    }
  }

  const sourceIdCache: Record<string, number> = {}
  async function resolveSource(keyOrUrl: string): Promise<number> {
    if (sourceIdCache[keyOrUrl]) return sourceIdCache[keyOrUrl]
    const def = sourceDefs[keyOrUrl]
    const url = def ? def.source.url : keyOrUrl
    const found = await payload.find({
      collection: 'sources',
      where: { url: { equals: url } },
      limit: 1,
    })
    let id = found.docs[0]?.id
    if (!id) {
      if (!def) throw new Error(`找不到來源：${keyOrUrl}`)
      const created = await payload.create({
        collection: 'sources',
        data: { ...def.source, accessedAt: def.date },
      })
      id = created.id
    }
    sourceIdCache[keyOrUrl] = id
    return id
  }

  for (const u of UPDATES) {
    const found = await payload.find({
      collection: 'claims',
      where: { slug: { equals: u.slug } },
      limit: 1,
      depth: 0,
    })
    const claim = found.docs[0]
    if (!claim) {
      log(`找不到爭議點，跳過更新：${u.slug}`)
      continue
    }

    // 1. 證據：同一個爭議點、同一個來源、同樣的摘要，就當作已經加過
    let addedEvidence = 0
    const existing = await payload.find({
      collection: 'evidence',
      where: { claim: { equals: claim.id } },
      limit: 200,
      depth: 0,
    })
    let order = existing.docs.length
    for (const item of u.addEvidence ?? []) {
      const sourceId = await resolveSource(item.source)
      const dup = existing.docs.some(
        (e) =>
          (typeof e.source === 'object' ? e.source?.id : e.source) === sourceId &&
          e.summary === item.summary,
      )
      if (dup) continue
      await payload.create({
        collection: 'evidence',
        data: { ...item, claim: claim.id, source: sourceId, order: order++ },
      })
      addedEvidence++
    }

    // 2. 爭議點欄位：只有內容不同才更新，並填上修改原因（網站會留下紀錄）
    const changes = Object.fromEntries(
      Object.entries(u.set ?? {}).filter(
        ([k, v]) => (claim as unknown as Record<string, unknown>)[k] !== v,
      ),
    )
    if (Object.keys(changes).length > 0) {
      await payload.update({
        collection: 'claims',
        id: claim.id,
        data: { ...changes, changeNote: u.changeNote, reviewedAt: u.date },
      })
    }

    log(
      Object.keys(changes).length || addedEvidence
        ? `套用更新 ${u.id}：改 ${Object.keys(changes).length} 個欄位、加 ${addedEvidence} 筆證據`
        : `更新已套用過，跳過：${u.id}`,
    )
  }
}
