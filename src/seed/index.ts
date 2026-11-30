/**
 * 種子資料腳本：把示範內容寫進資料庫。
 * 執行方式：npm run seed
 *
 * 這個腳本可以重複執行：已經存在的資料（用 slug 或網址判斷）會跳過，不會重複建立。
 */
import 'dotenv/config'
import { getPayload } from 'payload'

import config from '../payload.config'
import { ACCESSED_AT, nuclearClaims, nuclearSources, nuclearTopic } from './nuclear'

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

// ── 2. 議題 ──────────────────────────────────────────────
async function upsertTopic() {
  const found = await payload.find({
    collection: 'topics',
    where: { slug: { equals: nuclearTopic.slug } },
    limit: 1,
  })
  if (found.docs[0]) {
    log(`議題已存在，跳過：${nuclearTopic.title}`)
    return found.docs[0]
  }
  log(`建立議題：${nuclearTopic.title}`)
  return payload.create({
    collection: 'topics',
    data: { ...nuclearTopic, status: 'published', order: 1 },
  })
}
const topic = await upsertTopic()

// ── 3. 來源（用網址判斷是否已存在）───────────────────────
const sourceIds: Record<string, number> = {}
for (const [key, source] of Object.entries(nuclearSources)) {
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
    data: { ...source, accessedAt: ACCESSED_AT },
  })
  sourceIds[key] = created.id
}
log(`來源準備完成：${Object.keys(sourceIds).length} 筆`)

// ── 4. 爭議點和證據 ──────────────────────────────────────
for (const { evidence, ...claim } of nuclearClaims) {
  const found = await payload.find({
    collection: 'claims',
    where: { slug: { equals: claim.slug } },
    limit: 1,
  })
  if (found.docs[0]) {
    log(`爭議點已存在，跳過：${claim.slug}`)
    continue
  }

  const created = await payload.create({
    collection: 'claims',
    data: { ...claim, topic: topic.id, status: 'published', reviewedAt: ACCESSED_AT },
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

log('完成！')
process.exit(0)
