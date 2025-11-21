import Image from 'next/image'
import Link from 'next/link'
import { useTranslations } from '@/lib/i18n'
import CategoryGrid from '@/components/CategoryGrid'
import ItemCarousel from '@/components/ItemCarousel'
import { getFeaturedItems, getOffers } from '@/lib/data'

export default function HomePage() {
  const t = useTranslations()
  const featured = getFeaturedItems()
  const offers = getOffers()

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-center text-center gap-4">
        <Image src="/logo.svg" alt="??? ?????" width={160} height={160} />
        <h1 className="text-3xl font-bold">{t('app.name')}</h1>
        <p className="text-gray-600">{t('home.tagline')}</p>
      </div>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-semibold">{t('home.categories')}</h2>
          <Link href="/menu" className="text-primary">{t('common.viewAll')}</Link>
        </div>
        <CategoryGrid />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">{t('home.mostOrdered')}</h2>
        <ItemCarousel items={featured} />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">{t('home.offers')}</h2>
        <ItemCarousel items={offers} variant="offer" />
      </section>
    </div>
  )
}
