import Card from '../components/Card.jsx';

const habilidades = ['React', 'JavaScript', 'HTML e CSS', 'Tailwind CSS', 'Python', 'SQL', 'Power BI', 'Excel'];

export default function Sobre() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Sobre mim</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Minha trajetória em tecnologia, dados e pesquisa em inteligência artificial.</p>
      </div>
      <Card titulo="Formação acadêmica">
        <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
          <li><strong>Engenharia de Software</strong> — Universidade CEUMA (TechX)</li>
          <li><strong>Análise e Desenvolvimento de Sistemas</strong> — Universidade CEUMA</li>
          <li><strong>Computação e Inteligência Artificial</strong> — UFMA</li>
        </ul>
      </Card>
      <section>
        <h2 className="mb-4 text-xl font-bold">Experiência e trajetória</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card titulo="Marka Engenharia" descricao="Desde junho de 2026">
            <p className="text-sm">De estagiário a Junior Software Developer | Data Analytics &amp; BI. Desenvolvo sistemas internos, analiso dados e construo indicadores para apoiar decisões e melhorar processos.</p>
          </Card>
          <Card titulo="SEEDS Tecnologia" descricao="Desde março de 2026">
            <p className="text-sm">Iniciei como trainee e passei a atuar como analista financeiro, com controle de receitas, despesas, planilhas e indicadores.</p>
          </Card>
          <Card titulo="Liga Acadêmica de IA — LIA" descricao="Desde abril de 2026">
            <p className="text-sm">Cofundador e ex-presidente. Atualmente, vice-presidente e pesquisador, apoiando iniciativas e estudos de inteligência artificial.</p>
          </Card>
          <Card titulo="Oxygeni HUB" descricao="Abril a junho de 2026">
            <p className="text-sm">Estágio com apoio à organização, planejamento e estruturação da Liga Acadêmica de Inteligência Artificial.</p>
          </Card>
        </div>
      </section>
      <Card titulo="Certificações e reconhecimentos">
        <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-400">
          <li>IBM Data Analyst</li>
          <li>Data Analysis and Visualization with Power BI</li>
          <li>Top 5 — Análise de Dados com IA</li>
          <li>3º lugar — Hackathon Maranhão Gestão</li>
        </ul>
      </Card>
      <Card titulo="Tecnologias">
        <ul className="flex flex-wrap gap-2">
          {habilidades.map(habilidade => <li key={habilidade} className="rounded-lg bg-slate-100 px-3 py-2 text-sm dark:bg-slate-800">{habilidade}</li>)}
        </ul>
      </Card>
    </div>
  );
}
