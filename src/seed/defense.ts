/**
 * 「國防預算與採購」議題的示範內容（第三個議題）。
 *
 * 2026/12 從「預算刪凍」拆出來：一般預算的爭議留在 budget.ts，
 * 只跟國防有關的（國防預算、特別條例、軍購、標案廠商）放在這裡。
 * 所有來源最後查閱日期：2026/12/03。
 *
 * 注意：116 年度國防預算還在立法院審查中（2026/12 初），
 * 「defense-budget-116-cut-50-billion」的數字是委員會第一輪的結果，三讀後要回來更新。
 */
import type { SeedClaim, SeedSource } from './nuclear'

export const DEFENSE_ACCESSED_AT = '2026-12-03'

export const defenseTopic = {
  title: '國防預算與採購',
  slug: 'defense-budget',
  summary:
    '國防預算到底增加了多少？1.25 兆特別條例被砍成 7,800 億的理由是什麼？戰備水、茶葉行、裝修公司、鞋商標到軍方案，又是怎麼回事？',
  background: `一、國防預算怎麼編？

國防部內部編預算大約要花一年：先由國防部訂出未來幾年的「財力指導」（預估能分到多少錢），再依作戰需求「建案」，經行政院審核後編進預算案。新增 10 億元以上的建案要先經行政院同意。

國防部主管的錢大致分三塊：軍事投資（買武器、建案）、作業維持（訓練、維修、油料）、人員維持（薪水）。

二、「國防預算」有好幾種算法

新聞和圖卡上的國防預算數字常常對不起來，通常是因為算的範圍不同：

1. 國防部主管的年度預算：最窄的算法。115 年度編列 5,614 億元，116 年度 6,919 億元。
2. 再加上特別預算、非營業特種基金：115 年度約 8,060 億元。
3. 再依北約標準，算進退輔會的退除役官兵退休給付和海巡署：115 年度約 9,495 億元，116 年度約 1 兆 1,225 億元，首度破兆。

另外還要分清楚「預算案」（行政院提出的數字）和「法定預算」（立法院審完後的數字），兩者通常會差幾十億。

三、對美軍購（FMS）的流程

美方先表示願意賣，台灣編預算，雙方簽「發價書」（LOA），台灣在期限內付首期款，美國政府才會去跟廠商簽生產合約。首期款沒付，可能被延後或被別國排到前面。

四、國內採購：「內購外貨」

國內做不出來的東西（例如部分火藥原料、子彈底火），國防部用公開招標，讓國內的貿易商去國外買進來，稱為「內購外貨」。投標資格通常只有三項：合法登記、有「國際貿易業」營業項目、納稅證明。把關主要靠押標金（預算 3%）、履約保證金（5%）、取得出口國的輸出許可，以及交貨後的品質檢驗。這套門檻夠不夠，是 2025 年底「茶葉行、裝修公司、鞋商」爭議的核心。

五、最近在吵什麼？

1. 國防特別條例：行政院 2025 年 11 月提出 8 年 1.25 兆元的版本，立法院 2026 年 5 月三讀國民黨、民眾黨提出的 7,800 億元版本，只保留已拿到美方發價書的軍購，排除商購和委製案。
2. 116 年度國防預算：2026 年 12 月 2、3 日立法院外交及國防委員會初審，國民黨立委提出大量刪凍案，主要集中在無人機和裝備維修。
3. 採購爭議：戰備水估價、得標廠商資格、RDX 炸藥案解約。

「這些刪凍和質疑是在監督把關，還是在阻撓國防」屬於價值判斷，我們不給判定；下面查證的是雙方說法中可以被檢驗的數字和事實。`,
}

