import { useState } from 'react'
import type { FormEvent } from 'react'
export default function SearchForm({ onSearch }: { onSearch: (query: string) => void }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const query = value.trim()
    if (!query) { setError('Введите название товара'); return }
    if (query.length < 2) { setError('Введите минимум 2 символа'); return }
    setError(''); onSearch(query)
  }
  return <form onSubmit={submit} className="mb-6 space-y-2">
    <label htmlFor="search" className="block font-medium">Название товара</label>
    <div className="flex flex-col gap-2 sm:flex-row">
      <input id="search" value={value} onChange={e => setValue(e.target.value)} className="min-w-0 flex-1 rounded-lg border border-slate-400 bg-white p-3" />
      <button className="rounded-lg bg-blue-700 px-5 py-3 text-white">Найти</button>
      <button type="button" className="rounded-lg border border-slate-400 px-4 py-3" onClick={() => {setValue(''); setError(''); onSearch('')}}>Сбросить</button>
    </div>
    {error && <p role="alert" className="text-red-700">{error}</p>}
  </form>
}
