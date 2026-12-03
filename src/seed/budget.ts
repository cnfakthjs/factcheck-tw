/**
 * 「預算刪凍」議題的示範內容（第二個議題）。
 *
 * 2026/12 拆分：只跟國防有關的爭議點搬到 defense.ts（「國防預算與採購」），
 * 這裡留下一般預算的爭議：凍結、總預算延宕、不關門條款、立委能不能加預算。
 *
 * 結構和 nuclear.ts 一樣：sources 是所有來源，claims 是爭議點。
 * 所有來源最後查閱日期：2026/12/03。
 */
import type { SeedClaim, SeedSource } from './nuclear'

export const BUDGET_ACCESSED_AT = '2026-12-03'

export const budgetTopic = {
  title: '預算刪凍',
  slug: 'budget-cuts',
  summary:
    '立法院刪了什麼、凍了什麼？「凍結」和「刪除」差在哪？總預算沒過，政府會不會停擺？把預算流程、法條和數字攤開來看。國防預算的爭議請見「國防預算與採購」。',
  background: `一、預算是怎麼來的？

中央政府的預算，由行政院編、立法院審。依《預算法》，行政院要在會計年度開始四個月前（也就是每年 8 月底）把總預算案送到立法院；立法院應該在年度開始一個月前（11 月底）審完，總統在 12 月中公布。

立法院審預算有三種常見做法：「減列」是直接刪掉一部分金額；「凍結」是錢先不給用，等行政機關提出報告、立法院同意後才「解凍」；「主決議」則是附帶要求行政機關做某些事，不直接動到金額。立法院只能刪、凍，不能幫行政院加錢，這是憲法第 70 條的規定（見爭議點「立委可以直接加錢」）。

二、總預算以外的預算

除了每年的「總預算」，還有兩種：「特別預算」是遇到國防緊急、重大災變等情況，在總預算之外另外編的，通常要先通過一部特別條例訂出上限；「追加預算」則是年度中途發現錢不夠，再補提的預算。

三、最近在吵什麼？

1. 115 年度總預算：2025 年 8 月送進立法院，因民眾黨提出復議等原因，直到 2026 年 4 月才交付委員會審查，8 月 14 日三讀，刪減 480 億元、凍結 348 億元。
2. 116 年度總預算：2026 年 8 月送進立法院，目前審查中。
3. 國防預算和軍購特別條例的刪凍，是目前最受關注的部分，另外整理在「國防預算與採購」議題。

「這些刪凍是在監督把關，還是在阻撓施政」屬於價值判斷，我們不給判定；下面查證的是雙方說法中可以被檢驗的數字和法律效果。`,
}

export const budgetSources: Record<string, SeedSource> = {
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
  'ey-116-budget': {
    title: '116 年度中央政府總預算案（行政院會議資料）',
    publisher: '行政院主計總處',
    type: 'government',
    screenshotPolicy: 'allowed',
    url: 'https://www.ey.gov.tw/File/989B5D4CEEF4C715?A=C',
    publishedAt: '2026-08-20',
  },
  'cna-2026-116-budget': {
    title: '116 年總預算歲出歲入雙破 3.9 兆 國防占 GDP 逾 3%',
    publisher: '中央社',
    type: 'news',
    screenshotPolicy: 'forbidden',
    url: 'https://cna.com.tw/news/aipl/202608200111.aspx',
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
