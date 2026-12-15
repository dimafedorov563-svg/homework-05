import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import RequestState from '../components/RequestState'
import type { Product, FavoriteProps, Status } from '../types'
interface Props extends FavoriteProps { products: Product[]; status: Status }
export default function ProductPage({ products, status, favoriteIds, onToggle }: Props) {
  const { id } = useParams()
  const product = products.find(item => String(item.id) === id)
  return <><Link to="/" className="mb-4 block text-blue-700 underline">В каталог</Link>{status !== 'ready' ? <RequestState status={status}/> : product ? <ProductCard product={product} favorite={favoriteIds.includes(product.id)} onToggle={onToggle}/> : <h1 className="text-2xl font-bold">Товар не найден</h1>}</>
}
