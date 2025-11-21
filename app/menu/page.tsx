import { getCategories, getItemsByCategory } from '@/lib/data'
import ItemCard from '@/components/ItemCard'
import { useTranslations } from '@/lib/i18n'
import Link from 'next/link'

export default function MenuPage() {
  const t = useTranslations()
  const categories = getCategories()

  return (
    <div className="space-y-8">
      {categories.map((cat) => {
        const items = getItemsByCategory(cat.id)
        return (
          <section key={cat.id}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-semibold">{t(`categories.${cat.slug}`)}</h2>
              <Link href={`#${cat.slug}`} className="text-primary">{t('common.viewAll')}</Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {items.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