export const defenseSources: Record<string, SeedSource> = {
  'udn-2026-defense-breakdown': {
    title: '國防預算破 1.1 兆元佔 GDP 3.93% 還要提追加預算納強弓等 10 項軍購',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/6656/9703467',
    publishedAt: '2026-08-20',
  },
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
  'mnd-budget-stats-104-113': {
    title: '近十年國防預算結構分析（104 至 113 年度）',
    publisher: '國防部主計局',
    type: 'government',
    screenshotPolicy: 'check',
    url: 'https://www.mnd.gov.tw/File/48105',
    note: '表內金額為法定預算，單位百萬元；107、111 年度含行政院統籌編列的軍職人員調薪。',
  },
  'mnd-budget-stats-98-107': {
    title: '近十年國防預算結構分析統計表（98 至 107 年度，舊版）',
    publisher: '國防部主計局',
    type: 'government',
    screenshotPolicy: 'check',
    url: 'https://www.mnd.gov.tw/NewUpload/files/3329-01-11_%E8%BF%91%E5%8D%81%E5%B9%B4%E5%9C%8B%E9%98%B2%E9%A0%90%E7%AE%97%E7%B5%90%E6%A7%8B%E5%88%86%E6%9E%90%E7%B5%B1%E8%A8%88%E8%A1%A8.pdf',
    note: '舊版統計表，107 年度數字未含統籌編列的調薪，和新版不同。',
  },
  'cna-2026-defense-trillion': {
    title: '116 年度國防預算預期逾 GDP 3% 首度破兆達 1.1 兆元',
    publisher: '中央社',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://cna.com.tw/news/aipl/202608090087.aspx',
    publishedAt: '2026-08-09',
  },
  'udn-2025-water-mnd': {
    title: '國防部：戰備用水採購採實戰化考量 效期均長達 5 年',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/10930/9059853',
    publishedAt: '2025-10-09',
  },
  'money-2025-chair-water': {
    title: '國防部買椅子一張要價 5 萬？顧立雄喊停說明真相',
    publisher: '經濟日報',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://money.udn.com/money/story/7307/9059675',
    publishedAt: '2025-10-09',
  },
  'newslens-2025-water': {
    title: '立法院財委會審國防特別預算：戰備飲用水與高單價桌椅爭議',
    publisher: '關鍵評論網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.thenewslens.com/article/259630',
    publishedAt: '2025-10-09',
    note: '標題為本站依內容整理，非原文標題。',
  },
  'udn-2026-water-35': {
    title: '120 元變 35 元？戰備水價差近 3.5 倍 馬文君：不是一句估價不準就能交代',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/10930/9644493',
    publishedAt: '2026-07-22',
    note: '內容主要為國民黨立委馬文君的說法。',
  },
  'udn-2025-tea-koo': {
    title: '國防標案茶葉公司得標 顧立雄：包商只要符合規定不需要管名字與地址',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/10930/9208533',
    publishedAt: '2025-12-17',
  },
  'udn-2025-tea-acceptance': {
    title: '茶行包軍方資訊維護竟讓停權前老闆進場 顧立雄：驗收合格才是重點',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/10930/9208949',
    publishedAt: '2025-12-17',
  },
  'udn-2025-fumai-mnd': {
    title: '炸藥標案得標廠商資格掀議 國防部：將落實交貨查驗',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/10930/9195653',
  },
  'udn-2026-fumai-terminated': {
    title: '裝修公司「福麥」炸藥採購案無法履約 軍備局：將沒入 8000 餘萬元',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/10930/9639140',
  },
  'newtalk-2025-dashi-mnd': {
    title: '國防部回應大石國際得標 5.56 公厘底火案：已提前交貨並驗收合格',
    publisher: '新頭殼 Newtalk',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://newtalk.tw/news/view/2025-12-13/1009536',
    publishedAt: '2025-12-13',
    note: '標題為本站依內容整理，非原文標題。',
  },
  'udn-2025-dashi-complaint': {
    title: '鞋商得標 2 億軍火採購案延燒 凌濤告發國防部疑涉貪汙舞弊',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/10930/9204071',
    note: '內容包含國民黨桃園市議員凌濤的說法，以及大石國際的律師聲明。',
  },
  'udn-2025-mnd-qualifications': {
    title: '國防部：火工依美軍標準檢驗 RDX 案 如不合格將退貨',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/6656/9202287',
    note: '報導引述國防部送立法院的專案報告。',
  },
  'newtalk-2025-koo-20-years': {
    title: '顧立雄：往前溯查 20 年，彈藥標案廠商資格都一樣',
    publisher: '新頭殼 Newtalk',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://newtalk.tw/news/view/2025-12-15/1009708',
    publishedAt: '2025-12-15',
    note: '標題為本站依內容整理，非原文標題。',
  },
  'udn-2026-special-budget-reason': {
    title: '國防部：特別預算採分離編列 避免軍事支出排擠民生',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/10930/9409992',
    note: '報導引述國防部送立法院的專案報告。',
  },
  'wantrich-2026-annual-priority': {
    title: '國防部專報：115 年度軍事投資以持續案為優先，1.25 兆分年投入',
    publisher: '中時新聞網（旺得富）',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://wantrich.chinatimes.com/news/20260126900031-420501',
    publishedAt: '2026-01-26',
    note: '標題為本站依內容整理，非原文標題。',
  },
  'wantrich-2026-163-cases': {
    title: '1.25 兆特別預算外 國防部：163 個持續案未來 3 年需約 5700 億',
    publisher: '中時新聞網（旺得富）',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://wantrich.chinatimes.com/news/20260330900073-420201',
    publishedAt: '2026-03-30',
    note: '標題為本站依內容整理，非原文標題。',
  },
  'udn-2026-secret-briefing': {
    title: '顧立雄：立委若願聽完機密專報 相信會支持 1.25 兆',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/10930/9454291',
    note: '標題為本站依內容整理，非原文標題。',
  },
  'udn-2026-dio-dispute': {
    title: '審國防預算提案占七成、遭綠嗆動輒全凍全刪 馬文君：不用都扯政黨',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/10930/9917373',
    publishedAt: '2026-12-03',
  },
  'ltn-2026-day1-result': {
    title: '國防預算初審 首日凍結 170 億 馬文君提案占逾 7 成',
    publisher: '自由時報',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://news.ltn.com.tw/news/politics/paper/1780808',
    publishedAt: '2026-12-03',
  },
  'shotnews-2026-all-proposals': {
    title: '國防預算初審 馬文君提刪凍逾 500 億',
    publisher: '放言 Shotnews',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.shotnews.tw/news/854532dbc7fb4',
    publishedAt: '2026-12-03',
  },
  'law-budget-act-63': {
    title: '預算法（全文）',
    publisher: '全國法規資料庫（法務部）',
    type: 'law',
    screenshotPolicy: 'allowed',
    url: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=T0020001',
  },
  'dgbas-2014-art63-principles': {
    title:
      '預算法第 63 條但書規定之執行原則（行政院主計總處 103 年 6 月 16 日主預字第 1030101495 號函）',
    publisher: '行政院主計總處（臺北市政府主計處轉載）',
    type: 'government',
    screenshotPolicy: 'allowed',
    url: 'https://www-ws.gov.taipei/001/Upload/367/relfile/45756/9443344/45b95f4e-2835-4d6a-a2ec-5f686e2cc0e4.pdf',
    note: '公文屬著作權法第 9 條不得為著作權標的之範圍。',
  },
  'udn-2026-apache-koo': {
    title: 'AH-64 模擬器維持案超支 586 倍 顧立雄認行政疏失「未違預算法」',
    publisher: '聯合新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://udn.com/news/story/10930/9917298',
    publishedAt: '2026-12-03',
  },
  'ettoday-2026-apache': {
    title: '立院僅核 14.8 萬！陸軍竟付美方 8675 萬 顧立雄認了：有行政疏失',
    publisher: 'ETtoday 新聞雲',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.ettoday.net/news/20261203/3283073.htm',
    publishedAt: '2026-12-03',
  },
  'nextapple-2026-apache-freeze': {
    title: '陸軍又出包！阿帕契模擬器維護預算超支 586 倍 顧立雄認了：檢討處分',
    publisher: '壹蘋新聞網',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://news.nextapple.com/politics/20261203/583983F2B455E01A0C238927C42C1147',
    publishedAt: '2026-12-03',
  },
  'nownews-2026-ups-battery': {
    title: '再被馬文君抓包！國防部又擅自加預算近 2 千萬 軍方認錯道歉',
    publisher: 'NOWnews 今日新聞',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://www.nownews.com/news/6897906',
    publishedAt: '2026-12-03',
  },
}

