import type { CollectionConfig } from 'payload'

import { adminOnly, anyone, nobody } from '../access'
import { VERDICTS, toOptions } from '../lib/labels'

/**
 * 更正紀錄 = 每次「已發布」的爭議點改了查證結果，就自動留下一筆。
 *
 * 這個表沒有人可以手動新增或修改（create / update 都是 nobody），
 * 只能由 Claims 的 hook 自動寫入。這樣紀錄就不會被偷偷改掉，
 * 讀者看到的「我們改過什麼、為什麼改」是可信的。
 */
export const Corrections: CollectionConfig = {
  slug: 'corrections',
  labels: { singular: '更正紀錄', plural: '更正紀錄' },
  admin: {
    useAsTitle: 'note',
    defaultColumns: ['claim', 'previousVerdict', 'newVerdict', 'createdAt'],
    group: '系統',
    description: '修改已發布爭議點的查證結果時，系統會自動建立紀錄，無法手動編輯。',
  },
  access: {
    read: anyone,
    create: nobody,
    update: nobody,
    delete: adminOnly, // 只留給管理員處理真正的誤建
  },
  defaultSort: '-createdAt',
  fields: [
    { name: 'claim', label: '爭議點', type: 'relationship', relationTo: 'claims', required: true },
    {
      name: 'previousVerdict',
      label: '原本的結果',
      type: 'select',
      options: toOptions(VERDICTS),
    },
    {
      name: 'newVerdict',
      label: '新的結果',
      type: 'select',
      required: true,
      options: toOptions(VERDICTS),
    },
    { name: 'note', label: '修改原因', type: 'textarea', required: true },
    { name: 'editor', label: '修改者', type: 'relationship', relationTo: 'users' },
  ],
}
