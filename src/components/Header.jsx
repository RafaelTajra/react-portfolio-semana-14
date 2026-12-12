import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme.js';
import Button from './Button.jsx';

function classeLink({ isActive }) {
  return `rounded-md px-3 py-2 text-sm font-medium ${isActive
    ? 'bg-blue-50 text-blue-700 dark:bg-slate-800 dark:text-blue-300'
    : 'text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-white'}`;
}

export default function Header() {
  const { tema, alternarTema } = useTheme();

  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <Link to="/" className="font-bold tracking-tight">Rafael<span className="text-blue-600 dark:text-blue-400"> Tajra</span></Link>
        <nav aria-label="Menu principal" className="order-last flex w-full flex-wrap gap-1 sm:order-none sm:w-auto">
          <NavLink to="/" end className={classeLink}>Início</NavLink>
          <NavLink to="/sobre" className={classeLink}>Sobre</NavLink>
          <NavLink to="/projetos" className={classeLink}>Projetos</NavLink>
        </nav>
        <Button variant="secondary" onClick={alternarTema}>{tema === 'light' ? 'Tema escuro' : 'Tema claro'}</Button>
      </div>
    </header>
  );
}
