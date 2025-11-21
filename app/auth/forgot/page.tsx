"use client"
import { useState } from 'react'
import { useSupabase } from '@/context/SupabaseProvider'
import { useTranslations } from '@/lib/i18n'

export default function ForgotPasswordPage() {
  const { supabase } = useSupabase()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const t = useTranslations()

  const send = async () => {
    setLoading(true)
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + '/auth/login' })
    setLoading(false)
    if (error) alert(error.message)
    else alert(t('auth.resetSent'))
  }

  return (
    <div className="max-w-md mx-auto space-y-4">
      <h1 className="text-2xl font-bold">{t('auth.forgot')}</h1>
      <div className="card p-4 space-y-3">
        <input placeholder={t('auth.email')} className="w-full border rounded px-3 py-2" value={email} onChange={e=>setEmail(e.target.value)} />
        <button className="btn-primary w-full" onClick={send} disabled={loading}>{loading ? t('auth.loading') : t('auth.sendReset')}</button>
      </div>
    </div>
  )
}
