import { useEffect, useState } from 'react';
import Card from '../components/Card.jsx';
import { buscarRepositorios } from '../services/api.js';

export default function Projetos() {
  const [repositorios, setRepositorios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function carregar() {
      try {
        const dados = await buscarRepositorios(controller.signal);
        if (!controller.signal.aborted) setRepositorios(dados);
      } catch (erro) {
        if (!controller.signal.aborted) setErro(true);
      } finally {
        if (!controller.signal.aborted) setCarregando(false);
      }
    }

    carregar();
    return () => controller.abort();
  }, []);

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Meus projetos</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Repositórios públicos recentes, consultados pela API do GitHub.</p>
      </div>
      {carregando && <p role="status">Carregando projetos...</p>}
      {erro && <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-700 dark:bg-red-950 dark:text-red-300">Não foi possível carregar os projetos. Tente novamente mais tarde ou visite o GitHub pelo link abaixo.</p>}
      {!carregando && !erro && repositorios.length === 0 && <p>Nenhum projeto encontrado.</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        {repositorios.map(repo => (
          <Card key={repo.id} titulo={repo.name} descricao={repo.description || 'Repositório de desenvolvimento.'}>
            <p className="mb-3 text-xs font-medium text-slate-500 dark:text-slate-400">{repo.language || 'Outras tecnologias'}</p>
            <a href={repo.html_url} target="_blank" rel="noreferrer" className="text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400">Ver repositório ↗</a>
          </Card>
        ))}
      </div>
      <a href="https://github.com/RafaelTajra?tab=repositories" target="_blank" rel="noreferrer" className="inline-block text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400">Ver todos no GitHub ↗</a>
    </section>
  );
}
