import Header from "@/components/Header";
import ModuleSidebar from "@/components/documentation/ModuleSidebar";
import CodeBlock from "@/components/CodeBlock";

const CockpitModule = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <ModuleSidebar />
        <main className="flex-1 p-8 max-w-5xl">
          <h1 className="text-4xl font-bold mb-2 text-primary">Dashboard Cockpit</h1>
          <p className="text-muted-foreground mb-8">
            Documentação técnica do módulo Cockpit
          </p>

          {/* Resumo */}
          <section id="resumo" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Resumo</h2>
            <div className="bg-muted/50 p-6 rounded-lg">
              <p className="text-foreground mb-4">
                O Dashboard Cockpit oferece uma visão executiva consolidada de todos os indicadores críticos do sistema. 
                Monitora registros de logs, campanhas ativas, apólices emitidas e erros diários/semanais/mensais, 
                com comparações dinâmicas e KPIs estáticos para acompanhamento em tempo real.
              </p>
              <div className="bg-background p-4 rounded border border-border">
                <p className="text-sm text-muted-foreground italic">
                  [Espaço reservado para screenshot do dashboard]
                </p>
              </div>
              <div className="mt-4">
                <h4 className="text-sm font-semibold mb-2 text-foreground">Relacionamentos Principais:</h4>
                <p className="text-sm text-muted-foreground">
                  <strong>f-critical_logs</strong>[created_at] → <strong>d-calendario</strong>[date] (1:N)<br/>
                  <strong>f-policy_summary</strong>[month] → <strong>d-calendario</strong>[date] (N:1)
                </p>
              </div>
            </div>
          </section>

          {/* KPIs Dinâmicos */}
          <section id="kpis-dinamicos" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">KPIs Dinâmicos</h2>
            <div className="space-y-6">
              
              {/* KPI Total Registros HTML */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Total Registros HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Exibe o total de registros de logs críticos com comparação dinâmica (vs. ano anterior ou vs. mês anterior) e indicador visual de tendência.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`KPI Total Registros HTML (Dinâmico) = 
// --- 1. DETECTAR O CONTEXTO DO FILTRO ---
VAR IsAnyDateFilterApplied = ISFILTERED('d-calendario')
VAR IsSingleMonthSelected = HASONEVALUE('d-calendario'[Ano]) && HASONEVALUE('d-calendario'[Nome do Mês])
VAR IsSingleYearSelected = HASONEVALUE('d-calendario'[Ano]) && NOT(IsSingleMonthSelected)
VAR CurrentYear = YEAR(TODAY())

-- --- 2. CÁLCULOS BASE DINÂMICOS ---
VAR ValorPrincipal = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total Registros], 'd-calendario'[Ano] = CurrentYear),
        [Total Registros]
    )
VAR ValorAnterior = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total Registros], 'd-calendario'[Ano] = CurrentYear - 1),
        IF(
            IsSingleMonthSelected, 
            CALCULATE([Total Registros], DATEADD('d-calendario'[Date], -1, MONTH)), 
            IF(
                IsSingleYearSelected, 
                CALCULATE([Total Registros], SAMEPERIODLASTYEAR('d-calendario'[Date]))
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

-- Para Registros, Aumento é negativo (vermelho)
VAR ClasseIndicador = IF(ISBLANK(DiferencaPercentual) || DiferencaPercentual == 0, "kpi-neutral", IF(DiferencaPercentual > 0, "kpi-negative", "kpi-positive"))

VAR SetaCrescimentoSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' viewBox='0 0 16 16'><path d='M2 16a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2zm6.5-4.5V5.707l2.146 2.147a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 1 0 .708.708L7.5 5.707V11.5a.5.5 0 0 0 1 0'/></svg>"
VAR SetaDeclinioSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' viewBox='0 0 16 16'><path d='M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm6.5 4.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5a.5.5 0 0 1 1 0'/></svg>"
VAR SetaNeutraSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-dash-square-fill' viewBox='0 0 16 16'><path d='M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2zm2.5 7.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1z'/></svg>"
VAR SetaIndicadora = IF(ISBLANK(DiferencaPercentual) || DiferencaPercentual == 0, SetaNeutraSVG, IF(DiferencaPercentual > 0, SetaCrescimentoSVG, SetaDeclinioSVG))

VAR TextoPercentual = IF(ISBLANK(DiferencaPercentual), "N/A", FORMAT(DiferencaPercentual, "0.0%"))
VAR TextoComparativoBase = IF(IsSingleMonthSelected, "vs. Mês Anterior", IF(IsSingleYearSelected || NOT(IsAnyDateFilterApplied), "vs. Ano Anterior", ""))

-- Ícone para Registros 
VAR IconHTML = 
    "<div class='kpi-icon-wrapper-v2'>" &
        "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-list-ol' viewBox='0 0 16 16'><path fill-rule='evenodd' d='M5 11.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5'/><path d='M1.713 11.865v-.474H2c.217 0 .363-.137.363-.317 0-.185-.158-.31-.363-.31-.22 0-.36.125-.36.31h-.585c0-.458.383-.83.984-.83.65 0 1.002.37 1.002.83 0 .44-.32.723-.734.723v.05c.45.043.708.348.708.738 0 .478-.407.86-.98.86-.59 0-.98-.39-.98-.86h.585c0 .29.217.48.45.48.25 0 .435-.19.435-.48 0-.28-.19-.465-.435-.465H1.713zM2.5 7.668v-.553H1.15l-.556 2.086h.585l.29-1.053h1.006l.29 1.053h.585zM1.68 5.89v.553H2.5v-.553H1.68zm.33 0V4.327h-.585v1.563z'/></svg>" &
    "</div>"

-- --- 4. MONTAGEM DO HTML ---
VAR TituloHTML = "<div class='kpi-title-v2'>Total Registros</div>"
VAR ValorPrincipalHTML = "<div class='kpi-value-v2'>" & FORMAT(ValorPrincipal, "#,0") & "</div>"
VAR VsValorAnteriorHTML = "<div class='kpi-vs-value-v2'>" & TextoComparativoBase & " : " & FORMAT(ValorAnterior, "#,0") & "</div>"
VAR SeparadorHTML = "<hr class='kpi-divider-v2'>"
VAR FooterHTML = 
    "<div class='kpi-footer-v2 " & IF(IsSingleMonthSelected || IsSingleYearSelected || NOT(IsAnyDateFilterApplied), ClasseIndicador, "is-hidden") & "'>" &
        "<span class='kpi-arrow-v2'>" & SetaIndicadora & "</span>" &
        "<span class='kpi-percentage-v2'>" & TextoPercentual & "</span>" &
        "<span class='kpi-status-text-v2'>" & StatusTexto & "</span>" &
    "</div>"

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
                      <li>f-critical_logs</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Medidas Requisitadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>[Total Registros]</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-background rounded border border-border">
                  <p className="text-sm font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-red-600 font-semibold">Aumento (Vermelho):</span> Crescimento nos registros críticos é negativo.<br/>
                    <span className="text-green-600 font-semibold">Redução (Verde):</span> Diminuição nos registros críticos é positivo.
                  </p>
                </div>
              </div>

              {/* KPI Total Campaign HTML */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Total Campaign HTML (Dinâmico)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Exibe o total de campanhas ativas com comparação dinâmica e indicador de tendência.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`KPI Total Campaign HTML (Dinâmico) = 
// --- 1. DETECTAR O CONTEXTO DO FILTRO ---
VAR IsAnyDateFilterApplied = ISFILTERED('d-calendario')
VAR IsSingleMonthSelected = HASONEVALUE('d-calendario'[Ano]) && HASONEVALUE('d-calendario'[Nome do Mês])
VAR IsSingleYearSelected = HASONEVALUE('d-calendario'[Ano]) && NOT(IsSingleMonthSelected)
VAR CurrentYear = YEAR(TODAY())

-- --- 2. CÁLCULOS BASE DINÂMICOS ---
VAR ValorPrincipal = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total Campaign], 'd-calendario'[Ano] = CurrentYear),
        [Total Campaign]
    )
