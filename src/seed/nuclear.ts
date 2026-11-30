/**
 * 核電議題的示範內容。
 *
 * 寫成程式資料（而不是直接在後台一筆一筆輸入）的好處：
 * 1. 換一台電腦、清空資料庫後，一個指令就能把示範內容灌回去。
 * 2. 內容也會進 Git，修改過程有紀錄。
 *
 * 結構說明：
 * - sources：所有來源，key（例如 'cna-2026-result'）只是程式內部用來互相對應的代號
 * - claims：每個爭議點，裡面的 evidence 用 source 的 key 指向來源
 *
 * 所有來源最後查閱日期：2026/12/01。
 */

export type SeedSource = {
  title: string
  publisher: string
  type: 'government' | 'court' | 'law' | 'academic' | 'financial' | 'statement' | 'news' | 'other'
  url: string
  publishedAt?: string
  note?: string
  screenshotPolicy: 'allowed' | 'check' | 'forbidden'
}

export type SeedClaim = {
  slug: string
  statement: string
  raisedBy: Array<'kmt' | 'dpp' | 'tpp' | 'government' | 'civil' | 'online' | 'other'>
  raisedByNote?: string
  verdict: 'true' | 'partly-true' | 'false' | 'unproven'
  verdictSummary: string
  context?: string
  evidence: Array<{
    source: string
    stance: 'supports' | 'refutes' | 'context'
    summary: string
    quote?: string
    quoteLanguage?: 'zh' | 'en' | 'ja' | 'ko' | 'other'
    quoteTranslation?: string
    explanation?: string
    locator?: string
  }>
}

export const ACCESSED_AT = '2026-12-01'

export const nuclearTopic = {
  title: '核電',
  slug: 'nuclear-power',
  summary: '從 2025 年核三停機、核三重啟公投，到 2026 年廢除非核家園公投通過，核電重啟的爭議整理。',
  background: `2025 年 5 月 17 日，核三廠 2 號機因運轉執照到期停機，台灣進入沒有核電機組商轉的階段。同年 8 月 23 日，由民眾黨團提案、國民黨支持的「核三重啟」公投舉行，同意票遠多於不同意票，但因同意票沒有達到投票權人四分之一的門檻而未通過。

2026 年 8 月，國民黨團再提出「廢除非核家園」公投（全國性公投第 22 案），主文是「你是否支持政府使用『核電』振興經濟，以廢除『非核家園』的能源政策？」，並與 11 月 28 日的九合一選舉合併投票，最後通過。

這次公投也引發不少批評：環保團體認為主文模糊、「振興經濟」和核電的關聯沒有說明，理由書也有不正確的陳述；也有人認為理由書中「全面授權立法院」的文字是在替立法院擴權；國民黨則認為公投就是讓支持核電的民意成為明確訊號。「公投該不該綁大選」「題目好不好」屬於價值判斷，我們不給判定，但下面會查證雙方說法中可以被檢驗的部分。

同時，經濟部在 2025 年底評估核二、核三具再運轉可行性，台電已向核安會提出核三再運轉計畫，正在審查中。`,
}

