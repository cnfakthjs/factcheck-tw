/**
 * 重設管理員密碼：npm run reset-admin
 *
 * 把 .env 裡 SEED_ADMIN_EMAIL 這個帳號的密碼，改成 SEED_ADMIN_PASSWORD。
 * 帳號不存在的話就直接建立。忘記密碼、或改了 .env 之後登不進去時使用。
 */
import 'dotenv/config'
import { getPayload } from 'payload'

import config from '../payload.config'

const email = process.env.SEED_ADMIN_EMAIL?.trim()
const password = process.env.SEED_ADMIN_PASSWORD?.trim()

if (!email || !password) {
  console.error('請先在 .env 設定 SEED_ADMIN_EMAIL 和 SEED_ADMIN_PASSWORD')
  process.exit(1)
}

const payload = await getPayload({ config })

// 列出目前所有帳號，方便確認登入時用的 email 對不對
const all = await payload.find({ collection: 'users', limit: 100, depth: 0 })
console.log(
  `目前有 ${all.totalDocs} 個帳號：${all.docs.map((u) => u.email).join('、') || '（沒有）'}`,
)

const found = await payload.find({
  collection: 'users',
  where: { email: { equals: email } },
  limit: 1,
})

if (found.docs[0]) {
  await payload.update({
    collection: 'users',
    id: found.docs[0].id,
    // loginAttempts / lockUntil 清掉，避免之前輸錯太多次被鎖住
    data: { password, role: 'admin', loginAttempts: 0, lockUntil: null },
  })
  console.log(`已重設密碼：${email}`)
} else {
  await payload.create({
    collection: 'users',
    data: { email, password, name: '管理員', role: 'admin' },
  })
  console.log(`帳號不存在，已建立：${email}`)
}

process.exit(0)
