/**
 * 議題頁：/topics/某個slug
 * 資料夾名稱 [slug] 的方括號代表「這段網址是變數」，
 * 例如 /topics/nuclear-power 進來時，params.slug 就是 'nuclear-power'。
 */
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { Paragraphs, PartyChips, VerdictBadge } from '@/components/ui'
import { getClaimsByTopic, getTopicBySlug } from '@/lib/data'
import { VERDICTS } from '@/lib/labels'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const topic = await getTopicBySlug((await params).slug)
  return { title: topic?.title ?? '找不到議題', description: topic?.summary }
}

export default async function TopicPage({ params }: Props) {
  const { slug } = await params
  const topic = await getTopicBySlug(slug)
  if (!topic) notFound() // 找不到或還是草稿 → 顯示 404

  const claims = await getClaimsByTopic(topic.id)

  // 統計每種查證結果有幾個，讓讀者一眼看到整體分布
  const tally = VERDICTS.map((v) => ({
    ...v,
    count: claims.filter((c) => c.verdict === v.value).length,
  })).filter((v) => v.count > 0)

  return (
    <article>
      <p className="breadcrumb">
        <Link href="/">議題</Link> / {topic.title}
      </p>
      <h1>{topic.title}</h1>
      <p className="lead">{topic.summary}</p>

      {topic.background && (
        <section className="prose box">
          <h2>背景</h2>
          <Paragraphs text={topic.background} />
        </section>
      )}

      <section>
        <h2>爭議點</h2>
        {tally.length > 0 && (
          <p className="tally">
            {tally.map((v) => (
              <span key={v.value}>
                <VerdictBadge verdict={v.value} /> × {v.count}
              </span>
            ))}
          </p>
        )}

        <ul className="claim-list">
          {claims.map((claim) => (
            <li key={claim.id}>
              <Link href={`/claims/${claim.slug}`} className="card claim-card">
                <div className="claim-card-top">
                  <VerdictBadge verdict={claim.verdict} />
                  <PartyChips parties={claim.raisedBy} />
                </div>
                <p className="claim-statement">「{claim.statement}」</p>
                <p className="muted">{claim.verdictSummary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