export const nuclearSources: Record<string, SeedSource> = {
  // ── 2025 核三公投 ──
  'newslens-2025-results': {
    title: '重啟核三公投各縣市同意與不同意比例分析',
    publisher: '關鍵評論網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.thenewslens.com/feature/2025nuclear-referendum/257639',
    publishedAt: '2025-08-23',
  },
  'newslens-2025-overview': {
    title: '重啟核三公投專題：結果與各方回應',
    publisher: '關鍵評論網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.thenewslens.com/feature/2025nuclear-referendum/257644',
    publishedAt: '2025-08-23',
  },
  'pts-2025-project': {
    title: '2025 罷免與公投開票專題（公投第 21 案主文與門檻）',
    publisher: '公視新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://news.pts.org.tw/projects/2025-recall/',
    publishedAt: '2025-08-23',
    note: '資料來源標示為中選會。',
  },
  'cna-2025-cities': {
    title: '核三重啟公投各縣市投票率與同意比率',
    publisher: '中央社',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.cna.com.tw/news/aipl/202508230199.aspx',
    publishedAt: '2025-08-23',
  },

  // ── 2026 公投第 22 案 ──
  'udn-2026-legislature': {
    title: '重啟核電公投案 立法院表決成案 11/28 投票',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/6656/9691477',
    publishedAt: '2026-08-14',
    note: '報導國民黨團原本的主文版本與修正後版本。',
  },
  'cw-2026-explainer': {
    title: '2026 核電公投在投什麼？第 22 案主文、通過門檻、正反方理由',
    publisher: '天下雜誌',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.cw.com.tw/article/5143668',
  },
  'newslens-2026-legal-effect': {
    title: '公投第 22 案：背景、主要爭議與法律效果',
    publisher: '關鍵評論網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.thenewslens.com/article/271095',
  },
  'cna-2026-result': {
    title: '廢除非核家園公投通過 同意票 743 萬 4677 票',
    publisher: '中央社',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.cna.com.tw/news/aipl/202611290009.aspx',
    publishedAt: '2026-11-29',
    note: '開票數據引用中選會；正式結果以中選會 12/4 公告為準。',
  },
  'wealth-2026-cabinet': {
    title: '「廢除非核家園」公投通過！行政院回應',
    publisher: '財訊',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.wealth.com.tw/articles/32ba02f7-e4a8-4aac-997e-f99593ff5db9',
    publishedAt: '2026-11-30',
  },
  'yam-2026-reactions': {
    title: '廢除非核家園案 743 萬票同意通過 政院表態尊重',
    publisher: '蕃薯藤 yam 新聞',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://n.yam.com/Article/20261129726429',
    publishedAt: '2026-11-29',
  },
  'udn-2026-tepu': {
    title: '核能將 4 度公投 環盟：藍白立委濫用公投、浪費民脂民膏',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/6656/9721815',
    note: '內容為台灣環境保護聯盟（反核團體）的聲明，屬於一方立場。',
  },

  'cec-2026-gazette': {
    title: '中央選舉委員會公告：全國性公民投票案第 22 案主文及理由書',
    publisher: '中央選舉委員會（行政院公報）',
    type: 'government',
    screenshotPolicy: 'allowed',
    url: 'https://gazette.nat.gov.tw/egFront/eguploadpubWrapper?file=%2FEG_FileManager%2Feguploadpub%2Feg032161%2Fch02%2Ftype3%2Fgov15%2Fnum3%2FEg.htm&metaid=167991',
    publishedAt: '2026-08-28',
    note: '一手資料：公告全文含主文與理由書。',
  },
  'law-referendum-act': {
    title: '公民投票法（全文）',
    publisher: '全國法規資料（臺北市法規查詢系統轉載）',
    type: 'law',
    screenshotPolicy: 'allowed',
    url: 'https://laws.gov.taipei/Law/LawSearch/LawArticleContent/FL027937',
    note: '2017 年修法後條號有變動：舊法第 16 條（立法院提案）現為第 15 條，舊法第 31 條（公投通過效果）現為第 30 條。',
  },
  'judicial-645': {
    title: '司法院釋字第 645 號解釋（解釋文及理由書）',
    publisher: '司法院（臺北市法規查詢系統轉載）',
    type: 'court',
    screenshotPolicy: 'allowed',
    url: 'https://laws.gov.taipei/law/Judge/CourtContent/D,645',
    publishedAt: '2008-07-11',
    note: '解釋當時引用的是舊法條號（第 16 條、第 31 條）。',
  },
  'life-2026-explainer': {
    title: '11 月 28 日公投投什麼？第 22 案問核電政策，通過看兩道門檻',
    publisher: 'life.tw',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://life.tw/article/11%E6%9C%8828%E6%97%A5%E5%85%AC%E6%8A%95%E6%8A%95%E4%BB%80%E9%BA%BC-%E7%AC%AC22%E6%A1%88%E5%95%8F%E6%A0%B8%E9%9B%BB%E6%94%BF%E7%AD%96-%E9%80%9A%E9%81%8E%E7%9C%8B%E5%85%A9%E9%81%93%E9%96%80%E6%AA%BB-3238306',
  },
  'yam-2026-oppose-mandate': {
    title: '公投第 22 案、反對「全面授權立法院」、守護憲政體制與權力分立',
    publisher: '蕃薯藤 yam 新聞（投書）',
    type: 'other',
    screenshotPolicy: 'forbidden',
    url: 'https://n.yam.com/Article/20261127137039',
    publishedAt: '2026-11-27',
    note: '反方投書，屬於一方立場。',
  },
  'yahoo-2026-kmt-presser': {
    title: '徹底終結非核家園！國民黨呼籲全民明天核電公投案投下同意票',
    publisher: 'Yahoo 新聞',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://tw.news.yahoo.com/%E5%BE%B9%E5%BA%95%E7%B5%82%E7%B5%90%E9%9D%9E%E6%A0%B8%E5%AE%B6%E5%9C%92-%E5%9C%8B%E6%B0%91%E9%BB%A8%E5%91%BC%E7%B1%B2%E5%85%A8%E6%B0%91%E6%98%8E%E5%A4%A9%E6%A0%B8%E9%9B%BB%E5%85%AC%E6%8A%95%E6%A1%88%E6%8A%95%E4%B8%8B%E5%90%8C%E6%84%8F%E7%A5%A8-052238619.html',
    publishedAt: '2026-11-27',
    note: '報導國民黨記者會內容，屬於一方立場。',
  },

  'owid-safest-energy': {
    title: 'What are the safest and cleanest sources of energy?',
    publisher: 'Our World in Data（作者 Hannah Ritchie）',
    type: 'academic',
    screenshotPolicy: 'allowed',
    url: 'https://ourworldindata.org/safest-sources-of-energy',
    publishedAt: '2020-02-10',
    note: '英文資料。整理自 Markandya & Wilkinson（2007，The Lancet）、Sovacool et al.（2016）、UNSCEAR 等研究；2022 年 7 月更新，碳排數據 2024 年 3 月更新。內容採 CC BY 4.0 授權，圖表可註明出處後轉載。',
  },

  // ── 歐盟分類標準 ──
  'ec-taxonomy-cda': {
    title: 'EU taxonomy: Complementary Climate Delegated Act（核能與天然氣）',
    publisher: '歐盟執委會（European Commission）',
    type: 'government',
    screenshotPolicy: 'check',
    url: 'https://finance.ec.europa.eu/node/849_en',
    note: '對應法規為 Commission Delegated Regulation (EU) 2022/1214。',
  },
  'hsf-taxonomy-note': {
    title:
      'European Commission publishes Complementary Climate Delegated Act covering nuclear and gas',
    publisher: 'Herbert Smith Freehills（國際律師事務所）',
    type: 'other',
    screenshotPolicy: 'forbidden',
    url: 'https://www.hsfkramer.com/notes/climatechange/2022-02/european-commission-publishes-complementary-climate-delegated-act-covering-nuclear-and-gas-energy-activities-under-the-eu-taxonomy',
    publishedAt: '2022-02-02',
  },

  // ── 核三再運轉進度 ──
  'pts-2026-restart-plan': {
    title: '台電：核三再運轉計畫初步完成 預計 3 月底送核安會',
    publisher: '公視新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://news.pts.org.tw/article/797158',
  },
  'udn-2026-safety-review': {
    title: '核安會：核三重啟進入實質審查 4 月下旬辦地方說明會',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/7266/9428764',
  },
  'ct-2025-timeline': {
    title: '核電重啟跨出第一步：一階安檢二階審查「1.5～2+N 年」',
    publisher: '中時新聞網（旺得富）',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://wantrich.chinatimes.com/news/20251129900065-420501',
    publishedAt: '2025-11-29',
  },

  // ── 513 停電 ──
  'cna-2021-blackout': {
    title: '蘇貞昌：究明 513 大停電原因 釐清相關責任',
    publisher: '中央社',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.cna.com.tw/news/aipl/202105140173.aspx',
    publishedAt: '2021-05-14',
  },
  'pts-2021-blackout': {
    title: '人為疏失致全台大停電 賠償金上看 4.7 億',
    publisher: '公視新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://news.pts.org.tw/article/526178',
    publishedAt: '2021-05-14',
  },
  'cy-2021-blackout': {
    title: '監察院 513 停電事故調查報告',
    publisher: '監察院',
    type: 'government',
    screenshotPolicy: 'allowed',
    url: 'https://cybsbox.cy.gov.tw/CYBSBoxSSL/edoc/download/61678',
  },
}

