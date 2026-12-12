import Card from '../components/Card.jsx';

const habilidades = ['React', 'JavaScript', 'HTML e CSS', 'Tailwind CSS', 'Python', 'SQL', 'Power BI', 'Excel'];

export default function Sobre() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Sobre mim</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Um pouco sobre minha formação e áreas de atuação.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Card titulo="Formação" descricao="Engenharia de Software — Universidade CEUMA." />
        <Card titulo="Interesses" descricao="Desenvolvimento de software, análise de dados, Business Intelligence e inteligência artificial." />
      </div>
      <Card titulo="Tecnologias">
        <ul className="flex flex-wrap gap-2">
          {habilidades.map(habilidade => <li key={habilidade} className="rounded-lg bg-slate-100 px-3 py-2 text-sm dark:bg-slate-800">{habilidade}</li>)}
        </ul>
      </Card>
    </div>
  );
}
