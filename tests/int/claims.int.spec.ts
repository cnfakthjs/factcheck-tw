// @vitest-environment node
// ↑ 這是資料庫測試，不需要模擬瀏覽器（jsdom），用 node 環境處理檔案上傳才正常
/**
 * 整合測試：直接對資料庫跑，確認「更正紀錄」的規則真的有效。
 * 執行：npm run test:int（需要資料庫在跑）
 *
 * 測試的寫法：準備資料 → 做一個動作 → 檢查結果是不是我們預期的。
 */
import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import config from '@/payload.config'

let payload: Payload
let topicId: number
let claimId: number
const slug = `test-claim-${Date.now()}`

describe('爭議點的更正紀錄', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
    const topic = await payload.create({
      collection: 'topics',
      data: {
        title: '測試議題',
        slug: `test-topic-${Date.now()}`,
        summary: '測試用',
        status: 'draft',
      },
    })
    topicId = topic.id
    const claim = await payload.create({
      collection: 'claims',
      data: {
        statement: '測試說法',
        slug,
        topic: topicId,
        raisedBy: ['other'],
        verdict: 'true',
        verdictSummary: '測試',
        status: 'published',
      },
    })
    claimId = claim.id
  })

  afterAll(async () => {
    // 測試完把資料清掉，不要污染資料庫
    await payload.delete({ collection: 'corrections', where: { claim: { equals: claimId } } })
    await payload.delete({ collection: 'claims', id: claimId })
    await payload.delete({ collection: 'topics', id: topicId })
  })

  it('已發布的爭議點改結果卻沒寫原因，會被擋下來', async () => {
    await expect(
      payload.update({ collection: 'claims', id: claimId, data: { verdict: 'false' } }),
    ).rejects.toThrow(/修改原因/)
  })

  it('有寫原因就能修改，並自動產生一筆更正紀錄', async () => {
    await payload.update({
      collection: 'claims',
      id: claimId,
      data: { verdict: 'false', changeNote: '找到新的官方資料' },
    })

    const corrections = await payload.find({
      collection: 'corrections',
      where: { claim: { equals: claimId } },
    })
    expect(corrections.totalDocs).toBe(1)
    expect(corrections.docs[0].previousVerdict).toBe('true')
    expect(corrections.docs[0].newVerdict).toBe('false')
    expect(corrections.docs[0].note).toBe('找到新的官方資料')

    // 修改原因用完後要被清空，下次修改才不會沿用舊的理由
    const claim = await payload.findByID({ collection: 'claims', id: claimId })
    expect(claim.changeNote).toBeFalsy()
  })

  it('結果沒變但有寫修改原因，會留下一筆「內容更新」紀錄', async () => {
    await payload.update({
      collection: 'claims',
      id: claimId,
      data: { verdictSummary: '補上最新數字', changeNote: '委員會審完，補上結果' },
    })
    const corrections = await payload.find({
      collection: 'corrections',
      where: { claim: { equals: claimId } },
      sort: 'createdAt',
    })
    expect(corrections.totalDocs).toBe(2)
    const latest = corrections.docs[1]
    expect(latest.previousVerdict).toBe(latest.newVerdict) // 結果沒變 → 內容更新
    expect(latest.note).toBe('委員會審完，補上結果')

    // 沒寫原因的一般小修改（例如改錯字）不會產生紀錄
    await payload.update({ collection: 'claims', id: claimId, data: { verdictSummary: '改錯字' } })
    const after = await payload.find({
      collection: 'corrections',
      where: { claim: { equals: claimId } },
    })
    expect(after.totalDocs).toBe(2)
  })

  it('沒登入的讀者看不到草稿', async () => {
    const draft = await payload.update({
      collection: 'claims',
      id: claimId,
      data: { status: 'draft' },
    })
    const res = await payload.find({
      collection: 'claims',
      where: { id: { equals: draft.id } },
      overrideAccess: false, // 模擬「沒有登入的訪客」
    })
    expect(res.totalDocs).toBe(0)
  })

  it('來源標記為「不可以截圖」時，證據不能上傳截圖', async () => {
    const source = await payload.create({
      collection: 'sources',
      data: {
        title: '測試新聞',
        publisher: '測試媒體',
        type: 'news',
        url: 'https://example.com/news',
        screenshotPolicy: 'forbidden',
      },
    })
    const sharp = (await import('sharp')).default
    const buf = await sharp({
      create: { width: 200, height: 100, channels: 3, background: '#dddddd' },
    })
      .png()
      .toBuffer()
    const media = await payload.create({
      collection: 'media',
      data: { alt: '測試' },
      file: { data: buf, mimetype: 'image/png', name: `t-${Date.now()}.png`, size: buf.length },
    })

    await expect(
      payload.create({
        collection: 'evidence',
        data: {
          claim: claimId,
          source: source.id,
          stance: 'context',
          summary: '測試',
          screenshot: media.id,
          screenshotCredit: '測試',
        },
      }),
    ).rejects.toThrow()

    await payload.delete({ collection: 'media', id: media.id })
    await payload.delete({ collection: 'sources', id: source.id })
  })
})
