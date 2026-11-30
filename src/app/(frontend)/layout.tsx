/**
 * layout = 每一頁都會套用的外框（頁首、頁尾）。
 * 各頁的內容會被放進 {children} 的位置。
 */
import Link from 'next/link'
import React from 'react'

import './styles.css'

export const metadata = {
  title: { default: '爭議查核', template: '%s｜爭議查核' },
  description: '把台灣的公共爭議攤開來：每個說法都附上可以點進去核對的來源。',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="brand">
              爭議查核
            </Link>
            <nav className="nav">
              <Link href="/">議題</Link>
              <Link href="/method">查核方法</Link>
              {/* 後台是另一個獨立的網頁應用，用一般連結整頁跳轉，所以這裡刻意不用 <Link> */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a href="/admin">編輯後台</a>
            </nav>
          </div>
        </header>

        <main className="container">{children}</main>

        <footer className="site-footer">
          <div className="container">
            <p>所有結論都附上來源，歡迎自己點進去核對。發現錯誤？我們會公開更正並留下紀錄。</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
