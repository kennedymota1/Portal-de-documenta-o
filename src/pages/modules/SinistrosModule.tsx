import Header from "@/components/Header";
import ModuleSidebar from "@/components/documentation/ModuleSidebar";
import CodeBlock from "@/components/CodeBlock";

const SinistrosModule = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <ModuleSidebar />
        <main className="flex-1 p-8 max-w-5xl">
          <h1 className="text-4xl font-bold mb-2 text-primary">Dashboard Sinistros</h1>
          <p className="text-muted-foreground mb-8">
            Documentação técnica do módulo de Sinistros
          </p>

          {/* Resumo */}
          <section id="resumo" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Resumo</h2>
            <div className="bg-muted/50 p-6 rounded-lg">
              <p className="text-foreground mb-4">
                O Dashboard de Sinistros monitora ocorrências, indenizações pagas e tempo médio até a ocorrência de sinistros. 
                Utiliza comparações dinâmicas (ano anterior ou mês anterior) e filtros interativos para análise detalhada por produto e tipo de cobertura.
              </p>
              <div className="bg-background p-4 rounded border border-border">
                <p className="text-sm text-muted-foreground italic">
                  [Espaço reservado para screenshot do dashboard]
                </p>
              </div>
              <div className="mt-4">
                <h4 className="text-sm font-semibold mb-2 text-foreground">Relacionamento Principal:</h4>
                <p className="text-sm text-muted-foreground">
                  <strong>f-manual-sinistro</strong>[data_ocorrencia_sinistro] → <strong>d-calendario</strong>[Date] (1:N)
                </p>
              </div>
            </div>
          </section>

          {/* KPIs Dinâmicos */}
          <section id="kpis-dinamicos" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">KPIs Dinâmicos</h2>
            <div className="space-y-6">
              
              {/* KPI Total de Sinistros HTML */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Total de Sinistros HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Exibe o total de sinistros com comparação dinâmica (vs. ano anterior ou vs. mês anterior) e indicador visual de tendência.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`KPI Total de Sinistros HTML (Dinâmico) = 
// --- 1. DETECTAR O CONTEXTO DO FILTRO ---
VAR IsAnyDateFilterApplied = ISFILTERED('d-calendario')
VAR IsSingleMonthSelected = HASONEVALUE('d-calendario'[Ano]) && HASONEVALUE('d-calendario'[Nome do Mês])
VAR IsSingleYearSelected = HASONEVALUE('d-calendario'[Ano]) && NOT(IsSingleMonthSelected)
VAR CurrentYear = YEAR(TODAY())

-- --- 2. CÁLCULOS 
VAR ValorPrincipal = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total sinistros], 'd-calendario'[Ano] = CurrentYear),
        [Total sinistros]
    )
VAR ValorAnterior = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total sinistros], 'd-calendario'[Ano] = CurrentYear - 1),
        IF(
            IsSingleMonthSelected, 
            CALCULATE([Total sinistros], DATEADD('d-calendario'[Date], -1, MONTH)), 
            IF(
                IsSingleYearSelected, 
                CALCULATE([Total sinistros], DATEADD('d-calendario'[Date], -1, YEAR))
            )
        )
    )
VAR DiferencaPercentual = 
    IF(
        NOT ISBLANK(ValorAnterior) && ValorAnterior <> 0,
        (ValorPrincipal - ValorAnterior) / ValorAnterior
    )

-- --- 3. LÓGICA DE TEXTO, CLASSES E ÍCONES DINÂMICOS ---
VAR StatusTexto = IF(ISBLANK(DiferencaPercentual), "", IF(DiferencaPercentual >= 0, "Aumento", "Redução"))
VAR ClasseIndicador = IF(ISBLANK(DiferencaPercentual) || DiferencaPercentual == 0, "kpi-neutral", IF(DiferencaPercentual > 0, "kpi-negative", "kpi-positive"))
VAR SetaCrescimentoSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' viewBox='0 0 16 16'><path d='M2 16a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2zm6.5-4.5V5.707l2.146 2.147a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 1 0 .708.708L7.5 5.707V11.5a.5.5 0 0 0 1 0'/></svg>"
VAR SetaDeclinioSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' viewBox='0 0 16 16'><path d='M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm6.5 4.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5a.5.5 0 0 1 1 0'/></svg>"
VAR SetaNeutraSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-dash-square-fill' viewBox='0 0 16 16'><path d='M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2zm2.5 7.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1z'/></svg>"

VAR SetaIndicadora = IF(ISBLANK(DiferencaPercentual) || DiferencaPercentual == 0, SetaNeutraSVG, IF(DiferencaPercentual > 0, SetaCrescimentoSVG, SetaDeclinioSVG))

VAR TextoPercentual = IF(ISBLANK(DiferencaPercentual), "N/A", FORMAT(DiferencaPercentual, "0.0%"))
VAR TextoComparativoBase = IF(IsSingleMonthSelected, "vs. Mês Anterior", IF(IsSingleYearSelected || NOT(IsAnyDateFilterApplied), "vs. Ano Anterior", ""))

VAR IconHTML = 
    "<div class='kpi-icon-wrapper-v2'>" &
        "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-archive-fill' viewBox='0 0 16 16'><path d='M12.643 15C13.979 15 15 13.845 15 12.5V5H1v7.5C1 13.845 2.021 15 3.357 15zM5.5 7h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1 0-1M.8 1a.8.8 0 0 0-.8.8V3a.8.8 0 0 0 .8.8h14.4A.8.8 0 0 0 16 3V1.8a.8.8 0 0 0-.8-.8z'/></svg>" &
    "</div>"

-- --- 4. MONTAGEM DO HTML ---
VAR TituloHTML = "<div class='kpi-title-v2'>Total de Sinistros</div>"
VAR ValorPrincipalHTML = "<div class='kpi-value-v2'>" & FORMAT(ValorPrincipal, "#,0") & "</div>"
VAR VsValorAnteriorHTML = "<div class='kpi-vs-value-v2'>" & TextoComparativoBase & " : " & FORMAT(ValorAnterior, "#,0") & "</div>"
VAR SeparadorHTML = "<hr class='kpi-divider-v2'>"
VAR FooterHTML = 
    IF(
        IsSingleMonthSelected || IsSingleYearSelected || NOT(IsAnyDateFilterApplied),
        "<div class='kpi-footer-v2 " & ClasseIndicador & "'>" &
            "<span class='kpi-arrow-v2'>" & SetaIndicadora & "</span>" &
            "<span class='kpi-percentage-v2'>" & TextoPercentual & "</span>" &
            "<span class='kpi-status-text-v2'>" & StatusTexto & "</span>" &
        "</div>"
    )

RETURN
    "<div class='kpi-card-v2'>" & 
        IconHTML & 
        TituloHTML & 
        ValorPrincipalHTML & 
        VsValorAnteriorHTML & 
        SeparadorHTML & 
        FooterHTML & 
    "</div>"`} />
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm mt-4">
                  <div>
                    <p className="font-semibold text-foreground mb-2">Tabelas Utilizadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>f-manual-sinistro</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Medidas Requisitadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>[Total sinistros]</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-background rounded border border-border">
                  <p className="text-sm font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-red-600 font-semibold">Aumento (Vermelho):</span> Crescimento no número de sinistros é negativo.<br/>
                    <span className="text-green-600 font-semibold">Redução (Verde):</span> Diminuição no número de sinistros é positivo.
                  </p>
                </div>
              </div>

              {/* KPI Indenizações Pagas HTML */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Indenizações Pagas HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Exibe o total de indenizações pagas com comparação dinâmica e indicador de tendência.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`KPI Indenizações Pagas HTML (Dinâmico) = 
// --- 1. DETECTAR O CONTEXTO DO FILTRO ---
VAR IsAnyDateFilterApplied = ISFILTERED('d-calendario')
VAR IsSingleMonthSelected = HASONEVALUE('d-calendario'[Ano]) && HASONEVALUE('d-calendario'[Nome do Mês])
VAR IsSingleYearSelected = HASONEVALUE('d-calendario'[Ano]) && NOT(IsSingleMonthSelected)
VAR CurrentYear = YEAR(TODAY())

-- --- 2. CÁLCULOS
VAR ValorPrincipal = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total Indenizações Pagas], 'd-calendario'[Ano] = CurrentYear),
        [Total Indenizações Pagas]
    )
VAR ValorAnterior = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total Indenizações Pagas], 'd-calendario'[Ano] = CurrentYear - 1),
        IF(
            IsSingleMonthSelected, 
            [LM total indenizações pagas], 
            IF(IsSingleYearSelected, [LY total indenizações pagas])
        )
    )

VAR DiferencaPercentual = 
    IF(
        NOT ISBLANK(ValorAnterior) && ValorAnterior <> 0,
        (ValorPrincipal - ValorAnterior) / ValorAnterior
    )

-- --- 3. LÓGICA DE TEXTO, CLASSES
VAR StatusTexto = IF(ISBLANK(DiferencaPercentual), "", IF(DiferencaPercentual >= 0, "Aumento", "Redução"))
VAR ClasseIndicador = IF(ISBLANK(DiferencaPercentual) || DiferencaPercentual == 0, "kpi-neutral", IF(DiferencaPercentual > 0, "kpi-negative", "kpi-positive")) 
VAR SetaCrescimentoSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' viewBox='0 0 16 16'><path d='M2 16a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2zm6.5-4.5V5.707l2.146 2.147a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 1 0 .708.708L7.5 5.707V11.5a.5.5 0 0 0 1 0'/></svg>"
VAR SetaDeclinioSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' viewBox='0 0 16 16'><path d='M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm6.5 4.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5a.5.5 0 0 1 1 0'/></svg>"
VAR SetaNeutraSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-dash-square-fill' viewBox='0 0 16 16'><path d='M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2zm2.5 7.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1z'/></svg>"
VAR SetaIndicadora = IF(ISBLANK(DiferencaPercentual) || DiferencaPercentual == 0, SetaNeutraSVG, IF(DiferencaPercentual > 0, SetaCrescimentoSVG, SetaDeclinioSVG))

VAR TextoPercentual = IF(ISBLANK(DiferencaPercentual), "N/A", FORMAT(DiferencaPercentual, "0.0%"))
VAR TextoComparativoBase = IF(IsSingleMonthSelected, "vs. Mês Anterior", IF(IsSingleYearSelected || NOT(IsAnyDateFilterApplied), "vs. Ano Anterior", ""))
VAR IconHTML = 
    "<div class='kpi-icon-wrapper-v2'>" &
        "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-currency-dollar' viewBox='0 0 16 16'><path d='M4 10.781c.148 1.667 1.513 2.85 3.591 3.003V15h1.043v-1.216c2.27-.179 3.678-1.438 3.678-3.3 0-1.59-.947-2.51-2.956-3.028l-.722-.187V3.467c1.122.11 1.879.714 2.07 1.616h1.47c-.166-1.6-1.54-2.748-3.54-2.875V1H7.591v1.233c-1.939.23-3.27 1.472-3.27 3.156 0 1.454.966 2.483 2.661 2.917l.61.162v4.031c-1.149-.17-1.94-.8-2.131-1.718zm3.391-3.836c-1.043-.263-1.6-.825-1.6-1.616 0-.944.704-1.641 1.8-1.828v3.495l-.2-.05zm1.591 1.872c1.287.323 1.852.859 1.852 1.769 0 1.097-.826 1.828-2.2 1.939V8.73z'/></svg>" &
    "</div>"

-- --- 4. MONTAGEM DO HTML ---
VAR TituloHTML = "<div class='kpi-title-v2'>Indenizações Pagas</div>"
VAR ValorPrincipalHTML = "<div class='kpi-value-v2'>" & FORMAT(ValorPrincipal, "R$ #,0") & "</div>"
VAR VsValorAnteriorHTML = "<div class='kpi-vs-value-v2'>" & TextoComparativoBase & " : " & FORMAT(ValorAnterior, "R$ #,0") & "</div>"
VAR SeparadorHTML = "<hr class='kpi-divider-v2'>"
VAR FooterHTML = 
    IF(
        IsSingleMonthSelected || IsSingleYearSelected || NOT(IsAnyDateFilterApplied),
        "<div class='kpi-footer-v2 " & ClasseIndicador & "'>" &
            "<span class='kpi-arrow-v2'>" & SetaIndicadora & "</span>" &
            "<span class='kpi-percentage-v2'>" & TextoPercentual & "</span>" &
            "<span class='kpi-status-text-v2'>" & StatusTexto & "</span>" &
        "</div>"
    )

RETURN
    "<div class='kpi-card-v2'>" & 
        IconHTML & 
        TituloHTML & 
        ValorPrincipalHTML & 
        VsValorAnteriorHTML & 
        SeparadorHTML & 
        FooterHTML & 
    "</div>"`} />
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm mt-4">
                  <div>
                    <p className="font-semibold text-foreground mb-2">Tabelas Utilizadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>f-manual-sinistro</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Medidas Requisitadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>[Total Indenizações Pagas]</li>
                      <li>[LM total indenizações pagas]</li>
                      <li>[LY total indenizações pagas]</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-background rounded border border-border">
                  <p className="text-sm font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-red-600 font-semibold">Aumento (Vermelho):</span> Crescimento nas indenizações é negativo.<br/>
                    <span className="text-green-600 font-semibold">Redução (Verde):</span> Diminuição nas indenizações é positivo.
                  </p>
                </div>
              </div>

              {/* KPI Tempo Médio até ocorrer sinistro HTML */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Tempo Médio até ocorrer sinistro HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Exibe o tempo médio (em dias) até a ocorrência de um sinistro, com comparação dinâmica e indicador de tendência.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`KPI Tempo médio até ocorrer sinistro HTML (Dinâmico) = 
// --- 1. DETECTAR O CONTEXTO DO FILTRO ---
VAR IsAnyDateFilterApplied = ISFILTERED('d-calendario')
VAR IsSingleMonthSelected = HASONEVALUE('d-calendario'[Ano]) && HASONEVALUE('d-calendario'[Nome do Mês])
VAR IsSingleYearSelected = HASONEVALUE('d-calendario'[Ano]) && NOT(IsSingleMonthSelected)
VAR CurrentYear = YEAR(TODAY())

-- --- 2. CÁLCULOS BASE ---
VAR ValorPrincipal = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Tempo Médio até ocorrer sinistro], 'd-calendario'[Ano] = CurrentYear),
        [Tempo Médio até ocorrer sinistro]
    )
VAR ValorAnterior = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Tempo Médio até ocorrer sinistro], 'd-calendario'[Ano] = CurrentYear - 1),
        IF(
            IsSingleMonthSelected, 
            [LM tempo médio até ocorrer sinistro], 
            IF(IsSingleYearSelected, [LY tempo médio até ocorrer sinistro])
        )
    )

VAR DiferencaPercentual = 
    IF(
        NOT ISBLANK(ValorAnterior) && ValorAnterior <> 0,
        (ValorPrincipal - ValorAnterior) / ValorAnterior
    )

-- --- 3. LÓGICA DE TEXTO, CLASSES E ÍCONES DINÂMICOS ---
VAR StatusTexto = IF(ISBLANK(DiferencaPercentual), "", IF(DiferencaPercentual >= 0, "Aumento", "Redução"))
VAR ClasseIndicador = IF(ISBLANK(DiferencaPercentual) || DiferencaPercentual == 0, "kpi-neutral", IF(DiferencaPercentual > 0, "kpi-positive", "kpi-negative")) 

VAR SetaCrescimentoSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' viewBox='0 0 16 16'><path d='M2 16a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2zm6.5-4.5V5.707l2.146 2.147a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 1 0 .708.708L7.5 5.707V11.5a.5.5 0 0 0 1 0'/></svg>"
VAR SetaDeclinioSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' viewBox='0 0 16 16'><path d='M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm6.5 4.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5a.5.5 0 0 1 1 0'/></svg>"
VAR SetaNeutraSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-dash-square-fill' viewBox='0 0 16 16'><path d='M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2zm2.5 7.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1z'/></svg>"
VAR SetaIndicadora = IF(ISBLANK(DiferencaPercentual) || DiferencaPercentual == 0, SetaNeutraSVG, IF(DiferencaPercentual > 0, SetaCrescimentoSVG, SetaDeclinioSVG))
VAR TextoPercentual = IF(ISBLANK(DiferencaPercentual), "N/A", FORMAT(DiferencaPercentual, "0.0%"))
VAR TextoComparativoBase = IF(IsSingleMonthSelected, "vs. Mês Anterior", IF(IsSingleYearSelected || NOT(IsAnyDateFilterApplied), "vs. Ano Anterior", ""))

VAR IconHTML = 
    "<div class='kpi-icon-wrapper-v2'>" &
        "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-search' viewBox='0 0 16 16'><path d='M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0'/></svg>" &
    "</div>"

-- --- 4. MONTAGEM DO HTML ---
VAR TituloHTML = "<div class='kpi-title-v2'>Tempo médio até ocorrer sinistro</div>"
VAR ValorPrincipalHTML = "<div class='kpi-value-v2'>" & FORMAT(ValorPrincipal, "#,0") & " dias</div>"
VAR VsValorAnteriorHTML = "<div class='kpi-vs-value-v2'>" & TextoComparativoBase & " : " & FORMAT(ValorAnterior, "#,0") & " dias</div>"
VAR SeparadorHTML = "<hr class='kpi-divider-v2'>"
VAR FooterHTML = 
    "<div class='kpi-footer-v2 " & IF(IsSingleMonthSelected || IsSingleYearSelected || NOT(IsAnyDateFilterApplied), ClasseIndicador, "is-hidden") & "'>" &
        "<span class='kpi-arrow-v2'>" & SetaIndicadora & "</span>" &
        "<span class='kpi-percentage-v2'>" & TextoPercentual & "</span>" &
        "<span class='kpi-status-text-v2'>" & StatusTexto & "</span>" &
    "</div>"

RETURN
    "<div class='kpi-card-v2 card-fraude'>" &
        IconHTML & 
        TituloHTML & 
        ValorPrincipalHTML & 
        VsValorAnteriorHTML & 
        SeparadorHTML & 
        FooterHTML & 
    "</div>"`} />
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm mt-4">
                  <div>
                    <p className="font-semibold text-foreground mb-2">Tabelas Utilizadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>f-manual-sinistro</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Medidas Requisitadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>[Tempo Médio até ocorrer sinistro]</li>
                      <li>[LM tempo médio até ocorrer sinistro]</li>
                      <li>[LY tempo médio até ocorrer sinistro]</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-background rounded border border-border">
                  <p className="text-sm font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-green-600 font-semibold">Aumento (Verde):</span> Aumento no tempo médio significa menor frequência de sinistros (positivo).<br/>
                    <span className="text-red-600 font-semibold">Redução (Vermelho):</span> Redução no tempo médio significa maior frequência de sinistros (negativo).
                  </p>
                </div>
              </div>

            </div>
          </section>

          {/* KPIs Estáticos */}
          <section id="kpis-estaticos" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">KPIs Estáticos</h2>
            <div className="space-y-6">
              <p className="text-muted-foreground">
                Fórmulas DAX estáticas serão adicionadas nesta seção.
              </p>
            </div>
          </section>

          {/* Medidas Base */}
          <section id="medidas-base" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Medidas Base</h2>
            <div className="space-y-6">
              
              {/* Total valor movimento */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Total valor movimento</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Calcula o valor total de movimentação financeira relacionada aos sinistros. Se nenhum filtro de data estiver ativo, considera apenas o ano atual.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`Total valor movimento = 
COALESCE(
    IF(
        NOT( ISFILTERED('d-calendario') ),
        // Se NENHUM filtro de data estiver ativo, calcula a soma para o ano atual
        CALCULATE(
            SUM('f-manual-sinistro'[valor_movimento]),
            'd-calendario'[Ano] = YEAR(TODAY())
        ),
        // Se HOUVER um filtro de data, calcula a soma normalmente
        SUM('f-manual-sinistro'[valor_movimento])
    ),
    0
)`} />
                </div>
              </div>

              {/* Total sinistros */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Total sinistros</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Conta o número total de sinistros registrados. Se nenhum filtro de data estiver ativo, considera apenas o ano atual.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`Total sinistros = 
COALESCE(
    IF(
        NOT( ISFILTERED('d-calendario') ),
        // Se NENHUM filtro de data estiver ativo, calcula para o ano atual.
        CALCULATE(
            COUNT('f-manual-sinistro'[numero_sinistro]),
            'd-calendario'[Ano] = YEAR(TODAY())
        ),
        // Se HOUVER um filtro de data, calcula normalmente
        COUNT('f-manual-sinistro'[numero_sinistro])
    ),
    0
)`} />
                </div>
              </div>

              {/* Total Indenizações Pagas */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Total Indenizações Pagas</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Calcula o valor total das indenizações pagas. Se nenhum filtro de data estiver ativo, considera apenas o ano atual.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`Total Indenizações Pagas = 
COALESCE(
    IF(
        NOT( ISFILTERED('d-calendario') ),
        CALCULATE(
            SUM('f-manual-sinistro'[indenizacao_final]),
            'd-calendario'[Ano] = YEAR(TODAY())
        ),

        SUM('f-manual-sinistro'[indenizacao_final])
    ),
    0
)`} />
                </div>
              </div>

              {/* Tempo Médio até ocorrer sinistro */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Tempo Médio até ocorrer sinistro</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Calcula a média de dias (delta_dias) até a ocorrência de um sinistro. Se nenhum filtro de data estiver ativo, considera apenas o ano atual.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`Tempo Médio até ocorrer sinistro = 
COALESCE(
    IF(
        NOT( ISFILTERED('d-calendario') ),
        // Se NENHUM filtro de data estiver ativo, calcula a média para o ano atual.
        CALCULATE(
            AVERAGE('f-manual-sinistro'[delta_dias]),
            'd-calendario'[Ano] = YEAR(TODAY())
        ),
        // Se HOUVER um filtro de data, calcula a média normalmente
        AVERAGE('f-manual-sinistro'[delta_dias])
    ),
    0
)`} />
                </div>
              </div>

              {/* Medidas LY (Last Year) */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Medidas de Comparação - Ano Anterior (LY)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Medidas que calculam valores para o ano anterior, usadas nas comparações dos KPIs dinâmicos.
                </p>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold mb-2 text-foreground">LY total sinistros:</h4>
                    <CodeBlock code={`LY total sinistros = 
CALCULATE([Total sinistros], DATEADD('d-calendario'[Date], -1, YEAR))`} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold mb-2 text-foreground">LY total indenizações pagas:</h4>
                    <CodeBlock code={`LY total indenizações pagas = 
CALCULATE([Total Indenizações Pagas], DATEADD('d-calendario'[Date], -1, YEAR))`} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold mb-2 text-foreground">LY tempo médio até ocorrer sinistro:</h4>
                    <CodeBlock code={`LY tempo médio até ocorrer sinistro = 
CALCULATE(
    [Tempo Médio até ocorrer sinistro],
    DATEADD('d-calendario'[Date], -1, YEAR)
)`} />
                  </div>
                </div>
              </div>

              {/* Medidas LM (Last Month) */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Medidas de Comparação - Mês Anterior (LM)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Medidas que calculam valores para o mês anterior, usadas nas comparações dos KPIs dinâmicos.
                </p>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold mb-2 text-foreground">LM total sinistros:</h4>
                    <CodeBlock code={`LM total sinistros = 
CALCULATE([Total sinistros], DATEADD('d-calendario'[Date], -1, MONTH))`} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold mb-2 text-foreground">LM total indenizações pagas:</h4>
                    <CodeBlock code={`LM total indenizações pagas = 
CALCULATE(
    [Total Indenizações Pagas], 
    DATEADD('d-calendario'[Date], -1, MONTH)
)`} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold mb-2 text-foreground">LM tempo médio até ocorrer sinistro:</h4>
                    <CodeBlock code={`LM tempo médio até ocorrer sinistro = 
CALCULATE(
    [Tempo Médio até ocorrer sinistro],
    DATEADD('d-calendario'[Date], -1, MONTH)
)`} />
                  </div>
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
                <h3 className="text-xl font-semibold mb-3 text-foreground">Resumo de Filtros (HTML)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Componente HTML dinâmico que exibe os filtros ativos no dashboard, incluindo Produto, Tipo de Cobertura, Ano e Mês.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`Resumo de Filtros = 
VAR IsProductFiltered = ISFILTERED ( 'f-manual-sinistro'[produto] )
VAR IsYearFiltered = ISFILTERED ( 'd-calendario'[Ano] )
VAR IsTypeFiltered = ISFILTERED('f-manual-sinistro'[tipo_cobertura])
                                                                                                                                                                                                          
VAR IsMonthFiltered = HASONEVALUE( 'd-calendario'[Nome do Mês] )

VAR FilterCount =
    INT ( IsProductFiltered ) + INT(IsTypeFiltered) + INT ( IsYearFiltered ) + INT ( IsMonthFiltered ) 

VAR ProductP =
    IF (
        IsProductFiltered,
        "<span class='filter-pill'>" & 
            "<span class='filter-title'>Produto: </span>" & 
            "<span class='filter-value'>" & CONCATENATEX ( VALUES ( 'f-manual-sinistro'[produto] ), 'f-manual-sinistro'[produto], ", " ) & "</span>" &
        "</span>",
        BLANK ()
    )

    VAR StatusP =
    IF (
        IsTypeFiltered,
        "<span class='filter-pill'>" & 
            "<span class='filter-title'>Produto: </span>" & 
            "<span class='filter-value'>" & CONCATENATEX ( VALUES ( 'f-manual-sinistro'[tipo_cobertura] ), 'f-manual-sinistro'[tipo_cobertura], ", " ) & "</span>" &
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
    ProductP & StatusP & YearP & MonthP 

RETURN
    "<div class='filter-container'>" & InnerHTML & "</div>"`} />
                </div>
                <div className="mt-4 text-sm">
                  <p className="text-muted-foreground">
                    <strong>Funcionalidade:</strong> Detecta quais filtros estão ativos e exibe dinamicamente uma "pill" para cada filtro ativo com o título e valores selecionados.
                  </p>
                </div>
              </div>

              {/* Navegação HTML Switch */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Navegação HTML Switch</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Componente de navegação HTML simples que permite alternar entre diferentes visões (Produto e Cobertura).
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`Navegação HTML Swith = 
"<div class='nav-container'>" &
    "<a href='#' class='nav-button'>Produto</a>" &
    "<a href='#' class='nav-button'>Cobertura</a>" &
    
"</div>"`} />
                </div>
                <div className="mt-4 text-sm">
                  <p className="text-muted-foreground">
                    <strong>Funcionalidade:</strong> Cria botões de navegação HTML para alternar entre visões do dashboard. Requer CSS customizado (nav-container, nav-button) para estilização.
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

export default SinistrosModule;
