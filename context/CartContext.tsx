"use client"
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { MenuItem } from '@/lib/types'

type CartItem = { item: MenuItem; quantity: number }

type CartContextType = {
  items: CartItem[]
  addItem: (item: MenuItem, qty: number) => void
  updateQuantity: (id: string, qty: number) => void
  removeItem: (id: string) => void
  subtotal: number
  deliveryFee: number
  total: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const CART_KEY = 'cart-items-v1'

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const raw = localStorage.getItem(CART_KEY)
    if (raw) setItems(JSON.parse(raw))
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    localStorage.setItem(CART_KEY, JSON.stringify(items))
  }, [items])

  const addItem = (item: MenuItem, qty: number) => {
    setItems(prev => {
      const index = prev.findIndex(ci => ci.item.id === item.id)
      if (index >= 0) {
        const next = [...prev]
        next[index] = { ...next[index], quantity: next[index].quantity + qty }
        return next
      }
      return [...prev, { item, quantity: qty }]
    })
    alert('? Added to cart')
  }

  const updateQuantity = (id: string, qty: number) => {
    setItems(prev => prev.map(ci => ci.item.id === id ? { ...ci, quantity: qty } : ci))
  }

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(ci => ci.item.id !== id))
  }

  const subtotal = useMemo(() => items.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0), [items])
  const deliveryFee = items.length > 0 ? 2.5 : 0
  const total = subtotal + deliveryFee

  return (
    <CartContext.Provider value={{ items, addItem, updateQuantity, removeItem, subtotal, deliveryFee, total }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
