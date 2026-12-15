import { useState } from 'react'
import SearchForm from '../components/SearchForm'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { Product, FavoriteProps, Status } from '../types'
interface Props extends FavoriteProps { products: Product[]; status: Status }
export default function CatalogPage({ products, status, ...favorites }: Props) {
  const [query, setQuery] = useState('')
  const filtered = products.filter(product => product.title.toLowerCase().includes(query.toLowerCase()))
  return <><h1 className="mb-4 text-2xl font-bold">Каталог товаров</h1><SearchForm onSearch={setQuery}/><RequestState status={status}/>{status === 'ready' && (filtered.length ? <ProductList products={filtered} {...favorites}/> : <p>Ничего не найдено</p>)}</>
}
