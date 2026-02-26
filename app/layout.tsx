import React from 'react'
import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Sidebar } from '@/components/layout/Sidebar'
import { Topbar } from '@/components/layout/Topbar'
import FirebaseAnalytics from '@/components/FirebaseAnalytics'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono'
})

export const metadata: Metadata = {
  title: 'DeFi Risk Monitor | SaaS Web3 Protection',
  description: 'Monitor DeFi risks, wallet activity, and protocol health in real-time.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${mono.variable} font-sans bg-background text-foreground antialiased selection:bg-neon-blue/30`}>
        <div className="flex h-screen overflow-hidden">
          <Sidebar userRole="ADMIN" />
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-background">
            <Topbar />
            <main className="flex-1 overflow-y-auto p-8 custom-scrollbar relative">
              {/* Background Glows */}
              <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none -z-10" />
              <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-purple/5 rounded-full blur-[120px] pointer-events-none -z-10" />

              {children}
            </main>
          </div>
        </div>
        <FirebaseAnalytics />
      </body>
    </html>
  )
}
