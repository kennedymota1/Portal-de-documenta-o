import Header from "@/components/Header";
import ModuleSidebar from "@/components/documentation/ModuleSidebar";
import CodeBlock from "@/components/CodeBlock";

const ApoliceModule = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <ModuleSidebar />
        <main className="flex-1 p-8 max-w-5xl">
          <h1 className="text-4xl font-bold mb-2 text-primary">Dashboard Apólice</h1>
          <p className="text-muted-foreground mb-8">
            Documentação técnica do módulo de Apólices
          </p>

          {/* Resumo */}
          <section id="resumo" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Resumo</h2>
            <div className="bg-muted/50 p-6 rounded-lg">
              <p className="text-foreground mb-4">
                O Dashboard Apólice oferece uma visão completa sobre emissões de apólices, prêmios e corridas,
                permitindo acompanhar o desempenho com KPIs dinâmicos e estáticos, análises temporais (YTD, MLD) 
                e comparações históricas por ano.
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
              </div>
            </div>
          </section>

          {/* KPIs Dinâmicos */}
          <section id="kpis-dinamicos" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">KPIs Dinâmicos</h2>
            <div className="space-y-6">
              {/* KPI Apólices Emitidas */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Apólices Emitidas HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Exibe o total de apólices emitidas com comparação dinâmica entre períodos (mês/ano anterior).
                  Sem filtro de data, mostra o ano atual. Verde para aumento, vermelho para redução.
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
        CALCULATE([Total | Apolices emitidas], 'd-calendario'[Ano] = CurrentYear),
        [Total | Apolices emitidas]
    )

VAR ValorAnterior = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total | Apolices emitidas], 'd-calendario'[Ano] = CurrentYear - 1),
        IF(
            IsSingleMonthSelected, 
            CALCULATE([Total | Apolices emitidas], DATEADD('d-calendario'[Date], -1, MONTH)), 
            IF(
                IsSingleYearSelected, 
                CALCULATE([Total | Apolices emitidas], SAMEPERIODLASTYEAR('d-calendario'[Date]))
            )
        )
    )

VAR DiferencaPercentual = 
    IF(
        NOT ISBLANK(ValorAnterior) && ValorAnterior <> 0,
        (ValorPrincipal - ValorAnterior) / ValorAnterior
    )

RETURN "<div class='kpi-card-v2'>..." & "</div>"`} />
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
                      <li>Total | Apolices emitidas</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 text-sm">
                  <p className="font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <p className="text-muted-foreground">
                    <span className="inline-block w-3 h-3 bg-green-500 rounded mr-2"></span>
                    Verde (kpi-positive): Aumento no valor
                  </p>
                  <p className="text-muted-foreground">
                    <span className="inline-block w-3 h-3 bg-red-500 rounded mr-2"></span>
                    Vermelho (kpi-negative): Redução no valor
                  </p>
                </div>
              </div>

              {/* KPI Prêmio Apólices */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Prêmio Apólices HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Mostra o prêmio bruto total com comparação dinâmica. Sem filtro, exibe o ano atual.
                  Verde para aumento, vermelho para redução.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`VAR ValorPrincipal = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total | Premio apolices], 'd-calendario'[Ano] = CurrentYear),
        [Total | Premio apolices]
    )

VAR ValorAnterior = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total | Premio apolices], 'd-calendario'[Ano] = CurrentYear - 1),
        IF(
            IsSingleMonthSelected, 
            CALCULATE([Total | Premio apolices], DATEADD('d-calendario'[Date], -1, MONTH)), 
            IF(
                IsSingleYearSelected, 
                CALCULATE([Total | Premio apolices], SAMEPERIODLASTYEAR('d-calendario'[Date]))
            )
        )
    )

VAR TituloHTML = "<div class='kpi-title-v2'>Prêmio Bruto</div>" 
VAR ValorPrincipalHTML = "<div class='kpi-value-v2'>" & FORMAT(ValorPrincipal, "R$ #,0") & "</div>"`} />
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
                      <li>Total | Premio apolices</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 text-sm">
                  <p className="font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <p className="text-muted-foreground">Verde para aumento, Vermelho para redução</p>
                </div>
              </div>

              {/* KPI Corridas */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Corridas HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Total de corridas realizadas com comparação dinâmica entre períodos.
                  Verde para aumento, vermelho para redução.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`VAR ValorPrincipal = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total | Corridas], 'd-calendario'[Ano] = CurrentYear),
        [Total | Corridas]
    )

