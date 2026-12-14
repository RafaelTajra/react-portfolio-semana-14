import { Link } from 'react-router-dom';
import Card from '../components/Card.jsx';

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="grid items-center gap-7 rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-[1fr_180px] sm:p-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">Portfólio pessoal</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Olá, sou Rafael Tajra.</h1>
          <p className="mt-4 max-w-xl leading-relaxed text-slate-600 dark:text-slate-400">Sou desenvolvedor de software na Marka Engenharia e estudante de Engenharia de Software e Computação e Inteligência Artificial. Busco transformar problemas de negócio em soluções simples, úteis e orientadas por dados.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/projetos" className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">Ver projetos</Link>
            <a href="https://github.com/RafaelTajra" target="_blank" rel="noreferrer" className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold dark:border-slate-700">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/rafaeltajra/" target="_blank" rel="noreferrer" className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold dark:border-slate-700">LinkedIn ↗</a>
          </div>
        </div>
        <img src="/foto.webp" alt="Foto de Rafael Tajra" width="180" height="180" className="order-first h-36 w-36 rounded-2xl border border-slate-200 bg-slate-100 object-cover dark:border-slate-700 sm:order-none sm:h-44 sm:w-44" />
      </section>
      <section aria-label="Áreas de interesse" className="grid gap-4 sm:grid-cols-3">
        <Card titulo="Desenvolvimento" descricao="Criação de interfaces e aplicações web." />
        <Card titulo="Dados e BI" descricao="Análise de informações e construção de dashboards." />
        <Card titulo="Inteligência Artificial" descricao="Interesse em soluções que utilizam IA para resolver problemas." />
      </section>
    </div>
  );
}
