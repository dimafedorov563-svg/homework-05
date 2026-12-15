import { NavLink } from 'react-router-dom'
export default function Navigation({ count }: { count: number }) {
  return <nav className="flex flex-wrap gap-4 border-b border-slate-300 pb-4 font-medium text-blue-800"><NavLink to="/">Каталог</NavLink><NavLink to="/favorites">Избранное ({count})</NavLink></nav>
}
