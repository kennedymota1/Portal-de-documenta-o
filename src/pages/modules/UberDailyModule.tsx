import Header from "@/components/Header";
import CodeBlock from "@/components/CodeBlock";
import relacionamentoImage from "@/assets/relacionamento-uber-daily.png";
import { useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { 
  FileText, 
  TrendingUp, 
  Database, 
  Layout
} from "lucide-react";

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { title: "Resumo", href: "#resumo", icon: FileText },
  { title: "KPIs Dinâmicos", href: "#kpis-dinamicos", icon: TrendingUp },
  { title: "Medidas Base", href: "#medidas-base", icon: Database },
  { title: "Componentes Visuais", href: "#componentes-visuais", icon: Layout },
];

const UberDailyModule = () => {
  const location = useLocation();
  const currentHash = location.hash || "#resumo";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <aside className="sticky top-20 h-[calc(100vh-5rem)] w-64 border-r border-border bg-muted/30 p-6">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentHash === item.href;
              
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all",
                    isActive
                      ? "bg-primary text-white shadow-sm"
                      : "text-foreground hover:bg-primary hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.title}
                </a>
              );
            })}
            
            <div className="pt-4 mt-4 border-t border-border">
              <a
                href="#modelo-dados"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-primary hover:text-white transition-all"
              >
                <Layout className="h-4 w-4" />
                Modelo de Dados
              </a>
            </div>
          </nav>
        </aside>
        <main className="flex-1 p-8 max-w-5xl">
          <h1 className="text-4xl font-bold mb-2 text-primary">Dashboard Uber Daily</h1>
          <p className="text-muted-foreground mb-8">
            Documentação técnica completa do Dashboard Uber Daily
          </p>

          {/* Resumo */}
          <section id="resumo" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Resumo</h2>
            <div className="bg-muted/50 p-6 rounded-lg">
              <p className="text-foreground mb-4">
                O Dashboard Uber Daily oferece acompanhamento diário de operações, métricas e análises do programa Uber,
                permitindo monitorar prêmios, apólices emitidas, transações e comparativos temporais com KPIs dinâmicos.
              </p>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">Tabelas Utilizadas:</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li><code className="bg-background px-2 py-1 rounded">policy_dita_summary</code> (Fato)</li>
                  <li><code className="bg-background px-2 py-1 rounded">Dim-Calendario</code> (Dimensão)</li>
                </ul>
                <h3 className="text-lg font-semibold text-foreground mt-4">Relacionamentos:</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li><code className="bg-background px-2 py-1 rounded">policy_dita_summary[issue_date_month]</code> → <code className="bg-background px-2 py-1 rounded">Dim-Calendario[Date]</code> (N:1)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Modelo de Dados */}
          <section id="modelo-dados" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Modelo de Dados</h2>
            
            <div className="bg-muted/50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold mb-3 text-foreground">Diagrama de Relacionamento</h3>
              <img src={relacionamentoImage} alt="Diagrama de Relacionamento" className="w-full max-w-2xl mx-auto rounded-lg border" />
            </div>

            <div className="bg-muted/50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold mb-3 text-foreground">Tabela: policy_dita_summary</h3>
              <p className="text-sm text-muted-foreground mb-4">Tabela fato contendo o resumo das apólices emitidas</p>
              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-4 font-semibold border-b pb-2 text-sm">
                  <span>Campo</span>
                  <span>Tipo</span>
                  <span>Descrição</span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                  <span className="font-mono">distinct_policies</span>
                  <span className="text-muted-foreground">Número</span>
                  <span>Contagem de apólices únicas</span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                  <span className="font-mono">issue_date_month</span>
                  <span className="text-muted-foreground">Data</span>
                  <span>Mês de emissão da apólice</span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                  <span className="font-mono">month</span>
                  <span className="text-muted-foreground">Texto</span>
                  <span>Nome do mês</span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                  <span className="font-mono">policy_status</span>
                  <span className="text-muted-foreground">Texto</span>
                  <span>Status da apólice</span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                  <span className="font-mono">source_partner</span>
                  <span className="text-muted-foreground">Texto</span>
                  <span>Parceiro de origem</span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                  <span className="font-mono">total_premium</span>
                  <span className="text-muted-foreground">Moeda</span>
                  <span>Prêmio total</span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                  <span className="font-mono">total_transactions</span>
                  <span className="text-muted-foreground">Número</span>
                  <span>Total de transações</span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                  <span className="font-mono">year</span>
                  <span className="text-muted-foreground">Número</span>
                  <span>Ano</span>
                </div>
              </div>
            </div>

            <div className="bg-muted/50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-foreground">Tabela: Dim-Calendario</h3>
              <p className="text-sm text-muted-foreground mb-4">Tabela dimensão de calendário</p>
              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-4 font-semibold border-b pb-2 text-sm">
                  <span>Campo</span>
                  <span>Tipo</span>
                  <span>Descrição</span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                  <span className="font-mono">Ano</span>
                  <span className="text-muted-foreground">Número</span>
                  <span>Ano</span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                  <span className="font-mono">Date</span>
                  <span className="text-muted-foreground">Data</span>
                  <span>Data completa</span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                  <span className="font-mono">Mês</span>
                  <span className="text-muted-foreground">Número</span>
                  <span>Número do mês</span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                  <span className="font-mono">Nome do Dia</span>
                  <span className="text-muted-foreground">Texto</span>
                  <span>Nome do dia da semana</span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                  <span className="font-mono">Nome do Mês</span>
                  <span className="text-muted-foreground">Texto</span>
                  <span>Nome do mês</span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                  <span className="font-mono">Nome do Mês abrev</span>
                  <span className="text-muted-foreground">Texto</span>
                  <span>Nome do mês abreviado</span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                  <span className="font-mono">Semana do Mês</span>
                  <span className="text-muted-foreground">Número</span>
                  <span>Número da semana no mês</span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                  <span className="font-mono">Trimestre</span>
                  <span className="text-muted-foreground">Número</span>
                  <span>Trimestre do ano</span>
                </div>
              </div>
            </div>
          </section>

          {/* KPIs Dinâmicos */}
          <section id="kpis-dinamicos" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">KPIs Dinâmicos</h2>
            
            <div className="space-y-6">
              {/* KPI Prêmio Bruto HTML */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Prêmio Bruto HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Exibe o prêmio bruto total com comparação dinâmica entre períodos. Comportamento varia conforme filtros:
                  sem filtro mostra ano atual, mês único compara com mês anterior, ano único compara com ano anterior.
                  Verde para aumento, vermelho para redução.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Lógica Simplificada:</h4>
                  <CodeBlock code={`// 1. Detectar contexto de filtro
VAR _IsNoFilter = NOT(ISFILTERED('Dim-Calendario'))
VAR _IsSingleMonth = HASONEVALUE('Dim-Calendario'[Ano]) && HASONEVALUE('Dim-Calendario'[Nome do Mês])
VAR _IsSingleYear = HASONEVALUE('Dim-Calendario'[Ano]) && NOT(_IsSingleMonth)

// 2. Calcular valor principal baseado no contexto
VAR ValorPrincipal = 
    SWITCH(TRUE(),
        _IsNoFilter, [Total Premio para ano atual],
        _IsSingleMonth, [Total Premio],
        _IsSingleYear, [Total Premio do último mês com dados do ano],
        [Total Premio agregado para múltiplos contextos]
    )

// 3. Calcular valor anterior para comparação
VAR ValorAnterior = 
    SWITCH(TRUE(),
        _IsNoFilter, [Total Premio do ano anterior],
        _IsSingleMonth, CALCULATE([Total Premio], DATEADD(-1, MONTH)),
        _IsSingleYear, [Total Premio do mesmo mês do ano anterior]
    )

// 4. Gerar HTML formatado com cores dinâmicas
RETURN "<div class='kpi-card-v2'>..." & "</div>"`} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold text-foreground mb-2">Tabelas Utilizadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>policy_dita_summary</li>
                      <li>Dim-Calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Medidas Requeridas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>Total Premio</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 text-sm">
                  <p className="font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <p className="text-muted-foreground">Verde para aumento, Vermelho para redução</p>
                </div>
              </div>

              {/* KPI Apólices Emitidas HTML */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Apólices Emitidas HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Similar ao KPI de Prêmio Bruto, exibe a quantidade de apólices emitidas com comparativos dinâmicos.
                  A lógica adapta-se ao contexto de filtros aplicado. Verde para aumento, vermelho para redução.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Características:</h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Detecta automaticamente o contexto de filtros (sem filtro, mês único, ano único ou múltiplos)</li>
                    <li>Força o contexto do ano atual quando não há filtros aplicados</li>
                    <li>Encontra o último mês com dados para comparações em anos passados</li>
                    <li>Gera HTML formatado com ícones SVG e classes CSS para cores dinâmicas</li>
                  </ul>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold text-foreground mb-2">Tabelas Utilizadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>policy_dita_summary</li>
                      <li>Dim-Calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Medidas Requeridas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>Apolices emitidas</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 text-sm">
                  <p className="font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <p className="text-muted-foreground">Verde para aumento, Vermelho para redução</p>
                </div>
              </div>

            </div>
          </section>

          {/* Componentes Visuais */}
          <section id="componentes-visuais" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Componentes Visuais</h2>
            <div className="space-y-6">
              {/* Resumo de Filtros */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Resumo de Filtros Uber Daily</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Componente HTML que exibe dinamicamente os filtros ativos (Parceiro, Status, Ano, Mês) com contagem total.
                  Gera pills visuais para cada filtro aplicado.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`Resumo de Filtros Uber Daily = 
VAR IsYearFiltered = ISFILTERED ( 'Dim-Calendario'[Ano] )
VAR IsStatusFiltered = ISFILTERED('policy_dita_summary'[policy_status])
VAR IsPartnerFiltered = ISFILTERED('policy_dita_summary'[source_partner])
VAR IsMonthFiltered = HASONEVALUE( 'Dim-Calendario'[Nome do Mês] )

VAR FilterCount =
     INT(IsPartnerFiltered) + INT(IsStatusFiltered) + INT ( IsYearFiltered ) + INT ( IsMonthFiltered ) 

VAR PartnerP =
    IF (
        IsPartnerFiltered,
        "<span class='filter-pill'>" & 
            "<span class='filter-title'>Parceiro: </span>" & 
            "<span class='filter-value'>" & CONCATENATEX ( VALUES ( 'policy_dita_summary'[source_partner]), 'policy_dita_summary'[source_partner], ", " ) & "</span>" &
        "</span>",
        BLANK ()
    )

VAR StatusP =
    IF (
        IsStatusFiltered,
        "<span class='filter-pill'>" & 
            "<span class='filter-title'>Status: </span>" & 
            "<span class='filter-value'>" & CONCATENATEX ( VALUES ( 'policy_dita_summary'[policy_status]), 'policy_dita_summary'[policy_status], ", " ) & "</span>" &
        "</span>",
        BLANK ()
    )

VAR YearP =
    IF (
        IsYearFiltered,
        "<span class='filter-pill'>" & 
            "<span class='filter-title'>Ano: </span>" & 
            "<span class='filter-value'>" & CONCATENATEX ( VALUES ( 'Dim-Calendario'[Ano] ), 'Dim-Calendario'[Ano], ", " ) & "</span>" &
        "</span>",
        BLANK ()
    )

VAR MonthP =
    IF (
        IsMonthFiltered,
        "<span class='filter-pill'>" & 
            "<span class='filter-title'>Mês: </span>" & 
            "<span class='filter-value'>" & CONCATENATEX ( VALUES ( 'Dim-Calendario'[Nome do Mês] ), 'Dim-Calendario'[Nome do Mês], ", " ) & "</span>" &
        "</span>",
        BLANK ()
    )

VAR InnerHTML = 
    "<span class='main-filter-title'>Filtros Ativos (" & FilterCount & "):</span>" & 
    PartnerP & StatusP & YearP & MonthP 

RETURN
    "<div class='filter-container'>" & InnerHTML & "</div>"`} />
                </div>
                <div className="mt-4 p-4 bg-background rounded border border-border">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Estrutura HTML Gerada:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li><code>.filter-container</code>: Container principal</li>
                    <li><code>.main-filter-title</code>: Título com contagem de filtros</li>
                    <li><code>.filter-pill</code>: Cada filtro individual em formato de pill</li>
                    <li><code>.filter-title</code>: Label do filtro (ex: "Parceiro:")</li>
                    <li><code>.filter-value</code>: Valores selecionados concatenados</li>
                  </ul>
                  <p className="text-sm text-muted-foreground mt-3">
                    <strong>Nota:</strong> Requer CSS customizado no Power BI para estilizar as classes geradas.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Medidas Base */}
          <section id="medidas-base" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Medidas Base</h2>
            <div className="space-y-4">
              
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Total Status</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Calcula o total de transações. Se nenhum filtro de data estiver ativo, calcula para o ano atual.
                </p>
                <CodeBlock code={`Total Status = 
COALESCE(
    IF(
        NOT( ISFILTERED('Dim-Calendario') ),
        CALCULATE(
            SUM('policy_dita_summary'[total_transactions]),
            'Dim-Calendario'[Ano] = YEAR(TODAY())
        ),
        SUM('policy_dita_summary'[total_transactions])
    ),
    0
)`} />
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Total Premio</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Calcula o prêmio total. Se nenhum filtro de data estiver ativo, calcula para o ano atual.
                </p>
                <CodeBlock code={`Total Premio = 
COALESCE(
    IF(
        NOT( ISFILTERED('Dim-Calendario') ),
        CALCULATE(
            SUM(policy_dita_summary[total_premium]),
            'Dim-Calendario'[Ano] = YEAR(TODAY())
        ),
        SUM(policy_dita_summary[total_premium])
    ),
    0
)`} />
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Apolices emitidas</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Contagem de apólices únicas emitidas, com filtro automático para ano atual quando não há filtro aplicado.
                </p>
                <CodeBlock code={`Apolices emitidas = 
COALESCE(
    IF(
        NOT( ISFILTERED('Dim-Calendario') ),
        CALCULATE(
            SUM(policy_dita_summary[distinct_policies]),
            'Dim-Calendario'[Ano] = YEAR(TODAY())
        ),
        SUM(policy_dita_summary[distinct_policies])
    ),
    0
)`} />
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Premio Mes Anterior</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Calcula o prêmio do mês anterior usando DATEADD.
                </p>
                <CodeBlock code={`Premio Mes Anterior = 
CALCULATE(
    [Total Premio],
    DATEADD('Dim-Calendario'[Date], -1, MONTH)
)`} />
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Premio Ano Anterior</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Calcula o prêmio do ano anterior usando DATEADD.
                </p>
                <CodeBlock code={`Premio Ano Anterior = 
CALCULATE([Total Premio], DATEADD('Dim-Calendario'[Date], -1, YEAR))`} />
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Premio Acumulado</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Calcula o prêmio acumulado até o mês atual, mantendo o filtro de status da apólice.
                </p>
                <CodeBlock code={`Premio Acumulado = 
CALCULATE (
    [Total Premio],
    FILTER (
        ALLEXCEPT ( policy_dita_summary, policy_dita_summary[policy_status] ),
        policy_dita_summary[issue_date_month] <= MAX ( policy_dita_summary[issue_date_month] )
    )
)`} />
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Apolices emitidas Mes Anterior</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Contagem de apólices emitidas no mês anterior.
                </p>
                <CodeBlock code={`Apolices emitidas Mes Anterior = 
CALCULATE(
    [Apolices emitidas],
    DATEADD('Dim-Calendario'[Date], -1, MONTH)
)`} />
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Apolices emitidas Ano Anterior</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Contagem de apólices emitidas no ano anterior.
                </p>
                <CodeBlock code={`Apolices emitidas Ano Anterior = 
CALCULATE([Apolices emitidas], DATEADD('Dim-Calendario'[Date], -1, YEAR))`} />
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Apolices Acumulado</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Contagem acumulada de apólices emitidas até o período selecionado, com tratamento especial para ausência de filtros.
                </p>
                <CodeBlock code={`Apolices Acumulado = 
COALESCE(
    IF(
        NOT( ISFILTERED('Dim-Calendario') ),
        CALCULATE (
            [Apolices emitidas],
            FILTER (
                ALLEXCEPT ( policy_dita_summary, policy_dita_summary[policy_status] ),
                policy_dita_summary[issue_date_month] <= MAX ( policy_dita_summary[issue_date_month] )
            ),
            'Dim-Calendario'[Ano] = YEAR(TODAY())
        ),
        CALCULATE (
            [Apolices emitidas],
            FILTER (
                ALLEXCEPT ( policy_dita_summary, policy_dita_summary[policy_status] ),
                policy_dita_summary[issue_date_month] <= MAX ( policy_dita_summary[issue_date_month] )
            )
        )
    ),
    0
)`} />
              </div>
            </div>
          </section>

          {/* Regras de Negócio */}
          <section id="regras-negocio" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Regras de Negócio</h2>
            
            <div className="space-y-6">
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Comportamento de Filtros</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2 text-foreground">1. Sem Filtro de Data</h4>
                    <p className="text-sm text-muted-foreground">
                      Quando nenhum filtro de data está ativo, o dashboard automaticamente calcula os valores para o ano atual corrente.
                      Isso garante que sempre haja dados relevantes exibidos mesmo sem interação do usuário.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-foreground">2. Filtro de Mês Único</h4>
                    <p className="text-sm text-muted-foreground">
                      Quando um único mês é selecionado, os comparativos são feitos com o mês anterior usando DATEADD(-1, MONTH).
                      O KPI mostra claramente "vs. Mês Anterior" no rodapé.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-foreground">3. Filtro de Ano Único</h4>
                    <p className="text-sm text-muted-foreground">
                      Quando um ano é selecionado, o sistema identifica o último mês com dados naquele ano e compara com o mesmo mês do ano anterior.
                      Isso evita comparações incorretas com meses sem dados.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-foreground">4. Múltiplos Contextos</h4>
                    <p className="text-sm text-muted-foreground">
                      Para seleções de múltiplos anos ou períodos, o sistema aplica a lógica de "último mês com dados" para cada ano
                      e agrega os resultados. Neste caso, o rodapé comparativo não é exibido.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Indicadores Visuais</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center text-white">↑</div>
                    <div>
                      <p className="font-semibold text-sm">Crescimento (Verde)</p>
                      <p className="text-xs text-muted-foreground">Valor atual maior que o período anterior</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center text-white">↓</div>
                    <div>
                      <p className="font-semibold text-sm">Declínio (Vermelho)</p>
                      <p className="text-xs text-muted-foreground">Valor atual menor que o período anterior</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-400 rounded flex items-center justify-center text-white">—</div>
                    <div>
                      <p className="font-semibold text-sm">Neutro (Cinza)</p>
                      <p className="text-xs text-muted-foreground">Sem dados para comparação ou valores iguais</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Relacionamentos no Modelo</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  O modelo utiliza um relacionamento simples mas eficaz:
                </p>
                <div className="bg-background p-4 rounded-lg">
                  <p className="font-mono text-sm mb-2">
                    <span className="text-primary">policy_dita_summary[issue_date_month]</span> → <span className="text-secondary">Dim-Calendario[Date]</span>
                  </p>
                  <ul className="list-disc list-inside text-xs text-muted-foreground space-y-1 ml-4">
                    <li>Cardinalidade: N:1 (Muitos para Um)</li>
                    <li>Permite filtros e agregações temporais</li>
                    <li>Suporta funções de inteligência de tempo (DATEADD, SAMEPERIODLASTYEAR)</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default UberDailyModule;
