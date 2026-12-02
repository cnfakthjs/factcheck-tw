/**
 * 「預算刪凍」議題的示範內容（第二個議題）。
 *
 * 結構和 nuclear.ts 一樣：sources 是所有來源，claims 是爭議點。
 * 所有來源最後查閱日期：2026/12/03。
 *
 * 注意：116 年度國防預算還在立法院審查中（2026/12 初），
 * 這裡的數字是「委員會第一輪」的結果，三讀後要回來更新。
 */
import type { SeedClaim, SeedSource } from './nuclear'

export const BUDGET_ACCESSED_AT = '2026-12-03'

export const budgetTopic = {
  title: '預算刪凍',
  slug: 'budget-cuts',
  summary:
    '立法院刪了什麼、凍了什麼、為什麼？從 1.25 兆國防特別條例、115 年度總預算延宕，到 116 年度國防預算審查，把數字和法條攤開來看。',
  background: `一、預算是怎麼來的？

中央政府的預算，由行政院編、立法院審。依《預算法》，行政院要在會計年度開始四個月前（也就是每年 8 月底）把總預算案送到立法院；立法院應該在年度開始一個月前（11 月底）審完，總統在 12 月中公布。

立法院審預算有三種常見做法：「減列」是直接刪掉一部分金額；「凍結」是錢先不給用，等行政機關提出報告、立法院同意後才「解凍」；「主決議」則是附帶要求行政機關做某些事，不直接動到金額。立法院只能刪、凍，不能幫行政院加錢，這是憲法第 70 條的規定（見爭議點「立委可以直接加錢」）。

除了每年的「總預算」，還有兩種：「特別預算」是遇到國防緊急、重大災變等情況，在總預算之外另外編的，通常要先通過一部特別條例訂出上限；「追加預算」則是年度中途發現錢不夠，再補提的預算。

二、國防預算怎麼編？

國防部內部編預算大約要花一年：先由國防部訂出未來幾年的「財力指導」（預估能分到多少錢），再依作戰需求「建案」，經行政院審核後編進預算案。新增 10 億元以上的建案要先經行政院同意。

116 年度（2027 年）國防部主管的預算是 6,919 億元，加上特別預算、特種基金，再依北約標準算進退輔會退休給付和海巡署，整體國防預算是 1 兆 1,225 億元，首度破兆。國防部主管的錢大致分三塊：軍事投資（買武器、建案）、作業維持（訓練、維修、油料）、人員維持（薪水）。

對美軍購（FMS）的流程比較特別：美方先表示願意賣，台灣編預算，雙方簽「發價書」（LOA），台灣在期限內付首期款，美國政府才會去跟廠商簽生產合約。首期款沒付，可能被延後或被別國排到前面。

三、最近在吵什麼？

1. 國防特別條例：行政院 2025 年 11 月提出 8 年 1.25 兆元的版本，立法院 2026 年 5 月三讀國民黨、民眾黨提出的 7,800 億元版本，只保留已拿到美方發價書的軍購，排除商購和委製案。
2. 115 年度總預算：2025 年 8 月送進立法院，因民眾黨提出復議等原因，直到 2026 年 4 月才交付委員會審查，8 月 14 日三讀，刪減 480 億元、凍結 348 億元。
3. 116 年度國防預算：2026 年 12 月 2、3 日立法院外交及國防委員會初審，國民黨立委提出大量刪凍案，主要集中在無人機和裝備維修。

「這些刪凍是在監督把關，還是在阻撓國防」屬於價值判斷，我們不給判定；下面查證的是雙方說法中可以被檢驗的數字和法律效果。`,
}

