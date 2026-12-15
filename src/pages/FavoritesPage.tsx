import ProductList from '../components/ProductList'
import type { Product, FavoriteProps } from '../types'
interface Props extends FavoriteProps { products: Product[] }
export default function FavoritesPage({ products, favoriteIds, onToggle }: Props) {
  const selected = products.filter(product => favoriteIds.includes(product.id))
  return <><h1 className="mb-4 text-2xl font-bold">Избранное</h1>{selected.length ? <ProductList products={selected} favoriteIds={favoriteIds} onToggle={onToggle}/> : <p>В избранном пока ничего нет</p>}</>
}
