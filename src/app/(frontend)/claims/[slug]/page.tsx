/**
 * 爭議點頁：/claims/某個slug
 * 這是網站最核心的一頁：說法 → 結論 → 支持與反駁的證據 → 來源 → 更正紀錄。
 */
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { Paragraphs, PartyChips, VerdictBadge, formatDate } from '@/components/ui'
import { getClaimBySlug, getCorrectionsForClaim, getEvidenceForClaim } from '@/lib/data'
import { SOURCE_TYPES, STANCES, VERDICTS, labelOf } from '@/lib/labels'
import type { Evidence, Media, Source, Topic } from '@/payload-types'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const claim = await getClaimBySlug((await params).slug)
  return { title: claim?.statement ?? '找不到爭議點', description: claim?.verdictSummary }
}

/**
 * 因為查詢時用了 depth: 1，關聯欄位會是「完整物件」；
 * 但 TypeScript 不知道，它認為也可能只是一個 id 數字。
 * 這個小函式幫忙判斷：是物件就回傳物件，是數字就回傳 null。
 */
function populated<T extends object>(value: T | number | null | undefined): T | null {
  return value && typeof value === 'object' ? value : null
}

function EvidenceItem({ item }: { item: Evidence }) {
  const source = populated<Source>(item.source)
  const screenshot = populated<Media>(item.screenshot)
  const isForeign = item.quoteLanguage && item.quoteLanguage !== 'zh'
  return (
    <li className="evidence">
      <p>{item.summary}</p>

      {item.quote && (
        // lang 屬性告訴瀏覽器這段是什麼語言，字型和朗讀都會比較正確
        <blockquote lang={isForeign ? item.quoteLanguage! : 'zh-Hant'}>
          <p className="quote-original">「{item.quote}」</p>
          {isForeign && item.quoteTranslation && (
            <p className="quote-translation">中譯：{item.quoteTranslation}</p>
          )}
        </blockquote>
      )}

      {screenshot?.url && (
        <figure className="screenshot">
          {/* 圖片放在自己的伺服器上，用一般 img 標籤即可 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={screenshot.url} alt={screenshot.alt} loading="lazy" />
          {item.screenshotCredit && <figcaption>圖片來源：{item.screenshotCredit}</figcaption>}
        </figure>
      )}

      {item.explanation && (
        <div className="explanation">
          <strong>怎麼讀這份資料：</strong>
          <Paragraphs text={item.explanation} />
        </div>
      )}

      {source && (
        <p className="source-line">
          <span className="chip">{labelOf(SOURCE_TYPES, source.type)}</span>{' '}
          <a href={source.url} target="_blank" rel="noopener noreferrer">
            {source.title}
          </a>
          <span className="muted">
            {' '}
            — {source.publisher}
            {source.publishedAt && `，${formatDate(source.publishedAt)}`}
            {item.locator && `，${item.locator}`}
          </span>
        </p>
      )}
    </li>
  )
}

export default async function ClaimPage({ params }: Props) {
  const { slug } = await params
  const claim = await getClaimBySlug(slug)
  if (!claim) notFound()

  const [evidence, corrections] = await Promise.all([
    getEvidenceForClaim(claim.id),
    getCorrectionsForClaim(claim.id),
  ])
  const topic = populated<Topic>(claim.topic)

  // 依照「支持／反駁／脈絡」分組，讓兩邊的證據並排呈現
  const groups = STANCES.map((stance) => ({
    ...stance,
    items: evidence.filter((e) => e.stance === stance.value),
  })).filter((g) => g.items.length > 0)

  // 所有被引用的來源（去除重複），列在頁面最下面
  const sources = new Map<number, Source>()
  for (const e of evidence) {
    const s = populated<Source>(e.source)
    if (s) sources.set(s.id, s)
  }

  return (
    <article>
      <p className="breadcrumb">
        <Link href="/">議題</Link>
        {topic && (
          <>
            {' / '}
            <Link href={`/topics/${topic.slug}`}>{topic.title}</Link>
          </>
        )}
      </p>

      <header className="claim-header">
        <p className="muted">
          被查證的說法 <PartyChips parties={claim.raisedBy} />
          {claim.raisedByNote && <span>（{claim.raisedByNote}）</span>}
        </p>
        <h1>「{claim.statement}」</h1>
        <div className="verdict-box">
          <VerdictBadge verdict={claim.verdict} />
          <p>{claim.verdictSummary}</p>
          {claim.reviewedAt && (
            <p className="muted small">最後查證：{formatDate(claim.reviewedAt)}</p>
          )}
        </div>
      </header>

      {claim.context && (
        <section className="prose">
          <h2>詳細說明</h2>
          <Paragraphs text={claim.context} />
        </section>
      )}

      <section>
        <h2>證據</h2>
        {groups.length === 0 && <p className="muted">尚未整理證據。</p>}
        <div className="evidence-groups">
          {groups.map((group) => (
            <div key={group.value} className={`evidence-group stance-${group.value}`}>
              <h3>{group.label}</h3>
              <ul>
                {group.items.map((item) => (
                  <EvidenceItem key={item.id} item={item} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>所有來源（{sources.size}）</h2>
        <ol className="source-list">
          {[...sources.values()].map((s) => (
            <li key={s.id}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.title}
              </a>
              <span className="muted">
                {' '}
                — {s.publisher}，{labelOf(SOURCE_TYPES, s.type)}
                {s.publishedAt && `，${formatDate(s.publishedAt)}`}
              </span>
              {s.note && <div className="muted small">備註：{s.note}</div>}
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>更正與更新紀錄</h2>
        {corrections.length === 0 ? (
          <p className="muted">這個爭議點發布後沒有修改過。</p>
        ) : (
          <ul className="corrections">
            {corrections.map((c) => (
              <li key={c.id}>
                <strong>{formatDate(c.createdAt)}</strong>：
                {c.previousVerdict === c.newVerdict
                  ? `內容更新（查證結果維持「${labelOf(VERDICTS, c.newVerdict)}」）`
                  : `${labelOf(VERDICTS, c.previousVerdict)} → ${labelOf(VERDICTS, c.newVerdict)}`}
                。{c.note}
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  )
}
