import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const DashboardUberDaily = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4 text-primary">Dashboard Uber Daily</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Acompanhamento diário de operações, métricas e análises do programa Uber.
          </p>
          
          <div className="bg-muted/30 rounded-lg p-12 mb-8">
            <p className="text-foreground mb-6">
              Acesse a documentação técnica completa do Dashboard Uber Daily, incluindo modelo de dados,
              KPIs dinâmicos, medidas DAX e regras de negócio.
            </p>
            <Button 
              onClick={() => navigate('/dashboard-uber-daily/documentacao')}
              className="bg-primary text-accent hover:bg-primary/90 font-semibold"
              size="lg"
            >
              Acessar Documentação Completa
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-2 text-foreground">Modelo de Dados</h3>
              <p className="text-sm text-muted-foreground">
                Estrutura completa das tabelas policy_dita_summary e Dim-Calendario com relacionamentos.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-2 text-foreground">KPIs Dinâmicos</h3>
              <p className="text-sm text-muted-foreground">
                Prêmio Bruto e Apólices Emitidas com comparativos inteligentes baseados em filtros.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-2 text-foreground">Medidas DAX</h3>
              <p className="text-sm text-muted-foreground">
                Todas as medidas base documentadas com código DAX completo e explicações.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardUberDaily;
