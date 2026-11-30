import type { CollectionConfig } from 'payload'

import { anyone, loggedIn } from '../access'
import { SOURCE_TYPES, toOptions } from '../lib/labels'

/**
 * 來源 = 一份可以點進去看的原始資料（報導、判決、政府報告、財報…）。
 *
 * 為什麼「來源」和「證據」要分開兩個表？
 * 因為同一份來源（例如中選會的開票結果）可能同時被好幾個爭議點引用。
 * 分開存，來源只要建一次，網址壞掉時也只要改一個地方。
 */
export const Sources: CollectionConfig = {
  slug: 'sources',
  labels: { singular: '來源', plural: '來源' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'publisher', 'type', 'publishedAt'],
    group: '內容',
  },
  access: {
    read: anyone, // 來源本來就是公開資料，任何人都可以讀
    create: loggedIn,
    update: loggedIn,
    delete: loggedIn,
  },
  fields: [
    { name: 'title', label: '標題', type: 'text', required: true },
    {
      name: 'publisher',
      label: '發布者',
      type: 'text',
      required: true,
      admin: { description: '例如：中選會、公視新聞、監察院。' },
    },
    {
      name: 'type',
      label: '來源類型',
      type: 'select',
      required: true,
      options: toOptions(SOURCE_TYPES),
    },
    {
      name: 'url',
      label: '網址',
      type: 'text',
      required: true,
      validate: (value: string | null | undefined) => {
        if (!value) return '必填'
        try {
          const url = new URL(value)
          return url.protocol === 'https:' || url.protocol === 'http:'
            ? true
            : '網址要以 http 或 https 開頭'
        } catch {
          return '這不是有效的網址'
        }
      },
    },
    {
      name: 'publishedAt',
      label: '發布日期',
      type: 'date',
      admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'yyyy/MM/dd' } },
    },
    {
      name: 'accessedAt',
      label: '查閱日期',
      type: 'date',
      admin: {
        date: { pickerAppearance: 'dayOnly', displayFormat: 'yyyy/MM/dd' },
        description: '網頁內容可能會被修改，記下你是哪天看的。',
      },
    },
    {
      name: 'screenshotPolicy',
      label: '可否截圖',
      type: 'select',
      required: true,
      defaultValue: 'check',
      options: [
        { value: 'allowed', label: '可以截圖' },
        { value: 'check', label: '需要確認授權' },
        { value: 'forbidden', label: '不可以截圖' },
      ],
      admin: {
        position: 'sidebar',
        description:
          '可以：CC BY 等開放授權、法規、判決、政府公文（著作權法第 9 條）。不可以：一般新聞媒體、付費期刊。不確定就選「需要確認」，先不要放截圖。',
      },
    },
    {
      name: 'note',
      label: '備註',
      type: 'textarea',
      admin: { description: '例如：這家媒體的立場、這份資料的限制。' },
    },
  ],
}
