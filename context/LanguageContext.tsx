"use client"
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getDictionary } from '@/lib/i18n'

type Language = 'ar' | 'en'

type LanguageContextType = {
  language: Language
  setLanguage: (lang: Language) => void
  dict: Record<string, any>
  isRTL: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => (typeof window !== 'undefined' ? (localStorage.getItem('lang') as Language) : 'ar') || 'ar')

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('lang', language)
      document.documentElement.lang = language
      document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    }
  }, [language])

  const setLanguage = (lang: Language) => setLanguageState(lang)
  const dict = useMemo(() => getDictionary(language), [language])
  const isRTL = language === 'ar'

  return (
    <LanguageContext.Provider value={{ language, setLanguage, dict, isRTL }}>
      <div className={isRTL ? 'rtl' : 'ltr'}>{children}</div>
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
