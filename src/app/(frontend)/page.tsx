/**
 * 首頁：列出所有已發布的議題。
 *
 * 這是一個「伺服器元件」（Server Component）：程式在伺服器上執行，
 * 直接查資料庫、組好 HTML 再送到瀏覽器，所以讀者的瀏覽器不需要等 API。
 */
import Link from 'next/link'
import React from 'react'

import { countClaimsByTopic, getTopics } from '@/lib/data'

// 每次有人打開頁面都重新查資料庫，後台一改，前台馬上看得到
export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const topics = await getTopics()

  // Promise.all = 同時查好幾個議題的爭議點數量，比一個一個查快
  const counts = await Promise.all(topics.map((t) => countClaimsByTopic(t.id)))

  return (
    <>
      <section className="hero">
        <h1>把爭議攤開來看</h1>
        <p>
          每一個在吵的說法，我們都去找原始資料：判決書、政府報告、開票結果、新聞報導。
          結論和證據放在一起，你可以自己判斷我們查得對不對。
        </p>
      </section>

      {topics.length === 0 ? (
        <p className="muted">目前還沒有已發布的議題。</p>
      ) : (
        <section className="card-grid">
          {topics.map((topic, i) => (
            <Link key={topic.id} href={`/topics/${topic.slug}`} className="card topic-card">
              <h2>{topic.title}</h2>
              <p>{topic.summary}</p>
              <span className="muted">{counts[i]} 個爭議點 →</span>
            </Link>
          ))}
        </section>
      )}
    </>
  )
}
