export default function Button({ children, onClick, variant = 'primary' }) {
  const estilo = variant === 'secondary'
    ? 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
    : 'bg-blue-600 text-white hover:bg-blue-700';

  return (
    <button type="button" onClick={onClick} className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${estilo}`}>
      {children}
    </button>
  );
}
