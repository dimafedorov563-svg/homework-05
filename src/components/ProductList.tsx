import ProductCard from './ProductCard'
import type { Product, FavoriteProps } from '../types'
interface Props extends FavoriteProps { products: Product[] }
export default function ProductList({ products, favoriteIds, onToggle }: Props) {
  return <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{products.map(product => <ProductCard key={product.id} product={product} favorite={favoriteIds.includes(product.id)} onToggle={onToggle} />)}</div>
}
