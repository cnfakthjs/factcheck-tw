/**
 * 前台用來「拿資料」的函式都放在這裡。
 *
 * 重要觀念：Payload 的 Local API（payload.find 等）在伺服器上執行時，
 * 預設會「略過存取控制」（overrideAccess: true），也就是什麼都看得到，包括草稿！
 * 所以前台查詢一定要自己加上 status = published 的條件，
 * 並設定 overrideAccess: false，讓存取規則照常運作。這裡雙重保險。
 */
import { getPayload } from 'payload'

import config from '@/payload.config'
import type { Claim, Correction, Evidence, Topic, User } from '@/payload-types'

async function payload() {
  return getPayload({ config: await config })
}

const PUBLISHED = { status: { equals: 'published' } } as const

export async function getTopics(): Promise<Topic[]> {
  const p = await payload()
  const res = await p.find({
    collection: 'topics',
    where: PUBLISHED,
    sort: 'order',
    depth: 0,
    overrideAccess: false,
    limit: 100,
  })
  return res.docs
}

export async function getTopicBySlug(slug: string): Promise<Topic | null> {
  const p = await payload()
  const res = await p.find({
    collection: 'topics',
    where: { and: [PUBLISHED, { slug: { equals: slug } }] },
    depth: 0,
    overrideAccess: false,
    limit: 1,
  })
  return res.docs[0] ?? null
}

export async function getClaimsByTopic(topicId: number): Promise<Claim[]> {
  const p = await payload()
  const res = await p.find({
    collection: 'claims',
    where: { and: [PUBLISHED, { topic: { equals: topicId } }] },
    sort: 'createdAt',
    depth: 0,
    overrideAccess: false,
    limit: 200,
  })
  return res.docs
}

export async function countClaimsByTopic(topicId: number): Promise<number> {
  const p = await payload()
  const res = await p.count({
    collection: 'claims',
    where: { and: [PUBLISHED, { topic: { equals: topicId } }] },
    overrideAccess: false,
  })
  return res.totalDocs
}

export async function getClaimBySlug(slug: string): Promise<Claim | null> {
  const p = await payload()
  const res = await p.find({
    collection: 'claims',
    where: { and: [PUBLISHED, { slug: { equals: slug } }] },
    depth: 1, // depth 1 = 把關聯的 topic 也一起抓出來（不然只會拿到 topic 的 id）
    overrideAccess: false,
    limit: 1,
  })
  return res.docs[0] ?? null
}

export async function getEvidenceForClaim(claimId: number): Promise<Evidence[]> {
  const p = await payload()
  const res = await p.find({
    collection: 'evidence',
    where: { claim: { equals: claimId } },
    sort: 'order',
    depth: 1, // 把 source 一起抓出來
    overrideAccess: false,
    limit: 200,
  })
  return res.docs
}

export async function getCorrectionsForClaim(claimId: number): Promise<Correction[]> {
  const p = await payload()
  const res = await p.find({
    collection: 'corrections',
    where: { claim: { equals: claimId } },
    sort: '-createdAt',
    depth: 0,
    overrideAccess: false,
    limit: 100,
  })
  return res.docs
}

/**
 * 「查核方法」頁要列出編輯的立場揭露。
 * 編輯資料本身不公開（users 的 read 需要登入），所以這裡刻意 overrideAccess，
 * 但只回傳名字和揭露內容，不會把 email 等資訊送到前台。
 */
export async function getEditorDisclosures(): Promise<Pick<User, 'id' | 'name' | 'disclosure'>[]> {
  const p = await payload()
  const res = await p.find({
    collection: 'users',
    where: { disclosure: { exists: true } },
    depth: 0,
    limit: 100,
    select: { name: true, disclosure: true },
  })
  return res.docs
    .filter((u) => u.disclosure?.trim())
    .map((u) => ({ id: u.id, name: u.name, disclosure: u.disclosure }))
}
