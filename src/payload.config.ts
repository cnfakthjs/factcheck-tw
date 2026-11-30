/**
 * Payload 的總設定檔。
 * 這裡告訴 Payload：有哪些資料表（collections）、用什麼資料庫、後台長怎樣。
 * Payload 會根據這份設定，自動產生資料庫結構、後台介面和 API。
 */
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { zhTw } from '@payloadcms/translations/languages/zhTw'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Claims } from './collections/Claims'
import { Corrections } from './collections/Corrections'
import { Evidence } from './collections/Evidence'
import { Media } from './collections/Media'
import { Sources } from './collections/Sources'
import { Topics } from './collections/Topics'
import { Users } from './collections/Users'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug, // 用 users 這個表來登入後台
    meta: { titleSuffix: '｜爭議查核後台' },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  // 後台介面語言：繁體中文
  i18n: {
    supportedLanguages: { 'zh-TW': zhTw },
    fallbackLanguage: 'zh-TW',
  },
  // 順序 = 後台左側選單的順序
  collections: [Topics, Claims, Evidence, Sources, Corrections, Users, Media],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    // 每次改 collections 後執行 `npm run generate:types`，
    // Payload 會依照資料結構產生 TypeScript 型別，寫前台時就有自動完成和型別檢查
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [],
})