export const nuclearClaims: SeedClaim[] = [
  {
    slug: 'referendum-2025-majority-support',
    statement: '2025 年核三重啟公投有超過七成同意，代表多數台灣人支持重啟核三。',
    raisedBy: ['tpp', 'kmt', 'online'],
    raisedByNote: '公投後在野黨與網路常見說法',
    verdict: 'partly-true',
    verdictSummary:
      '在「有去投票」的人當中，同意票約占 74%，這部分正確。但投票率只有 29.53%，同意票只占全體投票權人的 21.7%，沒有達到法定門檻。可以說「投票者多數支持」，不能直接推論成「多數台灣人支持」。',
    context: `「七成同意」用的分母是有效票，「沒過門檻」用的分母是全體投票權人，兩個數字都對，只是在回答不同的問題。

有效票的比例反映的是「有出來投票的人」怎麼想；沒有投票的人可能支持、反對或沒意見，從開票結果無法得知。所以要說「多數台灣人支持」，需要的是抽樣民調，而不是公投的有效票比例。

另外，對照 2026 年和九合一合併舉行的公投第 22 案，投票率達到 62.79%，可見投票率高低和是否合併大選很有關係。同一個邏輯也適用在反方：另一個爭議點「不到三成人投票代表七成人反對」同樣不成立。`,
    evidence: [
      {
        source: 'newslens-2025-results',
        stance: 'supports',
        summary: '同意票 434 萬 1432 票、不同意票 151 萬 1693 票，同意票將近是不同意票的三倍。',
      },
      {
        source: 'cna-2025-cities',
        stance: 'supports',
        summary:
          '六都的同意比率都在六成以上，例如台北市約 76%、桃園市約 81%，連核電廠所在的新北市石門、萬里也有七成以上同意。',
      },
      {
        source: 'newslens-2025-results',
        stance: 'refutes',
        summary:
          '投票率只有 29.53%，是公投法施行以來第三低；同意票占投票權人的比例（催票率）為 21.7%，未達 25% 門檻。',
      },
      {
        source: 'pts-2025-project',
        stance: 'context',
        summary:
          '公投通過需要兩個條件：同意票多於不同意票，而且同意票超過投票權人總數的四分之一。這次同意票門檻約為 500 萬票。',
      },
    ],
  },
  {
    slug: 'referendum-2025-seventy-percent-oppose',
    statement: '核三公投投票率不到三成，證明超過七成台灣人不認同重啟核三。',
    raisedBy: ['dpp'],
    raisedByNote: '屏東縣長周春米，2025 年 8 月公投後',
    verdict: 'false',
    verdictSummary:
      '沒有去投票不等於反對。實際投下不同意票的約 151 萬人，遠少於同意票的 434 萬人。把「沒投票的人」全部算成反對方，和把他們全部算成支持方一樣，都沒有根據。',
    context: `這個說法和「七成同意代表多數人支持」犯的是同一種錯：把沒有表態的人，算進自己想要的那一邊。

公投門檻的設計，確實讓「不去投票」在效果上會幫助反方（因為同意票更難過門檻），所以反方動員「不領票」是合法的策略。但策略上的效果，不能拿來推論沒投票的人的真實想法。

報導中也提到，周春米用「只有約 16% 恆春人投同意」來反駁「七成恆春人同意」。報導沒有說明 16% 怎麼算，但從數字推斷，應該是同意票占全體選舉人的比例；如果是這樣，這和支持方用有效票算出七成一樣，都是挑選對自己有利的分母。`,
    evidence: [
      {
        source: 'newslens-2025-overview',
        stance: 'context',
        summary:
          '周春米表示，實際只有約 16% 的恆春人投同意票，並據此認為超過七成台灣民眾不認同這個公投。',
      },
      {
        source: 'newslens-2025-results',
        stance: 'refutes',
        summary:
          '不同意票為 151 萬 1693 票，同意票為 434 萬 1432 票。在所有縣市中，同意票的催票率都高於不同意票。',
      },
      {
        source: 'newslens-2025-results',
        stance: 'context',
        summary: '核三所在的屏東縣是同意比例最低的縣市，有效票中仍有 57% 同意、43% 不同意。',
      },
    ],
  },
  {
    slug: 'referendum-2026-immediate-restart',
    statement: '公投第 22 案通過了，核電廠就可以馬上重新運轉。',
    raisedBy: ['online'],
    raisedByNote: '公投後網路常見說法',
    verdict: 'false',
    verdictSummary:
      '公投通過後，依公投法政府要為實現公投內容採取必要處置，兩年內也不能做相反的施政。但主文沒有指定哪一座電廠，核電廠重新運轉仍要經過台電的自主安全檢查和核安會審查，公投本身沒有讓電廠立刻發電的效力。',
    context: `公投第 22 案屬於「重大政策」的公投，它決定的是政策方向：不再把「非核家園」當成能源政策目標。

要讓一座核電廠真的重新發電，還有法律和技術兩關：法律上，相關法規（例如《環境基本法》的非核家園條文）是否修正，要由立法院處理；技術上，電廠要完成設備老化、耐震、輻射安全等評估，經核安會審查通過、核發執照後才能運轉。

行政院在公投後表示尊重結果，但仍強調依「核安無虞、核廢有解、社會共識」三原則處理。`,
    evidence: [
      {
        source: 'cna-2026-result',
        stance: 'context',
        summary:
          '公投第 22 案同意票 743 萬 4677 票、不同意票 455 萬 7768 票，投票率 62.79%，通過。依公投法第 30 條，有關重大政策者，應由總統或權責機關為實現公投內容做必要處置。',
      },
      {
        source: 'newslens-2026-legal-effect',
        stance: 'refutes',
        summary:
          '主文沒有指定重啟哪座核電廠，也沒有直接廢除特定法律；核電廠重新運轉仍須依《核子反應器設施管制法》完成評估並經核安主管機關審查，不能單憑公投結果恢復發電。',
      },
      {
        source: 'pts-2026-restart-plan',
        stance: 'refutes',
        summary:
          '台電預估核三的自主安全檢查需要 18 到 24 個月，之後還要經過核安會審查；經濟部長表示若順利，核三最快 2028 年重啟。',
      },
      {
        source: 'wealth-2026-cabinet',
        stance: 'context',
        summary: '行政院表示尊重公投結果，同時會持續推動再生能源發展。',
      },
      {
        source: 'yam-2026-reactions',
        stance: 'context',
        summary:
          '行政院與經濟部表示尊重結果，並重申核能議題仍依「核安無虞、核廢有解、社會共識」三原則處理；擁核方要求加速重啟，廢核團體則認為主文模糊。',
      },
    ],
  },
  {
    slug: 'referendum-2026-legislature-power-grab',
    statement:
      '公投第 22 案理由書寫了「全面授權立法院督促相關行政機關」，公投通過就等於讓立法院擴權、架空行政權。',
    raisedBy: ['online', 'civil'],
    raisedByNote: '公投前反方投書與網路說法',
    verdict: 'false',
    verdictSummary:
      '理由書裡確實有這句話。但選民圈選的是主文，不是理由書；重大政策公投通過的法律效果由公民投票法第 30 條規定，是要求總統或權責機關做必要處置，並沒有新增立法院權限的機制。立法院的職權來自憲法，公投也無法讓它超出憲法範圍。',
    context: `這個爭議點可以拆成三個問題來看。

一、理由書真的有這句話嗎？有。中選會公告的第 22 案理由書寫著要「全面授權立法院督促相關行政機關，落實核能推動政策與完備相關法制」。所以「理由書有寫」這部分是事實，反方沒有捏造。

二、公投通過後，法律上會發生什麼事？要看公民投票法，而不是理由書。依公民投票法第 15 條，立法院可以就「重大政策」附上主文和理由書，交由中選會辦理公投；理由書的作用是說明提案的原因。公投通過後的效果寫在第 30 條：如果是重大政策，由總統或權責機關為實現公投內容採取必要處置。同條後段還規定，經公投創制或複決的重大政策，行政機關在兩年內不得變更。換句話說，第 30 條拘束的對象是「總統或權責機關」，也就是負責這項政策的行政部門；條文中提到立法院的部分，是要求它在立法原則創制案中「完成審議」的義務，沒有任何一款規定公投可以增加立法院的職權。而且選票上印的是主文，不是理由書，選民表決的是「是否支持使用核電、廢除非核家園政策」這個方向。

三、立法院提重大政策公投，本身會不會違反權力分立？這個問題大法官在 2008 年的釋字第 645 號解釋處理過。當時有人主張立法院提公投會侵犯行政權，大法官認為：立法院本來就有議決國家重要事項、參與重大政策形成的權限（憲法第 62、63 條），讓立法院把重大政策爭議交給人民直接決定，不違反代議民主，也符合主權在民；在立法院權限範圍內、且不違反權力分立的前提下，與憲法沒有牴觸，難以直接認定會侵犯行政權或造成兩權失衡。（注意：釋字 645 引用的是舊法條號，當時的第 16 條、第 31 條就是現在的第 15 條、第 30 條。）

反過來說，釋字 645 也劃了界線：立法院提公投必須在它的憲法權限內進行。這代表即使理由書寫得再強烈，一句理由也不可能讓立法院取得憲法沒有給它的權力。

那反方的擔心完全沒道理嗎？也不是。公投通過後，立法院多數黨可以宣稱「有民意背書」，在質詢、審預算、修法時更強勢地要求行政機關推動核電，這是政治上的影響力變化，可以討論；但它是透過立法院本來就有的監督權（質詢、預算、立法）來做，不是法律上新增的權力。「政治壓力變大」和「法律上擴權」是兩件不同的事。`,
    evidence: [
      {
        source: 'cec-2026-gazette',
        stance: 'context',
        summary:
          '中選會公告的第 22 案理由書中，確實寫有要全面授權立法院督促相關行政機關、落實核能推動政策與完備相關法制的文字。',
        quote: '全面授權立法院督促相關行政機關',
        locator: '理由書',
      },
      {
        source: 'law-referendum-act',
        stance: 'refutes',
        summary:
          '第 15 條規定立法院可就重大政策附具主文與理由書，經院會通過後交中選會辦理公投；第 30 條規定重大政策公投通過後，由總統或權責機關為實現公投內容做必要處置，且行政機關兩年內不得變更該政策。兩條都沒有讓公投結果增加立法院職權的規定。',
        locator: '第 15 條、第 30 條',
        explanation: `第 30 條第 1 項把公投分成四種，各有不同效果：法律複決 → 原法律失效；立法原則創制 → 行政院三個月內研擬法案、立法院下一會期完成審議；重大政策 → 總統或權責機關做必要處置；憲法修正 → 立法院咨請總統公布。

第 22 案被中選會認定為「重大政策」，所以適用的是第 3 款。這一款要求動作的是「總統或權責機關」，不是立法院。整條法律裡，也找不到「理由書內容具有法律效力」的規定。`,
      },
      {
        source: 'judicial-645',
        stance: 'refutes',
        summary:
          '大法官認為，立法院就重大政策爭議交付公投、由人民直接決定，在立法院憲法權限內且不違反權力分立的前提下並不違憲，難以直接認定會侵犯行政權或導致行政、立法兩權失衡。',
        quote: '尚難逕論公民投票法第十六條第一項之規定侵犯行政權',
        locator: '解釋文第一點、解釋理由書',
        explanation: `這號解釋處理的正是「立法院提重大政策公投，會不會侵犯行政權」。大法官的答案分兩半：可以提，因為立法院本來就有參與重大政策的權限；但必須在憲法給它的權限內、且不違反權力分立。

所以這號解釋同時說明了兩件事：立法院提第 22 案本身合憲；以及就算理由書寫「全面授權」，立法院也不能因此取得超出憲法的權力。解釋裡的第 16 條、第 31 條是 2017 年修法前的舊條號。`,
      },
      {
        source: 'life-2026-explainer',
        stance: 'refutes',
        summary:
          '這句話出現在公報第 6 頁的提案理由書，公報第 12 頁的票樣顯示選民圈選的是主文；報導指出這句提案理由不會因公投通過而新增立法院權限。',
        locator: '公報第 6 頁、第 12 頁',
      },
      {
        source: 'yam-2026-oppose-mandate',
        stance: 'supports',
        summary:
          '反方投書認為理由書第四點的「全面授權立法院」是讓國會從監督者變成凌駕行政的角色，會破壞權力分立，呼籲投下不同意。',
      },
      {
        source: 'yahoo-2026-kmt-presser',
        stance: 'refutes',
        summary:
          '國民黨記者會上，正方代表表示這句話是指立法院監督行政機關落實政策、完善法制，屬於立法院本來的工作，沒有擴權問題。',
      },
    ],
  },
  {
    slug: 'eu-classifies-nuclear-as-green',
    statement: '歐盟已經把核能列為綠能。',
    raisedBy: ['kmt'],
    raisedByNote: '公投第 22 案理由書（據環保團體引述），擁核方常見說法',
    verdict: 'partly-true',
    verdictSummary:
      '歐盟在 2022 年確實把符合嚴格條件的核能活動納入「永續分類標準」，所以說歐盟認可核能有助減碳是對的。但它被歸類為「過渡性活動」而不是再生能源，而且有核廢料處置計畫等條件，直接說「歐盟把核能列為綠能」省略了這些限制。',
    context: `「綠能」在中文裡常被理解成太陽能、風力這類再生能源，但歐盟的分類標準（EU Taxonomy）是一套給投資人看的分類系統，用來判斷哪些經濟活動算是「環境永續」。

核能和天然氣在 2022 年的補充授權法案中被加入，類別是「過渡性活動」：還不算完全永續，但排放低於產業平均，可以幫助轉型。被納入的核能活動必須符合安全、廢料處置等條件。

理由書全文刊登在中選會公告中（見「公投理由書說全面授權立法院」那一則的來源），但我們還沒有逐字核對理由書中關於歐盟的段落，這裡的描述仍是根據環保團體的引述，這是本次查證的限制。`,
    evidence: [
      {
        source: 'ec-taxonomy-cda',
        stance: 'supports',
        summary:
          '歐盟執委會在 2022 年通過補充氣候授權法案，在嚴格條件下把特定核能和天然氣活動納入歐盟分類標準，歐洲議會與理事會在審查期內沒有提出反對。',
        quote: 'under strict conditions',
      },
      {
        source: 'hsf-taxonomy-note',
        stance: 'context',
        summary:
          '律師事務所的分析說明，這些核能與天然氣活動是以「過渡性活動」的身分被標示為綠色，定義是尚未完全永續、但排放低於產業平均的活動。',
      },
      {
        source: 'udn-2026-tepu',
        stance: 'refutes',
        summary:
          '環盟指出歐盟並未把核能視為一般認知的綠能（再生能源），而是有條件納入過渡性活動，條件包括要有具體的核廢料最終處置場計畫；並指出歐盟 27 國中有 14 國沒有核電。',
      },
    ],
  },
  {
    slug: 'maanshan-restart-2027',
    statement: '核三最快 2027 年就能重新運轉。',
    raisedBy: ['kmt', 'government'],
    raisedByNote: '立委質詢與行政院長答詢，2025 年 11 月',
    verdict: 'unproven',
    verdictSummary:
      '目前沒有確定的時程。行政院長曾表示若核安無虞可朝這個方向規劃，但經濟部長說最快 2028 年，台電過去也估計兩階段順利的話約需 3.5 年。核安會的審查時間無法預估，現在下定論都太早。',
    context: `核三重新運轉要經過兩個階段：第一是台電的自主安全檢查（含原廠協助的設備老化分析），第二是核安會的審查。第一階段可以估算，第二階段是核安會的職權，台電自己也說無法代為預估，所以才會出現「1.5～2+N 年」的說法。

不同官員給出的時間點不一樣，加上審查中可能發現需要更換的設備，任何具體年份目前都只是預估。我們會在有新進度時更新這個爭議點。`,
    evidence: [
      {
        source: 'ct-2025-timeline',
        stance: 'supports',
        summary:
          '立委追問是否能在 2027 年重啟時，行政院長卓榮泰表示，如果核能安全無虞，可以往這個時程規劃。',
      },
      {
        source: 'ct-2025-timeline',
        stance: 'refutes',
        summary:
          '台電先前在立法院報告，自我安檢加上核安會審查，兩階段順利的話約 3.5 年，等於約 2029 年。',
      },
      {
        source: 'pts-2026-restart-plan',
        stance: 'refutes',
        summary:
          '經濟部長表示若審查順利，核三最快 2028 年重啟；台電也說因涉及核安會審查，無法確認時程。',
      },
      {
        source: 'udn-2026-safety-review',
        stance: 'context',
        summary: '核安會已完成核三換照申請與再運轉計畫的程序審查，進入實質審查。',
      },
    ],
  },
  {
    slug: 'nuclear-most-dangerous',
    statement: '核電是最危險的發電方式。',
    raisedBy: ['civil', 'online'],
    raisedByNote: '反核常見說法',
    verdict: 'false',
    verdictSummary:
      '如果用「每發一單位電造成多少人死亡」來比較，核電和風力、太陽能同屬最安全的一群，燃煤、燃油高出數百倍，即使把車諾比和福島都算進去也是如此。但這個指標沒有涵蓋核廢料的長期風險，也不能直接代表台灣的地震條件，所以這份資料同樣推不出「核電沒有風險」。',
    context: `比較發電方式的安全性，常用的指標是「每兆瓦時死亡人數」（deaths per TWh）：把一種發電方式造成的死亡人數，除以它總共發出的電量。用「每單位電量」來算，是因為燃煤發的電比核電多很多，直接比總死亡人數不公平。文中用一個「一年用電 1 TWh 的歐洲小城」來舉例，幫讀者想像這個單位。

死亡人數包括哪些？化石燃料和生質能主要是空氣污染造成的死亡，加上開採、運輸過程的事故；核電包括車諾比、福島等商用核能事故，不含核武；水力包括潰壩事故；風力、太陽能則是安裝、維修時的意外。

這份資料的限制，Our World in Data 自己也寫得很清楚：第一，化石燃料的數字來自污染管制嚴格的歐洲電廠，全球平均可能高出 4 到 9 倍，所以燃煤其實可能更危險。第二，核電、風力、太陽能之間的差距在誤差範圍內，不應該拿來排名誰最安全。第三，核電和水力的數字主要由少數幾次大事故決定，事故死亡人數的估計本身也有爭議（例如車諾比長期死亡人數，不同機構的估計差異很大）。第四，礦業開採的健康影響沒有算進去。

另外，這個指標衡量的是「已經發生的死亡」，核廢料要保存數萬年的風險、核災造成的大規模疏散與土地無法使用、台灣位在地震帶的特殊條件，都不在這個數字裡。這些是討論核電時合理的擔憂，但它們和「核電是最危險的」是不同的主張。`,
    evidence: [
      {
        source: 'owid-safest-energy',
        stance: 'refutes',
        summary:
          '依文中整理的研究數據，每兆瓦時的死亡人數：燃煤 24.62、燃油 18.43、天然氣 2.82、風力 0.04。',
        quote: 'The key insight is that they are all much, much safer than fossil fuels.',
        quoteLanguage: 'en',
        quoteTranslation: '關鍵在於，它們（核能與再生能源）全都比化石燃料安全得多。',
        locator: 'Nuclear and renewables are far, far safer than fossil fuels 一節',
      },
      {
        source: 'owid-safest-energy',
        stance: 'refutes',
        summary:
          '文中把車諾比與福島事故的死亡人數合計約 2,747 人，對照 1965 至 2021 年全球核電累計發電量約 96,876 TWh。',
        explanation: `文章正文沒有直接寫出核電的數字，我們用文中提供的兩個數據自己算：2,747 ÷ 96,876 ≈ 0.028，也就是每兆瓦時約 0.03 人，和風力（0.04）同一個等級，大約只有燃煤（24.62）的九百分之一。

讀的時候要注意：這個數字很依賴車諾比和福島的死亡人數怎麼估。文中採用的是聯合國原子輻射效應科學委員會（UNSCEAR）的估計，如果採用更高的長期癌症死亡估計，核電的數字會上升，但仍會遠低於燃煤和燃油。`,
        locator: '核能段落與註腳',
      },
      {
        source: 'owid-safest-energy',
        stance: 'context',
        summary:
          '作者提醒，核電、太陽能、風力之間的數字差距很小，因為不確定性，三者的範圍很可能互相重疊，不應該拿來爭論誰最安全。',
        quote:
          'This comparison is misguided: the uncertainties around these values mean they are likely to overlap.',
        quoteLanguage: 'en',
        quoteTranslation: '這種比較是誤導的：這些數值都有不確定性，它們的範圍很可能互相重疊。',
        locator: 'Nuclear and renewables are far, far safer than fossil fuels 一節',
      },
      {
        source: 'owid-safest-energy',
        stance: 'context',
        summary:
          '作者也說明，化石燃料的死亡率來自污染管制嚴格的歐洲電廠，屬於保守估計，全球燃煤的實際死亡率可能高出 4 到 9 倍；礦業開採的健康影響則沒有計入。',
        locator: '文末說明與註腳',
      },
    ],
  },
  {
    slug: 'blackout-513-caused-by-nuclear-phaseout',
    statement: '2021 年 513 全台大停電，是因為廢核造成缺電。',
    raisedBy: ['online'],
    raisedByNote: '網路常見說法',
    verdict: 'false',
    verdictSummary:
      '經濟部調查和監察院報告都認定，513 停電的直接原因是台電人員在變電所誤操作隔離開關，造成匯流排接地故障，導致興達電廠機組跳脫，屬於電網與人為管理問題，不是發電量不足。',
    context: `這個說法不成立，但背後的擔憂不是完全沒道理。停電發生後，有學者指出，如果備用電源更充裕，就比較能在機組跳脫時及時補上；不同類型的發電機組從啟動到滿載需要的時間差很多。所以「電網脆弱、備援不足」是可以討論的問題，只是不能把這次停電的直接原因歸給廢核。

同月 17 日還有另一次分區停電（517），原因與 513 不同，這個爭議點只查證 513 事件。`,
    evidence: [
      {
        source: 'pts-2021-blackout',
        stance: 'refutes',
        summary:
          '經濟部說明，台電員工在路北超高壓變電所測試時開錯隔離開關，造成匯流排故障、四部機組跳機；台電強調是電網故障，不是電力不足。',
      },
      {
        source: 'cy-2021-blackout',
        stance: 'refutes',
        summary:
          '監察院調查指出，該隔離開關依規定應閉鎖並掛上管制卡，但當天沒有做到，多個防呆機制失靈，人員誤操作引發三相接地故障。',
      },
      {
        source: 'cna-2021-blackout',
        stance: 'refutes',
        summary: '行政院官員表示經濟部初步調查認定是人為疏失，並指出這次意外凸顯輸配電電網的問題。',
      },
      {
        source: 'pts-2021-blackout',
        stance: 'context',
        summary:
          '有學者質疑，帳面上的備用容量在跳電時無法立刻補上；經濟部說明不同機組啟動時間不同，燃煤約需 6 小時、核電從開機到滿載約需 3 天。',
      },
    ],
  },
]
