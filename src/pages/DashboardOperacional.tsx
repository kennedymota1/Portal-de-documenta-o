import Header from "@/components/Header";
import ModuleCard from "@/components/ModuleCard";
import { FileText, DollarSign, AlertTriangle, TrendingUp, Gauge } from "lucide-react";

const modules = [
  {
    title: "Dashboard Apólice",
    description: "Análise detalhada de apólices, prêmios e portfolio",
    href: "/dashboard-operacional/apolice",
    icon: FileText,
  },
  {
    title: "Dashboard Financeiro",
    description: "Monitoramento financeiro, receitas e despesas operacionais",
    href: "/dashboard-operacional/financeiro",
    icon: DollarSign,
  },
  {
    title: "Dashboard Sinistros",
    description: "Gestão e análise de sinistros, frequência e severidade",
    href: "/dashboard-operacional/sinistros",
    icon: AlertTriangle,
  },
  {
    title: "Dashboard Atuarial",
    description: "Análises atuariais, provisões e índices técnicos",
    href: "/dashboard-operacional/atuarial",
    icon: TrendingUp,
  },
  {
    title: "Dashboard Cockpit",
    description: "Visão executiva consolidada de todos os indicadores",
    href: "/dashboard-operacional/cockpit",
    icon: Gauge,
  },
];

const DashboardOperacional = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-primary">Dashboard Operacional</h1>
          <p className="text-lg text-muted-foreground mb-4">
            Visão Geral do Projeto
          </p>
          <p className="text-muted-foreground mb-12">
            Selecione um módulo abaixo para acessar a documentação técnica completa
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {modules.map((module) => (
              <ModuleCard
                key={module.href}
                title={module.title}
                description={module.description}
                href={module.href}
                icon={module.icon}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardOperacional;