export const defenseClaims: SeedClaim[] = [
  {
    slug: 'defense-budget-chart-record-high',
    statement: '國防部的預算從 2015 年約 3,128 億元，一路增加到 2026 年的 5,614 億元，再創新高。',
    raisedBy: ['online'],
    raisedByNote: '網路流傳的資訊圖卡「國防預算再創新高！但這些疑問，政府說清楚了嗎？」',
    verdict: 'true',
    verdictSummary:
      '我們核對了圖上 2015 到 2018 年和 2024 年的數字，都和國防部主計局公布的法定預算一致；2026 年的 5,614 億元也和 115 年度預算案相符（2019 到 2023 年沒有逐年核對）。但要注意兩件事：這只是「國防部主管的年度預算」，加上特別預算等，115 年度的規模是 8,060 億元；而且 2026 年的 5,614 億是預算案的數字，前面幾年則是立法院審完的法定預算。',
    context: `這張表的數字本身沒有問題，但讀的時候要知道它算的是哪一種「國防預算」（見議題說明「二、國防預算有好幾種算法」）。

為什麼網路上會看到不同的數字？以 2018 年（107 年度）為例，國防部有兩個版本的統計表：舊版寫 3,231 億元，新版寫 3,277 億元。差別在於新版把行政院統籌編列的軍職人員調薪（約 45.6 億元）也算進國防預算。兩個版本都是國防部公布的，只是計算口徑不同，所以有人引用其中一個、就說另一個「錯了」，其實不公平。我們自己第一次核對這張圖時也犯了這個錯，後來找到新版統計表才更正。

另外，「再創新高」這個說法到 116 年度仍然成立：國防部主管預算增加到 6,919 億元，北約標準的整體國防預算是 1 兆 1,225 億元。`,
    evidence: [
      {
        source: 'mnd-budget-stats-104-113',
        stance: 'supports',
        summary:
          '國防部主計局統計，104 至 113 年度國防預算（法定預算）依序為 312,767、320,085、319,275、327,700、340,478、351,218、361,772、374,021、409,201、441,184 百萬元。',
        locator: '近十年國防預算結構分析表',
        explanation: `表上的單位是「百萬元」，除以 100 就是「億元」。例如 312,767 百萬元 ≈ 3,128 億元，441,184 百萬元 ≈ 4,412 億元，和圖卡上的數字一致。

表下的附註很重要：這裡的金額是「法定預算」，不含第二預備金和追加預算；107 和 111 年度另外含行政院統籌編列的軍人調薪。`,
      },
      {
        source: 'mnd-budget-stats-98-107',
        stance: 'context',
        summary:
          '舊版統計表的 107 年度國防預算為 323,143 百萬元（約 3,231 億元），與新版的 327,700 百萬元不同；差額來自新版納入的軍職人員調整待遇。',
        locator: '107 年度那一列',
      },
      {
        source: 'cna-2026-defense-trillion',
        stance: 'context',
        summary:
          '115 年度國防部主管部分編列 5,614 億元，加計特別預算、非營業特種基金等，規模達 8,060 億元；再依北約標準納入退輔會退休給付及海巡署支出，共 9,495 億元。',
      },
      {
        source: 'udn-2026-defense-breakdown',
        stance: 'context',
        summary:
          '116 年度國防部主管歲出編列 6,919 億元，比 115 年度增加約 1,305 億元；連同特別預算、特種基金並依北約標準計算，整體規模達 1 兆 1,225 億元。',
      },
    ],
  },
  {
    slug: 'combat-water-120-per-bottle',
    statement: '國防部買戰備水，一瓶要 120 元。',
    raisedBy: ['kmt', 'online'],
    raisedByNote: '國民黨立委馬文君 2025 年 10 月審韌性特別預算時提出；之後網路圖卡也引用',
    verdict: 'partly-true',
    verdictSummary:
      '「預算編一瓶 120 元」是真的：2025 年的韌性特別預算中，國防部用近 8 億元、以每瓶約 120 元估價，編列效期 5 年的長效瓶裝水。但「實際買一瓶 120 元」不是：被質疑後國防部重新訪價、招標，最後由 3 家國內廠商以每瓶 35 元得標。',
    context: `這件事要分成兩個時間點來看。

編預算時（2025 年 10 月）：國防部說，以前國軍的戰備水效期大約 1 年，這次要買的是效期 5 年以上的特殊規格，價格是參考日本長效水進口到台灣的價格估算的。當時就有媒體查到，日本電商上的 5 年保存水一瓶只要三、四十元，估價明顯偏高。國防部當場表示，國內廠商也做得出來，會再訪價調整。

實際採購時（2026 年 7 月）：決標價每瓶 35 元，比原本的估價低了約七成。

所以兩邊的說法都有道理：馬文君認為，如果沒有立法院質疑，可能就照 120 元的價格浪費下去，要求追究估價責任；國防部則會說，預算本來就只是上限，最後是依招標結果付錢。比較公允的結論是：最初的估價確實太草率，而這個問題是在預算審查和招標過程中被修正的。

圖卡把這件事列為「政府沒說清楚」的疑問，但國防部對估價方式和後續調整都有公開說明；說明能不能讓人接受，是另一回事。`,
    evidence: [
      {
        source: 'money-2025-chair-water',
        stance: 'supports',
        summary:
          '國防部為囤儲戰備水編列近 8 億元，購買 500cc 特規瓶裝水，每瓶單價預估約 120 元；媒體查到日本購物網站上可保存 5 年的 500cc 飲用水，每瓶平均約 38 元。',
      },
      {
        source: 'udn-2025-water-mnd',
        stance: 'context',
        summary:
          '國防部說明，以往戰備瓶裝水效期約 1 年，這次要採購效期 5 年的特規飲用水；當初參考日本長效水進口價格估算，訪商後發現國內廠商也能生產，將再調整。',
      },
      {
        source: 'newslens-2025-water',
        stance: 'context',
        summary:
          '馬文君認為台灣水資源充足、效期一年的瓶裝水就夠用；國防部長顧立雄回應，國軍採守勢作戰，儲備長效飲用水是維持作戰韌性的必要措施，並參考了美國、挪威等國的做法。',
      },
      {
        source: 'udn-2026-water-35',
        stance: 'refutes',
        summary:
          '戰備水最後由 3 家國內廠商得標，決標價每瓶 35 元。馬文君認為不能以「估價不準」帶過，要求國防部說明當初的訪價和審核過程。',
      },
    ],
  },
  {
    slug: 'odd-vendors-win-military-tenders',
    statement: '茶葉行、室內裝修公司、賣鞋的公司，都標到了國防部的採購案。',
    raisedBy: ['kmt'],
    raisedByNote: '國民黨立委王鴻薇、徐巧芯、馬文君，桃園市議員凌濤等，2025 年 12 月起',
    verdict: 'true',
    verdictSummary:
      '三個案例都是真的：資本額 10 萬元的鴻璋茶業標到海軍伺服器維護案；福麥國際（室內裝修起家）標到約 5.9 億元的 RDX 炸藥案；以皮鞋、運動鞋為主的大石國際標到約 2 億元的 5.56 公厘底火案。不過三案結果不同：福麥沒能交貨、已被解約罰款；大石已提前交貨並驗收合格；茶業公司的維護案，國防部強調重點在於有沒有依約完成、通過驗收。',
    context: `「公司名字聽起來不像軍火商」本身不違法。國防部採購國內做不出來的東西時，用公開招標讓貿易商去國外買（內購外貨），投標資格只有三項：合法登記、有「國際貿易業」營業項目、納稅證明。福麥和大石都是在投標前不久才新增相關營業項目的。

國防部的立場：這套資格二十年來都一樣，把關靠的是押標金（3%）、履約保證金（5%）、出口國的輸出許可，以及交貨後依美軍標準的品質檢驗；廠商做不到就解約、沒收保證金、停權，國防部不用付一毛錢。所以「公司叫什麼名字、資本額多少」不是重點。

批評者的立場：門檻太低，讓沒有經驗的公司也能進來；福麥案就證明了風險，國防部事前沒確認廠商拿得到輸出許可，結果延誤了採購。大石從變更登記到得標只花 41 天，也被質疑過程不尋常，凌濤已向台北地檢署告發；大石則表示完全合法、已履約完畢，並對凌濤提告。截至查閱日，我們沒有查到檢方的偵查結果。

所以這個說法的「事實」部分正確，但「這代表採購有弊端」是另一個需要證據的說法，目前只有福麥案確定沒能履約，是否涉及不法尚無定論。`,
    evidence: [
      {
        source: 'udn-2025-tea-koo',
        stance: 'supports',
        summary:
          '海軍司令部的伺服器及維護標案，由高雄一間資本額 10 萬元的鴻璋茶業公司得標；國防部長顧立雄表示，包商只要符合規定，不需要管名字與地址。',
      },
      {
        source: 'udn-2025-tea-acceptance',
        stance: 'context',
        summary:
          '國防部說明，海軍確認該案是系統維護、不是機敏專案，資料也不在其中；國防部長強調，履約完畢、驗收結案才是重點。立委則質疑該公司過去的負責人曾有偽造投標資格的紀錄。',
      },
      {
        source: 'udn-2025-fumai-mnd',
        stance: 'context',
        summary:
          'RDX 炸藥案兩次開標都只有福麥一家投標；國防部說明，該公司經經濟部核准的營業項目有化學原料批發業、國際貿易業等 16 項，不是只有室內裝修。',
      },
      {
        source: 'udn-2026-fumai-terminated',
        stance: 'supports',
        summary:
          '福麥無法取得 RDX 產地國的輸出許可，國防部已解約，沒入履約保證金及逾期罰款合計 8,398 萬元，並處分停權、刊登不良廠商。',
      },
      {
        source: 'newtalk-2025-dashi-mnd',
        stance: 'supports',
        summary:
          '大石國際以約 2.05 億元得標 5.56 公厘底火案；國防部說明，該公司已於 114 年 2 月提前交貨，軍備局 205 廠 3 月驗收合格，已結算付款。',
      },
      {
        source: 'udn-2025-dashi-complaint',
        stance: 'context',
        summary:
          '凌濤質疑大石國際從變更商業登記到得標只花 41 天，並向檢方告發；大石國際透過律師聲明，公司符合國際貿易業投標資格、已履約完畢，將對不實言論提告。',
      },
      {
        source: 'udn-2025-mnd-qualifications',
        stance: 'context',
        summary:
          '國防部專案報告指出，近 5 年 6 件火藥原物料採購都採公開招標、內購外貨，廠商資格訂為合法登記、國際貿易業、納稅證明 3 項；投標繳預算 3% 押標金，得標後繳 5% 履約保證金，交貨後依美軍標準檢驗合格才付款。',
      },
      {
        source: 'newtalk-2025-koo-20-years',
        stance: 'context',
        summary:
          '顧立雄表示，往前溯查 20 年，所有彈藥標案的廠商資格都一樣；廠商若無法通過檢驗，會被解約、沒收保證金，國防部不需付錢。',
      },
    ],
  },
  {
    slug: 'government-never-explained-special-budget',
    statement: '政府從來沒有說明，為什麼年度國防預算之外，還需要額外的 1.25 兆元特別預算。',
    raisedBy: ['online'],
    raisedByNote: '網路流傳的資訊圖卡，以疑問句「為何還需要額外 1.25 兆？」呈現',
    verdict: 'false',
    verdictSummary:
      '國防部有公開說明過理由，也開過機密會議向立委報告：年度預算的軍事投資要先付已經在執行的案子，放不下新的急迫需求；把 8 年的新需求另外用特別預算編，可以有穩定的資金來源，也比較不會排擠教育、社福等預算。這些理由能不能說服人，是另一個問題，在野黨就不接受，但「沒有說明」不符合事實。',
    context: `這是一個「把評價包裝成事實」的例子。「政府說清楚了嗎？」這種疑問句，會讓讀者以為政府什麼都沒講，但實際上，國防部在 2026 年上半年多次向立法院提出書面報告，也開過機密會議。

國防部的理由：
1. 年度預算的軍事投資，要優先付已經在執行的「持續案」，另外還有 163 個持續案在未來 3 年進入付款高峰，約需 5,700 億元，沒有空間再放大量新案。
2. 未來 8 年的新興急迫需求約 1.25 兆元，用特別預算分開編，資金比較穩定，也比較不會排擠民生預算。

在野黨的理由：
1. 特別條例一次授權 8 年，立法院逐年監督的空間變小。
2. 部分項目（例如無人機）應該回到年度預算，逐年審查。
3. 機密報告的內容外界無法檢驗；國防部長也公開表示，國民黨立委出席機密會議的人數很少。

所以真正的爭議是「理由夠不夠好」，而不是「有沒有說明」。這部分屬於價值判斷，我們不給判定。`,
    evidence: [
      {
        source: 'udn-2026-special-budget-reason',
        stance: 'refutes',
        summary:
          '國防部專案報告表示，未來 8 年新興急迫需求共 1 兆 2,500 億元；若全數放進總預算會限縮財政彈性，透過特別預算與年度預算分離，可確保急迫裝備有穩定資金，避免排擠教育、社福等預算。',
      },
      {
        source: 'wantrich-2026-annual-priority',
        stance: 'refutes',
        summary:
          '國防部送立法院的專案報告指出，115 年度國防部公務預算雖然是歷年最高，但軍事投資預算要以持續案為優先，因此規劃以 1.25 兆元為上限分年投入。',
      },
      {
        source: 'wantrich-2026-163-cases',
        stance: 'context',
        summary:
          '國防部書面報告指出，1.25 兆特別預算之外，還有重大持續案等 163 案，未來 3 年面臨交運付款高峰，預算需求約 5,700 億元。',
      },
      {
        source: 'udn-2026-secret-briefing',
        stance: 'context',
        summary:
          '立法院外交及國防委員會曾舉行秘密會議，由國防部長報告特別條例的規劃；國防部長事後表示，國民黨團只有一位立委在場，若立委願意聽完機密報告，相信會支持。',
      },
      {
        source: 'udn-2026-drones-annual',
        stance: 'context',
        summary:
          '國民黨和民眾黨主張無人載具應回歸年度預算、接受立法院逐年審查，並質疑與經濟部的無人載具產業計畫重複編列。',
      },
    ],
  },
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
    slug: 'defense-budget-cut-99-8-percent',
    statement: '國防預算被刪了 99.8%。',
    raisedBy: ['online'],
    raisedByNote: '2026 年 12 月初網路流傳的說法，源自國防創新小組（DIO）預算的刪凍提案',
    verdict: 'false',
    verdictSummary:
      '99.8% 是「國防創新小組」這一個單位、約 2.5 億元預算的「提案」刪凍比例，不是整個國防預算，也還沒通過。國民黨立委馬文君提案刪除和凍結這幾案幾乎全部的預算，委員會裁示保留、讓國防部繼續溝通。2.5 億元約占 116 年度國防部主管預算 6,919 億元的 0.04%。',
    context: `「國防創新小組預算被提案刪凍約 99.8%」這句話是對的；把它說成「國防預算被刪了 99.8%」就錯了，錯在兩個地方：

一、範圍：只有國防創新小組（DIO）的幾個案子。DIO 負責把民間的新科技（例如各種無人機）小量買進來測試，再決定要不要大量採購。

二、進度：只是提案，還沒有決定。委員會在 12 月 2、3 日把這幾案「保留」，要等第二輪協商。

數字有兩個版本：12 月 2 日的報導是 5 案、編列約 2.49 億元，提案刪除約 2.445 億元、凍結 400 萬元，只留 50 萬元；12 月 3 日的報導是 6 案、約 2.56 億元，提案刪除約 2.515 億元、凍結 400 萬元。兩種算法的刪凍比例都約 99.8%（只算刪除約 98%）。

那整個國防預算被提案刪凍多少？
- 馬文君一人提 266 案，擬減列約 50.2 億元、凍結約 458.6 億元，合計約 509 億元，約占國防部主管預算的 7.4%；其中刪除只占約 0.7%。
- 其他立委也有提案，但很多是針對同一筆預算（例如潛艦國造後續艦約 200 億元，就有兩位立委都提全數凍結），會併案處理，所以不能直接相加。
- 實際處理結果：第一天處理完陸軍、海軍，凍結 136 案、約 170.6 億元，減列只有 2 案、約 280 萬元，另有 45 案保留。

雙方的立場：馬文君認為這些都是實驗性質的採購，若是成熟產品可以直接買，並表示所有刪凍都有具體理由；民進黨立委王定宇則批評動輒全刪全凍。比較公允的看法是，國防部有責任說明這些測試採購的必要性和成果，提案刪除的一方也應說明刪除後要怎麼驗證新技術。最後結果出來後，我們會更新。`,
    evidence: [
      {
        source: 'newtalk-2026-dio',
        stance: 'refutes',
        summary:
          '國防創新小組其中 5 案編列 2 億 4,900 萬元，馬文君提案刪除 2 億 4,450 萬元、凍結 400 萬元，只保留 50 萬元；主席王義川裁示這 5 案暫時保留，國防部繼續與委員溝通。',
      },
      {
        source: 'udn-2026-dio-dispute',
        stance: 'context',
        summary:
          '報導另以 6 案、約 2 億 5,600 萬元計算，馬文君提案刪除 2 億 5,150 萬元、凍結 400 萬元，召委裁示保留；王定宇批評動輒全刪全凍，馬文君回應所有刪凍都有具體理由。',
      },
      {
        source: 'shotnews-2026-all-proposals',
        stance: 'context',
        summary:
          '國防部主管預算共有 631 件提案，國民黨立委提出 510 案；馬文君一人提 266 案，擬減列約 50.2 億元、凍結約 458.6 億元。',
      },
      {
        source: 'ltn-2026-day1-result',
        stance: 'refutes',
        summary:
          '委員會首日完成通案及陸軍、海軍預算第一輪處理，凍結 136 案、合計約 170.6 億元，減列僅 2 案、約 280 萬元，另有 45 案保留或不處理。',
      },
    ],
  },
  {
    slug: 'apache-simulator-overspent-586x',
    statement:
      '陸軍阿帕契直升機模擬器維持案，立法院只通過 14.8 萬元，陸軍卻付給美方 8,675 萬元，超支 586 倍。',
    raisedBy: ['kmt'],
    raisedByNote: '國民黨立委馬文君，2026 年 12 月 2 日審查 116 年度國防預算時提出',
    verdict: 'true',
    verdictSummary:
      '數字屬實，國防部長顧立雄也承認「專案管理有行政疏失」，會檢討處分。但「違法」與否仍有爭議：國防部說錢是在同一個預算科目、同一種用途裡調用的，沒有違反《預算法》；馬文君認為沒經立法院同意、也沒提追加預算，就是侵害預算審查權。委員會最後凍結 116 年度這個案子 2,000 萬元。',
    context: `這件事常被說成「國防部多繳錢給美國」，比較精確的說法是：「陸軍付給美方的錢，遠超過立法院在這個項目上通過的金額」。差額是從同一個預算科目裡的其他錢挪過來的，不是額外多花出去的錢。至於美方的帳單本身合不合理，目前的報導都沒有說明。

為什麼「有疏失」卻可能「沒違法」？這要看預算是管到哪一層：
1. 立法院通過的預算，是按「科目」管的（機關→業務計畫→用途別科目，例如「後勤及通資業務」下的某一類費用）。預算書裡每個科目底下列的個別案子，是說明這筆錢打算怎麼用。
2. 《預算法》第 63 條規範的是「流用」，也就是把錢從一個用途別科目移到另一個用途別科目，有比例上限，而且「經立法院審議刪除或刪減之預算項目不得流用」。
3. 國防部的說法是，這筆錢是在「同一科目、同一用途」裡面調整（勻支），沒有跨科目，所以不算第 63 條的流用，也就沒有違法。
4. 馬文君的說法是，立法院審查時只同意這個案子 14.8 萬元，陸軍不提追加預算就花了 8,675 萬元，等於架空立法院的審查，已經把案子移送審計部調查。

目前還不清楚的關鍵：115 年度這個案子為什麼只有 14.8 萬元？是行政院原本就只編這麼多，還是被立法院刪減的？如果是後者，依主計總處的執行原則，被立法院刪減的「特定業務或計畫項目」也在不得流用的範圍內，國防部「沒違法」的說法就比較站不住腳。我們查到的報導都沒有交代這一點，所以「是否違法」我們判定為尚無定論，等審計部的結果出來再更新。

同一天還有另一件類似的事：參謀本部「UPS 鎳鎘電池環保清運案」，115 年度原編 2,380 萬元、被立法院減列，國防部卻在未經同意下改成 3 年期、總經費 4,430 萬元。國防部官員承認是編預算書時的疏忽並道歉，委員會凍結 900 萬元。兩件事的共通點是：國防部的預算書和實際執行對不起來，國防部也承認是自己的疏失。`,
    evidence: [
      {
        source: 'udn-2026-apache-koo',
        stance: 'supports',
        summary:
          '國防部長顧立雄承認阿帕契模擬器維持案在專案管理上有行政疏失，國防部會檢討並適切處分；但強調全案是在同科目、同一用途、同一目別下勻支，沒有違反預算法。',
      },
      {
        source: 'ettoday-2026-apache',
        stance: 'supports',
        summary:
          '馬文君指出，115 年度立法院只通過這個案子 14 萬 8,000 元，陸軍卻在未經立法院同意、也沒有提出追加預算的情況下，付給美方 8,675 萬 1,000 元。陸軍在後勤及通資業務中，為這個軍購案共編列約 1 億 4,361 萬元，分兩個年度執行，116 年度編列約 9,564 萬元。',
      },
      {
        source: 'nextapple-2026-apache-freeze',
        stance: 'context',
        summary:
          '馬文君原本提案刪減 8,000 萬元、凍結 1,000 萬元，經委員會討論後改為凍結 2,000 萬元，國防部要提出書面報告並經同意後才能動支。',
      },
      {
        source: 'law-budget-act-63',
        stance: 'context',
        summary:
          '《預算法》第 63 條：各機關歲出分配預算中，同一計畫或業務科目下的用途別科目之間可以流用，但有比例上限，不得流用為用人經費，經立法院審議刪除或刪減的預算項目也不得流用。',
        locator: '第 63 條',
        explanation: `這一條管的是「跨用途別科目」移錢。國防部主張這次的錢沒有跨科目，所以不適用這一條。

但條文最後一句「經立法院審議刪除或刪減之預算項目不得流用」，是 2013 年立法院特別加上的，目的就是防止行政機關把立法院刪掉的錢再從別的地方補回來。這個案子的爭議點，就在於 14.8 萬元是不是立法院刪出來的結果。`,
      },
      {
        source: 'dgbas-2014-art63-principles',
        stance: 'context',
        summary:
          '主計總處的執行原則把「立法院審議刪除或刪減之預算項目」界定為：立法院對總預算各款、項、目、節科目下「特定業務或計畫項目」的減列，且不是授權行政機關自行調整的部分。',
        locator: '貳、一、（一）',
        quote:
          '以立法院對總預算案各款、項、目、節科目下特定業務或計畫項目之減列，且非屬授權行政機關自行調整者為範圍。',
        quoteLanguage: 'zh',
        explanation: `這段的意思是：如果立法院在審查時，具體指定刪減某個「特定業務或計畫項目」（例如某一個軍購案），那這個項目就受到保護，行政機關不能再流用錢補回去；如果立法院只是說「這個科目刪多少，你們自己調整」，就不在此限。

所以要判斷阿帕契案有沒有違法，需要先查 115 年度立法院審查紀錄：這個案子當初是不是被具體點名刪減。`,
      },
      {
        source: 'nownews-2026-ups-battery',
        stance: 'context',
        summary:
          '同一天的另一案：參謀本部 UPS 鎳鎘電池環保清運案，115 年度原編 2,380 萬元、被立法院減列，國防部未經同意改為 3 年期、總經費 4,430 萬元；國防部官員承認編預算書時疏忽並致歉，最後凍結 900 萬元。報導中付給美方的金額另一處寫作 8,661 萬元，與其他報導的 8,675 萬元不同。',
      },
    ],
  },
]
