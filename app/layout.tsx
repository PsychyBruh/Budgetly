import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Budgetly - Personal Expense Tracker',
  description: 'Track your expenses with ease',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}