export const budgetSources: Record<string, SeedSource> = {
  // ── 法規與大法官解釋 ──
  'law-budget-act': {
    title: '預算法（全文）',
    publisher: '全國法規資料庫（法務部）',
    type: 'law',
    screenshotPolicy: 'allowed',
    url: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=T0020001',
    note: '本議題引用第 46、51、54、83、84 條。',
  },
  'judicial-391': {
    title: '司法院釋字第 391 號解釋（立法院審預算不得移動增減項目）',
    publisher: '司法院憲法法庭',
    type: 'court',
    screenshotPolicy: 'allowed',
    url: 'https://cons.judicial.gov.tw/download/download.aspx?id=350257',
    publishedAt: '1995-12-08',
  },
  'judicial-264': {
    title: '司法院釋字第 264 號解釋（立法院決議加發年終獎金違憲）',
    publisher: '司法院憲法法庭',
    type: 'court',
    screenshotPolicy: 'allowed',
    url: 'https://cons.judicial.gov.tw/download/download.aspx?id=350130',
    publishedAt: '1990-07-27',
  },

  // ── 政府資料 ──
  'ey-116-budget': {
    title: '116 年度中央政府總預算案（行政院會議資料）',
    publisher: '行政院主計總處',
    type: 'government',
    screenshotPolicy: 'allowed',
    url: 'https://www.ey.gov.tw/File/989B5D4CEEF4C715?A=C',
    publishedAt: '2026-08-20',
  },
  'mnd-freeze-explainer': {
    title: '預算凍結案的提出時機、法源依據與分析（國防部主計季刊）',
    publisher: '國防部主計局',
    type: 'government',
    screenshotPolicy: 'check',
    url: 'https://www.mnd.gov.tw/File/48424',
    note: '國防部同仁撰寫的期刊文章，屬於國防部的觀點。',
  },
  'ly-115091-unpassed-budget': {
    title: '中央政府總預算案未依限完成審議相關問題之探討',
    publisher: '立法院預算中心',
    type: 'government',
    screenshotPolicy: 'check',
    url: 'https://www.ly.gov.tw/Pages/List.aspx?nodeid=56672',
    publishedAt: '2026-07-01',
    note: '立法院預算中心專題研究（115 年 7 月），頁面為摘要目錄。',
  },

  // ── 116 年度預算編列 ──
  'cna-2026-116-budget': {
    title: '116 年總預算歲出歲入雙破 3.9 兆 國防占 GDP 逾 3%',
    publisher: '中央社',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://cna.com.tw/news/aipl/202608200111.aspx',
    publishedAt: '2026-08-20',
  },
  'udn-2026-defense-breakdown': {
    title: '國防預算破 1.1 兆元佔 GDP 3.93% 還要提追加預算納強弓等 10 項軍購',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/6656/9703467',
    publishedAt: '2026-08-20',
  },

  // ── 116 年度國防預算初審（2026/12/2）──
  'ltn-2026-proposals': {
    title: '國防預算今起初審 馬文君提 266 案、擬刪凍逾 500 億',
    publisher: '自由時報',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://news.ltn.com.tw/news/politics/breakingnews/5660580',
    publishedAt: '2026-12-02',
  },
  'ltn-2026-first-round': {
    title: '國防預算初審》馬文君刪凍鎖定無人機、裝備維保 部分涉軍援機密處理',
    publisher: '自由時報',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://news.ltn.com.tw/news/politics/breakingnews/5661033',
    publishedAt: '2026-12-02',
  },
  'yam-2026-navy': {
    title: '國防預算審到海軍 潛艦後續艦凍結 20 億',
    publisher: '蕃薯藤 yam 新聞（報新聞）',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://n.yam.com/Article/20261202157790',
    publishedAt: '2026-12-02',
  },
  'newtalk-2026-dio': {
    title: '國防部創新 5 案預算 2.5 億元 馬文君提案幾乎要全刪',
    publisher: '新頭殼 Newtalk',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://newtalk.tw/news/view/2026-12-02/1074981',
    publishedAt: '2026-12-02',
  },

  // ── 凍結 ──
  'udn-2026-115-result': {
    title: '今年總預算遭刪 480 億元、凍結 348 億元 卓榮泰盼立院儘速解凍',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/6656/9703323',
    publishedAt: '2026-08-20',
  },
  'mirror-2024-unfreeze': {
    title: '預算解凍條件分析（READr）',
    publisher: '鏡週刊 READr',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.mirrormedia.mg/story/20240521READr001',
    publishedAt: '2024-05-21',
  },

  // ── 國防特別條例 ──
  'newslens-2026-special-act': {
    title: '7800 億國防特別條例三讀：條文與三方版本差異整理',
    publisher: '關鍵評論網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.thenewslens.com/article/267506',
    publishedAt: '2026-05-09',
  },
  'pts-2026-special-act': {
    title: '國防特別條例三讀拍板 藍白聯手通過 7800 億上限版本',
    publisher: '公視新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://news.pts.org.tw/article/807444',
    publishedAt: '2026-05-08',
  },
  'rti-2026-fanyun': {
    title: '藍白版軍購特別預算腰斬 綠委揭台灣國防痛失四關鍵項目',
    publisher: '中央廣播電臺',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.rti.org.tw/news?uid=3&pid=207376',
    publishedAt: '2026-05-08',
    note: '內容主要為民進黨立委范雲的說法，屬於一方立場。',
  },
  'wj-2026-supplementary': {
    title: '台灣史上最高 政院提 6000 億追加預算 遭刪國防預算變身復活',
    publisher: '世界日報',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.worldjournal.com/wj/story/121218/9734028',
  },
  'wantrich-2026-drones': {
    title: '115 年度總預算三讀：無人載具預算放行、三項公投案通過',
    publisher: '中時新聞網（旺得富）',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://wantrich.chinatimes.com/news/20260815900061-420501',
    publishedAt: '2026-08-15',
  },
  'pts-2026-drones-kmt': {
    title: '國防特別條例刪無人機預算 藍委：國產機種抗干擾能力弱',
    publisher: '公視新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://news.pts.org.tw/article/808092',
  },
  'udn-2026-drones-annual': {
    title: '無人機採購 藍白堅持回歸年度預算',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/6656/9586693',
    note: '內容包含國民黨立委馬文君的說法。',
  },

  // ── 軍購延宕 ──
  'udn-mnd-delays': {
    title: '國軍 5 大採購案延宕 藍委：如何補強戰力',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/10930/9113103',
    note: '報導引述國防部送立法院的書面報告。',
  },
  'pts-2026-radar': {
    title: '川習會後第 2 批軍購可能生變？顧立雄：未接獲美方改變通知',
    publisher: '公視新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://news.pts.org.tw/article/809957',
  },
  'nownews-2026-stinger': {
    title: '馬文君、顧立雄激辯軍購延宕',
    publisher: 'NOWnews',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.nownews.com/news/6837878',
  },
  'udn-2026-loa-budget': {
    title: '軍購案先編預算再簽發價書 顧立雄：歷來如此',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/10930/9512648',
  },
  'cna-2026-himars': {
    title: '國防部：海馬士軍購首期款 5/31 到期 未給付將遭撤案',
    publisher: '中央社',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.cna.com.tw/news/aipl/202605060144.aspx',
    publishedAt: '2026-05-06',
  },

  // ── 115 年度總預算延宕 ──
  'newslens-2026-351-days': {
    title: '115 年度總預算歷經 351 日三讀：刪減率 1.69% 與時程爭議',
    publisher: '關鍵評論網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.thenewslens.com/article/269682',
    publishedAt: '2026-08-15',
  },
  'money-2026-tpp-reconsider': {
    title: '綠提處理復議案解總預算未果 藍擬放行 TPASS 等新預算',
    publisher: '經濟日報',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://money.udn.com/money/story/5613/9254966',
  },
  'money-2026-2992': {
    title: '主計總處：總預算未過 2992 億元無法動支',
    publisher: '經濟日報',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://money.udn.com/money/story/5613/9252330',
  },
  'udn-2026-mnd-780': {
    title: '國防部：總預算未過影響 780 億 海馬士恐延遲交貨',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/10930/9418766',
  },
  'udn-2026-reserve-fund': {
    title: '軍購海馬士首期款獲美展延 顧立雄：估 5 月下旬議約',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/7238/9411158',
  },

  // ── 違約金 ──
  'taiwannews-2026-rdx': {
    title: 'RDX 炸藥採購案解約 國防部沒收保證金並裁罰違約金合計 8398 萬',
    publisher: '台灣英文新聞（中文版）',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.taiwannews.com.tw/zh/news/6405656',
  },
  'udn-2026-rdx-ma': {
    title: '「中國施壓」說法挨轟沒證據 馬文君槓國防部：匿名放話救不了標案',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/10930/9646286',
    note: '內容主要為國民黨立委馬文君的說法，屬於一方立場。',
  },

  // ── 立法院能不能加預算 ──
  'line-2026-art70-opinion': {
    title: '評論：以法律案包裝預算案，是否架空憲法第 70 條？',
    publisher: 'LINE TODAY（評論文章）',
    type: 'other',
    screenshotPolicy: 'forbidden',
    url: 'https://today.line.me/tw/v3/article/KwDEpBR',
    note: '評論文章，立場批評立法院多數黨，屬於一方觀點。',
  },
}

