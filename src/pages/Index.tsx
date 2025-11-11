import Header from "@/components/Header";
import ProjectCard from "@/components/ProjectCard";
import BenefitCard from "@/components/BenefitCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Shield, Zap, Target } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-hero-gradient py-20 px-4 text-center">
        <div className="container mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            Portal de Documentações
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
            Seu guia centralizado para{" "}
            <span className="text-[#F7C800] font-semibold">métricas</span>,{" "}
            <span className="text-[#F7C800] font-semibold">KPI</span> e{" "}
            <span className="text-[#F7C800] font-semibold">regras</span> dos projetos.
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-foreground mb-12">
            Projetos em Destaque
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <ProjectCard
              title="Dashboard Operacional"
              description="foco no monitoramento de produção diária, dados financeiros e acompanhamento de critical logs"
              link="/dashboard-operacional"
            />
            <ProjectCard
              title="Dashboard Uber Daily"
              description="Acompanhamento diário de operações, métricas e análises do programa Uber"
              link="/dashboard-uber-daily/documentacao"
            />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-foreground mb-12">
            Por Que Usar Esta Documentação?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <BenefitCard
              icon={Shield}
              title="Confiabilidade"
              description="Entenda a origem e a lógica de cada número. Tome decisões baseadas em dados precisos e bem documentados."
            />
            <BenefitCard
              icon={Zap}
              title="Agilidade"
              description="Encontre rapidamente as definições dos KPIs. Economize tempo e acesse informações críticas instantaneamente."
            />
            <BenefitCard
              icon={Target}
              title="Padronização"
              description="Garanta a consistência das regras de negócio em toda a empresa. Mantenha todos alinhados com as mesmas métricas."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8 px-4 border-t border-border">
        <div className="container mx-auto text-center">
          <p className="text-sm">
            © 2025 88i - Portal de Documentação Power BI. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
