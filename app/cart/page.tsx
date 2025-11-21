"use client"
import { useCart } from '@/context/CartContext'
import { useTranslations } from '@/lib/i18n'

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal, deliveryFee, total } = useCart()
  const t = useTranslations()

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('cart.title')}</h1>
      {items.length === 0 ? (
        <div className="text-gray-600">{t('cart.empty')}</div>
      ) : (
        <div className="space-y-3">
          {items.map((ci) => (
            <div key={ci.item.id} className="card p-4 flex items-center justify-between gap-3">
              <div>
                <div className="font-semibold">{ci.item.name}</div>
                <div className="text-gray-600 text-sm">{ci.item.price.toFixed(2)} {t('common.currency')}</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQuantity(ci.item.id, Math.max(1, ci.quantity - 1))} className="px-3 py-1 border rounded">-</button>
                <span>{ci.quantity}</span>
                <button onClick={() => updateQuantity(ci.item.id, ci.quantity + 1)} className="px-3 py-1 border rounded">+</button>
                <button onClick={() => removeItem(ci.item.id)} className="text-red-600 ms-3">{t('cart.remove')}</button>
              </div>
            </div>
          ))}

          <div className="card p-4 space-y-1">
            <div className="flex justify-between"><span>{t('cart.subtotal')}</span><span>{subtotal.toFixed(2)} {t('common.currency')}</span></div>
            <div className="flex justify-between"><span>{t('cart.delivery')}</span><span>{deliveryFee.toFixed(2)} {t('common.currency')}</span></div>
            <div className="flex justify-between font-semibold text-lg pt-2 border-t"><span>{t('cart.total')}</span><span>{total.toFixed(2)} {t('common.currency')}</span></div>
            <button className="btn-primary w-full mt-3">{t('cart.checkout')}</button>
          </div>
        </div>
      )}
    </div>
  )
}
