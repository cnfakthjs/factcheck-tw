/**
 * 種子資料腳本：把示範內容寫進資料庫。
 * 執行方式：npm run seed
 *
 * 這個腳本可以重複執行：已經存在的資料（用 slug 或網址判斷）會跳過，不會重複建立。
 * 例外：
 *   - 議題的標題、摘要、背景說明，以這裡的檔案為準，每次執行都會更新。
 *   - 爭議點如果在檔案裡換了議題（例如從「預算刪凍」搬到「國防預算與採購」），
 *     會把它改掛到新議題；內容和證據不會動。
 * 要新增議題：在 seed 資料夾新增一個檔案（參考 budget.ts），再加進下面的 TOPICS 清單。
 */
import 'dotenv/config'
import { getPayload } from 'payload'

import config from '../payload.config'
import { BUDGET_ACCESSED_AT, budgetClaims, budgetSources, budgetTopic } from './budget'
import { applyUpdates } from './updates'
import {
  JUDICIARY_ACCESSED_AT,
  judiciaryClaims,
  judiciarySources,
  judiciaryTopic,
} from './judiciary'
import { DEFENSE_ACCESSED_AT, defenseClaims, defenseSources, defenseTopic } from './defense'
import { MIGRANTS_ACCESSED_AT, migrantsClaims, migrantsSources, migrantsTopic } from './migrants'
import {
  ACCESSED_AT,
  nuclearClaims,
  nuclearSources,
  nuclearTopic,
  type SeedClaim,
  type SeedSource,
} from './nuclear'

type SeedTopic = {
  topic: { title: string; slug: string; summary: string; background: string }
  sources: Record<string, SeedSource>
  claims: SeedClaim[]
  accessedAt: string
  order: number
}

// 所有要灌入的議題，order 是首頁排序
const TOPICS: SeedTopic[] = [
  {
    topic: nuclearTopic,
    sources: nuclearSources,
    claims: nuclearClaims,
    accessedAt: ACCESSED_AT,
    order: 1,
  },
  {
    topic: budgetTopic,
    sources: budgetSources,
    claims: budgetClaims,
    accessedAt: BUDGET_ACCESSED_AT,
    order: 2,
  },
  {
    topic: defenseTopic,
    sources: defenseSources,
    claims: defenseClaims,
    accessedAt: DEFENSE_ACCESSED_AT,
    order: 3,
  },
  {
    topic: judiciaryTopic,
    sources: judiciarySources,
    claims: judiciaryClaims,
    accessedAt: JUDICIARY_ACCESSED_AT,
    order: 4,
  },
  {
    topic: migrantsTopic,
    sources: migrantsSources,
    claims: migrantsClaims,
    accessedAt: MIGRANTS_ACCESSED_AT,
    order: 5,
  },
]

const payload = await getPayload({ config })
const log = (msg: string) => payload.logger.info(msg)

// ── 1. 第一個管理員帳號 ──────────────────────────────────
const email = process.env.SEED_ADMIN_EMAIL
const password = process.env.SEED_ADMIN_PASSWORD
if (email && password) {
  const existing = await payload.find({
    collection: 'users',
    where: { email: { equals: email } },
    limit: 1,
  })
  if (existing.totalDocs === 0) {
    await payload.create({
      collection: 'users',
      data: { email, password, name: '管理員', role: 'admin' },
    })
    log(`建立管理員帳號：${email}`)
  } else {
    log(`管理員帳號已存在，跳過：${email}`)
  }
} else {
  log('沒有設定 SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD，跳過建立管理員')
}

// ── 2. 逐一處理每個議題 ──────────────────────────────────
for (const { topic: topicData, sources, claims, accessedAt, order } of TOPICS) {
  log(`── 議題：${topicData.title} ──`)

  // 2-1. 議題本身
  const foundTopic = await payload.find({
    collection: 'topics',
    where: { slug: { equals: topicData.slug } },
    limit: 1,
  })
  const existingTopic = foundTopic.docs[0]
  let topic
  if (!existingTopic) {
    topic = await payload.create({
      collection: 'topics',
      data: { ...topicData, status: 'published', order },
    })
    log(`建立議題：${topicData.title}`)
  } else {
    // 已存在：只有文字和檔案不同時才更新（不動狀態和排序）
    const changed =
      existingTopic.title !== topicData.title ||
      existingTopic.summary !== topicData.summary ||
      existingTopic.background !== topicData.background
    topic = changed
      ? await payload.update({
          collection: 'topics',
          id: existingTopic.id,
          data: {
            title: topicData.title,
            summary: topicData.summary,
            background: topicData.background,
          },
        })
      : existingTopic
    log(changed ? `更新議題說明：${topicData.title}` : `議題已存在，沒有變動：${topicData.title}`)
  }

  // 2-2. 來源（用網址判斷是否已存在；不同議題可以共用同一個來源）
  const sourceIds: Record<string, number> = {}
  for (const [key, source] of Object.entries(sources)) {
    const found = await payload.find({
      collection: 'sources',
      where: { url: { equals: source.url } },
      limit: 1,
    })
    if (found.docs[0]) {
      sourceIds[key] = found.docs[0].id
      continue
    }
    const created = await payload.create({
      collection: 'sources',
      data: { ...source, accessedAt },
    })
    sourceIds[key] = created.id
  }
  log(`來源準備完成：${Object.keys(sourceIds).length} 筆`)

  // 2-3. 爭議點和證據
  for (const { evidence, ...claim } of claims) {
    const found = await payload.find({
      collection: 'claims',
      where: { slug: { equals: claim.slug } },
      limit: 1,
    })
    const existingClaim = found.docs[0]
    if (existingClaim) {
      // topic 可能是 id，也可能是展開的物件，兩種都處理
      const currentTopicId =
        typeof existingClaim.topic === 'object' ? existingClaim.topic?.id : existingClaim.topic
      if (currentTopicId !== topic.id) {
        await payload.update({
          collection: 'claims',
          id: existingClaim.id,
          data: { topic: topic.id },
        })
        log(`爭議點改掛到「${topicData.title}」：${claim.slug}`)
      } else {
        log(`爭議點已存在，跳過：${claim.slug}`)
      }
      continue
    }

    const created = await payload.create({
      collection: 'claims',
      data: { ...claim, topic: topic.id, status: 'published', reviewedAt: accessedAt },
    })

    for (const [i, item] of evidence.entries()) {
      const sourceId = sourceIds[item.source]
      if (!sourceId) throw new Error(`找不到來源 ${item.source}（爭議點 ${claim.slug}）`)
      await payload.create({
        collection: 'evidence',
        data: { ...item, claim: created.id, source: sourceId, order: i },
      })
    }
    log(`建立爭議點：${claim.slug}（${evidence.length} 筆證據）`)
  }
}

// ── 3. 已發布爭議點的後續更新（見 updates.ts）──────────────
await applyUpdates(payload, log)

log('完成！')
process.exit(0)
