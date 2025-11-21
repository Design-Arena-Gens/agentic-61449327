"use client"
import Link from 'next/link'
import { MenuItem } from '@/lib/types'

export default function ItemCarousel({ items, variant }: { items: MenuItem[]; variant?: 'offer' }) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      {items.map((item) => (
        <Link href={`/item/${item.id}`} key={item.id} className="min-w-[220px] card overflow-hidden hover:shadow">
          <div className={`h-28 bg-cover bg-center`} style={{ backgroundImage: `url(${item.image})` }} />
          <div className="p-3">
            <div className="font-semibold flex items-center gap-2">
              {item.name}
              {variant==='offer' && (
                <span className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded">% OFF</span>
              )}
            </div>
            <div className="text-sm text-gray-600">{item.price.toFixed(2)}</div>
          </div>
        </Link>
      ))}
    </div>
  )
}
