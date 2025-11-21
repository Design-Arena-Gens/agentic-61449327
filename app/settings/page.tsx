"use client"
import { useLanguage } from '@/context/LanguageContext'
import { useTranslations } from '@/lib/i18n'

export default function SettingsPage() {
  const { language, setLanguage } = useLanguage()
  const t = useTranslations()
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@example.com'

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t('settings.title')}</h1>

      <section className="card p-4 space-y-3">
        <h2 className="font-semibold">{t('settings.language')}</h2>
        <div className="flex gap-3">
          <button onClick={() => setLanguage('ar')} className={`px-4 py-2 rounded border ${language==='ar' ? 'bg-primary text-white' : ''}`}>???????</button>
          <button onClick={() => setLanguage('en')} className={`px-4 py-2 rounded border ${language==='en' ? 'bg-primary text-white' : ''}`}>English</button>
        </div>
      </section>

      <section className="card p-4 space-y-3">
        <h2 className="font-semibold">{t('settings.notifications')}</h2>
        <p className="text-gray-600 text-sm">{t('settings.notificationsDesc')}</p>
        <button className="btn-secondary w-fit" onClick={() => alert(t('settings.notificationsToggle'))}>{t('settings.enableNotifications')}</button>
      </section>

      <section className="card p-4 space-y-1">
        <h2 className="font-semibold">{t('settings.contact')}</h2>
        <a href={`mailto:${contactEmail}`} className="text-primary">{contactEmail}</a>
      </section>

      <section className="card p-4 space-y-2">
        <h2 className="font-semibold">{t('settings.about')}</h2>
        <p className="text-gray-700">{t('settings.aboutDesc')}</p>
      </section>
    </div>
  )
}
