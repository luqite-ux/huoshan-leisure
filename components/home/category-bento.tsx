import { CategoryCardsMotion } from '@/components/anli/category-cards-motion'
import { CATEGORIES, PRODUCTS, type Category, type Product } from '@/lib/data'

export function CategoryBento({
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
  return <CategoryCardsMotion eyebrowText={eyebrowText} heading={heading} categories={categories} products={products} />
}
