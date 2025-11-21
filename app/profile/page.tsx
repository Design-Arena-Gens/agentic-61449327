"use client"
import { useEffect, useState } from 'react'
import { useSupabase } from '@/context/SupabaseProvider'
import { useTranslations } from '@/lib/i18n'

export default function ProfilePage() {
  const { supabase } = useSupabase()
  const [email, setEmail] = useState('')
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(true)
  const t = useTranslations()

  useEffect(() => {
    const getProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setEmail(user.email || '')
        setFullName((user.user_metadata as any)?.fullName || '')
      }
      setLoading(false)
    }
    getProfile()
  }, [supabase])

  const save = async () => {
    setLoading(true)
    await supabase.auth.updateUser({ data: { fullName } })
    setLoading(false)
    alert(t('profile.saved'))
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('profile.title')}</h1>
      <div className="card p-4 space-y-3 max-w-md">
        <label className="block">
          <span className="text-sm text-gray-600">{t('profile.email')}</span>
          <input className="w-full border rounded px-3 py-2" value={email} disabled />
        </label>
        <label className="block">
          <span className="text-sm text-gray-600">{t('profile.fullName')}</span>
          <input className="w-full border rounded px-3 py-2" value={fullName} onChange={(e)=>setFullName(e.target.value)} />
        </label>
        <button className="btn-primary" onClick={save} disabled={loading}>{loading ? t('common.saving') : t('common.save')}</button>
      </div>
    </div>
  )
}