VAR ValorAnterior = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total | Corridas], 'd-calendario'[Ano] = CurrentYear - 1),
        IF(
            IsSingleMonthSelected, 
            CALCULATE([Total | Corridas], DATEADD('d-calendario'[Date], -1, MONTH)), 
            IF(
                IsSingleYearSelected, 
                CALCULATE([Total | Corridas], SAMEPERIODLASTYEAR('d-calendario'[Date]))
            )
        )
    )`} />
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
                      <li>Total | Corridas</li>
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

          {/* KPIs Estáticos */}
          <section id="kpis-estaticos" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">KPIs Estáticos</h2>
            <div className="space-y-6">
              {/* KPI Total Mês Atual */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Total Mês Atual HTML (Estático)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Exibe o total de emissões do mês atual (ignorando filtros) comparado com o total do mês anterior.
                  Verde para aumento, vermelho para redução.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`VAR DataHoje = TODAY()
VAR AnoAtual = YEAR(DataHoje)
VAR MesAtual = MONTH(DataHoje)

VAR TotalMesAtualYTD = CALCULATE(
    [Total | Apolices emitidas],
    REMOVEFILTERS('d-calendario'),
    'd-calendario'[Ano] = AnoAtual,
    'd-calendario'[Mês] = MesAtual
)
VAR ValorPrincipal = TotalMesAtualYTD

VAR DataMesAnterior_Ref = EDATE(DataHoje, -1)
VAR AnoMesAnterior = YEAR(DataMesAnterior_Ref)
VAR MesAnterior = MONTH(DataMesAnterior_Ref)

VAR TotalMesAnterior = CALCULATE(
    [Total | Apolices emitidas],
    REMOVEFILTERS('d-calendario'),
    'd-calendario'[Ano] = AnoMesAnterior,
    'd-calendario'[Mês] = MesAnterior
)
VAR ValorAnterior = TotalMesAnterior

VAR TituloHTML = "<div class='kpi-title-v2'>Qtd Emissões (Mês Atual)</div>"`} />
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
                      <li>Total | Apolices emitidas</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 text-sm">
                  <p className="font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <p className="text-muted-foreground">Verde para aumento, Vermelho para redução</p>
                </div>
              </div>

              {/* KPI Média Diária */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Média Diária Mês Atual HTML (Estático)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Calcula a média diária de emissões do mês atual (até hoje) e compara com a média diária do mês anterior completo.
                  Ignora filtros externos. Verde para aumento, vermelho para redução.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`VAR DataHoje = TODAY()
VAR AnoAtual = YEAR(DataHoje)
VAR MesAtual = MONTH(DataHoje)
VAR DiaAtual = DAY(DataHoje)

VAR TotalMesAtualYTD = CALCULATE(
    [Total | Apolices emitidas],
    REMOVEFILTERS('d-calendario'), 
    'd-calendario'[Ano] = AnoAtual,
    'd-calendario'[Mês] = MesAtual
)
VAR ValorPrincipal = ROUND( DIVIDE(TotalMesAtualYTD, DiaAtual), 0)

VAR DataMesAnterior_Ref = EDATE(DataHoje, -1)
VAR AnoMesAnterior = YEAR(DataMesAnterior_Ref)
VAR MesAnterior = MONTH(DataMesAnterior_Ref)

VAR TotalMesAnterior = CALCULATE(
    [Total | Apolices emitidas],
    REMOVEFILTERS('d-calendario'), 
    'd-calendario'[Ano] = AnoMesAnterior,
    'd-calendario'[Mês] = MesAnterior
)
VAR DiasNoMesAnterior = DAY( EOMONTH( DataMesAnterior_Ref, 0 ) )
VAR ValorAnterior = ROUND( DIVIDE( TotalMesAnterior, DiasNoMesAnterior ), 0)`} />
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
                      <li>Total | Apolices emitidas</li>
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

          {/* Medidas Base */}
          <section id="medidas-base" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Medidas Base</h2>
            <div className="space-y-4">
              {/* Total | Premio apolices */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Total | Premio apolices</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Soma total do prêmio das apólices válidas. Sem filtro de data, retorna o ano atual.
                </p>
                <CodeBlock code={`Total | Premio apolices = 
