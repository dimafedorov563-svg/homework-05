import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'
import type { Product, ProductsResponse, Status } from './types'
export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<Status>('loading')
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=30', { signal: controller.signal })
        if (!response.ok) throw new Error('HTTP error')
        const data: ProductsResponse = await response.json()
        if (!controller.signal.aborted) { setProducts(data.products); setStatus('ready') }
      } catch { if (!controller.signal.aborted) setStatus('error') }
    }
    void load()
    return () => controller.abort()
  }, [])
  function onToggle(id: number) { setFavoriteIds(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id]) }
  const shared = { products, favoriteIds, onToggle }
  return <div className="min-h-screen bg-slate-100 text-slate-900"><div className="mx-auto max-w-6xl px-4 py-5"><Navigation count={favoriteIds.length}/><main className="py-6"><Routes><Route path="/" element={<CatalogPage {...shared} status={status}/>}/><Route path="/favorites" element={<FavoritesPage {...shared}/>}/><Route path="/products/:id" element={<ProductPage {...shared} status={status}/>}/><Route path="*" element={<NotFoundPage/>}/></Routes></main></div></div>
}
