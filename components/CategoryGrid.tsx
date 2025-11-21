import Link from 'next/link'
import { getCategories } from '@/lib/data'
import { useTranslations } from '@/lib/i18n'

export default function CategoryGrid() {
  const t = useTranslations()
  const categories = getCategories()
  return (
    <div className="grid grid-cols-2 gap-4">
      {categories.map(cat => (
        <Link href={`/menu#${cat.slug}`} key={cat.id} className="card p-4 hover:shadow">
          <div className="text-lg font-semibold">{t(`categories.${cat.slug}`)}</div>
          <div className="text-gray-600 text-sm">{t('home.tapToView')}</div>
        </Link>
      ))}
    </div>
  )
}