VAR ValorAnterior = 
    IF(
        NOT(IsAnyDateFilterApplied),
        CALCULATE([Total Campaign], 'd-calendario'[Ano] = CurrentYear - 1),
        IF(
            IsSingleMonthSelected, 
            CALCULATE([Total Campaign], DATEADD('d-calendario'[Date], -1, MONTH)), 
            IF(
                IsSingleYearSelected, 
                CALCULATE([Total Campaign], SAMEPERIODLASTYEAR('d-calendario'[Date]))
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
-- Para Campanhas, Aumento é positivo (verde)
VAR ClasseIndicador = IF(ISBLANK(DiferencaPercentual) || DiferencaPercentual == 0, "kpi-neutral", IF(DiferencaPercentual > 0, "kpi-positive", "kpi-negative"))
VAR SetaCrescimentoSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' viewBox='0 0 16 16'><path d='M2 16a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2zm6.5-4.5V5.707l2.146 2.147a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 1 0 .708.708L7.5 5.707V11.5a.5.5 0 0 0 1 0'/></svg>"
VAR SetaDeclinioSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' viewBox='0 0 16 16'><path d='M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm6.5 4.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5a.5.5 0 0 1 1 0'/></svg>"
VAR SetaNeutraSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-dash-square-fill' viewBox='0 0 16 16'><path d='M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2zm2.5 7.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1z'/></svg>"
VAR SetaIndicadora = IF(ISBLANK(DiferencaPercentual) || DiferencaPercentual == 0, SetaNeutraSVG, IF(DiferencaPercentual > 0, SetaCrescimentoSVG, SetaDeclinioSVG))

VAR TextoPercentual = IF(ISBLANK(DiferencaPercentual), "N/A", FORMAT(DiferencaPercentual, "0.0%"))
VAR TextoComparativoBase = IF(IsSingleMonthSelected, "vs. Mês Anterior", IF(IsSingleYearSelected || NOT(IsAnyDateFilterApplied), "vs. Ano Anterior", ""))

-- Ícone para Campanhas 
VAR IconHTML = 
    "<div class='kpi-icon-wrapper-v2'>" &
        "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-megaphone-fill' viewBox='0 0 16 16'><path d='M13 2.5a1.5 1.5 0 0 1 3 0v11a1.5 1.5 0 0 1-3 0zm-1 .724c-2.067.95-4.539 1.481-7 1.656v6.237a25 25 0 0 1 1.088.085c2.053.204 4.038.668 5.912 1.56V3.224zM0 4.8a1.5 1.5 0 0 1 1.5-1.5h.793c.63 0 1.27.327 1.634.893l.863 1.328c.364.566.904.893 1.465.893h.793a1.5 1.5 0 0 1 0 3h-.793a1.5 1.5 0 0 1-1.465-.893l-.863-1.328a1.5 1.5 0 0 1-1.634-.893H1.5A1.5 1.5 0 0 1 0 4.8z'/></svg>" &
    "</div>"

-- --- 4. MONTAGEM DO HTML ---
VAR TituloHTML = "<div class='kpi-title-v2'>Total Campanhas</div>"
VAR ValorPrincipalHTML = "<div class='kpi-value-v2'>" & FORMAT(ValorPrincipal, "#,0") & "</div>"
VAR VsValorAnteriorHTML = "<div class='kpi-vs-value-v2'>" & TextoComparativoBase & " : " & FORMAT(ValorAnterior, "#,0") & "</div>"
VAR SeparadorHTML = "<hr class='kpi-divider-v2'>"
VAR FooterHTML = 
    "<div class='kpi-footer-v2 " & IF(IsSingleMonthSelected || IsSingleYearSelected || NOT(IsAnyDateFilterApplied), ClasseIndicador, "is-hidden") & "'>" &
        "<span class='kpi-arrow-v2'>" & SetaIndicadora & "</span>" &
        "<span class='kpi-percentage-v2'>" & TextoPercentual & "</span>" &
        "<span class='kpi-status-text-v2'>" & StatusTexto & "</span>" &
    "</div>"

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
                      <li>f-critical_logs</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Medidas Requisitadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>[Total Campaign]</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-background rounded border border-border">
                  <p className="text-sm font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-green-600 font-semibold">Aumento (Verde):</span> Crescimento nas campanhas é positivo.<br/>
                    <span className="text-red-600 font-semibold">Redução (Vermelho):</span> Diminuição nas campanhas é negativo.
                  </p>
                </div>
              </div>

            </div>
          </section>

          {/* KPIs Estáticos */}
          <section id="kpis-estaticos" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">KPIs Estáticos</h2>
            <div className="space-y-6">
              
              {/* KPI Erros Diário HTML */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Erros Diário HTML (Estático)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Exibe críticas do dia atual comparadas com o dia anterior, ignorando filtros de calendário.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`KPI Erros Diário HTML (Estático) = 
// --- 1. DEFINIR DATAS (IGNORANDO TODOS OS FILTROS) ---
VAR DataHoje = TODAY()
VAR DataOntem = TODAY() - 1

-- --- 2. CÁLCULO DO VALOR PRINCIPAL (Erros de Hoje) --
VAR ValorPrincipal = 
    CALCULATE(
        [Total Registros],
        REMOVEFILTERS('d-calendario'), 
        'd-calendario'[Date] = DataHoje
    )

-- --- 3. CÁLCULO DO VALOR ANTERIOR (Erros de Ontem) ---
VAR ValorAnterior = 
    CALCULATE(
        [Total Registros],
        REMOVEFILTERS('d-calendario'), 
        'd-calendario'[Date] = DataOntem
    )

VAR DiferencaPercentual = 
    IF(
        NOT ISBLANK(ValorAnterior) && ValorAnterior <> 0,
        (ValorPrincipal - ValorAnterior) / ValorAnterior
    )

-- --- 4. LÓGICA DE TEXTO, CLASSES E ÍCONES DINÂMICOS ---
VAR StatusTexto = IF(ISBLANK(DiferencaPercentual), "", IF(DiferencaPercentual >= 0, "Aumento", "Redução"))

-- [ LÓGICA INVERTIDA AQUI ] --
-- Para Erros, Aumento é negativo (vermelho) e Redução é positivo (verde)
VAR ClasseIndicador = IF(ISBLANK(DiferencaPercentual) || DiferencaPercentual == 0, "kpi-neutral", IF(DiferencaPercentual > 0, "kpi-negative", "kpi-positive"))

VAR SetaCrescimentoSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' viewBox='0 0 16 16'><path d='M2 16a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2zm6.5-4.5V5.707l2.146 2.147a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 1 0 .708.708L7.5 5.707V11.5a.5.5 0 0 0 1 0'/></svg>"
VAR SetaDeclinioSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' viewBox='0 0 16 16'><path d='M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm6.5 4.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5a.5.5 0 0 1 1 0'/></svg>"
VAR SetaNeutraSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-dash-square-fill' viewBox='0 0 16 16'><path d='M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2zm2.5 7.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1z'/></svg>"
VAR SetaIndicadora = IF(ISBLANK(DiferencaPercentual) || DiferencaPercentual == 0, SetaNeutraSVG, IF(DiferencaPercentual > 0, SetaCrescimentoSVG, SetaDeclinioSVG))

VAR TextoPercentual = IF(ISBLANK(DiferencaPercentual), "N/A", FORMAT(DiferencaPercentual, "0.0%"))
VAR TextoComparativoBase = "vs. Ontem" 

-- Ícone para Erros 
VAR IconHTML = 
    "<div class='kpi-icon-wrapper-v2'>" &
        "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-exclamation-triangle-fill' viewBox='0 0 16 16'><path d='M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5m.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2'/></svg>" &
    "</div>"

-- --- 5. MONTAGEM DO HTML ---
VAR TituloHTML = "<div class='kpi-title-v2'>Criticas (Hoje)</div>"
VAR ValorPrincipalHTML = "<div class='kpi-value-v2'>" & FORMAT(ValorPrincipal, "#,0") & "</div>"
VAR VsValorAnteriorHTML = "<div class='kpi-vs-value-v2'>" & TextoComparativoBase & " : " & FORMAT(ValorAnterior, "#,0") & "</div>"
VAR SeparadorHTML = "<hr class='kpi-divider-v2'>"
VAR FooterHTML = 
    "<div class='kpi-footer-v2 " & ClasseIndicador & "'>" & 
        "<span class='kpi-arrow-v2'>" & SetaIndicadora & "</span>" &
        "<span class='kpi-percentage-v2'>" & TextoPercentual & "</span>" &
        "<span class='kpi-status-text-v2'>" & StatusTexto & "</span>" &
    "</div>"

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
                      <li>f-critical_logs</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Medidas Requisitadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>[Total Registros]</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-background rounded border border-border">
                  <p className="text-sm font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-red-600 font-semibold">Aumento (Vermelho):</span> Crescimento nos erros diários é negativo.<br/>
                    <span className="text-green-600 font-semibold">Redução (Verde):</span> Diminuição nos erros diários é positivo.
                  </p>
                </div>
              </div>

              {/* KPI Erros Semanal HTML */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Erros Semanal HTML (Estático)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Exibe críticas da semana atual comparadas com a semana anterior, ignorando filtros de calendário.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`KPI Erros Semanal HTML (Estático) = 
// --- 1. DEFINIR DATAS/SEMANAS (IGNORANDO TODOS OS FILTROS) ---
VAR DataHoje = TODAY()
VAR AnoAtual = YEAR(DataHoje)
VAR SemanaAtual = WEEKNUM(DataHoje, 2)

VAR DataSemanaAnterior = DataHoje - 7
VAR AnoSemanaAnterior = YEAR(DataSemanaAnterior)
VAR SemanaAnterior = WEEKNUM(DataSemanaAnterior, 2)

-- --- 2. CÁLCULO DO VALOR PRINCIPAL (Erros da Semana Atual) ---
VAR ValorPrincipal = 
    CALCULATE(
        [Total Registros],
        REMOVEFILTERS('d-calendario'), 
        'd-calendario'[Ano] = AnoAtual,
        WEEKNUM('d-calendario'[Date], 2) = SemanaAtual
    )

-- --- 3. CÁLCULO DO VALOR ANTERIOR (Erros da Semana Anterior) ---
VAR ValorAnterior = 
    CALCULATE(
        [Total Registros],
        REMOVEFILTERS('d-calendario'), 
        'd-calendario'[Ano] = AnoSemanaAnterior,
        WEEKNUM('d-calendario'[Date], 2) = SemanaAnterior
    )

VAR DiferencaPercentual = 
    IF(
        NOT ISBLANK(ValorAnterior) && ValorAnterior <> 0,
        (ValorPrincipal - ValorAnterior) / ValorAnterior
    )

-- --- 4. LÓGICA DE TEXTO, CLASSES E ÍCONES DINÂMICOS ---
VAR StatusTexto = IF(ISBLANK(DiferencaPercentual), "", IF(DiferencaPercentual >= 0, "Aumento", "Redução"))

-- [ LÓGICA INVERTIDA AQUI ] --
-- Para Erros, Aumento é negativo (vermelho)
VAR ClasseIndicador = IF(ISBLANK(DiferencaPercentual) || DiferencaPercentual == 0, "kpi-neutral", IF(DiferencaPercentual > 0, "kpi-negative", "kpi-positive"))

VAR SetaCrescimentoSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' viewBox='0 0 16 16'><path d='M2 16a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2zm6.5-4.5V5.707l2.146 2.147a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 1 0 .708.708L7.5 5.707V11.5a.5.5 0 0 0 1 0'/></svg>"
VAR SetaDeclinioSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' viewBox='0 0 16 16'><path d='M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm6.5 4.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5a.5.5 0 0 1 1 0'/></svg>"
VAR SetaNeutraSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-dash-square-fill' viewBox='0 0 16 16'><path d='M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2zm2.5 7.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1z'/></svg>"
VAR SetaIndicadora = IF(ISBLANK(DiferencaPercentual) || DiferencaPercentual == 0, SetaNeutraSVG, IF(DiferencaPercentual > 0, SetaCrescimentoSVG, SetaDeclinioSVG))

VAR TextoPercentual = IF(ISBLANK(DiferencaPercentual), "N/A", FORMAT(DiferencaPercentual, "0.0%"))
VAR TextoComparativoBase = "vs. Semana Anterior" 

-- Ícone para Erros (Alerta)
VAR IconHTML = 
    "<div class='kpi-icon-wrapper-v2'>" &
        "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-exclamation-triangle-fill' viewBox='0 0 16 16'><path d='M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5m.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2'/></svg>" &
    "</div>"

-- --- 5. MONTAGEM DO HTML ---
VAR TituloHTML = "<div class='kpi-title-v2'>Criticas (Semana Atual)</div>" 
VAR ValorPrincipalHTML = "<div class='kpi-value-v2'>" & FORMAT(ValorPrincipal, "#,0") & "</div>"
VAR VsValorAnteriorHTML = "<div class='kpi-vs-value-v2'>" & TextoComparativoBase & " : " & FORMAT(ValorAnterior, "#,0") & "</div>"
VAR SeparadorHTML = "<hr class='kpi-divider-v2'>"
VAR FooterHTML = 
    "<div class='kpi-footer-v2 " & ClasseIndicador & "'>" & 
        "<span class='kpi-arrow-v2'>" & SetaIndicadora & "</span>" &
        "<span class='kpi-percentage-v2'>" & TextoPercentual & "</span>" &
        "<span class='kpi-status-text-v2'>" & StatusTexto & "</span>" &
    "</div>"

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
                      <li>f-critical_logs</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Medidas Requisitadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>[Total Registros]</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-background rounded border border-border">
                  <p className="text-sm font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-red-600 font-semibold">Aumento (Vermelho):</span> Crescimento nos erros semanais é negativo.<br/>
                    <span className="text-green-600 font-semibold">Redução (Verde):</span> Diminuição nos erros semanais é positivo.
                  </p>
                </div>
              </div>

              {/* KPI Erros Mensal HTML */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">KPI Erros Mensal HTML (Estático)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Exibe críticas do mês atual comparadas com o mês anterior completo, ignorando filtros de calendário.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`KPI Erros Mensal HTML (Estático) = 
// --- 1. DEFINIR DATAS (IGNORANDO TODOS OS FILTROS) ---
VAR DataHoje = TODAY()
VAR AnoAtual = YEAR(DataHoje)
VAR MesAtual = MONTH(DataHoje)

VAR DataMesAnterior = EDATE(DataHoje, -1)
VAR AnoMesAnterior = YEAR(DataMesAnterior)
VAR MesAnterior = MONTH(DataMesAnterior)

-- --- 2. CÁLCULO DO VALOR PRINCIPAL (Erros do Mês Atual) ---
VAR ValorPrincipal = 
    CALCULATE(
        [Total Registros],
        REMOVEFILTERS('d-calendario'), 
        'd-calendario'[Ano] = AnoAtual,
        'd-calendario'[Mês] = MesAtual
    )

-- --- 3. CÁLCULO DO VALOR ANTERIOR (Erros do Mês Anterior Inteiro) ---
VAR ValorAnterior = 
    CALCULATE(
        [Total Registros],
        REMOVEFILTERS('d-calendario'), 
        'd-calendario'[Ano] = AnoMesAnterior,
        'd-calendario'[Mês] = MesAnterior
    )

VAR DiferencaPercentual = 
    IF(
        NOT ISBLANK(ValorAnterior) && ValorAnterior <> 0,
        (ValorPrincipal - ValorAnterior) / ValorAnterior
    )

-- --- 4. LÓGICA DE TEXTO, CLASSES E ÍCONES DINÂMICOS ---
VAR StatusTexto = IF(ISBLANK(DiferencaPercentual), "", IF(DiferencaPercentual >= 0, "Aumento", "Redução"))

-- Para Erros, Aumento é negativo (vermelho)
VAR ClasseIndicador = IF(ISBLANK(DiferencaPercentual) || DiferencaPercentual == 0, "kpi-neutral", IF(DiferencaPercentual > 0, "kpi-negative", "kpi-positive"))

VAR SetaCrescimentoSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' viewBox='0 0 16 16'><path d='M2 16a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2zm6.5-4.5V5.707l2.146 2.147a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 1 0 .708.708L7.5 5.707V11.5a.5.5 0 0 0 1 0'/></svg>"
VAR SetaDeclinioSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' viewBox='0 0 16 16'><path d='M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm6.5 4.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5a.5.5 0 0 1 1 0'/></svg>"
VAR SetaNeutraSVG = "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-dash-square-fill' viewBox='0 0 16 16'><path d='M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2zm2.5 7.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1z'/></svg>"
VAR SetaIndicadora = IF(ISBLANK(DiferencaPercentual) || DiferencaPercentual == 0, SetaNeutraSVG, IF(DiferencaPercentual > 0, SetaCrescimentoSVG, SetaDeclinioSVG))

VAR TextoPercentual = IF(ISBLANK(DiferencaPercentual), "N/A", FORMAT(DiferencaPercentual, "0.0%"))
VAR TextoComparativoBase = "vs. Mês Anterior" 

-- Ícone para Erros (Alerta)
VAR IconHTML = 
    "<div class='kpi-icon-wrapper-v2'>" &
        "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='currentColor' class='bi bi-exclamation-triangle-fill' viewBox='0 0 16 16'><path d='M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5m.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2'/></svg>" &
    "</div>"

-- --- 5. MONTAGEM DO HTML ---
VAR TituloHTML = "<div class='kpi-title-v2'>Criticas (Mês Atual)</div>" 
VAR ValorPrincipalHTML = "<div class='kpi-value-v2'>" & FORMAT(ValorPrincipal, "#,0") & "</div>"
VAR VsValorAnteriorHTML = "<div class='kpi-vs-value-v2'>" & TextoComparativoBase & " : " & FORMAT(ValorAnterior, "#,0") & "</div>"
VAR SeparadorHTML = "<hr class='kpi-divider-v2'>"
VAR FooterHTML = 
    "<div class='kpi-footer-v2 " & ClasseIndicador & "'>" & 
        "<span class='kpi-arrow-v2'>" & SetaIndicadora & "</span>" &
        "<span class='kpi-percentage-v2'>" & TextoPercentual & "</span>" &
        "<span class='kpi-status-text-v2'>" & StatusTexto & "</span>" &
    "</div>"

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
                      <li>f-critical_logs</li>
                      <li>d-calendario</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Medidas Requisitadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>[Total Registros]</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-background rounded border border-border">
                  <p className="text-sm font-semibold text-foreground mb-2">Lógica de Cor:</p>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-red-600 font-semibold">Aumento (Vermelho):</span> Crescimento nos erros mensais é negativo.<br/>
                    <span className="text-green-600 font-semibold">Redução (Verde):</span> Diminuição nos erros mensais é positivo.
                  </p>
                </div>
              </div>

            </div>
          </section>

          {/* Medidas Base */}
          <section id="medidas-base" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Medidas Base</h2>
            <div className="space-y-6">
              
              {/* Total Registros */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Total Registros</h3>
                <div className="mb-4">
                  <CodeBlock code={`Total Registros = 
COALESCE(
    IF(
        NOT( ISFILTERED('d-calendario') ),
        CALCULATE(
            DISTINCTCOUNT('f-critical_logs'[critical_logs_id]),
            'd-calendario'[Ano] = YEAR(TODAY())
        ),
        DISTINCTCOUNT('f-critical_logs'[critical_logs_id])
    ),
    0
)`} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Conta registros únicos de logs críticos. Se sem filtro de data, retorna apenas do ano atual.
                </p>
              </div>

              {/* Total Campaign */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Total Campaign</h3>
                <div className="mb-4">
                  <CodeBlock code={`Total Campaign = COALESCE(DISTINCTCOUNT('f-critical_logs'[campaign_id]),0)`} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Conta o número distinto de campanhas registradas nos logs críticos.
                </p>
              </div>

              {/* Total Apolices Emitidas */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Total Apolices Emitidas</h3>
                <div className="mb-4">
                  <CodeBlock code={`Total Apolices Emitidas = 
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
                <p className="text-sm text-muted-foreground">
                  Soma o total de apólices válidas emitidas. Se sem filtro, retorna apenas do ano atual.
                </p>
              </div>

              {/* LM | Registros */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">LM | Registros (Last Month)</h3>
                <div className="mb-4">
                  <CodeBlock code={`LM | Registros = 
CALCULATE(
    [Total Registros],
    FILTER(
        ALL('d-calendario'),
        MONTH('d-calendario'[date]) = MONTH(TODAY()) - 1 && YEAR('d-calendario'[date]) = YEAR(TODAY())
    )
)`} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Retorna o total de registros do mês anterior ao mês atual.
                </p>
              </div>

              {/* Ranking Campanhas por Registros */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Ranking Campanhas por Registros</h3>
                <div className="mb-4">
                  <CodeBlock code={`Ranking Campanhas por Registros = 
VAR CurrentCampaignID = SELECTEDVALUE('f-critical_logs'[campaign_id]) 
RETURN
    IF(
        NOT ISBLANK(CurrentCampaignID),
        RANKX(
            ALLSELECTED('f-critical_logs'[campaign_id]), 
            [Total Registros],
            , 
            DESC, 
            SKIP
        )
    )`} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Classifica as campanhas por número de registros em ordem decrescente.
                </p>
              </div>

              {/* Erros Diário */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Erros Diário</h3>
                <div className="mb-4">
                  <CodeBlock code={`Erros Diário = 
CALCULATE(
    [Total Registros],
    FILTER(
        ALL('d-calendario'),
        'd-calendario'[date] = TODAY()
    )
)`} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Retorna os registros críticos de hoje, ignorando filtros externos.
                </p>
              </div>

              {/* Erros dia anterior */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Erros dia anterior</h3>
                <div className="mb-4">
                  <CodeBlock code={`Erros dia anterior = 
CALCULATE(
    [Total Registros],
    'd-calendario'[date] = TODAY() - 1
)`} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Retorna os registros críticos de ontem.
                </p>
              </div>

              {/* Erros semanal */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Erros semanal</h3>
                <div className="mb-4">
                  <CodeBlock code={`Erros semanal = 
CALCULATE(
    [Total Registros],
    FILTER(
        ALL('d-calendario'),
        WEEKNUM('d-calendario'[date], 2) = WEEKNUM(TODAY(), 2) && YEAR('d-calendario'[date]) = YEAR(TODAY())
    )
)`} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Retorna os registros da semana atual, ignorando filtros externos.
                </p>
              </div>

              {/* Erros Semana Anterior */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Erros Semana Anterior</h3>
                <div className="mb-4">
                  <CodeBlock code={`Erros Semana Anterior = 
CALCULATE(
    [Total Registros],
    FILTER(
        ALL('d-calendario'),
        WEEKNUM('d-calendario'[date], 2) = WEEKNUM(TODAY(), 2) - 1 && YEAR('d-calendario'[date]) = YEAR(TODAY())
    )
)`} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Retorna os registros da semana anterior.
                </p>
              </div>

              {/* Erros Mensal */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Erros Mensal</h3>
                <div className="mb-4">
                  <CodeBlock code={`Erros Mensal = 
CALCULATE(
    [Total Registros],
    FILTER(
        ALL('d-calendario'),
        MONTH('d-calendario'[date]) = MONTH(TODAY()) && YEAR('d-calendario'[date]) = YEAR(TODAY())
    )
)`} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Retorna os registros do mês atual, ignorando filtros externos.
                </p>
              </div>

              {/* % vs dia anterior */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">% vs dia anterior</h3>
                <div className="mb-4">
                  <CodeBlock code={`% vs dia anterior = 
COALESCE(DIVIDE(
    [Erros Diário] - [Erros dia anterior],
    [Erros dia anterior]
),0)`} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Calcula a variação percentual entre hoje e ontem.
                </p>
              </div>

              {/* % vs Semana Anterior */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">% vs Semana Anterior</h3>
                <div className="mb-4">
                  <CodeBlock code={`% vs Semana Anterior = 
COALESCE(DIVIDE(
    [Erros semanal] - [Erros Semana Anterior],
    [Erros dia anterior]
),0)`} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Calcula a variação percentual entre a semana atual e a anterior.
                </p>
              </div>

              {/* % vs Mês Anterior */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">% vs Mês Anterior</h3>
                <div className="mb-4">
                  <CodeBlock code={`% vs Mês Anterior = 
COALESCE(DIVIDE(
    [Erros Mensal] - [LM | Registros],
    [LM | Registros]
),0)`} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Calcula a variação percentual entre o mês atual e o mês anterior.
                </p>
              </div>

              {/* Cor diario % */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Cor diario %</h3>
                <div className="mb-4">
                  <CodeBlock code={`Cor diario % = 
VAR Porcentagem = [% vs dia anterior] 
RETURN
    SWITCH(
        TRUE(),
        Porcentagem > 0, "Green",
        Porcentagem < 0, "Red",
        "Gray" // Para valores zero, neutro
    )`} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Define a cor do indicador diário baseado na variação percentual.
                </p>
              </div>

              {/* Cor Semanal % */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Cor Semanal %</h3>
                <div className="mb-4">
                  <CodeBlock code={`Cor Semanal % = 
VAR Porcentagem = [% vs Semana Anterior] 
RETURN
    SWITCH(
        TRUE(),
        Porcentagem > 0, "Green",
        Porcentagem < 0, "Red",
        "Gray" // Para valores zero, neutro
    )`} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Define a cor do indicador semanal baseado na variação percentual.
                </p>
              </div>

              {/* Cor Mensal % */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Cor Mensal %</h3>
                <div className="mb-4">
                  <CodeBlock code={`Cor Mensal % = 
VAR Porcentagem = [% vs Mês Anterior] 
RETURN
    SWITCH(
        TRUE(),
        Porcentagem > 0, "Green",
        Porcentagem < 0, "Red",
        "Gray" // Para valores zero, neutro
    )`} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Define a cor do indicador mensal baseado na variação percentual.
                </p>
              </div>

            </div>
          </section>

          {/* Componentes Visuais */}
          <section id="componentes-visuais" className="mb-12 scroll-mt-20">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Componentes Visuais</h2>
            <div className="space-y-6">
              
              {/* Resumo de Filtros cockpit */}
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Resumo de Filtros cockpit</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Exibe dinamicamente os filtros ativos no dashboard (Parceiro, Ano, Mês) com contador e formatação HTML customizada.
                </p>
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2 text-foreground">Código DAX:</h4>
                  <CodeBlock code={`Resumo de Filtros cockpit = 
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
                <div className="grid grid-cols-2 gap-4 text-sm mt-4">
                  <div>
                    <p className="font-semibold text-foreground mb-2">Tabelas Utilizadas:</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                      <li>d-calendario</li>
                      <li>f-policy_summary</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Funcionalidade:</p>
                    <p className="text-muted-foreground">
                      Detecta filtros ativos e monta HTML customizado com classes CSS para estilização no Power BI.
                    </p>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-background rounded border border-border">
                  <p className="text-sm font-semibold text-foreground mb-2">Observações Técnicas:</p>
                  <p className="text-sm text-muted-foreground">
                    • Usa classes CSS customizadas (.filter-pill, .filter-title, .filter-value)<br/>
                    • Conta dinamicamente o número de filtros ativos<br/>
                    • Concatena múltiplos valores por filtro separados por vírgula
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

export default CockpitModule;
