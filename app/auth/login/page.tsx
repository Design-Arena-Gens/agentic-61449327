"use client"
import Link from 'next/link'
import { useState } from 'react'
import { useSupabase } from '@/context/SupabaseProvider'
import { useTranslations } from '@/lib/i18n'

export default function LoginPage() {
  const { supabase } = useSupabase()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const t = useTranslations()

  const login = async () => {
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) alert(error.message)
    else window.location.href = '/'
  }

  return (
    <div className="max-w-md mx-auto space-y-4">
      <h1 className="text-2xl font-bold">{t('auth.login')}</h1>
      <div className="card p-4 space-y-3">
        <input placeholder={t('auth.email')} className="w-full border rounded px-3 py-2" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" placeholder={t('auth.password')} className="w-full border rounded px-3 py-2" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn-primary w-full" onClick={login} disabled={loading}>{loading ? t('auth.loading') : t('auth.login')}</button>
        <div className="flex justify-between text-sm">
          <Link href="/auth/register" className="text-primary">{t('auth.register')}</Link>
          <Link href="/auth/forgot" className="text-primary">{t('auth.forgot')}</Link>
        </div>
      </div>
    </div>
  )
}
