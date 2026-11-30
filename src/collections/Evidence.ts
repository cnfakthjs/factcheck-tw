import type { CollectionConfig, PayloadRequest } from 'payload'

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
      type: 'textarea',
      admin: {
        description:
          '只有在原文措辭很重要時才引用。中文最多 60 字；外文最多 25 個英文字，避免著作權問題。',
      },
      // 自訂驗證：依照語言用不同的長度標準
      validate: (
        value: string | null | undefined,
        { siblingData }: { siblingData: { quoteLanguage?: string } },
      ) => {
        if (!value) return true
        const lang = siblingData?.quoteLanguage ?? 'zh'
        if (lang === 'zh' && value.length > 60) return `中文引文最多 60 字，目前 ${value.length} 字`
        if (lang !== 'zh' && value.trim().split(/\s+/).length > 25) return '外文引文最多 25 個字'
        return true
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'quoteLanguage',
          label: '原文語言',
          type: 'select',
          defaultValue: 'zh',
          options: [
            { value: 'zh', label: '中文' },
            { value: 'en', label: '英文' },
            { value: 'ja', label: '日文' },
            { value: 'ko', label: '韓文' },
            { value: 'other', label: '其他' },
          ],
        },
      ],
    },
    {
      name: 'quoteTranslation',
      label: '中文翻譯',
      type: 'textarea',
      admin: {
        description: '外文引文請附上我們的翻譯，讀者可以對照原文檢查翻得對不對。',
        condition: (_, siblingData) =>
          Boolean(siblingData?.quote) && siblingData?.quoteLanguage !== 'zh',
      },
    },
    {
      name: 'explanation',
      label: '我們的解讀',
      type: 'textarea',
      admin: {
        description:
          '說明這段資料為什麼能支持或反駁這個說法、要怎麼讀（例如圖表的單位、數字的計算方式、條文的意思）。',
      },
    },
    {
      name: 'screenshot',
      label: '截圖（選填）',
      type: 'upload',
      relationTo: 'media',
      // 非同步驗證：去查這筆證據的來源，只有標記「可以截圖」的來源才允許上傳
      validate: async (
        value: unknown,
        {
          siblingData,
          req,
        }: { siblingData: { source?: number | { id: number } }; req: PayloadRequest },
      ) => {
        if (!value) return true
        const sourceId =
          typeof siblingData?.source === 'object' ? siblingData.source?.id : siblingData?.source
        if (!sourceId) return '請先選擇來源，再上傳截圖'
        const source = await req.payload.findByID({
          collection: 'sources',
          id: sourceId,
          depth: 0,
          req,
        })
        if (source.screenshotPolicy === 'allowed') return true
        return source.screenshotPolicy === 'forbidden'
          ? '這個來源被標記為「不可以截圖」，請改用文字摘要'
          : '這個來源的截圖授權還沒確認，請先到「來源」把「可否截圖」確認為「可以」'
      },
      admin: {
        description:
          '只上傳授權允許轉載的圖片，例如 CC BY 授權的 Our World in Data 圖表、政府開放資料、判決書或法規。一般新聞網站的截圖可能侵權，請改用文字摘要。',
      },
    },
    {
      name: 'screenshotCredit',
      label: '截圖出處與授權',
      type: 'text',
      admin: {
        description: '例如：Our World in Data，CC BY 4.0。',
        condition: (_, siblingData) => Boolean(siblingData?.screenshot),
      },
      validate: (
        value: string | null | undefined,
        { siblingData }: { siblingData: { screenshot?: unknown } },
      ) => (siblingData?.screenshot && !value?.trim() ? '有上傳截圖時必須寫出處與授權' : true),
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
