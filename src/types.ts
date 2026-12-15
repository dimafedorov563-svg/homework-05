export interface Product { id: number; title: string; category: string; price: number }
export interface ProductsResponse { products: Product[] }
export interface FavoriteProps { favoriteIds: number[]; onToggle: (id: number) => void }
export type Status = 'loading' | 'error' | 'ready'
