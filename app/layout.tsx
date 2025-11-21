import './globals.css'
import type { Metadata } from 'next'
import { LanguageProvider } from '@/context/LanguageContext'
import { CartProvider } from '@/context/CartContext'
import { SupabaseProvider } from '@/context/SupabaseProvider'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: '??? ????? | Sweet & Salty',
  description: '???? ??? ????? - Sweet & Salty',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" suppressHydrationWarning>
      <body>
        <SupabaseProvider>
          <LanguageProvider>
            <CartProvider>
              <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-1 container py-4">{children}</main>
              </div>
            </CartProvider>
          </LanguageProvider>
        </SupabaseProvider>
      </body>
    </html>
  )
}
