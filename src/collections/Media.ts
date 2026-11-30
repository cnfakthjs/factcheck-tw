import type { CollectionConfig } from 'payload'

import { anyone, loggedIn } from '../access'

/**
 * 媒體 = 上傳的圖片（例如證據截圖）。
 * 檔案預設存在專案的 /media 資料夾；正式上線時可以換成雲端儲存。
 */
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: '圖片', plural: '圖片' },
  admin: { group: '系統' },
  access: {
    read: anyone,
    create: loggedIn,
    update: loggedIn,
    delete: loggedIn,
  },
  fields: [
    {
      name: 'alt',
      label: '圖片說明（替代文字）',
      type: 'text',
      required: true,
      admin: { description: '描述圖片內容，給看不到圖的讀者（例如使用螢幕閱讀器的人）。' },
    },
  ],
  upload: {
    mimeTypes: ['image/*'],
  },
}
