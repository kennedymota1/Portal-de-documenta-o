import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen } from "lucide-react";

const Glossario = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          {/* Header Section */}
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 mb-4 bg-primary/10 rounded-full">
              <BookOpen className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Termos e Conceitos
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Glossário completo dos termos técnicos utilizados nos dashboards Power BI da 88i Seguradora Digital
            </p>
          </div>

          {/* Tabs Section */}
          <Tabs defaultValue="atuariais" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
              <TabsTrigger value="atuariais">Atuariais</TabsTrigger>
              <TabsTrigger value="financeiros">Financeiros</TabsTrigger>
              <TabsTrigger value="seguros">Seguros</TabsTrigger>
              <TabsTrigger value="temporais">Temporais</TabsTrigger>
              <TabsTrigger value="modelo">Modelo de Dados</TabsTrigger>
              <TabsTrigger value="analise">Análise/KPI</TabsTrigger>
            </TabsList>

            {/* Termos Atuariais */}
            <TabsContent value="atuariais" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>PPNG - Provisão de Prêmios Não Ganhos</CardTitle>
                  <CardDescription>Categoria: Atuarial</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Representa o valor dos prêmios recebidos mas que ainda não foram "apropriados" pela seguradora, 
                    pois referem-se a períodos de cobertura futuros. É uma provisão técnica obrigatória.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Exemplo:</strong> Se uma apólice de R$ 1.200 é emitida para cobertura anual em janeiro, 
                      em fevereiro a PPNG seria aproximadamente R$ 1.100 (11 meses restantes).
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>PG - Prêmio Ganho</CardTitle>
                  <CardDescription>Categoria: Atuarial</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Valor do prêmio que já foi efetivamente "apropriado" ou "ganho" pela seguradora no período, 
                    referente à parte da cobertura já decorrida. É calculado proporcionalmente ao tempo de cobertura transcorrido.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Fórmula:</strong> PG = PB - PPNG
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>PB - Prêmio Bruto</CardTitle>
                  <CardDescription>Categoria: Atuarial</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Valor total do prêmio emitido na apólice, antes de deduções ou apropriações. 
                    É o valor bruto recebido pela seguradora na emissão.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Exemplo:</strong> Uma apólice emitida por R$ 500 tem PB = R$ 500.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Taxa de Ganho (PG/PB)</CardTitle>
                  <CardDescription>Categoria: Atuarial</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Indicador percentual que mostra qual proporção do prêmio bruto já foi apropriada (ganha). 
                    Quanto maior, mais eficiente é a apropriação de receita.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Fórmula:</strong> Taxa PG/PB = (PG / PB) × 100%
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Termos Financeiros */}
            <TabsContent value="financeiros" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>IOF - Imposto sobre Operações Financeiras</CardTitle>
                  <CardDescription>Categoria: Financeiro</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Tributo federal incidente sobre operações de seguros. É calculado sobre o prêmio da apólice 
                    e recolhido pela seguradora para repasse ao governo.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Alíquota:</strong> Varia conforme o tipo de seguro (geralmente 7,38% para seguros de danos).
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>R$ Un. - Valor Unitário</CardTitle>
                  <CardDescription>Categoria: Financeiro</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Valor médio unitário de uma métrica específica (ex: prêmio médio por apólice, sinistro médio por ocorrência).
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Cálculo:</strong> R$ Un. = Total em R$ / Quantidade de itens
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Prêmio Líquido</CardTitle>
                  <CardDescription>Categoria: Financeiro</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Valor do prêmio após deduções de impostos e comissões. Representa a receita efetiva da seguradora.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Fórmula:</strong> Prêmio Líquido = Prêmio Bruto - IOF - Comissões
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Entregas / Corridas</CardTitle>
                  <CardDescription>Categoria: Financeiro / Operacional</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Número de viagens ou entregas cobertas pelas apólices. Métrica operacional importante para 
                    seguros de entregadores e motoristas de aplicativo.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Uso:</strong> Utilizado para calcular exposição ao risco e prêmio por corrida.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Termos de Seguros */}
            <TabsContent value="seguros" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Apólice</CardTitle>
                  <CardDescription>Categoria: Seguros</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Contrato formal entre segurado e seguradora, estabelecendo coberturas, prêmios, vigência e condições.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Exemplo:</strong> Apólice individual com vigência mensal ou anual.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Bilhete</CardTitle>
                  <CardDescription>Categoria: Seguros</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Documento simplificado que comprova a contratação de seguro, comum em seguros de curta duração 
                    ou produtos massificados (ex: seguro por corrida).
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Diferença:</strong> Bilhete é mais simples que apólice, geralmente para coberturas pontuais.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sinistro</CardTitle>
                  <CardDescription>Categoria: Seguros</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Ocorrência do evento previsto no contrato de seguro (acidente, roubo, dano, etc.) 
                    que gera direito à indenização pelo segurado.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Status:</strong> Pode estar Aberto, Em Análise, Pago ou Negado.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Franquia</CardTitle>
                  <CardDescription>Categoria: Seguros</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Valor de responsabilidade do segurado em caso de sinistro. A seguradora indeniza apenas 
                    o valor que exceder a franquia.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Exemplo:</strong> Franquia de R$ 500 em sinistro de R$ 3.000 = Indenização de R$ 2.500.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Cobertura</CardTitle>
                  <CardDescription>Categoria: Seguros</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Riscos e eventos cobertos pela apólice. Define o que está protegido pelo seguro 
                    (ex: Danos Materiais, Danos Corporais, Roubo).
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Tipos:</strong> Básica, Complementar, Adicional.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Indenização</CardTitle>
                  <CardDescription>Categoria: Seguros</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Valor pago pela seguradora ao segurado em caso de sinistro coberto, 
                    conforme limites e condições da apólice.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Limite:</strong> Não pode exceder o Limite Máximo de Garantia (LMG) da apólice.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Delta Dias / Faixa Dias</CardTitle>
                  <CardDescription>Categoria: Seguros / Operacional</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Diferença em dias entre eventos (ex: data de ocorrência vs. data de aviso de sinistro, 
                    data de emissão vs. data de início de vigência). Usado para análise de prazos e eficiência operacional.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Faixas comuns:</strong> 0-7 dias, 8-15 dias, 16-30 dias, &gt;30 dias.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>AB / APE / APA</CardTitle>
                  <CardDescription>Categoria: Produtos / Tipos de Seguro</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Códigos de produtos de seguro. <strong>AB:</strong> Auto; <strong>APE:</strong> Acidentes Pessoais 
                    de Empregados; <strong>APA:</strong> Acidentes Pessoais de Autônomos.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Uso:</strong> Segmentação de produtos nos dashboards.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Campanha / Parceiro</CardTitle>
                  <CardDescription>Categoria: Operacional / Comercial</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Canal de distribuição ou parceiro comercial responsável pela venda das apólices 
                    (ex: iFood, Uber, Rappi, Loggi).
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Campo:</strong> campaign_name na tabela f-policy_summary.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Termos Temporais */}
            <TabsContent value="temporais" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>YTD - Year To Date</CardTitle>
                  <CardDescription>Categoria: Temporal</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Acumulado do início do ano até a data atual (ou data de contexto). 
                    Usado para análises de performance acumulada no ano.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Exemplo:</strong> Se estamos em março, YTD considera janeiro + fevereiro + março.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>LY - Last Year</CardTitle>
                  <CardDescription>Categoria: Temporal</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Valor do mesmo período no ano anterior. Usado para comparações year-over-year (YoY).
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Exemplo:</strong> LY em Mar/2025 = Mar/2024.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>LM - Last Month</CardTitle>
                  <CardDescription>Categoria: Temporal</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Valor do mês anterior ao período atual. Usado para comparações month-over-month (MoM).
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Exemplo:</strong> LM em Mar/2025 = Fev/2025.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>6MLD / 12MLD / 18MLD / 24MLD</CardTitle>
                  <CardDescription>Categoria: Temporal</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    MLD = "Meses até a Última Data". Representam períodos de 6, 12, 18 ou 24 meses 
                    retroativos à data máxima da base de dados. Usado para análises de tendência de médio/longo prazo.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Exemplo:</strong> 12MLD = últimos 12 meses a partir da data mais recente disponível.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Modelo de Dados */}
            <TabsContent value="modelo" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Star Schema</CardTitle>
                  <CardDescription>Categoria: Modelo de Dados</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Modelo dimensional onde uma ou mais tabelas fato se relacionam com diversas tabelas dimensão, 
                    formando uma estrutura em formato de estrela.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Benefícios:</strong> Simplicidade, performance de queries, facilidade de entendimento.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Tabela Fato (f-)</CardTitle>
                  <CardDescription>Categoria: Modelo de Dados</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Tabela central que armazena métricas quantitativas (fatos) do negócio. 
                    Prefixo "f-" indica tabela fato (ex: f-policy_summary, f-claim_detail).
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Conteúdo:</strong> Contém chaves estrangeiras para dimensões e medidas numéricas.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Tabela Dimensão (d-)</CardTitle>
                  <CardDescription>Categoria: Modelo de Dados</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Tabela descritiva que fornece contexto aos fatos. Prefixo "d-" indica dimensão 
                    (ex: d-calendario, d-parceiros, d-produtos).
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Conteúdo:</strong> Atributos descritivos para filtros e agrupamentos.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Relacionamento 1:N / N:1</CardTitle>
                  <CardDescription>Categoria: Modelo de Dados</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Cardinalidade de relacionamento entre tabelas. 1:N (um para muitos) indica que um registro 
                    da primeira tabela se relaciona com vários da segunda. N:1 é a mesma relação vista do outro lado.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Exemplo:</strong> d-calendario (1) → (N) f-policy_summary significa que uma data 
                      pode ter várias apólices.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Chave Primária (PK)</CardTitle>
                  <CardDescription>Categoria: Modelo de Dados</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Coluna (ou conjunto de colunas) que identifica unicamente cada registro em uma tabela. 
                    Não pode ter valores nulos ou duplicados.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Exemplo:</strong> date em d-calendario, policy_id em f-policy_summary.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Chave Estrangeira (FK)</CardTitle>
                  <CardDescription>Categoria: Modelo de Dados</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Coluna que referencia a chave primária de outra tabela, estabelecendo o relacionamento entre tabelas.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Exemplo:</strong> month em f-policy_summary referencia date em d-calendario.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Análise/KPI */}
            <TabsContent value="analise" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>KPI Dinâmico</CardTitle>
                  <CardDescription>Categoria: Análise/KPI</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Indicador que se adapta automaticamente ao contexto de filtros aplicados. 
                    Compara períodos relevantes (mês vs. mês anterior, ano vs. ano anterior) conforme a seleção do usuário.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Exemplo:</strong> KPI Apólices Emitidas HTML (Dinâmico) muda o comparativo conforme o filtro.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>KPI Estático</CardTitle>
                  <CardDescription>Categoria: Análise/KPI</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Indicador com período fixo predefinido, que ignora filtros externos. 
                    Sempre mostra o mesmo período de comparação (ex: mês atual vs. mês anterior, sempre).
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Exemplo:</strong> KPI Total Mês Atual HTML (Estático) sempre compara mês atual com mês anterior.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Medida Base</CardTitle>
                  <CardDescription>Categoria: Análise/KPI</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Medida DAX fundamental que é reutilizada em outras medidas mais complexas. 
                    Geralmente realiza agregações simples (SUM, COUNT, AVERAGE).
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Exemplo:</strong> Total | Premio apolices, Total | Corridas são medidas base.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Filtro de Contexto</CardTitle>
                  <CardDescription>Categoria: Análise/KPI</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Mecanismo do Power BI que determina quais registros são considerados em um cálculo, 
                    baseado em slicers, filtros visuais e contexto de linha/coluna.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Funções relacionadas:</strong> CALCULATE, FILTER, ALL, REMOVEFILTERS.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Média Diária</CardTitle>
                  <CardDescription>Categoria: Análise/KPI</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Métrica que divide o total acumulado de um período pelo número de dias decorridos, 
                    permitindo comparar períodos com diferentes quantidades de dias.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Fórmula:</strong> Média Diária = Total do Período / Dias no Período
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Ranking</CardTitle>
                  <CardDescription>Categoria: Análise/KPI</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Ordenação de elementos por uma métrica, geralmente do maior para o menor (ou vice-versa). 
                    Utilizado em tabelas e visuais de top performers.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Função DAX:</strong> RANKX() para criar rankings dinâmicos.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Críticas / Erros</CardTitle>
                  <CardDescription>Categoria: Operacional</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Identificação de inconsistências ou problemas nos dados (campos nulos, valores atípicos, 
                    duplicatas, violações de regras de negócio).
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Uso:</strong> Dashboards de qualidade de dados e auditoria.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Registro</CardTitle>
                  <CardDescription>Categoria: Dados</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Linha individual em uma tabela de dados, representando uma ocorrência única de uma entidade 
                    (ex: uma apólice, um sinistro, um dia no calendário).
                  </p>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm font-mono">
                      <strong>Sinônimo:</strong> Row, tupla.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 88i Seguradora Digital - Portal de Documentação Power BI
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Glossario;