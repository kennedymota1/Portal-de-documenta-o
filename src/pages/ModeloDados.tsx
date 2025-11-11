import Header from "@/components/Header";
import { Database, ZoomIn, Calendar, FileText } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import diagramaImage from "@/assets/diagrama-modelo-dados.png";

const ModeloDados = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <Database className="h-10 w-10 text-primary" />
            <h1 className="text-4xl font-bold text-primary">Modelo de Dados Compartilhado</h1>
          </div>
          <p className="text-muted-foreground mb-12">
            Dicionário de dados utilizado por todos os módulos do Dashboard Operacional
          </p>

          {/* Diagrama de Relacionamento */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Diagrama de Relacionamento</h2>
            <p className="text-muted-foreground mb-4">
              Star Schema com 1 dimensão temporal (d-calendario) e 3 tabelas fato (f-policy_summary, f-manual-sinistro, f-critical_logs)
            </p>
            <div className="bg-muted/50 p-8 rounded-lg border-2 border-border">
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <div className="bg-background p-4 rounded border border-border cursor-pointer hover:border-primary transition-colors group relative">
                    <img 
                      src={diagramaImage} 
                      alt="Diagrama de Relacionamento do Modelo de Dados" 
                      className="w-full h-auto"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-primary text-primary-foreground px-4 py-2 rounded-lg flex items-center gap-2">
                        <ZoomIn className="h-5 w-5" />
                        <span>Clique para ampliar</span>
                      </div>
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-7xl w-[95vw] h-[90vh]">
                  <div className="bg-background rounded h-full overflow-auto p-4">
                    <img 
                      src={diagramaImage} 
                      alt="Diagrama de Relacionamento do Modelo de Dados - Tela Cheia" 
                      className="w-full h-auto"
                    />
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </section>

          {/* Convenções de Nomenclatura */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Convenções de Nomenclatura</h2>
            <div className="bg-muted/50 p-6 rounded-lg space-y-3">
              <div className="flex items-start gap-3">
                <Badge className="bg-blue-500 text-white mt-1">d-</Badge>
                <div>
                  <p className="font-semibold">Prefixo para Tabelas de Dimensão</p>
                  <p className="text-sm text-muted-foreground">Exemplo: d-calendario</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Badge className="bg-green-500 text-white mt-1">f-</Badge>
                <div>
                  <p className="font-semibold">Prefixo para Tabelas Fato</p>
                  <p className="text-sm text-muted-foreground">Exemplo: f-policy_summary, f-manual-sinistro, f-critical_logs</p>
                </div>
              </div>
            </div>
          </section>

          {/* Tabelas e Colunas */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Tabelas e Colunas</h2>
            <div className="space-y-8">
              
              {/* d-calendario */}
              <div className="bg-muted/50 p-6 rounded-lg border-l-4 border-blue-500">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="h-6 w-6 text-blue-500" />
                  <h3 className="text-xl font-semibold text-foreground">d-calendario</h3>
                  <Badge className="bg-blue-500 text-white">Dimensão</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Tabela de dimensão temporal com granularidade diária
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-primary text-primary-foreground">
                        <th className="border border-border p-3 text-left">Coluna</th>
                        <th className="border border-border p-3 text-left">Tipo de Dados</th>
                        <th className="border border-border p-3 text-left">Descrição</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm font-semibold">date</td>
                        <td className="border border-border p-3 text-sm">Date</td>
                        <td className="border border-border p-3 text-sm">🔑 Chave primária - Data no formato padrão</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm">Ano</td>
                        <td className="border border-border p-3 text-sm">INT</td>
                        <td className="border border-border p-3 text-sm">Ano extraído da data</td>
                      </tr>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm">Mês</td>
                        <td className="border border-border p-3 text-sm">INT</td>
                        <td className="border border-border p-3 text-sm">Número do mês (1-12)</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm">Nome do Mês</td>
                        <td className="border border-border p-3 text-sm">VARCHAR</td>
                        <td className="border border-border p-3 text-sm">Nome completo do mês</td>
                      </tr>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm">Dia da Semana</td>
                        <td className="border border-border p-3 text-sm">INT</td>
                        <td className="border border-border p-3 text-sm">Número do dia da semana (1-7)</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm">Nome do Dia</td>
                        <td className="border border-border p-3 text-sm">VARCHAR</td>
                        <td className="border border-border p-3 text-sm">Nome completo do dia da semana</td>
                      </tr>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm">Ano-Mês (Ordem)</td>
                        <td className="border border-border p-3 text-sm">VARCHAR</td>
                        <td className="border border-border p-3 text-sm">Formato YYYY-MM para ordenação</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm">Mês-Ano</td>
                        <td className="border border-border p-3 text-sm">VARCHAR</td>
                        <td className="border border-border p-3 text-sm">Formato MM-YYYY para exibição</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* f-policy_summary */}
              <div className="bg-muted/50 p-6 rounded-lg border-l-4 border-green-500">
                <div className="flex items-center gap-3 mb-4">
                  <FileText className="h-6 w-6 text-green-500" />
                  <h3 className="text-xl font-semibold text-foreground">f-policy_summary</h3>
                  <Badge className="bg-green-500 text-white">Fato</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Tabela fato com resumo mensal de apólices e bilhetes emitidos
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-primary text-primary-foreground">
                        <th className="border border-border p-3 text-left">Coluna</th>
                        <th className="border border-border p-3 text-left">Tipo de Dados</th>
                        <th className="border border-border p-3 text-left">Descrição</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm font-semibold">month</td>
                        <td className="border border-border p-3 text-sm">Date</td>
                        <td className="border border-border p-3 text-sm">🔗 Chave estrangeira - Relaciona com d-calendario[date]</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm">campaign_name</td>
                        <td className="border border-border p-3 text-sm">VARCHAR</td>
                        <td className="border border-border p-3 text-sm">Nome da campanha de vendas</td>
                      </tr>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm">bilhetes_ab</td>
                        <td className="border border-border p-3 text-sm">INT</td>
                        <td className="border border-border p-3 text-sm">Quantidade de bilhetes tipo AB</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm">bilhetes_apa</td>
                        <td className="border border-border p-3 text-sm">INT</td>
                        <td className="border border-border p-3 text-sm">Quantidade de bilhetes tipo APA</td>
                      </tr>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm">iof_ab</td>
                        <td className="border border-border p-3 text-sm">DECIMAL</td>
                        <td className="border border-border p-3 text-sm">Valor de IOF para bilhetes AB</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm">iof_apa</td>
                        <td className="border border-border p-3 text-sm">DECIMAL</td>
                        <td className="border border-border p-3 text-sm">Valor de IOF para bilhetes APA</td>
                      </tr>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm">pb</td>
                        <td className="border border-border p-3 text-sm">DECIMAL</td>
                        <td className="border border-border p-3 text-sm">Prêmio bruto total</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm">pg</td>
                        <td className="border border-border p-3 text-sm">DECIMAL</td>
                        <td className="border border-border p-3 text-sm">Prêmio ganho total</td>
                      </tr>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm">issue_date_month</td>
                        <td className="border border-border p-3 text-sm">VARCHAR</td>
                        <td className="border border-border p-3 text-sm">Mês de emissão (formato texto)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* f-manual-sinistro */}
              <div className="bg-muted/50 p-6 rounded-lg border-l-4 border-green-500">
                <div className="flex items-center gap-3 mb-4">
                  <FileText className="h-6 w-6 text-green-500" />
                  <h3 className="text-xl font-semibold text-foreground">f-manual-sinistro</h3>
                  <Badge className="bg-green-500 text-white">Fato</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Tabela fato com registro detalhado de sinistros e indenizações
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-primary text-primary-foreground">
                        <th className="border border-border p-3 text-left">Coluna</th>
                        <th className="border border-border p-3 text-left">Tipo de Dados</th>
                        <th className="border border-border p-3 text-left">Descrição</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm font-semibold">numero_sinistro</td>
                        <td className="border border-border p-3 text-sm">VARCHAR</td>
                        <td className="border border-border p-3 text-sm">Identificador único do sinistro</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm font-semibold">data_ocorrencia_sinistro</td>
                        <td className="border border-border p-3 text-sm">Date</td>
                        <td className="border border-border p-3 text-sm">🔗 Chave estrangeira - Data da ocorrência (relaciona com d-calendario[date])</td>
                      </tr>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm">data_comunicacao_sinistro</td>
                        <td className="border border-border p-3 text-sm">Date</td>
                        <td className="border border-border p-3 text-sm">Data em que o sinistro foi comunicado</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm">data_registro_movimento</td>
                        <td className="border border-border p-3 text-sm">Date</td>
                        <td className="border border-border p-3 text-sm">Data de registro do movimento financeiro</td>
                      </tr>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm">cpf_cnpj_segurado</td>
                        <td className="border border-border p-3 text-sm">VARCHAR</td>
                        <td className="border border-border p-3 text-sm">CPF ou CNPJ do segurado</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm">produto</td>
                        <td className="border border-border p-3 text-sm">VARCHAR</td>
                        <td className="border border-border p-3 text-sm">Nome do produto/apólice</td>
                      </tr>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm">tipo_cobertura</td>
                        <td className="border border-border p-3 text-sm">VARCHAR</td>
                        <td className="border border-border p-3 text-sm">Tipo de cobertura acionada</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm">valor_movimento</td>
                        <td className="border border-border p-3 text-sm">DECIMAL</td>
                        <td className="border border-border p-3 text-sm">Valor financeiro do movimento</td>
                      </tr>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm">indenizacao_final</td>
                        <td className="border border-border p-3 text-sm">DECIMAL</td>
                        <td className="border border-border p-3 text-sm">Valor final pago de indenização</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm">delta_dias</td>
                        <td className="border border-border p-3 text-sm">INT</td>
                        <td className="border border-border p-3 text-sm">Dias entre emissão e ocorrência do sinistro</td>
                      </tr>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm">faixa_dias</td>
                        <td className="border border-border p-3 text-sm">VARCHAR</td>
                        <td className="border border-border p-3 text-sm">Categoria de tempo até sinistro</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm">ano_ocorrencia</td>
                        <td className="border border-border p-3 text-sm">INT</td>
                        <td className="border border-border p-3 text-sm">Ano da ocorrência extraído</td>
                      </tr>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm">franquia</td>
                        <td className="border border-border p-3 text-sm">DECIMAL</td>
                        <td className="border border-border p-3 text-sm">Valor da franquia aplicada</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* f-critical_logs */}
              <div className="bg-muted/50 p-6 rounded-lg border-l-4 border-green-500">
                <div className="flex items-center gap-3 mb-4">
                  <FileText className="h-6 w-6 text-green-500" />
                  <h3 className="text-xl font-semibold text-foreground">f-critical_logs</h3>
                  <Badge className="bg-green-500 text-white">Fato</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Tabela fato com registro de eventos críticos e logs do sistema
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-primary text-primary-foreground">
                        <th className="border border-border p-3 text-left">Coluna</th>
                        <th className="border border-border p-3 text-left">Tipo de Dados</th>
                        <th className="border border-border p-3 text-left">Descrição</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm font-semibold">critical_logs_id</td>
                        <td className="border border-border p-3 text-sm">INT</td>
                        <td className="border border-border p-3 text-sm">🔑 Chave primária - Identificador único do log</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm font-semibold">created_at</td>
                        <td className="border border-border p-3 text-sm">Date</td>
                        <td className="border border-border p-3 text-sm">🔗 Chave estrangeira - Data de criação (relaciona com d-calendario[date])</td>
                      </tr>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm">campaign_id</td>
                        <td className="border border-border p-3 text-sm">INT</td>
                        <td className="border border-border p-3 text-sm">Identificador da campanha relacionada</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm">campaign_name</td>
                        <td className="border border-border p-3 text-sm">VARCHAR</td>
                        <td className="border border-border p-3 text-sm">Nome da campanha</td>
                      </tr>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm">description</td>
                        <td className="border border-border p-3 text-sm">VARCHAR</td>
                        <td className="border border-border p-3 text-sm">Descrição detalhada do evento crítico</td>
                      </tr>
                      <tr className="bg-muted/30">
                        <td className="border border-border p-3 font-mono text-sm">origin</td>
                        <td className="border border-border p-3 text-sm">VARCHAR</td>
                        <td className="border border-border p-3 text-sm">Sistema ou módulo de origem do log</td>
                      </tr>
                      <tr className="bg-background">
                        <td className="border border-border p-3 font-mono text-sm">_Description</td>
                        <td className="border border-border p-3 text-sm">VARCHAR</td>
                        <td className="border border-border p-3 text-sm">Descrição auxiliar/metadados</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </section>

          {/* Relacionamentos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Relacionamentos</h2>
            <div className="space-y-4">
              
              {/* Relacionamento 1 */}
              <div className="bg-muted/50 p-6 rounded-lg border-l-4 border-primary">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline" className="font-mono text-xs">f-policy_summary[month]</Badge>
                  <span className="text-muted-foreground">→</span>
                  <Badge variant="outline" className="font-mono text-xs">d-calendario[date]</Badge>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-semibold mb-1">Cardinalidade</p>
                    <p className="text-sm text-muted-foreground">N:1 (Muitos para Um)</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-1">Tipo</p>
                    <p className="text-sm text-muted-foreground">Relacionamento de Data</p>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-sm font-semibold mb-1">Descrição</p>
                  <p className="text-sm text-muted-foreground">
                    Cada registro de resumo de apólice está associado a uma data/mês específico na dimensão temporal
                  </p>
                </div>
              </div>

              {/* Relacionamento 2 */}
              <div className="bg-muted/50 p-6 rounded-lg border-l-4 border-primary">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline" className="font-mono text-xs">d-calendario[date]</Badge>
                  <span className="text-muted-foreground">→</span>
                  <Badge variant="outline" className="font-mono text-xs">f-manual-sinistro[data_ocorrencia_sinistro]</Badge>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-semibold mb-1">Cardinalidade</p>
                    <p className="text-sm text-muted-foreground">1:N (Um para Muitos)</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-1">Tipo</p>
                    <p className="text-sm text-muted-foreground">Relacionamento de Data</p>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-sm font-semibold mb-1">Descrição</p>
                  <p className="text-sm text-muted-foreground">
                    Uma data pode ter múltiplos sinistros ocorridos. Este relacionamento permite análise temporal dos sinistros
                  </p>
                </div>
              </div>

              {/* Relacionamento 3 */}
              <div className="bg-muted/50 p-6 rounded-lg border-l-4 border-primary">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline" className="font-mono text-xs">d-calendario[date]</Badge>
                  <span className="text-muted-foreground">→</span>
                  <Badge variant="outline" className="font-mono text-xs">f-critical_logs[created_at]</Badge>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-semibold mb-1">Cardinalidade</p>
                    <p className="text-sm text-muted-foreground">1:N (Um para Muitos)</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-1">Tipo</p>
                    <p className="text-sm text-muted-foreground">Relacionamento de Data</p>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-sm font-semibold mb-1">Descrição</p>
                  <p className="text-sm text-muted-foreground">
                    Uma data pode conter múltiplos logs críticos registrados. Permite rastreamento temporal de eventos do sistema
                  </p>
                </div>
              </div>

            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default ModeloDados;
