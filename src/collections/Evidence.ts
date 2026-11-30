import type { CollectionConfig } from 'payload'

import { anyone, loggedIn } from '../access'
import { STANCES, toOptions } from '../lib/labels'

/**
 * 證據 = 「某個來源」對「某個爭議點」說了什麼。
 *
 * 它像一座橋：一頭連到爭議點（claim），一頭連到來源（source），
 * 中間記錄這份來源是「支持」還是「反駁」這個說法，以及我們的摘要。
 */
export const Evidence: CollectionConfig = {
  slug: 'evidence',
  labels: { singular: '證據', plural: '證據' },
  admin: {
    useAsTitle: 'summary',
    defaultColumns: ['summary', 'claim', 'stance', 'source'],
    group: '內容',
  },
  access: {
    read: anyone,
    create: loggedIn,
    update: loggedIn,
    delete: loggedIn,
  },
  defaultSort: 'order',
  fields: [
    {
      name: 'claim',
      label: '屬於哪個爭議點',
      type: 'relationship',
      relationTo: 'claims',
      required: true,
      index: true,
    },
    {
      name: 'source',
      label: '來源',
      type: 'relationship',
      relationTo: 'sources',
      required: true,
    },
    {
      name: 'stance',
      label: '和說法的關係',
      type: 'select',
      required: true,
      options: toOptions(STANCES),
    },
    {
      name: 'summary',
      label: '摘要（用自己的話寫）',
      type: 'textarea',
      required: true,
      admin: {
        description: '用自己的話整理這份來源說了什麼。不要整段複製原文，避免著作權問題。',
      },
    },
    {
      name: 'quote',
      label: '關鍵原文（選填）',
      type: 'text',
      maxLength: 60,
      admin: {
        description: '只有在原文措辭很重要時才引用，最多 60 字。',
      },
    },
    {
      name: 'locator',
      label: '在來源中的位置',
      type: 'text',
      admin: { description: '例如：第 3 頁、第 2 段、表 1。方便讀者自己去核對。' },
    },
    {
      name: 'order',
      label: '排序',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar' },
    },
  ],
}
