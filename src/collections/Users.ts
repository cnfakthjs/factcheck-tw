import type { CollectionConfig } from 'payload'

import { adminOnly, loggedIn } from '../access'

/**
 * 使用者 = 可以登入後台的編輯。
 * 一般讀者不需要帳號，所以這裡只有編輯和管理員。
 */
export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: '編輯', plural: '編輯' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role'],
    group: '系統',
  },
  auth: true, // 打開登入功能：Payload 會自動加上 email、密碼欄位和登入頁
  access: {
    read: loggedIn,
    create: adminOnly, // 只有管理員可以新增編輯
    update: ({ req, id }) => req.user?.role === 'admin' || req.user?.id === id, // 管理員或本人
    delete: adminOnly,
  },
  fields: [
    {
      name: 'name',
      label: '顯示名稱',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      label: '角色',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { value: 'admin', label: '管理員' },
        { value: 'editor', label: '編輯' },
      ],
      access: {
        // 角色只有管理員能改，避免編輯自己把自己升成管理員
        update: ({ req }) => req.user?.role === 'admin',
      },
    },
    {
      name: 'disclosure',
      label: '立場揭露',
      type: 'textarea',
      admin: {
        description:
          '公開說明你的政治傾向或可能的利益衝突，會顯示在「查核方法」頁。主動揭露比假裝中立更有公信力。',
      },
    },
  ],
}
