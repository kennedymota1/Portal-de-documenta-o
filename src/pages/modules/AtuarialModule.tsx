import Header from "@/components/Header";
import ModuleSidebar from "@/components/documentation/ModuleSidebar";
import CodeBlock from "@/components/CodeBlock";

const AtuarialModule = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <ModuleSidebar />
        <main className="flex-1 p-8 max-w-5xl">
          <h1 className="text-4xl font-bold mb-2 text-primary">Dashboard Atuarial</h1>
          <p className="text-muted-foreground mb-8">
            Documentação técnica do módulo Atuarial
          </p>

          {/* Resumo */}
          <section id="resumo" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Resumo</h2>
            <div className="bg-muted/50 p-6 rounded-lg">
              <p className="text-foreground mb-4">
                O Dashboard Atuarial oferece uma visão estratégica sobre os prêmios (PB, PG, PPNG) e a taxa de ganho,
                essenciais para análise atuarial e gestão de provisões técnicas. Permite comparações dinâmicas entre períodos
                e análise de eficiência através da taxa PG/PB.
              </p>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">Tabelas Utilizadas:</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li><code className="bg-background px-2 py-1 rounded">f-policy_summary</code> (Fato)</li>
                  <li><code className="bg-background px-2 py-1 rounded">d-calendario</code> (Dimensão)</li>
                </ul>
                <h3 className="text-lg font-semibold text-foreground mt-4">Relacionamentos:</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li><code className="bg-background px-2 py-1 rounded">f-policy_summary[month]</code> → <code className="bg-background px-2 py-1 rounded">d-calendario[date]</code> (N:1)</li>
                </ul>
                <h3 className="text-lg font-semibold text-foreground mt-4">Conceitos Principais:</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li><strong>PB (Prêmio Bruto):</strong> Total de prêmios emitidos</li>
                  <li><strong>PG (Prêmio Ganho):</strong> Prêmio efetivamente apropriado no período</li>
                  <li><strong>PPNG (Provisão de Prêmios Não Ganhos):</strong> Prêmio ainda não apropriado</li>
                  <li><strong>Taxa PG/PB:</strong> Indicador de eficiência da apropriação de prêmios</li>
                </ul>
              </div>
            </div>
          </section>

          {/* KPIs Dinâmicos */}
          <section id="kpis-dinamicos" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">KPIs Dinâmicos</h2>
            <div className="space-y-6">
              {/* KPI PB Total */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI PB Total HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Exibe o Prêmio Bruto total com comparação dinâmica entre períodos. Sem filtro, mostra o ano atual.
                  Verde para aumento, vermelho para redução.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`VAR IsAnyDateFilterApplied = ISFILTERED('d-calendario')
VAR IsSingleMonthSelected = HASONEVALUE('d-calendario'[Ano]) && HASONEVALUE('d-calendario'[Nome do Mês])
VAR IsSingleYearSelected = HASONEVALUE('d-calendario'[Ano]) && NOT(IsSingleMonthSelected)
VAR CurrentYear = YEAR(TODAY())

VAR ValorPrincipal = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total Pb], 'd-calendario'[Ano] = CurrentYear), 
        [Total Pb]
    )

VAR ValorAnterior = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total Pb], 'd-calendario'[Ano] = CurrentYear - 1), 
        IF(
            IsSingleMonthSelected, 
            CALCULATE([Total Pb], DATEADD('d-calendario'[Date], -1, MONTH)), 
            IF(
                IsSingleYearSelected, 
                CALCULATE([Total Pb], SAMEPERIODLASTYEAR('d-calendario'[Date]))
            )
        )
    )

VAR TituloHTML = "<div class='kpi-title-v2'>Prêmio Bruto (PB)</div>"
VAR ValorPrincipalHTML = "<div class='kpi-value-v2'>" & FORMAT(ValorPrincipal, "R$ #,##0") & "</div>"`} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold text-foreground mb-2">Tabelas Utilizadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>f-policy_summary</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Medidas Requeridas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>Total Pb</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 text-sm">
                  <p className="font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <p className="text-muted-foreground">Verde para aumento, Vermelho para redução</p>
                </div>
              </div>

              {/* KPI PG Total */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI PG Total HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Mostra o Prêmio Ganho total com comparação dinâmica entre períodos. Sem filtro, exibe o ano atual.
                  Verde para aumento, vermelho para redução.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`VAR ValorPrincipal = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total Pg], 'd-calendario'[Ano] = CurrentYear), 
        [Total Pg]
    )

VAR ValorAnterior = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total Pg], 'd-calendario'[Ano] = CurrentYear - 1), 
        IF(
            IsSingleMonthSelected, 
            CALCULATE([Total Pg], DATEADD('d-calendario'[Date], -1, MONTH)), 
            IF(
                IsSingleYearSelected, 
                CALCULATE([Total Pg], SAMEPERIODLASTYEAR('d-calendario'[Date]))
            )
        )
    )

VAR TituloHTML = "<div class='kpi-title-v2'>Prêmio Ganho (PG)</div>"
VAR ValorPrincipalHTML = "<div class='kpi-value-v2'>" & FORMAT(ValorPrincipal, "R$ #,##0") & "</div>"`} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold text-foreground mb-2">Tabelas Utilizadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>f-policy_summary</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Medidas Requeridas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>Total Pg</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 text-sm">
                  <p className="font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <p className="text-muted-foreground">Verde para aumento, Vermelho para redução</p>
                </div>
              </div>

              {/* KPI Taxa Ganho */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Taxa Ganho PG/PB HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Exibe a taxa de eficiência da apropriação de prêmios (PG/PB) com comparação dinâmica.
                  A diferença é mostrada em pontos percentuais (p.p.), não em percentual.
                  Verde para aumento, vermelho para redução.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`VAR ValorPrincipal = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Taxa de Ganho PG/PB], 'd-calendario'[Ano] = CurrentYear), 
        [Taxa de Ganho PG/PB]
    )

VAR ValorAnterior = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Taxa de Ganho PG/PB], 'd-calendario'[Ano] = CurrentYear - 1), 
        IF(
            IsSingleMonthSelected, 
            CALCULATE([Taxa de Ganho PG/PB], DATEADD('d-calendario'[Date], -1, MONTH)), 
            IF(
                IsSingleYearSelected, 
                CALCULATE([Taxa de Ganho PG/PB], SAMEPERIODLASTYEAR('d-calendario'[Date]))
            )
        )
    )

// Diferença para Ratios é Absoluta (Pontos Percentuais), não Percentual
VAR DiferencaAbsoluta = 
    IF(
        NOT ISBLANK(ValorAnterior),
        ValorPrincipal - ValorAnterior
    )

VAR TextoDiferenca = IF(ISBLANK(DiferencaAbsoluta), "N/A", FORMAT(DiferencaAbsoluta, "+0.0 p.p.; -0.0 p.p.; 0.0 p.p."))

VAR TituloHTML = "<div class='kpi-title-v2'>Taxa Prêmio Ganho (PG/PB)</div>"
VAR ValorPrincipalHTML = "<div class='kpi-value-v2'>" & FORMAT(ValorPrincipal, "0.0%") & "</div>"`} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold text-foreground mb-2">Tabelas Utilizadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>f-policy_summary</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Medidas Requeridas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>Taxa de Ganho PG/PB</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 text-sm">
                  <p className="font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <p className="text-muted-foreground">Verde para aumento, Vermelho para redução</p>
                  <p className="text-muted-foreground mt-2">
                    <strong>Observação:</strong> A variação é expressa em pontos percentuais (p.p.), não em percentual relativo.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* KPIs Estáticos */}
          <section id="kpis-estaticos" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">KPIs Estáticos</h2>
            <div className="space-y-6">
              {/* KPI PPNG Operacional */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI PPNG Operacional HTML (Estático)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Exibe o valor total da Provisão de Prêmios Não Ganhos (PPNG) de apólices ativas.
                  Sem filtro de data, mostra o ano atual. Não possui comparação com período anterior,
                  apenas exibe um texto informativo no rodapé.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`VAR IsAnyDateFilterApplied = ISFILTERED('d-calendario')
VAR CurrentYear = YEAR(TODAY())

VAR ValorPrincipal =
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total Ppng], 'd-calendario'[Ano] = CurrentYear),
        [Total Ppng]
    )

VAR IconHTML =
    "<div class='kpi-icon-wrapper-v2'>" &
        "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-currency-dollar' viewBox='0 0 16 16'>...</svg>" &
    "</div>"

VAR TituloHTML = "<div class='kpi-title-v2'>PPNG Operacional (Ativas)</div>"
VAR ValorPrincipalHTML = "<div class='kpi-value-v2'>" & FORMAT(ValorPrincipal, "R$ #,##0.00") & "</div>"

VAR TopContentHTML =
    "<div class='kpi-top-content-v2'>" &
        TituloHTML &
        ValorPrincipalHTML &
    "</div>"

VAR SeparadorHTML = "<hr class='kpi-divider-v2'>"
VAR FooterTextoInformativo = "<div class='kpi-footer-v2 kpi-neutral'><span style='font-size: smaller; font-style: italic;'>PPNG de apólices ativas</span></div>"

RETURN
    "<div class='kpi-card-v2'>" &
        IconHTML &
        TopContentHTML &
        SeparadorHTML &
        FooterTextoInformativo &
    "</div>"`} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold text-foreground mb-2">Tabelas Utilizadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>f-policy_summary</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Medidas Requeridas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>Total Ppng</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 text-sm">
                  <p className="font-semibold text-foreground mb-2">Características:</p>
                  <p className="text-muted-foreground">
                    Este KPI não possui indicador de comparação (seta/percentual), apenas exibe o valor atual
                    com uma nota informativa de que se refere a apólices ativas.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Medidas Base */}
          <section id="medidas-base" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Medidas Base</h2>
            <div className="space-y-4">
              {/* Total PPNG */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Total PPNG</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Soma total da Provisão de Prêmios Não Ganhos (PPNG) de apólices ativas.
                  Representa a parte do prêmio que ainda não foi apropriada como receita.
                </p>
                <CodeBlock code={`Total PPNG = SUM('f-policy_summary'[ppng])`} />
              </div>

              {/* Total PG */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Total PG</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Soma total do Prêmio Ganho (PG). Representa a receita de prêmios efetivamente
                  apropriada no período contábil.
                </p>
                <CodeBlock code={`Total PG = SUM('f-policy_summary'[pg])`} />
              </div>

              {/* Total PB */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Total PB</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Soma total do Prêmio Bruto (PB). Representa o valor total de prêmios emitidos,
                  antes da apropriação temporal.
                </p>
                <CodeBlock code={`Total PB = SUM('f-policy_summary'[pb])`} />
              </div>

              {/* Taxa de Ganho PG/PB */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Taxa de Ganho PG/PB</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Percentual que representa a eficiência da apropriação de prêmios. 
                  Calculado como a divisão do Prêmio Ganho (PG) pelo Prêmio Bruto (PB).
                  Valores próximos a 100% indicam maior apropriação dos prêmios emitidos.
                </p>
                <CodeBlock code={`Taxa de Ganho PG/PB = DIVIDE([Total Pg], [Total Pb])`} />
              </div>
            </div>
          </section>

          {/* Componentes Visuais */}
          <section id="componentes-visuais" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Componentes Visuais</h2>
            <div className="space-y-6">
              {/* Resumo de Filtros */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Resumo de Filtros Atuarial</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Componente HTML que exibe dinamicamente os filtros ativos (Parceiro, Ano, Mês) com contagem total.
                  Gera pills visuais para cada filtro aplicado.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`Resumo de Filtros Atuarial = 
VAR IsYearFiltered = ISFILTERED ( 'd-calendario'[Ano] )
VAR IsTypeFiltered = ISFILTERED('f-policy_summary'[campaign_name])
VAR IsMonthFiltered = HASONEVALUE( 'd-calendario'[Nome do Mês] )

VAR FilterCount =
     INT(IsTypeFiltered) + INT ( IsYearFiltered ) + INT ( IsMonthFiltered ) 

VAR CampaingP =
    IF (
        IsTypeFiltered,
        "<span class='filter-pill'>" & 
            "<span class='filter-title'>Parceiro: </span>" & 
            "<span class='filter-value'>" & CONCATENATEX ( VALUES ( 'f-policy_summary'[campaign_name]), 'f-policy_summary'[campaign_name], ", " ) & "</span>" &
        "</span>",
        BLANK ()
    )

VAR YearP =
    IF (
        IsYearFiltered,
        "<span class='filter-pill'>" & 
            "<span class='filter-title'>Ano: </span>" & 
            "<span class='filter-value'>" & CONCATENATEX ( VALUES ( 'd-calendario'[Ano] ), 'd-calendario'[Ano], ", " ) & "</span>" &
        "</span>",
        BLANK ()
    )

VAR MonthP =
    IF (
        IsMonthFiltered,
        "<span class='filter-pill'>" & 
            "<span class='filter-title'>Mês: </span>" & 
            "<span class='filter-value'>" & CONCATENATEX ( VALUES ( 'd-calendario'[Nome do Mês] ), 'd-calendario'[Nome do Mês], ", " ) & "</span>" &
        "</span>",
        BLANK ()
    )

VAR InnerHTML = 
    "<span class='main-filter-title'>Filtros Ativos (" & FilterCount & "):</span>" & 
    CampaingP & YearP & MonthP 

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
                </div>
              </div>

              {/* Navegação HTML Switch */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Navegação HTML Switch Atuarial</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Componente de navegação que cria botões para alternar entre diferentes visualizações
                  de métricas atuariais (PG, PB, PPNG).
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`Navegação HTML Swith Atuarial = 
"<div class='nav-container'>" &
    "<a href='#' class='nav-button'>PG</a>" &
    "<a href='#' class='nav-button'>PB</a>" &
    "<a href='#' class='nav-button'>PPNG</a>" &
"</div>"`} />
                </div>
                <div className="mt-4 p-4 bg-background rounded border border-border">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Estrutura HTML Gerada:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li><code>.nav-container</code>: Container dos botões de navegação</li>
                    <li><code>.nav-button</code>: Cada botão individual (PG, PB, PPNG)</li>
                  </ul>
                  <p className="text-sm text-muted-foreground mt-3">
                    <strong>Nota:</strong> Requer CSS customizado no Power BI para estilizar as classes geradas.
                    Os botões podem ser configurados para filtrar ou alternar entre páginas/visuals específicos.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default AtuarialModule;
