"use client"
import Link from 'next/link'
import { useState } from 'react'
import { useSupabase } from '@/context/SupabaseProvider'
import { useTranslations } from '@/lib/i18n'

export default function RegisterPage() {
  const { supabase } = useSupabase()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)
  const t = useTranslations()

  const register = async () => {
    setLoading(true)
    const { error } = await supabase.auth.signUp({ email, password, options: { data: { fullName } }})
    setLoading(false)
    if (error) alert(error.message)
    else {
      alert(t('auth.verifyEmail'))
      window.location.href = '/auth/login'
    }
  }

  return (
    <div className="max-w-md mx-auto space-y-4">
      <h1 className="text-2xl font-bold">{t('auth.register')}</h1>
      <div className="card p-4 space-y-3">
        <input placeholder={t('profile.fullName')} className="w-full border rounded px-3 py-2" value={fullName} onChange={e=>setFullName(e.target.value)} />
        <input placeholder={t('auth.email')} className="w-full border rounded px-3 py-2" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" placeholder={t('auth.password')} className="w-full border rounded px-3 py-2" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn-primary w-full" onClick={register} disabled={loading}>{loading ? t('auth.loading') : t('auth.register')}</button>
        <div className="text-sm">
          <Link href="/auth/login" className="text-primary">{t('auth.haveAccount')}</Link>
        </div>
      </div>
    </div>
  )
}
