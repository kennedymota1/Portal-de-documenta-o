import Header from "@/components/Header";
import ModuleSidebar from "@/components/documentation/ModuleSidebar";
import CodeBlock from "@/components/CodeBlock";

const FinanceiroModule = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <ModuleSidebar />
        <main className="flex-1 p-8 max-w-5xl">
          <h1 className="text-4xl font-bold mb-2 text-primary">Dashboard Financeiro</h1>
          <p className="text-muted-foreground mb-8">
            Documentação técnica do módulo Financeiro
          </p>

          {/* Resumo */}
          <section id="resumo" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Resumo</h2>
            <div className="bg-muted/50 p-6 rounded-lg">
              <p className="text-foreground mb-4">
                Dashboard focado em métricas financeiras do negócio, incluindo prêmios, bilhetes, IOF, e relacionamento com parceiros. Utiliza a tabela fato <code className="bg-muted px-2 py-1 rounded">f-policy_summary</code> relacionada com a dimensão temporal <code className="bg-muted px-2 py-1 rounded">d-calendario</code>.
              </p>
              
              <div className="mt-4">
                <h3 className="text-lg font-semibold mb-2 text-foreground">Relacionamentos Principais:</h3>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li><code className="bg-muted px-2 py-1 rounded">f-policy_summary[month]</code> → <code className="bg-muted px-2 py-1 rounded">d-calendario[date]</code> (N:1)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* KPIs Dinâmicos */}
          <section id="kpis-dinamicos" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">KPIs Dinâmicos</h2>
            <p className="text-muted-foreground mb-6">
              KPIs que se adaptam ao contexto de filtros aplicados (ano, mês, parceiro), comparando automaticamente com períodos anteriores relevantes.
            </p>
            
            <div className="space-y-6">
              {/* KPI 1: Total de Entregas */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Total de Entregas HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Card visual que exibe o total de entregas, comparando com o período anterior (mês ou ano) dependendo do contexto de filtro. Utiliza lógica de cores invertida: aumento é positivo (verde).
                </p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`KPI Total de Entregas HTML (Dinâmico) = 
// --- 1. DETECTAR O CONTEXTO DO FILTRO ---
VAR IsAnyDateFilterApplied = ISFILTERED('d-calendario')
VAR IsSingleMonthSelected = HASONEVALUE('d-calendario'[Ano]) && HASONEVALUE('d-calendario'[Nome do Mês])
VAR IsSingleYearSelected = HASONEVALUE('d-calendario'[Ano]) && NOT(IsSingleMonthSelected)
VAR CurrentYear = YEAR(TODAY())

-- --- 2. CÁLCULOS BASE DINÂMICOS ---
VAR ValorPrincipal = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Entregas], 'd-calendario'[Ano] = CurrentYear),
        [Entregas]
    )

VAR ValorAnterior = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Entregas], 'd-calendario'[Ano] = CurrentYear - 1),
        IF(
            IsSingleMonthSelected, 
            [LM Entregas Financeiro], 
            IF(
                IsSingleYearSelected, 
                [LY Entregas]
            )
        )
    )

VAR DiferencaPercentual = 
    IF(
        NOT ISBLANK(ValorAnterior) && ValorAnterior <> 0,
        (ValorPrincipal - ValorAnterior) / ValorAnterior
    )

RETURN
    "<div class='kpi-card-v2'>...</div>"`} />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold text-foreground mb-1">Tabelas Utilizadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground">
                      <li>f-policy_summary</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Medidas Necessárias:</p>
                    <ul className="list-disc list-inside text-muted-foreground">
                      <li>[Entregas]</li>
                      <li>[LM Entregas Financeiro]</li>
                      <li>[LY Entregas]</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-4 p-4 bg-background rounded border border-border">
                  <p className="text-sm font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>🟢 Verde (kpi-positive): Aumento no número de entregas</li>
                    <li>🔴 Vermelho (kpi-negative): Redução no número de entregas</li>
                    <li>⚪ Neutro (kpi-neutral): Sem variação ou dados insuficientes</li>
                  </ul>
                </div>
              </div>

              {/* KPI 2: Total de Corridas */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Total de Corridas HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Card visual que exibe o total de corridas realizadas, com comparação temporal automática. Aumento é positivo (verde).
                </p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`KPI Total de Corridas HTML (Dinâmico) = 
// --- 1. DETECTAR O CONTEXTO DO FILTRO ---
VAR IsAnyDateFilterApplied = ISFILTERED('d-calendario')
VAR IsSingleMonthSelected = HASONEVALUE('d-calendario'[Ano]) && HASONEVALUE('d-calendario'[Nome do Mês])
VAR IsSingleYearSelected = HASONEVALUE('d-calendario'[Ano]) && NOT(IsSingleMonthSelected)
VAR CurrentYear = YEAR(TODAY())

-- --- 2. CÁLCULOS BASE DINÂMICOS ---
VAR ValorPrincipal = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Corridas], 'd-calendario'[Ano] = CurrentYear),
        [Corridas]
    )
VAR ValorAnterior = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Corridas], 'd-calendario'[Ano] = CurrentYear - 1),
        IF(
            IsSingleMonthSelected, 
            CALCULATE([Corridas], DATEADD('d-calendario'[Date], -1, MONTH)), 
            IF(
                IsSingleYearSelected, 
                CALCULATE([Corridas], SAMEPERIODLASTYEAR('d-calendario'[Date]))
            )
        )
    )

-- Ícone: Carro
VAR IconHTML = 
    "<div class='kpi-icon-wrapper-v2'>" &
        "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-car-front-fill' viewBox='0 0 16 16'>...</svg>" &
    "</div>"

RETURN
    "<div class='kpi-card-v2'>...</div>"`} />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold text-foreground mb-1">Tabelas Utilizadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground">
                      <li>f-policy_summary</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Medidas Necessárias:</p>
                    <ul className="list-disc list-inside text-muted-foreground">
                      <li>[Corridas]</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-4 p-4 bg-background rounded border border-border">
                  <p className="text-sm font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>🟢 Verde (kpi-positive): Aumento no número de corridas</li>
                    <li>🔴 Vermelho (kpi-negative): Redução no número de corridas</li>
                    <li>⚪ Neutro (kpi-neutral): Sem variação</li>
                  </ul>
                </div>
              </div>

              {/* KPI 3: Qtd Parceiros */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Qtd Parceiros HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Card visual que exibe a quantidade de parceiros distintos no período, com comparação temporal. Aumento é positivo (verde).
                </p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`KPI Qtd Parceiros HTML (Dinâmico) = 
-- --- DETECTAR O CONTEXTO DO FILTRO ---
VAR IsAnyDateFilterApplied = ISFILTERED('d-calendario')
VAR IsSingleMonthSelected = HASONEVALUE('d-calendario'[Ano]) && HASONEVALUE('d-calendario'[Nome do Mês])
VAR IsSingleYearSelected = HASONEVALUE('d-calendario'[Ano]) && NOT(IsSingleMonthSelected)
VAR CurrentYear = YEAR(TODAY())

-- --- CÁLCULOS BASE DINÂMICOS ---
VAR ValorPrincipal = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Qtd Parceiro], 'd-calendario'[Ano] = CurrentYear),
        [Qtd Parceiro]
    )

VAR ValorAnterior = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Qtd Parceiro], 'd-calendario'[Ano] = CurrentYear - 1),
        IF(
            IsSingleMonthSelected, 
            CALCULATE([Qtd Parceiro], DATEADD('d-calendario'[Date], -1, MONTH)), 
            IF(
                IsSingleYearSelected, 
                CALCULATE([Qtd Parceiro], SAMEPERIODLASTYEAR('d-calendario'[Date]))
            )
        )
    )

-- Ícone: Pessoas
VAR IconHTML = 
    "<div class='kpi-icon-wrapper-v2'>" &
        "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-people-fill' viewBox='0 0 16 16'>...</svg>" &
    "</div>"

RETURN
    "<div class='kpi-card-v2'>...</div>"`} />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold text-foreground mb-1">Tabelas Utilizadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground">
                      <li>f-policy_summary</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Medidas Necessárias:</p>
                    <ul className="list-disc list-inside text-muted-foreground">
                      <li>[Qtd Parceiro]</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-4 p-4 bg-background rounded border border-border">
                  <p className="text-sm font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>🟢 Verde (kpi-positive): Aumento de parceiros</li>
                    <li>🔴 Vermelho (kpi-negative): Redução de parceiros</li>
                    <li>⚪ Neutro (kpi-neutral): Sem variação</li>
                  </ul>
                </div>
              </div>

              {/* KPI 4: Prêmio Bruto */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Prêmio Bruto HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Card visual que exibe o valor total do prêmio bruto em formato monetário (R$), com comparação temporal. Aumento é positivo (verde).
                </p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`KPI Prêmio Bruto HTML (Dinâmico) = 
// --- 1. DETECTAR O CONTEXTO DO FILTRO ---
VAR IsAnyDateFilterApplied = ISFILTERED('d-calendario')
VAR IsSingleMonthSelected = HASONEVALUE('d-calendario'[Ano]) && HASONEVALUE('d-calendario'[Nome do Mês])
VAR IsSingleYearSelected = HASONEVALUE('d-calendario'[Ano]) && NOT(IsSingleMonthSelected)
VAR CurrentYear = YEAR(TODAY())

-- --- 2. CÁLCULOS BASE DINÂMICOS ---
VAR ValorPrincipal = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Prêmio.], 'd-calendario'[Ano] = CurrentYear),
        [Prêmio.]
    )

VAR ValorAnterior = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Prêmio.], 'd-calendario'[Ano] = CurrentYear - 1),
        IF(
            IsSingleMonthSelected, 
            CALCULATE([Prêmio.], DATEADD('d-calendario'[Date], -1, MONTH)), 
            IF(
                IsSingleYearSelected, 
                CALCULATE([Prêmio.], SAMEPERIODLASTYEAR('d-calendario'[Date]))
            )
        )
    )

-- Ícone: Cifrão
VAR IconHTML = 
    "<div class='kpi-icon-wrapper-v2'>" &
        "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-currency-dollar' viewBox='0 0 16 16'>...</svg>" &
    "</div>"

-- Formatação monetária
VAR ValorPrincipalHTML = "<div class='kpi-value-v2'>" & FORMAT(ValorPrincipal, "R$ #,0") & "</div>"
VAR VsValorAnteriorHTML = "<div class='kpi-vs-value-v2'>" & TextoComparativoBase & " : " & FORMAT(ValorAnterior, "R$ #,0") & "</div>"

RETURN
    "<div class='kpi-card-v2'>...</div>"`} />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold text-foreground mb-1">Tabelas Utilizadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground">
                      <li>f-policy_summary</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Medidas Necessárias:</p>
                    <ul className="list-disc list-inside text-muted-foreground">
                      <li>[Prêmio.]</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-4 p-4 bg-background rounded border border-border">
                  <p className="text-sm font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>🟢 Verde (kpi-positive): Aumento no prêmio bruto</li>
                    <li>🔴 Vermelho (kpi-negative): Redução no prêmio bruto</li>
                    <li>⚪ Neutro (kpi-neutral): Sem variação</li>
                  </ul>
                </div>
              </div>

              {/* KPI 5: Bilhetes Emitidos */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Bilhetes Emitidos HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Card visual que exibe o total de bilhetes emitidos no período, com comparação temporal automática. Aumento é positivo (verde).
                </p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`KPI Bilhetes Emitidos HTML (Dinâmico) = 
// --- 1. DETECTAR O CONTEXTO DO FILTRO ---
VAR IsAnyDateFilterApplied = ISFILTERED('d-calendario')
VAR IsSingleMonthSelected = HASONEVALUE('d-calendario'[Ano]) && HASONEVALUE('d-calendario'[Nome do Mês])
VAR IsSingleYearSelected = HASONEVALUE('d-calendario'[Ano]) && NOT(IsSingleMonthSelected)
VAR CurrentYear = YEAR(TODAY())

-- --- 2. CÁLCULOS BASE DINÂMICOS ---
VAR ValorPrincipal = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([bilhetes.], 'd-calendario'[Ano] = CurrentYear),
        [bilhetes.]
    )

VAR ValorAnterior = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([bilhetes.], 'd-calendario'[Ano] = CurrentYear - 1),
        IF(
            IsSingleMonthSelected, 
            CALCULATE([bilhetes.], DATEADD('d-calendario'[Date], -1, MONTH)), 
            IF(
                IsSingleYearSelected, 
                CALCULATE([bilhetes.], DATEADD('d-calendario'[Date], -1, YEAR))
            )
        )
    )

-- Ícone: Arquivo
VAR IconHTML = 
    "<div class='kpi-icon-wrapper-v2'>" &
        "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-archive-fill' viewBox='0 0 16 16'>...</svg>" &
    "</div>"

RETURN
    "<div class='kpi-card-v2'>...</div>"`} />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold text-foreground mb-1">Tabelas Utilizadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground">
                      <li>f-policy_summary</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Medidas Necessárias:</p>
                    <ul className="list-disc list-inside text-muted-foreground">
                      <li>[bilhetes.]</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-4 p-4 bg-background rounded border border-border">
                  <p className="text-sm font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>🟢 Verde (kpi-positive): Aumento de bilhetes emitidos</li>
                    <li>🔴 Vermelho (kpi-negative): Redução de bilhetes emitidos</li>
                    <li>⚪ Neutro (kpi-neutral): Sem variação</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* KPIs Estáticos */}
          <section id="kpis-estaticos" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">KPIs Estáticos</h2>
            <p className="text-muted-foreground mb-6">
              Este dashboard não possui KPIs estáticos. Todos os KPIs são dinâmicos e respondem aos filtros aplicados.
            </p>
          </section>

          {/* Medidas Base */}
          <section id="medidas-base" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Medidas Base</h2>
            <p className="text-muted-foreground mb-6">
              Medidas fundamentais utilizadas pelos KPIs e análises do dashboard financeiro.
            </p>
            
            <div className="space-y-6">
              {/* Prêmio. */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Prêmio.</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Soma total do prêmio de apólices válidas. Se nenhum filtro de data estiver ativo, calcula automaticamente para o ano atual.
                </p>
                <CodeBlock code={`Prêmio. = 
COALESCE(
    IF(
        NOT( ISFILTERED('d-calendario') ),
        // Se NENHUM filtro de data estiver ativo, calcula a soma para o ano atual
        CALCULATE(
            SUM('f-policy_summary'[total_premio_validas]),
            'd-calendario'[Ano] = YEAR(TODAY())
        ),
        // Se HOUVER um filtro de data, calcula a soma normalmente
        SUM('f-policy_summary'[total_premio_validas])
    ),
    0
)`} />
              </div>

              {/* bilhetes. */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">bilhetes.</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Soma total de bilhetes válidos emitidos. Aplica filtro de ano atual quando não há filtro de data.
                </p>
                <CodeBlock code={`bilhetes. = 
COALESCE(
    IF(
        NOT( ISFILTERED('d-calendario') ),
        // Se NENHUM filtro de data estiver ativo, calcula para o ano atual.
        CALCULATE(
            SUM('f-policy_summary'[total_bilhetes_validos]),
            'd-calendario'[Ano] = YEAR(TODAY())
        ),
        // Se HOUVER um filtro de data, calcula normalmente
        SUM('f-policy_summary'[total_bilhetes_validos])
    ),
    0
)`} />
              </div>

              {/* Entregas */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Entregas</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Total de entregas por campanha. Usa SUMX para agregar o valor máximo de entregas de cada campanha, evitando duplicação.
                </p>
                <CodeBlock code={`Entregas = 
IF(
    NOT(ISFILTERED('d-calendario')), 

    SUMX(
        VALUES ( 'f-policy_summary'[campaign_name] ),
        CALCULATE ( 
            MAX ( 'f-policy_summary'[total_entregas] ),
            'd-calendario'[Ano] = YEAR(TODAY())
        )
    ), 
    SUMX(
        VALUES ( 'f-policy_summary'[campaign_name] ),
        CALCULATE ( 
            MAX ( 'f-policy_summary'[total_entregas] ) 
        )
    )
)`} />
              </div>

              {/* Corridas */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Corridas</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Total de corridas por campanha. Similar a Entregas, usa SUMX com MAX para evitar duplicação de valores.
                </p>
                <CodeBlock code={`Corridas = 
IF(
    NOT(ISFILTERED('d-calendario')), 

    SUMX(
        VALUES ( 'f-policy_summary'[campaign_name] ),
        CALCULATE ( 
            MAX ( 'f-policy_summary'[total_corridas] ),
            'd-calendario'[Ano] = YEAR(TODAY())
        )
    ), 
    SUMX(
        VALUES ( 'f-policy_summary'[campaign_name] ),
        CALCULATE ( 
            MAX ( 'f-policy_summary'[total_corridas] ) 
        )
    )
)`} />
              </div>

              {/* Iof */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Iof</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Soma total do IOF de apólices válidas. Retorna espaço em branco se não houver valor.
                </p>
                <CodeBlock code={`Iof = 
COALESCE(
    IF(
        NOT( ISFILTERED('d-calendario') ),
        // Se NENHUM filtro de data estiver ativo, calcula para o ano atual.
        CALCULATE(
            SUM('f-policy_summary'[total_iof_validas]),
            'd-calendario'[Ano] = YEAR(TODAY())
        ),
        // Se HOUVER um filtro de data, calcula normalmente
        SUM('f-policy_summary'[total_iof_validas])
    ),
    " "
)`} />
              </div>

              {/* Qtd Parceiro */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Qtd Parceiro</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Contagem distinta de parceiros (campaign_name) no período.
                </p>
                <CodeBlock code={`Qtd Parceiro = DISTINCTCOUNT('f-policy_summary'[campaign_name])`} />
              </div>

              {/* R$ Un. */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">R$ Un.</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Prêmio unitário total (soma de AB + APE). Se não há filtro de data, calcula para o ano atual.
                </p>
                <CodeBlock code={`R$ Un.. = 

IF(
    NOT(ISFILTERED('d-calendario')),

    // Se NENHUMA data estiver filtrada, calcula a soma para o Ano Atual
    CALCULATE(
        [R$ Un. AB] + [R$ Un. APE],
        'd-calendario'[Ano] = YEAR(TODAY())
    ),

    // Se HOUVER um filtro de data, calcula a soma normal (respeitando o filtro)
    [R$ Un. AB] + [R$ Un. APE]
)`} />
              </div>

              {/* R$ Un. AB */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">R$ Un. AB</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Prêmio unitário de bilhetes AB (prêmio dividido pela quantidade de bilhetes).
                </p>
                <CodeBlock code={`R$ Un. AB = DIVIDE([Prêmio AB.],[Bilhetes AB])`} />
              </div>

              {/* R$ Un. APE */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">R$ Un. APE</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Prêmio unitário de bilhetes APE (prêmio dividido pela quantidade de bilhetes).
                </p>
                <CodeBlock code={`R$ Un. APE = DIVIDE([Prêmio APE.],[Bilhetes APE])`} />
              </div>

              {/* Prêmio AB. */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Prêmio AB.</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Soma do prêmio específico de bilhetes do tipo AB.
                </p>
                <CodeBlock code={`Prêmio AB. = 
IF(
    NOT(ISFILTERED('d-calendario')),
    CALCULATE(
        SUM('f-policy_summary'[premio_ab]),
        'd-calendario'[Ano] = YEAR(TODAY())
    ),
    SUM('f-policy_summary'[premio_ab])
)`} />
              </div>

              {/* Prêmio APE. */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Prêmio APE.</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Soma do prêmio específico de bilhetes do tipo APE.
                </p>
                <CodeBlock code={`Prêmio APE. = 
IF(
    NOT(ISFILTERED('d-calendario')),
    CALCULATE(
        SUM('f-policy_summary'[premio_ape]), 
        'd-calendario'[Ano] = YEAR(TODAY())
    ),
    SUM('f-policy_summary'[premio_ape]) 
)`} />
              </div>

              {/* Bilhetes AB */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Bilhetes AB</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Quantidade de bilhetes do tipo AB. Retorna espaço em branco se não houver valor.
                </p>
                <CodeBlock code={`Bilhetes AB = 
COALESCE(IF(
    NOT(ISFILTERED('d-calendario')),
    CALCULATE(
        SUM('f-policy_summary'[bilhetes_ab]),
        'd-calendario'[Ano] = YEAR(TODAY())
    ),
    SUM('f-policy_summary'[bilhetes_ab])
),
 " "
)`} />
              </div>

              {/* Bilhetes APE */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Bilhetes APE</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Quantidade de bilhetes do tipo APE (Acidente Pessoal Estudantil).
                </p>
                <CodeBlock code={`Bilhetes APE = 
IF(
    NOT(ISFILTERED('d-calendario')),
    CALCULATE(
        SUM('f-policy_summary'[bilhetes_ape]),
        'd-calendario'[Ano] = YEAR(TODAY())
    ),
    SUM('f-policy_summary'[bilhetes_ape])
)`} />
              </div>

              {/* Iof AB */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Iof AB</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  IOF específico de bilhetes do tipo AB.
                </p>
                <CodeBlock code={`Iof AB = 
IF(
    NOT(ISFILTERED('d-calendario')),
    CALCULATE(
        SUM('f-policy_summary'[iof_ab]),
        'd-calendario'[Ano] = YEAR(TODAY())
    ),
    SUM('f-policy_summary'[iof_ab])
)`} />
              </div>

              {/* Iof APE */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Iof APE</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  IOF específico de bilhetes do tipo APE.
                </p>
                <CodeBlock code={`Iof APE = 
IF(
    NOT(ISFILTERED('d-calendario')),
    CALCULATE(
        SUM('f-policy_summary'[iof_ape]),
        'd-calendario'[Ano] = YEAR(TODAY())
    ),
    SUM('f-policy_summary'[iof_ape])
)`} />
              </div>

              {/* Medidas LY (Last Year) */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Medidas LY (Last Year)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Conjunto de medidas que calculam valores do ano anterior usando DATEADD(-1, YEAR).
                </p>
                <CodeBlock code={`LY premio financeiro = CALCULATE([Prêmio.],DATEADD('d-calendario'[date], -1, YEAR))

LY IOF = CALCULATE([Iof], DATEADD('d-calendario'[date], -1,YEAR))

LY Entregas = Calculate([Entregas], DATEADD('d-calendario'[date], -1, YEAR))

LY Corridas financeiro = Calculate([Corridas], DATEADD('d-calendario'[date], -1, YEAR))

LY bilhetes = CALCULATE([bilhetes.], DATEADD('d-calendario'[date], -1,YEAR))`} />
              </div>

              {/* Medidas LM (Last Month) */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Medidas LM (Last Month)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Conjunto de medidas que calculam valores do mês anterior usando DATEADD(-1, MONTH).
                </p>
                <CodeBlock code={`LM premio financeiro = CALCULATE([Prêmio.],DATEADD('d-calendario'[date], -1, MONTH))

LM IOF = CALCULATE([Iof], DATEADD('d-calendario'[date], -1,MONTH))

LM Entregas Financeiro = Calculate([Entregas], DATEADD('d-calendario'[date], -1, MONTH))

LM bilhetes = CALCULATE([bilhetes.], DATEADD('d-calendario'[date], -1,MONTH))`} />
              </div>
            </div>
          </section>

          {/* Componentes Visuais */}
          <section id="componentes-visuais" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Componentes Visuais</h2>
            <p className="text-muted-foreground mb-6">
              Componentes HTML customizados para exibição de filtros ativos no dashboard.
            </p>
            
            <div className="space-y-6">
              {/* Resumo de Filtros */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Resumo de Filtros Financeiro</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Componente visual HTML que exibe dinamicamente os filtros ativos no dashboard (Parceiro, Ano, Mês), mostrando a contagem total e os valores selecionados em formato de pills.
                </p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`Resumo de Filtros Financeiro = 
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
                  <p className="text-sm font-semibold text-foreground mb-2">Estrutura HTML Gerada:</p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>
                      <strong>filter-container:</strong> Container principal do componente
                    </li>
                    <li>
                      <strong>main-filter-title:</strong> Título com contagem de filtros ativos
                    </li>
                    <li>
                      <strong>filter-pill:</strong> Pills individuais para cada filtro (Parceiro, Ano, Mês)
                    </li>
                    <li>
                      <strong>filter-title:</strong> Label do tipo de filtro
                    </li>
                    <li>
                      <strong>filter-value:</strong> Valores selecionados concatenados
                    </li>
                  </ul>
                </div>

                <div className="mt-4 p-4 bg-accent/10 rounded border border-accent/30">
                  <p className="text-sm font-semibold text-foreground mb-2">💡 Nota de Implementação:</p>
                  <p className="text-sm text-muted-foreground">
                    As classes CSS (<code>filter-container</code>, <code>filter-pill</code>, etc.) devem ser definidas no Power BI ou em um arquivo CSS externo para estilização adequada dos elementos HTML.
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

export default FinanceiroModule;
