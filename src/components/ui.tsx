/**
 * 前台會重複用到的小元件。
 * React 元件就是「會回傳一段畫面的函式」，可以像 HTML 標籤一樣重複使用。
 */
import React from 'react'

import { PARTIES, VERDICTS, labelOf } from '@/lib/labels'

/** 查證結果的徽章，例如「⚠️ 部分正確」 */
export function VerdictBadge({ verdict }: { verdict: string | null | undefined }) {
  const v = VERDICTS.find((item) => item.value === verdict)
  if (!v) return null
  return (
    // className 裡的 verdict-xxx 對應到 styles.css 裡不同的顏色
    <span className={`badge verdict-${v.value}`}>{v.label}</span>
  )
}

/** 「這個說法是誰提出的」的小標籤 */
export function PartyChips({ parties }: { parties: string[] | null | undefined }) {
  if (!parties?.length) return null
  return (
    <span className="chips">
      {parties.map((p) => (
        <span key={p} className={`chip party-${p}`}>
          {labelOf(PARTIES, p)}
        </span>
      ))}
    </span>
  )
}

/**
 * 把後台輸入的純文字變成段落：空一行 = 新段落。
 * 這樣編輯不用學任何語法，直接打字就好。
 */
export function Paragraphs({ text }: { text: string | null | undefined }) {
  if (!text?.trim()) return null
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .map((para) => para.trim())
        .filter(Boolean)
        .map((para, i) => (
          // pre-line：保留段落內的單一換行（例如條列 1. 2. 3.），編輯在後台怎麼換行，前台就怎麼顯示
          <p key={i} className="pre-line">
            {para}
          </p>
        ))}
    </>
  )
}

/** 把日期顯示成台灣習慣的 2026/11/30 */
export function formatDate(value: string | null | undefined): string {
  if (!value) return ''
  return new Intl.DateTimeFormat('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Asia/Taipei',
  }).format(new Date(value))
}
