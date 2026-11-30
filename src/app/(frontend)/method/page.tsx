/**
 * 查核方法頁：公開我們怎麼選題、怎麼判定、錢從哪裡來、編輯的立場。
 * 「完全中立」做不到，但「透明、可以被檢驗」做得到，這一頁就是為了這件事。
 */
import React from 'react'

import { VerdictBadge } from '@/components/ui'
import { getEditorDisclosures } from '@/lib/data'
import { SOURCE_TYPES, VERDICTS } from '@/lib/labels'

export const dynamic = 'force-dynamic'
export const metadata = { title: '查核方法' }

export default async function MethodPage() {
  const editors = await getEditorDisclosures()

  return (
    <article className="prose">
      <h1>查核方法</h1>
      <p className="lead">
        我們不宣稱自己「完全中立」，因為沒有人做得到。我們能做的是把方法公開，讓你可以檢驗我們。
      </p>

      <h2>我們查什麼</h2>
      <ul>
        <li>只查「事實陳述」：可以用證據檢驗的說法，例如數字、日期、法律效果、誰說過什麼。</li>
        <li>
          不查「價值判斷」：例如「公投綁大選很糟糕」。這類意見我們會在詳細說明裡呈現雙方論點，但不給判定。
        </li>
        <li>說法盡量照原本的講法寫，不先改成容易反駁的版本。</li>
        <li>每個爭議點都標示說法是誰提出的，方便你檢查我們有沒有只查某一邊。</li>
      </ul>

      <h2>判定標準</h2>
      <ul className="plain">
        {VERDICTS.map((v) => (
          <li key={v.value}>
            <VerdictBadge verdict={v.value} />　{v.description}
          </li>
        ))}
      </ul>

      <h2>來源優先順序</h2>
      <p>
        優先使用一手資料，其次才是二手轉述。目前使用的來源類型有：
        {SOURCE_TYPES.map((t) => t.label).join('、')}。
        新聞報導會盡量交叉比對不同立場的媒體。所有證據摘要都用我們自己的話寫，原文引用不超過 60 字。
      </p>

      <h2>更正</h2>
      <p>
        錯了就是錯了。已發布的爭議點只要修改查證結果，系統會強制填寫原因，並自動在該頁留下公開紀錄，任何人都無法刪改。
      </p>

      <h2>資金</h2>
      <p>
        （請在這裡寫上你的資金政策，例如：不接受政府、政黨、政治人物的捐款，所有捐款金額與來源公開。）
      </p>

      <h2>編輯的立場揭露</h2>
      {editors.length === 0 ? (
        <p className="muted">編輯可以在後台的個人資料中填寫「立場揭露」，會顯示在這裡。</p>
      ) : (
        <ul>
          {editors.map((e) => (
            <li key={e.id}>
              <strong>{e.name}</strong>：{e.disclosure}
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
