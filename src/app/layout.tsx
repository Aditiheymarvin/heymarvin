import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Marvin × HP — Org Structure Prototypes',
  description: 'UX prototypes exploring Workspace-Level and Pod-Level organizational approaches for HP in Marvin',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
