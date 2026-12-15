import type { Status } from '../types'
export default function RequestState({ status }: { status: Status }) {
  if (status === 'ready') return null
  return <p role={status === 'error' ? 'alert' : 'status'} className="rounded-lg bg-white p-4">{status === 'loading' ? 'Загрузка товаров…' : 'Не удалось загрузить товары'}</p>
}
