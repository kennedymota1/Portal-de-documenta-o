import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface KPIData {
  nome: string;
  descricao: string;
  formula?: string;
  dax?: string;
  dependencias?: {
    tabelas?: string[];
    medidas?: string[];
  };
  logicaCor?: {
    comparacao?: string;
    corPositiva?: string;
    corNegativa?: string;
  };
  visual?: {
    icone?: string;
    classesCor?: string[];
  };
}

interface KPITableProps {
  title: string;
  kpis: KPIData[];
}

const KPITable = ({ title, kpis }: KPITableProps) => {
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copiado para a área de transferência`);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold text-foreground">{title}</h3>
      
      {kpis.map((kpi, index) => (
        <Card key={index} className="overflow-hidden border-border shadow-card">
          <div className="bg-muted/50 p-4 border-b border-border">
            <h4 className="text-lg font-semibold text-foreground">{kpi.nome}</h4>
            <p className="text-sm text-muted-foreground mt-1">{kpi.descricao}</p>
          </div>
          
          <div className="p-4">
            <Table>
              <TableBody>
                {kpi.formula && (
                  <TableRow>
                    <TableCell className="font-medium text-foreground w-32">Fórmula</TableCell>
                    <TableCell className="text-muted-foreground font-mono text-sm">{kpi.formula}</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            {kpi.dax && (
              <div className="mt-4 space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Código DAX</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(kpi.dax!, "Código DAX")}
                      className="text-secondary hover:text-secondary/80"
                    >
                      <Copy className="h-4 w-4 mr-1" />
                      Copiar
                    </Button>
                  </div>
                  <pre className="bg-primary/5 border border-border rounded-lg p-4 overflow-x-auto">
                    <code className="text-sm text-foreground">{kpi.dax}</code>
                  </pre>
                </div>

                {/* Dependências */}
                {kpi.dependencias && (kpi.dependencias.tabelas || kpi.dependencias.medidas) && (
                  <div className="bg-muted/30 border border-border rounded-lg p-4">
                    <h5 className="text-sm font-semibold text-foreground mb-3">Dependências</h5>
                    <div className="space-y-2">
                      {kpi.dependencias.tabelas && kpi.dependencias.tabelas.length > 0 && (
                        <div>
                          <span className="text-xs font-medium text-muted-foreground">Tabelas:</span>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {kpi.dependencias.tabelas.map((tabela, idx) => (
                              <span key={idx} className="inline-flex items-center px-2 py-1 rounded-md bg-primary/10 text-xs text-foreground font-mono">
                                {tabela}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {kpi.dependencias.medidas && kpi.dependencias.medidas.length > 0 && (
                        <div>
                          <span className="text-xs font-medium text-muted-foreground">Medidas:</span>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {kpi.dependencias.medidas.map((medida, idx) => (
                              <span key={idx} className="inline-flex items-center px-2 py-1 rounded-md bg-accent/20 text-xs text-foreground font-mono">
                                {medida}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Lógica de Cor */}
                {kpi.logicaCor && (
                  <div className="bg-muted/30 border border-border rounded-lg p-4">
                    <h5 className="text-sm font-semibold text-foreground mb-3">Lógica de Status</h5>
                    <div className="space-y-2 text-sm">
                      {kpi.logicaCor.comparacao && (
                        <div>
                          <span className="text-muted-foreground">Compara com: </span>
                          <span className="text-foreground font-medium">{kpi.logicaCor.comparacao}</span>
                        </div>
                      )}
                      <div className="flex gap-4">
                        {kpi.logicaCor.corPositiva && (
                          <div>
                            <span className="text-muted-foreground">Cor Positiva: </span>
                            <span className="text-green-600 font-medium">{kpi.logicaCor.corPositiva}</span>
                          </div>
                        )}
                        {kpi.logicaCor.corNegativa && (
                          <div>
                            <span className="text-muted-foreground">Cor Negativa: </span>
                            <span className="text-red-600 font-medium">{kpi.logicaCor.corNegativa}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Visual (Ícones e Cores) */}
                {kpi.visual && (
                  <div className="bg-muted/30 border border-border rounded-lg p-4">
                    <h5 className="text-sm font-semibold text-foreground mb-3">Design Visual</h5>
                    <div className="space-y-2 text-sm">
                      {kpi.visual.icone && (
                        <div>
                          <span className="text-muted-foreground">Ícone: </span>
                          <span className="text-foreground font-mono">{kpi.visual.icone}</span>
                        </div>
                      )}
                      {kpi.visual.classesCor && kpi.visual.classesCor.length > 0 && (
                        <div>
                          <span className="text-muted-foreground">Classes CSS: </span>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {kpi.visual.classesCor.map((classe, idx) => (
                              <span key={idx} className="inline-flex items-center px-2 py-1 rounded-md bg-secondary/20 text-xs text-foreground font-mono">
                                {classe}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
};

export default KPITable;