export const budgetClaims: SeedClaim[] = [
  {
    slug: 'defense-budget-116-cut-50-billion',
    statement: '藍白把明年度（116 年度）的國防預算砍了 500 多億。',
    raisedBy: ['online'],
    raisedByNote: '網路常見說法：把新聞標題的「擬刪凍逾 500 億」讀成「已經砍掉 500 億」',
    verdict: 'false',
    verdictSummary:
      '「500 多億」是國民黨立委馬文君一個人的「提案」金額，而且其中約 459 億是凍結、只有約 50 億是刪除。提案不等於通過：委員會第一輪處理完陸軍和海軍時，大部分案子是凍結或保留，刪除只有 2 案。最後刪凍多少，要等委員會審完和三讀才知道。',
    context: `這個說法把三件不同的事混在一起了：

第一，「提案」和「通過」不一樣。立委可以提出任何刪凍案，但要經過委員會討論、表決，很多會在協商後被撤回、改成凍結或保留。

第二，「凍結」和「刪除」不一樣。凍結的錢還在，只是要先滿足解凍條件（例如向立法院報告）才能用；刪除才是真的沒了（見爭議點「凍結就等於刪除」）。

第三，審查還沒結束。2026 年 12 月 2 日第一天處理完陸軍和海軍，3 日繼續，另外還有機密預算要開機密會議處理。

不過要公平地說，國民黨的刪凍提案數量確實很多：國防部主管預算共 631 件提案，其中 510 件是國民黨立委提的，針對無人機、反無人機系統和無人載具的提案就有 23 案。提案集中在無人機相關項目也是事實。等三讀後，我們會更新實際刪凍的金額。`,
    evidence: [
      {
        source: 'ltn-2026-proposals',
        stance: 'context',
        summary:
          '依國防部預算提案彙整表，國防部主管預算共 631 件提案，國民黨立委提出 510 案；馬文君一人提 266 案，提案減列約 50.2 億元、凍結約 458.6 億元。',
      },
      {
        source: 'ltn-2026-first-round',
        stance: 'refutes',
        summary:
          '12 月 2 日完成陸軍、海軍第一輪處理後，合計 79 案凍結、2 案減列、45 案暫時保留；部分涉及對美軍援的維保案移到機密會議處理。',
      },
      {
        source: 'ltn-2026-first-round',
        stance: 'context',
        summary:
          '馬文君針對無人機、反無人機系統及無人載具提出 23 案，擬減列約 20.6 億元、凍結約 142.5 億元；當天處理結果為 12 案凍結、10 案保留、1 案照列。',
      },
      {
        source: 'yam-2026-navy',
        stance: 'context',
        summary:
          '海軍部分：潛艦國造後續艦凍結 20 億元、魚叉飛彈海岸防衛系統凍結 10 億元、輕型巡防艦原型艦凍結 3 億元；委員會隔天繼續審查。',
      },
    ],
  },
  {
    slug: 'freeze-equals-cut',
    statement: '預算被「凍結」，就等於被刪掉了。',
    raisedBy: ['online'],
    raisedByNote: '網路常見說法，朝野都有人這樣用',
    verdict: 'partly-true',
    verdictSummary:
      '法律上不一樣：凍結的錢還在預算裡，滿足解凍條件後就能用。但實務上，如果解凍條件很難達成，或年底前來不及排進議程，錢就會實際上花不出去，主計總處也用過「形同實質刪減」來形容。所以「凍結 = 刪除」太簡化，「凍結沒影響」也不對。',
    context: `立法院審預算時，除了刪減金額，也可以用「凍結」：錢照列，但行政機關要先提出書面報告或專案報告，經立法院同意後才能動用。解凍條件可能很簡單（交一份書面報告），也可能很難（執行到一定比例、還要院會同意）。

影響大小取決於兩件事：凍結的金額，以及解凍條件。以 2024 年為例，大部分凍結案只要交書面報告就能解凍，但這些案子的金額只占全部凍結金額的一成多；金額最大的那一類，需要執行到一定比例、再經院會同意。例如當年國防部業務費 761 億元，解凍條件就是要先執行 30%，再經院會同意。

時間也是關鍵。115 年度總預算在 8 月中才三讀，主計總處提醒，年度只剩不到 4 個月，部分需要專案報告的凍結經費，如果排不進委員會議程，就會實際上無法動用。

所以比較準確的說法是：凍結是一種「附條件的放行」，條件越難、時間越晚，越接近刪除的效果。`,
    evidence: [
      {
        source: 'mnd-freeze-explainer',
        stance: 'refutes',
        summary:
          '立法院對歲出預算除了照列，常見的決議有三種：減列、凍結、主決議。凍結案在審議時要另外討論解凍條件和報告方式，因此最花時間；預算公布後，各單位要依決議撰寫書面或專案報告送立法院才能解凍。',
      },
      {
        source: 'mirror-2024-unfreeze',
        stance: 'context',
        summary:
          '依 2024 年度總預算審查報告試算，只需交書面報告就能解凍的項目最多，但金額只占全部凍結金額約 12%；需要執行一定比例並經院會同意的約占 39%，例如國防部業務費 761 億元需執行 30% 後才能申請解凍。',
      },
      {
        source: 'udn-2026-115-result',
        stance: 'supports',
        summary:
          '115 年度總預算刪減 480 億元、凍結 348 億元。主計總處提醒年度只剩不到 4 個月，部分凍結經費要專案報告才能解凍，若未能及時排定，恐無法動支，形同實質刪減。',
      },
    ],
  },
  {
    slug: 'special-act-cut-4700-billion',
    statement: '藍白把國防特別條例從 1.25 兆砍到 7,800 億，砍掉的 4,700 億讓無人機等項目都沒了。',
    raisedBy: ['dpp', 'government'],
    raisedByNote: '民進黨立委范雲、行政院，2026 年 5 月三讀後',
    verdict: 'partly-true',
    verdictSummary:
      '特別條例的上限確實從 1.25 兆降到 7,800 億，差了 4,700 億，商購和委製案（包括大量無人機）被排除在特別條例之外，這部分正確。但「都沒了」說得太滿：行政院後來把其中約 1,407 億元放進追加預算、另提 2,100 億元的無人載具特別條例（尚未通過），115 年度總預算也通過了分年共 634 億元的無人載具相關預算（以經濟部主導的產業計畫為主，不是國軍的大量採購）。',
    context: `這件事的核心爭議不是「要不要買」，而是「用什麼方式編」。

行政院的版本是 8 年 1.25 兆元的特別條例，把對美軍購、商購、委製（委託國內廠商製造，例如大量無人機）都放在一起。國民黨和民眾黨的版本只保留已經拿到美方發價書的軍購，上限 7,800 億元，並主張無人機等項目應該回到「年度預算」，讓立法院每年審查。

雙方的理由：

在野黨認為，特別條例一次授權 8 年，立法院逐年監督的空間變小；國產無人機的抗干擾能力仍待驗證，應該逐步發展；而且經濟部已經有另一個無人載具產業計畫，有重複編列的疑慮。

行政院和國防部認為，8 年的特別條例才能完整規劃，也比較不會排擠年度預算裡的其他支出；把無人機從特別條例拿掉，會影響國內廠商預先準備產線，以及台灣在國際無人機供應鏈中的角色。

所以「被砍掉 4,700 億」是事實；但這些項目後來有一部分改用其他預算方式重新提出，最終能不能通過，還要看立法院怎麼審追加預算和無人載具條例。`,
    evidence: [
      {
        source: 'newslens-2026-special-act',
        stance: 'supports',
        summary:
          '三讀版本上限 7,800 億元，只限採購已獲美方發價書的項目，排除委製、商購等 12 案、共約 3,500 億元預算，等於把行政院 1.25 兆版本打約 62 折。',
      },
      {
        source: 'pts-2026-special-act',
        stance: 'supports',
        summary:
          '國防部回應，三讀版本完全排除商購及委製案項，將影響國防建軍規劃的完整性、造成戰力缺口。',
      },
      {
        source: 'rti-2026-fanyun',
        stance: 'supports',
        summary:
          '范雲認為被砍掉的 4,700 億元讓台灣失去四大項目：台美共同研發、無人載具及反制系統、AI 輔助與戰術網路、國防自主的軍備產能擴建。',
      },
      {
        source: 'wj-2026-supplementary',
        stance: 'refutes',
        summary:
          '行政院隨後提出追加預算，把中層反戰術彈道飛彈系統、濱海監偵型無人機、急缺彈藥補充等原本被排除的項目，共約 1,407 億元重新納入。國民黨立委質疑這是把被刪的預算又加回來。',
      },
      {
        source: 'udn-2026-defense-breakdown',
        stance: 'context',
        summary:
          '國防部主計局說明，原本 23 案中有 10 案納入三讀的特別條例、3 案納入另提的無人載具特別條例，其餘包括國產強弓飛彈等 10 案改列追加預算。',
      },
      {
        source: 'wantrich-2026-drones',
        stance: 'refutes',
        summary:
          '115 年度總預算三讀時，國民黨團放行原本要全砍的 442 億元無人載具預算，連同各部會的 192 億元無人機採購預算，分年共編列 634 億元。',
      },
      {
        source: 'pts-2026-drones-kmt',
        stance: 'context',
        summary: '國民黨立委馬文君認為國產無人機抗干擾能力弱，應該放在年度預算中逐步發展。',
      },
      {
        source: 'udn-2026-drones-annual',
        stance: 'context',
        summary:
          '國民黨和民眾黨主張無人載具應回歸年度預算、接受立法院逐年審查；馬文君並指出經濟部已有 442 億元的無人載具產業計畫，國營事業也有重複編列的疑慮。',
      },
    ],
  },
  {
    slug: 'arms-purchases-delayed',
    statement: '國防部的軍購一直延宕，編了預算也拿不到武器。',
    raisedBy: ['kmt'],
    raisedByNote: '國民黨立委質詢時的常見論點',
    verdict: 'partly-true',
    verdictSummary:
      '確實有重大軍購延宕，例如 F-16 Block 70 戰機延後交機、部分雷達和刺針飛彈遲遲沒有進展。但依國防部的書面報告，對美軍購多數進度正常，也有提前或準時交貨的案子。「一直延宕、拿不到」把部分案例說成了全部。',
    context: `軍購延宕是真實存在的問題，而且有些金額很大。F-16 Block 70 戰機案總額約 2,472 億元，因為美國生產線搬遷、供應鏈中斷而延後。另外，已簽發價書的雷達案，美方遲遲沒有和製造商簽約。

但同一份報告也顯示，多數軍購案進度正常，海馬士多管火箭還超前。國防部長也舉 M1A2T 戰車為例，說明有些案子已經交貨。

延宕的原因很多不在台灣這一方：美國軍工產能吃緊、要排隊。這也是為什麼雙方對「預算要不要先編」有不同看法：國民黨主張拿到發價書再編，避免編了錢卻沒東西；國防部則認為依計畫預算制度，美方表達供售意願後就該編預算，等發價書下來時間會太趕。這部分屬於政策選擇，我們不給判定。`,
    evidence: [
      {
        source: 'udn-mnd-delays',
        stance: 'context',
        summary:
          '國防部書面報告指出，對美軍購 25 個專案中 21 項進度正常，海馬士多管火箭超前；延宕 3 案，包括總額約 2,472 億元的 F-16 Block 70 戰機，原因是生產線搬遷重啟和供應鏈中斷。',
      },
      {
        source: 'pts-2026-radar',
        stance: 'supports',
        summary:
          '在野立委質疑多項已簽約軍購進度延宕，例如前年已簽發價書的空軍 TPS-77、TPS-78 雷達，美國至今未與製造商簽約；國防部回應尚未議約、也還沒付錢。',
      },
      {
        source: 'nownews-2026-stinger',
        stance: 'supports',
        summary: '馬文君質詢指出，刺針飛彈已連續編了兩年預算，但發價書一直沒有來。',
      },
      {
        source: 'nownews-2026-stinger',
        stance: 'refutes',
        summary:
          '國防部長顧立雄回應，特別條例中的案子有延宕的，也有提前或準時交貨的，並舉 M1A2T 戰車已交貨為例。',
      },
      {
        source: 'udn-2026-loa-budget',
        stance: 'context',
        summary:
          '國防部長表示，依計畫預算制度，美方表達供售意願後就應該編列預算；若等發價書出來才編預算，與制度不合，而且這是歷來的做法。',
      },
    ],
  },
  {
    slug: 'budget-115-delayed-351-days',
    statement: '115 年度總預算在立法院卡了 351 天，是史上最晚通過的總預算。',
    raisedBy: ['dpp', 'government'],
    raisedByNote: '總統、行政院，2026 年 8 月三讀後',
    verdict: 'true',
    verdictSummary:
      '從 2025 年 8 月 29 日送進立法院，到 2026 年 8 月 14 日三讀，確實是 351 天，也是有紀錄以來最晚三讀的總預算。國民黨強調「實質審查只有 115 天」，這個數字也正確，只是起算點不同：前面的 235 天，總預算一直沒有交付委員會審查。',
    context: `這是另一個「兩邊數字都對，只是在回答不同問題」的例子（和核三公投的 74% 與 21.7% 一樣）。

351 天：從行政院送進立法院算起，到三讀為止。依《預算法》，總預算應該在會計年度開始一個月前就審完，所以 115 年度總預算等於整整晚了 8 個多月。

115 天：從 2026 年 4 月 21 日「付委」（交付委員會開始審）算起。國民黨指出，過去 97 到 114 年度，總預算從送案到三讀大約 104 到 152 天，所以 115 天的審查期本身不算異常。

那前面的 235 天發生了什麼事？總預算在一讀後被擋著，沒有交付委員會。原因是民眾黨團在 2025 年 10 月提出「復議」，理由是行政院沒有依法編列提高軍人待遇、警消退休金的預算；之後在野黨多次在程序委員會擋下。所以 351 天裡，大部分時間花在「要不要開始審」，而不是審查本身。

「這 235 天該怪誰」屬於政治判斷：在野黨認為是行政院不依法編列預算在先，執政黨認為是在野黨拿總預算當籌碼。我們不給判定。`,
    evidence: [
      {
        source: 'newslens-2026-351-days',
        stance: 'supports',
        summary:
          '115 年度總預算 2025 年 8 月 29 日送進立法院，2026 年 8 月 14 日三讀，歷時 351 天，是中華民國史上最晚通過的年度總預算。',
      },
      {
        source: 'newslens-2026-351-days',
        stance: 'context',
        summary:
          '國民黨指出總預算直到 4 月 21 日才付委，送案到付委卡了 235 天；付委到三讀的實質審查只有 115 天，和 97 到 114 年度的 104 到 152 天相比不算反常。',
      },
      {
        source: 'money-2026-tpp-reconsider',
        stance: 'context',
        summary:
          '民眾黨團不滿行政院未依法編列提高軍人待遇、警消退休金的預算，於 2025 年 10 月 7 日對總預算案提出復議，使總預算無法付委。',
      },
      {
        source: 'law-budget-act',
        stance: 'context',
        summary:
          '第 46 條規定行政院應於會計年度開始四個月前把總預算案送立法院；第 51 條規定立法院應於會計年度開始一個月前議決。',
        locator: '第 46 條、第 51 條',
      },
    ],
  },
  {
    slug: 'unpassed-budget-no-impact',
    statement: '總預算沒過也沒關係，有「不關門條款」，政府還是可以照常運作。',
    raisedBy: ['online', 'other'],
    raisedByNote: '總預算延宕期間的常見說法，例如有立法院人士指出不關門機制不會讓政府癱瘓',
    verdict: 'partly-true',
    verdictSummary:
      '《預算法》第 54 條確實讓政府在總預算沒過時不會像美國那樣「停擺」，延續性的業務可以照上年度水準執行。但新興資本支出和新增計畫不能動用，預備金也不能用。行政院估計 115 年度有近 3,000 億元因此無法動支，國防部也說約 780 億元受影響。所以是「不會停擺，但新的事情做不了」。',
    context: `《預算法》第 54 條就是俗稱的「不關門條款」，規定總預算沒在期限內審完時，政府怎麼花錢。它把支出分成兩類：

一、新興資本支出及新增計畫（今年才開始的新計畫、新建設）：要等預算審完才能動用，除非立法院同意先行動支。
二、其他計畫（延續性的、經常性的）：可以照原本已授權的計畫或上年度的執行數動支。

另外，法定義務支出（例如依法要發的津貼）可以照付。

所以台灣不會發生美國那種政府關門、公務員放無薪假的情況，這點在野黨說得對。但「照常運作」說得太滿：新計畫全部卡住。國防部就說，115 年度只能有限度地維持延續性計畫，新增計畫面臨「有計畫、無預算」。預備金也不能動用：國防部長就指出，如果軍購首期款要用預備金支付，會因為總預算沒過而無法動用。

後來立法院依第 54 條同意 718 億元攸關民生的新興計畫先行動支，算是部分解套。`,
    evidence: [
      {
        source: 'law-budget-act',
        stance: 'context',
        summary:
          '第 54 條規定總預算未能如期審完時，新興資本支出及新增計畫須等預算完成審議後才能動支（依第 88 條辦理或經立法院同意者除外）；其他計畫可依原訂計畫或上年度執行數覈實動支；法定義務收支照常履行。',
        quote: '須俟本年度預算完成審議程序後始得動支',
        locator: '第 54 條',
        explanation: `這條把政府的支出分成「舊的」和「新的」。舊的（延續性、經常性）可以照去年的水準繼續花，所以政府不會停擺；新的（今年才開始的計畫和建設）要等預算通過，除非立法院特別同意。

這就是為什麼兩邊說法都有一部分對：說「不會停擺」的人看的是第 2 款第 2 目，說「影響很大」的人看的是第 2 款第 1 目。`,
      },
      {
        source: 'money-2026-tpp-reconsider',
        stance: 'supports',
        summary:
          '立法院人士指出，我國預算程序自 1971 年就有「不關門機制」，總預算未能如期完成時，不會因為沒有三讀而癱瘓政府一般政務的運作。',
      },
      {
        source: 'money-2026-2992',
        stance: 'refutes',
        summary:
          '行政院盤點，若 115 年度總預算未獲通過，將有高達 2,992 億元經費無法動支，其中新興計畫影響金額達 1,017 億元。',
      },
      {
        source: 'udn-2026-mnd-780',
        stance: 'refutes',
        summary:
          '國防部表示，115 年度預算未完成審議，只能有限度維持延續性計畫，新增計畫面臨「有計畫、無預算」，影響約 780 億元。',
      },
      {
        source: 'udn-2026-reserve-fund',
        stance: 'refutes',
        summary:
          '國防部長說明，依《預算法》第 54 條，總預算沒有審查通過的情況下，無法動支第一、二預備金。',
      },
      {
        source: 'ly-115091-unpassed-budget',
        stance: 'supports',
        summary:
          '立法院預算中心指出，總預算未在法定期限內完成審議已成常態，各機關因有補救機制仍能正常運作，但新興資本支出及新增計畫仍受影響；115 年度其中 718 億元經立法院同意先行動支。',
      },
    ],
  },
  {
    slug: 'mnd-fined-84-million',
    statement: '國防部採購炸藥出包，被罰了 8,000 多萬。',
    raisedBy: ['online'],
    raisedByNote: '網路對 RDX 炸藥採購案的常見誤解',
    verdict: 'false',
    verdictSummary:
      '方向剛好相反：8,398 萬元是國防部對「得標廠商」的罰款，不是國防部被罰。廠商福麥國際沒能在期限內取得出口國的輸出許可，國防部依合約解約，沒收履約保證金約 4,123 萬元，再加上逾期違約金約 4,275 萬元。',
    context: `「違約金」是寫在採購合約裡的條款：廠商沒照合約時間交貨，就要按天付錢給買方。所以在政府採購裡，違約金通常是政府收的錢，不是政府付的錢。

這個案子真正的爭議在別處：一家原本經營室內裝修的公司，為什麼能標到軍用炸藥？國防部說明，因為國內沒有 RDX 的生產能力，所以用公開招標、「內購外貨」的方式，投標資格只要求合法登記、有國際貿易營業項目和納稅證明，目的是擴大商源。國民黨立委馬文君則質疑，國防部既然認定廠商有履約能力，為什麼沒有先確認最關鍵的出口許可。

國防部後續表示，將透過追加或年度預算擴充軍備局的產線，改由國軍自己生產。`,
    evidence: [
      {
        source: 'taiwannews-2026-rdx',
        stance: 'refutes',
        summary:
          '得標廠商福麥國際未能在決標後 180 天內取得外國政府的輸出許可，國防部依約解約，沒收履約保證金 4,123 萬元，並裁罰逾期違約金 4,275 萬元，合計 8,398 萬元；廠商也將被刊登為政府採購不良廠商。',
      },
      {
        source: 'taiwannews-2026-rdx',
        stance: 'context',
        summary:
          '國防部說明，RDX 等火藥原料國內沒有生產能力，因此以公開招標、內購外貨方式採購，投標資格只要求合法設立登記、有國際貿易營業項目及納稅證明，以擴大商源。',
      },
      {
        source: 'udn-2026-rdx-ma',
        stance: 'context',
        summary:
          '馬文君質疑，國防部決標時既然認定廠商符合資格並具履約能力，為何沒有事先確認最關鍵的產地國輸出許可。',
      },
    ],
  },
  {
    slug: 'rdx-failed-due-to-legislator-leak',
    statement: 'RDX 炸藥採購失敗，是因為立委在質詢時洩漏了供貨來源，讓中國介入施壓。',
    raisedBy: ['other'],
    raisedByNote: '部分媒體引述匿名軍方人士',
    verdict: 'unproven',
    verdictSummary:
      '這個說法目前只來自匿名人士，沒有公開的證據證明中國有介入、也沒有證據證明和立委質詢有因果關係。被點名的馬文君指出時間順序：決標在 2025 年 12 月 2 日，她的質詢在 12 月 11 日。在有具體證據之前，無法證實，也無法完全排除。',
    context: `我們把這個說法也列進來，是為了說明：查核標準要一致。前一則是查證「網路對國防部的誤解」，這一則是查證「對國民黨立委的指控」，兩者都用同一個標準：有沒有可以公開檢驗的證據。

目前的狀況是：
- 指控來源是「匿名軍方人士」，沒有具名、沒有文件。
- 國防部官方說明廠商違約的原因是「未能取得輸出許可」，沒有正式表示是因為立委質詢。
- 被點名的立委提出時間順序反駁，並要求國防部拿出具體證據。

時間順序本身也不能完全排除這個說法（質詢在取得許可的期限內），但要證明「洩漏」和「施壓」都需要更多證據。如果之後有官方調查或具名證據出現，我們會更新。`,
    evidence: [
      {
        source: 'udn-2026-rdx-ma',
        stance: 'refutes',
        summary:
          '馬文君反駁部分媒體引述匿名軍方人士的說法，表示 RDX 採購案於 2025 年 12 月 2 日決標，她在 12 月 11 日才質詢，認為說法沒有證據、時間順序不合理，並要求國防部提出具體證據。',
      },
      {
        source: 'taiwannews-2026-rdx',
        stance: 'context',
        summary:
          '國防部對解約原因的正式說明是廠商未能依契約期限取得輸出許可證明文件，並依約沒收保證金及裁罰違約金。',
      },
    ],
  },
  {
    slug: 'legislators-can-add-budget',
    statement: '立法委員審預算的時候，可以直接幫國防部某個項目加錢。',
    raisedBy: ['online'],
    raisedByNote: '網路常見誤解（例如「立委為什麼不把被刪的加回來」）',
    verdict: 'false',
    verdictSummary:
      '不行。憲法第 70 條規定立法院對行政院提出的預算案「不得為增加支出之提議」。大法官也解釋過，立法院審預算只能合理刪減，不能在項目之間挪動、也不能追加原本沒有的項目。所以立法院審預算的工具只有刪、凍和附帶決議；要加錢，只能由行政院提出追加預算或特別預算。',
    context: `這是理解整個預算攻防的關鍵：預算的「提案權」在行政院，「議決權」在立法院。

憲法第 70 條的目的，是防止預算膨脹、增加人民負擔。大法官在釋字第 264 號解釋中，宣告立法院要求行政院「加發半個月年終獎金」的決議無效；在釋字第 391 號解釋中更進一步說明，就算總金額不變，立法院也不能把甲項目的錢移到乙項目，因為這等於替行政院改變施政計畫，會讓政策成敗無法歸責。

這也解釋了為什麼 2026 年會出現「行政院把被刪的國防項目放進追加預算」的情況：立法院不能自己加回去，只有行政院能重新提案。

延伸爭議：近年有人質疑，立法院用「法律案」要求政府增加支出（例如提高特定族群的待遇），是不是在繞過憲法第 70 條。這個問題目前有爭論，我們這裡只說明條文本身，不對這個延伸爭議下判定。`,
    evidence: [
      {
        source: 'judicial-264',
        stance: 'refutes',
        summary:
          '大法官解釋憲法第 70 條的目的是防止政府預算膨脹、增加人民負擔；立法院決議請行政院加發半個月年終工作獎金並追加預算，屬於增加支出的提議，牴觸憲法而不生效力。',
        quote: '不得為增加支出之提議',
        locator: '解釋文',
        explanation:
          '這號解釋確立了一個原則：預算要怎麼編、編多少，提案權在行政院。立法院的角色是把關、防止浪費，所以可以刪，不能加。',
      },
      {
        source: 'judicial-391',
        stance: 'refutes',
        summary:
          '立法委員審議總預算時雖得為合理的刪減，但不得像審法律案那樣逐條增刪修改，也不能在款、項、目、節之間移動增減或追加原預算項目，否則等於增加支出的提議，並會讓政策成敗無所歸屬。',
        locator: '解釋文',
        explanation: `釋字 391 補上了一個漏洞：當時有立委主張「總金額不變，只是挪一挪」不算增加支出。大法官不同意，因為被挪進錢的那個項目，對它來說就是增加支出。

這也是為什麼在野黨主張「無人機放到年度預算」時，只能要求行政院去編，而不能自己在審預算時把錢加到無人機項目上。`,
      },
      {
        source: 'line-2026-art70-opinion',
        stance: 'context',
        summary:
          '評論文章認為，立法院多數以法律案要求增加支出（例如加薪、普發現金），實質上架空了憲法第 70 條；文中引用釋字 264 說明憲法把預算提案權劃給行政院的理由。這屬於一方觀點。',
      },
    ],
  },
]
