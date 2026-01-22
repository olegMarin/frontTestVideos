import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Каталог фильмов',
  description: 'Просмотр и выбор фильмов',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
