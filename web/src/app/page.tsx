export default function Home() {
  const pilares = [
    {
      titulo: "Automação Inteligente",
      descricao:
        "Fluxos automatizados de triagem, classificação e despacho de demandas, reduzindo gargalos e tempos de resposta.",
      destaques: ["Triagem preditiva", "Despacho inteligente", "Análise de risco"],
    },
    {
      titulo: "Assistência Jurídica Augmentada",
      descricao:
        "Ferramentas que ampliam a atuação humana com síntese de precedentes, comparação de teses e elaboração assistida de minutas.",
      destaques: ["Redação assistida", "Pesquisa jurisprudencial", "Análise de argumentos"],
    },
    {
      titulo: "Gestão Orientada a Dados",
      descricao:
        "Painéis compartilhados entre tribunais e escritórios, alimentados por dados confiáveis e governança transparente.",
      destaques: ["KPIs de produtividade", "Compliance automatizado", "Monitoramento em tempo real"],
    },
  ];

  const etapas = [
    {
      fase: "1. Diagnóstico Integrado",
      foco: "Mapear jornadas processuais e pontos de contato entre tribunal e advocacia para identificar oportunidades de IA.",
      entregaveis: ["Inventário de dados", "Mapa de jornadas", "Análise de maturidade"],
    },
    {
      fase: "2. Laboratório de Provas de Conceito",
      foco: "Selecionar casos de uso estratégicos e testar modelos em ambiente controlado com dados anonimizados.",
      entregaveis: ["MVP validado", "Métricas de impacto", "Plano de expansão"],
    },
    {
      fase: "3. Escala e Operação Conjunta",
      foco: "Implantar soluções interoperáveis com APIs padronizadas, monitoramento contínuo e governança multissetorial.",
      entregaveis: ["Arquitetura produtiva", "Framework de governança", "Programa de capacitação"],
    },
  ];

  const casos = [
    {
      nome: "Central de Atendimento Inteligente",
      beneficio: "Reduz demandas repetitivas e melhora a experiência do jurisdicionado.",
      detalhes: [
        "Chatbots conectados a bases de atos e jurisprudência.",
        "Integração com agenda de audiências e publicações oficiais.",
        "Escalada inteligente para servidores ou advogados de plantão.",
      ],
    },
    {
      nome: "Cooperação Processual Automatizada",
      beneficio: "Acelera despachos e decisões alinhadas a teses já firmadas.",
      detalhes: [
        "Detecção de precedentes vinculantes e súmulas aplicáveis.",
        "Sugestão de minutas com justificativas transparentes.",
        "Alertas para divergências entre manifestações das partes.",
      ],
    },
    {
      nome: "Compliance e Auditoria Algorítmica",
      beneficio: "Garante segurança jurídica e confiança no uso da IA.",
      detalhes: [
        "Monitoramento contínuo de vieses e métricas de performance.",
        "Trilhas de auditoria documentando decisões assistidas por IA.",
        "Comitê conjunto de ética com participação do judiciário e OAB.",
      ],
    },
  ];

  const aceleradores = [
    {
      titulo: "Interoperabilidade",
      itens: [
        "APIs padronizadas (CNJ API, PJe, e-SAJ, Projudi) com gateways seguros.",
        "Identidade digital robusta (ICP-Brasil, login único gov.br).",
        "Catálogo de dados com metadados compartilhados e versionados.",
      ],
    },
    {
      titulo: "Capacitação Conjunta",
      itens: [
        "Programas de letramento em IA para magistrados e advogados.",
        "Clínicas jurídicas com foco em revisão de modelos e testes de usabilidade.",
        "Comunidades de prática com encontros trimestrais e trilhas certificadas.",
      ],
    },
    {
      titulo: "Governança e Ética",
      itens: [
        "Políticas claras sobre uso responsável e tomada de decisão humana final.",
        "Frameworks de impacto regulatório alinhados a resoluções CNJ.",
        "Transparência ativa com relatórios públicos sobre resultados e riscos.",
      ],
    },
  ];

  const indicadores = [
    { nome: "Tempo médio de tramitação", meta: "-30%", detalhe: "Processos com automação de triagem e minutas." },
    { nome: "Índice de retrabalho", meta: "-25%", detalhe: "Sentenças alinhadas a precedentes vinculantes." },
    { nome: "Satisfação do usuário final", meta: "+40%", detalhe: "Pesquisas após atendimento omnicanal." },
    { nome: "Eficiência administrativa", meta: "+35%", detalhe: "Horas redirecionadas a tarefas estratégicas." },
  ];

  const perguntas = [
    "Quais fluxos atuais poderiam ser redesenhados para colaboração humano-IA?",
    "Como garantir rastreabilidade das decisões automatizadas para auditorias futuras?",
    "Que dados precisam ser qualificados ou compartilhados para habilitar novos casos de uso?",
    "Quais competências jurídicas e tecnológicas devem ser desenvolvidas nas equipes?",
  ];

  return (
    <div className="bg-gradient-to-b from-zinc-950 via-slate-900 to-slate-950 text-zinc-100">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#38bdf8,transparent_60%)] opacity-40" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Integração Judiciário & Advocacia</p>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Inteligência Artificial como ponte entre tribunais e escritórios de advocacia
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-200">
            Uma visão estratégica para acelerar entregas de justiça, ampliar transparência e fortalecer a colaboração
            institucional por meio da IA confiável.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <span className="rounded-full bg-sky-500/20 px-4 py-2 text-sm font-medium text-sky-200">
              Justiça centrada no cidadão
            </span>
            <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-200">
              Colaboração público-privada
            </span>
            <span className="rounded-full bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-200">
              IA confiável e auditável
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-24 px-6 pb-24">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl backdrop-blur">
          <h2 className="text-2xl font-semibold tracking-tight text-sky-200 sm:text-3xl">Por que integrar agora?</h2>
          <p className="mt-4 text-base text-slate-200 sm:text-lg">
            A convergência entre o poder judiciário e a advocacia permite construir soluções de IA que respeitam a
            segurança jurídica, melhoram a eficiência e colocam o cidadão no centro da entrega de valor. Essa integração
            reduz assimetrias de informação, qualifica a prova processual e cria um ecossistema de inovação responsável.
          </p>
        </section>

        <section className="space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-semibold text-sky-200">Pilares Estratégicos</h2>
            <p className="max-w-xl text-sm text-slate-300 sm:text-base">
              Alicerces para iniciativas escaláveis, interoperáveis e aderentes às diretrizes do CNJ e da OAB.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {pilares.map((pilar) => (
              <article key={pilar.titulo} className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-6">
                <h3 className="text-xl font-semibold text-white">{pilar.titulo}</h3>
                <p className="text-sm text-slate-300">{pilar.descricao}</p>
                <ul className="space-y-2 text-sm text-slate-200">
                  {pilar.destaques.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="inline-flex h-1.5 w-1.5 rounded-full bg-sky-300" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-semibold text-sky-200">Jornada de Cocriação</h2>
            <p className="max-w-xl text-sm text-slate-300 sm:text-base">
              Um roteiro iterativo que conecta diagnóstico, prototipagem e escala com governança compartilhada.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {etapas.map((etapa) => (
              <article key={etapa.fase} className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900/70 to-slate-950/70 p-6">
                <h3 className="text-lg font-medium text-white">{etapa.fase}</h3>
                <p className="text-sm text-slate-300">{etapa.foco}</p>
                <div>
                  <h4 className="text-sm font-semibold text-sky-200">Entregáveis-chave</h4>
                  <ul className="mt-2 space-y-2 text-sm text-slate-200">
                    {etapa.entregaveis.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-300" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-semibold text-sky-200">Casos de Uso Prioritários</h2>
            <p className="max-w-xl text-sm text-slate-300 sm:text-base">
              Soluções com alto impacto em eficiência, qualidade da decisão e experiência do jurisdicionado.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {casos.map((caso) => (
              <article key={caso.nome} className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-6">
                <div>
                  <h3 className="text-xl font-semibold text-white">{caso.nome}</h3>
                  <p className="mt-2 text-sm text-emerald-200">{caso.beneficio}</p>
                </div>
                <ul className="space-y-3 text-sm text-slate-200">
                  {caso.detalhes.map((detalhe) => (
                    <li key={detalhe} className="flex items-start gap-2">
                      <span className="mt-1 inline-flex h-1.5 w-1.5 flex-none rounded-full bg-violet-300" />
                      <span>{detalhe}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-8">
          <h2 className="text-3xl font-semibold text-sky-200">Aceleradores Essenciais</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {aceleradores.map((item) => (
              <article key={item.titulo} className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-slate-950/80 p-6">
                <h3 className="text-lg font-semibold text-white">{item.titulo}</h3>
                <ul className="space-y-3 text-sm text-slate-200">
                  {item.itens.map((acao) => (
                    <li key={acao} className="flex items-start gap-2">
                      <span className="mt-1 inline-flex h-1.5 w-1.5 flex-none rounded-full bg-sky-300" />
                      <span>{acao}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[2fr,1fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8">
            <h2 className="text-3xl font-semibold text-sky-200">Indicadores de Valor</h2>
            <p className="mt-4 text-sm text-slate-300">
              Metas compartilhadas para medir impacto e orientar investimentos contínuos.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {indicadores.map((indicador) => (
                <div key={indicador.nome} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Indicador</p>
                  <h3 className="mt-2 text-lg font-semibold text-white">{indicador.nome}</h3>
                  <p className="mt-3 text-2xl font-bold text-emerald-200">{indicador.meta}</p>
                  <p className="mt-2 text-xs text-slate-300">{indicador.detalhe}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="rounded-3xl border border-white/10 bg-gradient-to-br from-sky-500/30 to-violet-500/20 p-8">
            <h2 className="text-2xl font-semibold text-white">Perguntas Norteadoras</h2>
            <p className="mt-3 text-sm text-sky-100">
              Utilize-as em workshops de alinhamento entre magistrados, advogados e equipes técnicas.
            </p>
            <ul className="mt-6 space-y-4 text-sm text-white/90">
              {perguntas.map((pergunta) => (
                <li key={pergunta} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2 w-2 flex-none rounded-full bg-white" />
                  <span>{pergunta}</span>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-sky-200">Plano de Ação Imediato (90 dias)</h2>
              <p className="mt-3 max-w-2xl text-sm text-slate-300">
                Iniciativas táticas para ativar a colaboração e criar evidências de valor rapidamente, mantendo a
                conformidade regulatória.
              </p>
            </div>
            <div className="rounded-full border border-sky-300/40 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-100">
              Foco em entregas mensuráveis
            </div>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-6">
              <h3 className="text-lg font-semibold text-white">• Semanas 1-4</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                <li>Constituir grupo de trabalho interinstitucional e definir governança.</li>
                <li>Realizar diagnóstico de dados, sistemas e fluxos prioritários.</li>
                <li>Selecionar dois casos de prova de conceito com alto valor percebido.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-6">
              <h3 className="text-lg font-semibold text-white">• Semanas 5-8</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                <li>Desenvolver protótipo funcional com dados anonimizados e painéis de métricas.</li>
                <li>Capacitar equipes na revisão crítica das saídas de IA.</li>
                <li>Ativar canais de comunicação com advocacia e jurisdicionados.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-6">
              <h3 className="text-lg font-semibold text-white">• Semanas 9-12</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                <li>Executar piloto supervisionado com monitoramento contínuo de vieses.</li>
                <li>Revisar políticas de consentimento, segurança e LGPD.</li>
                <li>Ajustar roadmap de escala com base nos resultados e feedbacks.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-6">
              <h3 className="text-lg font-semibold text-white">• Resultado Esperado</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                <li>Painel executivo com métricas de impacto e lições aprendidas.</li>
                <li>Repertório de boas práticas compartilhado em rede colaborativa.</li>
                <li>Base para expansão segura e alinhada aos princípios de justiça digital.</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>Blueprint estratégico para integração entre Judiciário e Advocacia via Inteligência Artificial.</p>
          <p>Atualizado em 2024 • Inspirado por resoluções CNJ e boas práticas globais.</p>
        </div>
      </footer>
    </div>
  );
}
