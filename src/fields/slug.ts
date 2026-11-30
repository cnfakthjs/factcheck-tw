import type { TextField } from 'payload'

/**
 * slug = 網址裡的那一段英文代號，例如 /claims/nuclear-referendum-2025
 * 規定只能用小寫英文、數字和連字號，網址才會乾淨又好分享。
 */
export const slugField = (description: string): TextField => ({
  name: 'slug',
  label: '網址代號（slug）',
  type: 'text',
  required: true,
  unique: true, // 不能重複，否則兩篇文章會搶同一個網址
  index: true,
  admin: {
    position: 'sidebar',
    description,
  },
  validate: (value: string | null | undefined) => {
    if (!value) return '必填'
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
      return '只能用小寫英文、數字和連字號，例如 nuclear-cost'
    }
    return true
  },
})
