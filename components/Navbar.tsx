"use client"
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'
import { useTranslations } from '@/lib/i18n'

export default function Navbar() {
  const { language, isRTL } = useLanguage()
  const t = useTranslations()

  return (
    <header className={`${isRTL ? 'rtl' : 'ltr'} sticky top-0 z-20 bg-white/90 backdrop-blur border-b`}> 
      <div className="container h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Image src="/logo.svg" alt="logo" width={32} height={32} />
          <Link href="/" className="font-semibold">{t('app.name')}</Link>
        </div>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/menu" className="hover:text-primary">{t('nav.menu')}</Link>
          <Link href="/cart" className="hover:text-primary">{t('nav.cart')}</Link>
          <Link href="/profile" className="hover:text-primary">{t('nav.profile')}</Link>
          <Link href="/settings" className="hover:text-primary">{t('nav.settings')}</Link>
          <span className="text-gray-400">|</span>
          <span className="text-xs text-gray-600">{language.toUpperCase()}</span>
        </nav>
      </div>
    </header>
  )
}
