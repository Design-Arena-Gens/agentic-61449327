"use client"
import React, { createContext, useContext, useMemo } from 'react'
import { createClient, SupabaseClient } from '@supabase/supabase-js'

const SupabaseCtx = createContext<{ supabase: SupabaseClient } | undefined>(undefined)

export function SupabaseProvider({ children }: { children: React.ReactNode }) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

  const supabase = useMemo(() => {
    // If envs missing, create a client with empty strings to avoid crashes; calls will fail gracefully
    return createClient(supabaseUrl, supabaseAnonKey)
  }, [supabaseUrl, supabaseAnonKey])

  return (
    <SupabaseCtx.Provider value={{ supabase }}>
      {children}
    </SupabaseCtx.Provider>
  )
}

export function useSupabase() {
  const ctx = useContext(SupabaseCtx)
  if (!ctx) throw new Error('useSupabase must be used within SupabaseProvider')
  return ctx
}