COALESCE(
    IF(
        NOT( ISFILTERED('d-calendario') ),
        CALCULATE(
            SUM('f-policy_summary'[total_premio_validas]),
            'd-calendario'[Ano] = YEAR(TODAY())
        ),
        SUM('f-policy_summary'[total_premio_validas])
    ),
    0
)`} />
              </div>

              {/* Total | Premio apolices sem filtro */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Total | Premio apolices sem filtro</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Soma do prêmio sem aplicar lógica de filtro de ano atual.
                </p>
                <CodeBlock code={`Total | Premio apolices sem filtro = COALESCE(SUM('f-policy_summary'[total_premio_validas]), 0)`} />
              </div>

              {/* Total | Apolices emitidas */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Total | Apolices emitidas</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Total de apólices válidas emitidas. Sem filtro de data, retorna o ano atual.
                </p>
                <CodeBlock code={`Total | Apolices emitidas = 
COALESCE(
    IF(      
        NOT( ISFILTERED('d-calendario') ),
        CALCULATE(
            SUM('f-policy_summary'[total_apolices_validas]),
            'd-calendario'[Ano] = YEAR(TODAY())
        ),
        SUM('f-policy_summary'[total_apolices_validas])
    ),
    0 
)`} />
              </div>

              {/* Total | Corridas */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Total | Corridas</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Soma do total de corridas registradas.
                </p>
                <CodeBlock code={`Total | Corridas = COALESCE(SUM('f-policy_summary'[total_corridas]),0)`} />
              </div>

              {/* Prêmio YTD */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Prêmio YTD</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Prêmio acumulado do início do ano até a data atual (Year-To-Date).
                </p>
                <CodeBlock code={`Prêmio YTD = TOTALYTD([Total | Premio apolices sem filtro], 'd-calendario'[date])`} />
              </div>

              {/* Prêmio 12MLD */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Prêmio 12MLD</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Prêmio dos últimos 12 meses (12 Months Last Date).
                </p>
                <CodeBlock code={`Prêmio 12MLD = CALCULATE([Total | Premio apolices sem filtro], DATESINPERIOD('d-calendario'[date], MAX('d-calendario'[date]), -12, MONTH))`} />
              </div>

              {/* Prêmio 6MLD */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Prêmio 6MLD</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Prêmio dos últimos 6 meses.
                </p>
                <CodeBlock code={`Prêmio 6MLD = CALCULATE([Total | Premio apolices sem filtro], DATESINPERIOD('d-calendario'[date], MAX('d-calendario'[date]), -6, MONTH))`} />
              </div>

              {/* Prêmio 18MLD */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Prêmio 18MLD</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Prêmio dos últimos 18 meses.
                </p>
                <CodeBlock code={`Prêmio 18MLD = CALCULATE([Total | Premio apolices sem filtro], DATESINPERIOD('d-calendario'[date], MAX('d-calendario'[date]), -18, MONTH))`} />
              </div>

              {/* Prêmio 24MLD */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Prêmio 24MLD</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Prêmio dos últimos 24 meses.
                </p>
                <CodeBlock code={`Prêmio 24MLD = CALCULATE([Total | Premio apolices sem filtro], DATESINPERIOD('d-calendario'[date], MAX('d-calendario'[date]), -24, MONTH))`} />
              </div>

              {/* Prêmio 2023/2024/2025 */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Prêmio por Ano (Sem Filtro)</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Prêmios fixos por ano específico, ignorando todos os filtros.
                </p>
                <CodeBlock code={`Prêmio 2025 (Sem Filtro) = 
COALESCE(
    CALCULATE(
        SUM('f-policy_summary'[total_premio_validas]),
        REMOVEFILTERS('d-calendario'), 
        'd-calendario'[Ano] = 2025
    ),
    0  
)

Prêmio 2024 (Sem Filtro) = 
COALESCE(
    CALCULATE(
        SUM('f-policy_summary'[total_premio_validas]),
        REMOVEFILTERS('d-calendario'), 
        'd-calendario'[Ano] = 2024
    ),
    0
)

Prêmio 2023 (Sem Filtro) = 
COALESCE(
    CALCULATE(
        SUM('f-policy_summary'[total_premio_validas]),
        REMOVEFILTERS('d-calendario'), 
        'd-calendario'[Ano] = 2023
    ),
    0
)`} />
              </div>

              {/* LY Premio */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">LY Premio</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Prêmio do mesmo período no ano anterior (Last Year).
                </p>
                <CodeBlock code={`LY Premio = 
