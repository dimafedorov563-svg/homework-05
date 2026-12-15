import { Link } from 'react-router-dom'
import type { Product } from '../types'
interface Props { product: Product; favorite: boolean; onToggle: (id: number) => void }
export default function ProductCard({ product, favorite, onToggle }: Props) {
  return <article className="flex min-w-0 flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
    <h2 className="break-words text-lg font-semibold">{product.title}</h2>
    <p className="break-words text-slate-600">Категория: {product.category}</p>
    <p className="font-medium">Цена: {product.price}</p>
    <Link className="mt-auto text-blue-700 underline" to={`/products/${product.id}`}>Подробнее</Link>
    <button type="button" aria-pressed={favorite} onClick={() => onToggle(product.id)} className={favorite ? 'rounded-lg bg-slate-200 p-2 text-slate-900' : 'rounded-lg bg-blue-700 p-2 text-white'}>{favorite ? 'Удалить из избранного' : 'В избранное'}</button>
  </article>
}
