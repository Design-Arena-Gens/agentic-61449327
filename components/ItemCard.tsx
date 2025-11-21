"use client"
import Link from 'next/link'
import { MenuItem } from '@/lib/types'
import { useCart } from '@/context/CartContext'
import { useTranslations } from '@/lib/i18n'

export default function ItemCard({ item }: { item: MenuItem }) {
  const { addItem } = useCart()
  const t = useTranslations()
  return (
    <div className="card overflow-hidden">
      <Link href={`/item/${item.id}`}>
        <div className="h-28 bg-cover bg-center" style={{ backgroundImage: `url(${item.image})` }} />
      </Link>
      <div className="p-3 space-y-1">
        <div className="font-semibold line-clamp-1">{item.name}</div>
        <div className="text-sm text-gray-600">{item.price.toFixed(2)} {t('common.currency')}</div>
        <button className="btn-primary w-full mt-2" onClick={() => addItem(item, 1)}>{t('item.addToCart')}</button>
      </div>
    </div>
  )
}
