export default function Card({ titulo, descricao, children }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="break-words text-lg font-semibold">{titulo}</h2>
      {descricao && <p className="mt-2 break-words text-sm leading-relaxed text-slate-600 dark:text-slate-400">{descricao}</p>}
      {children && <div className="mt-4">{children}</div>}
    </article>
  );
}
