import { ProductHoverGrid } from '@/components/anli/product-hover-grid'
import { CATEGORIES, PRODUCTS, type Category, type Product } from '@/lib/data'

export function CatalogGrid({
  eyebrowText,
  heading,
  categories = CATEGORIES,
  products = PRODUCTS,
}: {
  eyebrowText?: string
  heading?: string
  categories?: Category[]
  products?: Product[]
}) {
  return <ProductHoverGrid eyebrowText={eyebrowText} heading={heading} categories={categories} products={products} />
}
