import type { Access } from 'payload'

/**
 * 「存取控制」= 誰可以讀、寫、刪哪些資料。
 *
 * Payload 每次有人讀寫資料時，都會呼叫這些函式：
 * - 回傳 true  → 允許
 * - 回傳 false → 拒絕
 * - 回傳一個查詢條件 → 只允許符合條件的資料（例如只能讀「已發布」的）
 */

/** 有登入的人（編輯或管理員）才可以 */
export const loggedIn: Access = ({ req }) => Boolean(req.user)

/** 只有管理員可以 */
export const adminOnly: Access = ({ req }) => req.user?.role === 'admin'

/** 任何人都可以（例如讀取來源資料） */
export const anyone: Access = () => true

/** 沒有人可以從後台或 API 操作（只能由程式內部，例如 hook，來寫入） */
export const nobody: Access = () => false

/**
 * 編輯可以看到全部；一般讀者只能看到 status 是 published 的資料。
 * 這就是「草稿只有編輯看得到」的實作方式。
 */
export const publishedOrLoggedIn: Access = ({ req }) => {
  if (req.user) return true
  return { status: { equals: 'published' } }
}
