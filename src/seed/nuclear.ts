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

這次公投也引發不少批評：環保團體認為主文模糊、「振興經濟」和核電的關聯沒有說明，理由書也有不正確的陳述；國民黨則認為公投就是讓支持核電的民意成為明確訊號。「公投該不該綁大選」「題目好不好」屬於價值判斷，我們不給判定，但下面會查證雙方說法中可以被檢驗的部分。

同時，經濟部在 2025 年底評估核二、核三具再運轉可行性，台電已向核安會提出核三再運轉計畫，正在審查中。`,
}

export const nuclearSources: Record<string, SeedSource> = {
  // ── 2025 核三公投 ──
  'newslens-2025-results': {
    title: '重啟核三公投各縣市同意與不同意比例分析',
    publisher: '關鍵評論網',
    type: 'news',
    url: 'https://www.thenewslens.com/feature/2025nuclear-referendum/257639',
    publishedAt: '2025-08-23',
  },
  'newslens-2025-overview': {
    title: '重啟核三公投專題：結果與各方回應',
    publisher: '關鍵評論網',
    type: 'news',
    url: 'https://www.thenewslens.com/feature/2025nuclear-referendum/257644',
    publishedAt: '2025-08-23',
  },
  'pts-2025-project': {
    title: '2025 罷免與公投開票專題（公投第 21 案主文與門檻）',
    publisher: '公視新聞網',
    type: 'news',
    url: 'https://news.pts.org.tw/projects/2025-recall/',
    publishedAt: '2025-08-23',
    note: '資料來源標示為中選會。',
  },
  'cna-2025-cities': {
    title: '核三重啟公投各縣市投票率與同意比率',
    publisher: '中央社',
    type: 'news',
    url: 'https://www.cna.com.tw/news/aipl/202508230199.aspx',
    publishedAt: '2025-08-23',
  },

  // ── 2026 公投第 22 案 ──
  'udn-2026-legislature': {
    title: '重啟核電公投案 立法院表決成案 11/28 投票',
    publisher: '聯合新聞網',
    type: 'news',
    url: 'https://udn.com/news/story/6656/9691477',
    publishedAt: '2026-08-14',
    note: '報導國民黨團原本的主文版本與修正後版本。',
  },
  'cw-2026-explainer': {
    title: '2026 核電公投在投什麼？第 22 案主文、通過門檻、正反方理由',
    publisher: '天下雜誌',
    type: 'news',
    url: 'https://www.cw.com.tw/article/5143668',
  },
  'newslens-2026-legal-effect': {
    title: '公投第 22 案：背景、主要爭議與法律效果',
    publisher: '關鍵評論網',
    type: 'news',
    url: 'https://www.thenewslens.com/article/271095',
  },
  'cna-2026-result': {
    title: '廢除非核家園公投通過 同意票 743 萬 4677 票',
    publisher: '中央社',
    type: 'news',
    url: 'https://www.cna.com.tw/news/aipl/202611290009.aspx',
    publishedAt: '2026-11-29',
    note: '開票數據引用中選會；正式結果以中選會 12/4 公告為準。',
  },
  'wealth-2026-cabinet': {
    title: '「廢除非核家園」公投通過！行政院回應',
    publisher: '財訊',
    type: 'news',
    url: 'https://www.wealth.com.tw/articles/32ba02f7-e4a8-4aac-997e-f99593ff5db9',
    publishedAt: '2026-11-30',
  },
  'yam-2026-reactions': {
    title: '廢除非核家園案 743 萬票同意通過 政院表態尊重',
    publisher: '蕃薯藤 yam 新聞',
    type: 'news',
    url: 'https://n.yam.com/Article/20261129726429',
    publishedAt: '2026-11-29',
  },
  'udn-2026-tepu': {
    title: '核能將 4 度公投 環盟：藍白立委濫用公投、浪費民脂民膏',
    publisher: '聯合新聞網',
    type: 'news',
    url: 'https://udn.com/news/story/6656/9721815',
    note: '內容為台灣環境保護聯盟（反核團體）的聲明，屬於一方立場。',
  },

  // ── 歐盟分類標準 ──
  'ec-taxonomy-cda': {
    title: 'EU taxonomy: Complementary Climate Delegated Act（核能與天然氣）',
    publisher: '歐盟執委會（European Commission）',
    type: 'government',
    url: 'https://finance.ec.europa.eu/node/849_en',
    note: '對應法規為 Commission Delegated Regulation (EU) 2022/1214。',
  },
  'hsf-taxonomy-note': {
    title:
      'European Commission publishes Complementary Climate Delegated Act covering nuclear and gas',
    publisher: 'Herbert Smith Freehills（國際律師事務所）',
    type: 'other',
    url: 'https://www.hsfkramer.com/notes/climatechange/2022-02/european-commission-publishes-complementary-climate-delegated-act-covering-nuclear-and-gas-energy-activities-under-the-eu-taxonomy',
    publishedAt: '2022-02-02',
  },

  // ── 核三再運轉進度 ──
  'pts-2026-restart-plan': {
    title: '台電：核三再運轉計畫初步完成 預計 3 月底送核安會',
    publisher: '公視新聞網',
    type: 'news',
    url: 'https://news.pts.org.tw/article/797158',
  },
  'udn-2026-safety-review': {
    title: '核安會：核三重啟進入實質審查 4 月下旬辦地方說明會',
    publisher: '聯合新聞網',
    type: 'news',
    url: 'https://udn.com/news/story/7266/9428764',
  },
  'ct-2025-timeline': {
    title: '核電重啟跨出第一步：一階安檢二階審查「1.5～2+N 年」',
    publisher: '中時新聞網（旺得富）',
    type: 'news',
    url: 'https://wantrich.chinatimes.com/news/20251129900065-420501',
    publishedAt: '2025-11-29',
  },

  // ── 513 停電 ──
  'cna-2021-blackout': {
    title: '蘇貞昌：究明 513 大停電原因 釐清相關責任',
    publisher: '中央社',
    type: 'news',
    url: 'https://www.cna.com.tw/news/aipl/202105140173.aspx',
    publishedAt: '2021-05-14',
  },
  'pts-2021-blackout': {
    title: '人為疏失致全台大停電 賠償金上看 4.7 億',
    publisher: '公視新聞網',
    type: 'news',
    url: 'https://news.pts.org.tw/article/526178',
    publishedAt: '2021-05-14',
  },
  'cy-2021-blackout': {
    title: '監察院 513 停電事故調查報告',
    publisher: '監察院',
    type: 'government',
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
    slug: 'eu-classifies-nuclear-as-green',
    statement: '歐盟已經把核能列為綠能。',
    raisedBy: ['kmt'],
    raisedByNote: '公投第 22 案理由書（據環保團體引述），擁核方常見說法',
    verdict: 'partly-true',
    verdictSummary:
      '歐盟在 2022 年確實把符合嚴格條件的核能活動納入「永續分類標準」，所以說歐盟認可核能有助減碳是對的。但它被歸類為「過渡性活動」而不是再生能源，而且有核廢料處置計畫等條件，直接說「歐盟把核能列為綠能」省略了這些限制。',
    context: `「綠能」在中文裡常被理解成太陽能、風力這類再生能源，但歐盟的分類標準（EU Taxonomy）是一套給投資人看的分類系統，用來判斷哪些經濟活動算是「環境永續」。

核能和天然氣在 2022 年的補充授權法案中被加入，類別是「過渡性活動」：還不算完全永續，但排放低於產業平均，可以幫助轉型。被納入的核能活動必須符合安全、廢料處置等條件。

我們沒有找到公投理由書全文，這裡對理由書內容的描述是根據環保團體的引述，這是本次查證的限制。`,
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
