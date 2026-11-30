import type { CollectionConfig } from 'payload'

import { loggedIn, publishedOrLoggedIn } from '../access'
import { slugField } from '../fields/slug'
import { STATUSES, toOptions } from '../lib/labels'

/**
 * 議題 = 一個大主題，例如「核電」。
 * 一個議題底下會有很多個「爭議點」（Claims）。
 */
export const Topics: CollectionConfig = {
  slug: 'topics',
  labels: { singular: '議題', plural: '議題' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'updatedAt'],
    group: '內容',
  },
  access: {
    read: publishedOrLoggedIn,
    create: loggedIn,
    update: loggedIn,
    delete: loggedIn,
  },
  defaultSort: 'order',
  fields: [
    { name: 'title', label: '議題名稱', type: 'text', required: true },
    slugField('例如 nuclear-power，會變成 /topics/nuclear-power'),
    {
      name: 'summary',
      label: '一句話簡介',
      type: 'textarea',
      required: true,
      admin: { description: '顯示在首頁的議題卡片上。' },
    },
    {
      name: 'background',
      label: '背景說明',
      type: 'textarea',
      admin: {
        description: '用自己的話說明這個議題的來龍去脈。空一行代表換段落。',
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
      name: 'order',
      label: '排序',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: '數字小的排前面。' },
    },
    {
      // join 欄位不會存資料，只是在後台「反查」屬於這個議題的爭議點，方便瀏覽
      name: 'claims',
      label: '這個議題的爭議點',
      type: 'join',
      collection: 'claims',
      on: 'topic',
      admin: { defaultColumns: ['statement', 'verdict', 'status'] },
    },
  ],
}
