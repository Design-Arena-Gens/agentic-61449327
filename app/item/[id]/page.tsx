"use client"
import { useParams } from 'next/navigation'
import { getItemById } from '@/lib/data'
import Image from 'next/image'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import { useTranslations } from '@/lib/i18n'

export default function ItemDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const item = getItemById(id)
  const [qty, setQty] = useState<number>(1)
  const { addItem } = useCart()
  const t = useTranslations()

  if (!item) return <div className="text-center py-12">{t('item.notFound')}</div>

  return (
    <div className="space-y-4">
      <div className="card overflow-hidden">
        <Image src={item.image} alt={item.name} width={800} height={600} className="w-full h-64 object-cover" />
        <div className="p-4 space-y-2">
          <h1 className="text-2xl font-bold">{item.name}</h1>
          <p className="text-gray-600">{item.description}</p>
          <p className="text-lg font-semibold">{item.price.toFixed(2)} {t('common.currency')}</p>
          <div className="flex items-center gap-3 pt-2">
            <div className="flex items-center border rounded-lg overflow-hidden">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2">-</button>
              <span className="px-4">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-3 py-2">+</button>
            </div>
            <button className="btn-primary" onClick={() => addItem(item, qty)}>
              {t('item.addToCart')}
            </button>
          </div>
        </div>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-2">{t('item.ingredients')}</h2>
        <ul className="list-disc ms-6 text-gray-700">
          {item.ingredients.map((ing) => (
            <li key={ing}>{ing}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}
