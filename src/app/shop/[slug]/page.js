import { notFound } from 'next/navigation'
import ArtworkDetail from '@/app/components/ArtworkDetail'
import {
  getPrimaryImage,
  getProductBySlug,
  getShopCatalogProducts,
  isShopCatalogProduct,
} from '@/app/data/products'
import { getProductBySlugWithInventory } from '@/lib/products-inventory'

export const dynamic = 'force-dynamic'

export function generateStaticParams() {
  return getShopCatalogProducts().map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product || !isShopCatalogProduct(product)) {
    return { title: 'Artwork Not Found | Lawn Walker' }
  }

  return {
    title: `${product.title} | Lawn Walker`,
    description: [`${product.title} — ${product.medium}.`, product.description].filter(Boolean).join(' '),
    openGraph: {
      type: 'website',
      siteName: 'Lawn Walker',
      images: [
        {
          // Resized copy: many sites skip preview images that are too large.
          url: `/_next/image?url=${encodeURIComponent(getPrimaryImage(product))}&w=1200&q=75`,
          alt: product.title,
        },
      ],
    },
  }
}

export default async function ArtworkPage({ params }) {
  const { slug } = await params
  const product = await getProductBySlugWithInventory(slug)

  if (!product || !isShopCatalogProduct(getProductBySlug(slug))) {
    notFound()
  }

  return <ArtworkDetail product={product} />
}
