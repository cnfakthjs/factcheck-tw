import {
  APIError,
  type CollectionAfterChangeHook,
  type CollectionBeforeChangeHook,
  type CollectionConfig,
} from 'payload'

import { loggedIn, publishedOrLoggedIn } from '../access'
import { slugField } from '../fields/slug'
import { PARTIES, STATUSES, VERDICTS, toOptions } from '../lib/labels'

/**
 * 什麼時候需要留下更正紀錄？
 * 「修改前」和「修改後」都是已發布，而且查證結果變了。
 * （還在草稿階段怎麼改都沒關係，因為讀者沒看過。）
 */
function isPublicVerdictChange(
  before: { status?: string | null; verdict?: string | null } | undefined,
  after: { status?: string | null; verdict?: string | null },
) {
  return (
    before?.status === 'published' &&
    after.status === 'published' &&
    before.verdict !== after.verdict
  )
}

/**
 * hook = 在資料「存進資料庫之前／之後」自動執行的程式。
 *
 * 這個 beforeChange hook 是守門員：
 * 如果編輯改了已發布爭議點的結果，卻沒有寫修改原因，就擋下來不給存。
 */
const requireChangeNote: CollectionBeforeChangeHook = ({ data, originalDoc, operation }) => {
  if (operation !== 'update') return data

  const after = { ...originalDoc, ...data }
  if (isPublicVerdictChange(originalDoc, after) && !data.changeNote?.trim()) {
    throw new APIError('你修改了已發布爭議點的查證結果，請在「修改原因」欄位說明為什麼要改。', 400)
  }
  return data
}

/**
 * 這個 afterChange hook 是記錄員：
 * 資料存好之後，如果結果有變，就自動在「更正紀錄」新增一筆，
 * 然後把「修改原因」欄位清空，留給下一次修改使用。
 */
const logCorrection: CollectionAfterChangeHook = async ({ doc, previousDoc, operation, req }) => {
  if (operation !== 'update') return doc
  // 兩種情況要留紀錄：
  // 1. 已發布的爭議點換了查證結果（更正）
  // 2. 查證結果沒變，但編輯填了「修改原因」（內容更新，例如補上最新數字）
  const isContentUpdate =
    previousDoc?.status === 'published' && doc.status === 'published' && !!doc.changeNote?.trim()
  if (!isPublicVerdictChange(previousDoc, doc) && !isContentUpdate) return doc

  await req.payload.create({
    collection: 'corrections',
    data: {
      claim: doc.id,
      previousVerdict: previousDoc.verdict,
      newVerdict: doc.verdict,
      note: doc.changeNote,
      editor: req.user?.id,
    },
    req, // 傳入 req，讓這次寫入和原本的修改在同一個資料庫交易裡（要嘛都成功、要嘛都失敗）
  })

  await req.payload.update({
    collection: 'claims',
    id: doc.id,
    data: { changeNote: '' },
    req,
    context: { skipHooks: true },
  })

  return doc
}

/**
 * 爭議點 = 一句可以被查證的具體說法。
 * 例如：「核三公投有 74% 同意，代表多數人支持重啟核三」。
 *
 * 寫爭議點時的原則：
 * 1. 必須是「事實陳述」，可以被證據檢驗；「公投綁大選很爛」這種價值判斷不收。
 * 2. 盡量用說法原本的樣子寫，不要先改成稻草人再去打。
 */
export const Claims: CollectionConfig = {
  slug: 'claims',
  labels: { singular: '爭議點', plural: '爭議點' },
  admin: {
    useAsTitle: 'statement',
    defaultColumns: ['statement', 'topic', 'verdict', 'status', 'updatedAt'],
    group: '內容',
  },
  access: {
    read: publishedOrLoggedIn,
    create: loggedIn,
    update: loggedIn,
    delete: loggedIn,
  },
  hooks: {
    beforeChange: [requireChangeNote],
    afterChange: [
      // context.skipHooks 是為了避免「清空修改原因」這次更新又觸發一次 hook，造成無限循環
      (args) => (args.context.skipHooks ? args.doc : logCorrection(args)),
    ],
  },
  fields: [
    {
      name: 'statement',
      label: '說法',
      type: 'textarea',
      required: true,
      admin: { description: '用一句話寫出被查證的說法，盡量貼近它原本的講法。' },
    },
    slugField('例如 referendum-2025-74-percent'),
    {
      name: 'topic',
      label: '所屬議題',
      type: 'relationship',
      relationTo: 'topics',
      required: true,
      index: true,
      admin: { position: 'sidebar' },
    },
    {
      type: 'row', // row 只是排版：讓兩個欄位在後台並排
      fields: [
        {
          name: 'raisedBy',
          label: '這個說法通常是誰提出的',
          type: 'select',
          hasMany: true, // 可以選很多個
          required: true,
          options: toOptions(PARTIES),
        },
        {
          name: 'raisedByNote',
          label: '出處說明',
          type: 'text',
          admin: { description: '例如：公投理由書、某立委記者會、網路流傳圖卡。' },
        },
      ],
    },
    {
      name: 'verdict',
      label: '查證結果',
      type: 'select',
      required: true,
      options: toOptions(VERDICTS),
    },
    {
      name: 'verdictSummary',
      label: '結論摘要',
      type: 'textarea',
      required: true,
      admin: { description: '兩三句話說明為什麼是這個結果。讀者常常只看這段，要寫清楚。' },
    },
    {
      name: 'context',
      label: '詳細說明',
      type: 'textarea',
      admin: { description: '補充背景、雙方的論點、這次查證的限制。空一行代表換段落。' },
    },
    {
      name: 'changeNote',
      label: '修改原因',
      type: 'textarea',
      admin: {
        description: '修改「已發布」爭議點的查證結果時必填，會公開在更正紀錄中。',
      },
    },
    {
      name: 'status',
      label: '發布狀態',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      options: toOptions(STATUSES),
      admin: { position: 'sidebar' },
    },
    {
      name: 'reviewedAt',
      label: '最後查證日期',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayOnly', displayFormat: 'yyyy/MM/dd' },
        description: '事情可能會變，標示這次查證是什麼時候做的。',
      },
    },
    {
      name: 'evidence',
      label: '證據',
      type: 'join',
      collection: 'evidence',
      on: 'claim',
      // 在爭議點裡顯示證據清單時，不用再顯示「屬於哪個爭議點」這一欄
      admin: { defaultColumns: ['summary', 'stance', 'locator'] },
    },
  ],
}