COALESCE(CALCULATE(
    [Total | Premio apolices],
    SAMEPERIODLASTYEAR('d-calendario'[date])
),0)`} />
              </div>

              {/* LY Corridas */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">LY Corridas</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Total de corridas do mesmo período no ano anterior.
                </p>
                <CodeBlock code={`LY Corridas = 
CALCULATE(
    [Total | Corridas],
    SAMEPERIODLASTYEAR('d-calendario'[date])
)`} />
              </div>

              {/* LY apolices emitidas */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">LY apolices emitidas</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Total de apólices emitidas do mesmo período no ano anterior.
                </p>
                <CodeBlock code={`LY apolices emitidas = 
COALESCE(CALCULATE(
    [Total | Apolices emitidas],
    SAMEPERIODLASTYEAR('d-calendario'[date])
),0)`} />
              </div>

              {/* LM emitidas */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">LM emitidas</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Total de apólices emitidas no mês anterior completo (Last Month).
                </p>
                <CodeBlock code={`LM emitidas = 
VAR DataMesAnterior = EDATE(TODAY(), -1)
RETURN
    CALCULATE(
        [Total | Apolices emitidas],
        FILTER(
            'd-calendario',
            YEAR('d-calendario'[Date]) = YEAR(DataMesAnterior) &&
            MONTH('d-calendario'[Date]) = MONTH(DataMesAnterior)
        )
    )`} />
              </div>

              {/* LM MediaDiariaApolices */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">LM MediaDiariaApolices</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Média diária de apólices emitidas no mês anterior.
                </p>
                <CodeBlock code={`LM MediaDiariaApolices = 
VAR DataReferencia = 
    IF(
        HASONEVALUE('d-calendario'[Mês]),
        MAX('d-calendario'[Date]),
        TODAY()
    )
VAR DataMesAnterior = EDATE(DataReferencia, -1)
VAR TotalApolicesMesAnterior = 
    CALCULATE(
        [Total | Apolices emitidas],
        ALL('d-calendario'[Date]),
        YEAR('d-calendario'[Date]) = YEAR(DataMesAnterior) &&
        MONTH('d-calendario'[Date]) = MONTH(DataMesAnterior)
    )
VAR DiasNoMesAnterior = DAY(EOMONTH(DataMesAnterior, 0))
RETURN
    COALESCE(
        DIVIDE(TotalApolicesMesAnterior, DiasNoMesAnterior),
        0
    )`} />
              </div>

              {/* Apolices Mes Atual */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Apolices Mes Atual</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Total de apólices emitidas no mês atual (mês/ano de hoje).
                </p>
                <CodeBlock code={`Apolices Mes Atual = 
COALESCE(
    CALCULATE(
        [Total | Apolices emitidas],
        FILTER(
            'd-calendario',
            YEAR('d-calendario'[Date]) = YEAR(TODAY()) &&
            MONTH('d-calendario'[Date]) = MONTH(TODAY())
        )
    ),
    0
)`} />
              </div>

              {/* Apolices Emitidas Acumulado */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-2 text-foreground">Apolices Emitidas Acumulado</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Total acumulado de apólices emitidas no ano até a data (Year-To-Date).
                </p>
                <CodeBlock code={`Apolices Emitidas Acumulado = 
IF(
    ISBLANK([Total | Apolices emitidas]),
    BLANK(),
    TOTALYTD(
        [Total | Apolices emitidas],
        'd-calendario'[date]
    )
)`} />
              </div>
            </div>
          </section>

          {/* Componentes Visuais */}
          <section id="componentes-visuais" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Componentes Visuais</h2>
            <div className="space-y-6">
              {/* Resumo de Filtros */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Resumo de Filtros Apólice</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Componente HTML que exibe dinamicamente os filtros ativos (Parceiro, Ano, Mês) com contagem total.
                  Gera pills visuais para cada filtro aplicado.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`Resumo de Filtros Apólice = 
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
                  <p className="text-sm text-muted-foreground mt-3">
                    <strong>Nota:</strong> Requer CSS customizado no Power BI para estilizar as classes geradas.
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

export default ApoliceModule;
