import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MessageSquare, HelpCircle } from "lucide-react";

const Contato = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Suporte e Contato</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Precisa de ajuda ou tem dúvidas sobre a documentação? Nossa equipe está pronta para auxiliar você.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          <Card className="border-border bg-card shadow-card hover:shadow-card-hover transition-shadow">
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                <Mail className="h-6 w-6 text-primary-foreground" />
              </div>
              <CardTitle className="text-xl">Kennedy Mota</CardTitle>
              <CardDescription>Analista de Dados</CardDescription>
            </CardHeader>
            <CardContent>
              <a
                href="mailto:kennedy.mota@88i.com"
                className="text-primary hover:text-primary/80 font-medium flex items-center gap-2 transition-colors"
              >
                <Mail className="h-4 w-4" />
                kennedy.mota@88i.com
              </a>
            </CardContent>
          </Card>

          <Card className="border-border bg-card shadow-card hover:shadow-card-hover transition-shadow">
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                <Mail className="h-6 w-6 text-secondary-foreground" />
              </div>
              <CardTitle className="text-xl">Paulo Tozzo</CardTitle>
              <CardDescription>Especialista em BI</CardDescription>
            </CardHeader>
            <CardContent>
              <a
                href="mailto:paulo.tozzo@88i.io"
                className="text-primary hover:text-primary/80 font-medium flex items-center gap-2 transition-colors"
              >
                <Mail className="h-4 w-4" />
                paulo.tozzo@88i.io
              </a>
            </CardContent>
          </Card>

          <Card className="border-border bg-card shadow-card hover:shadow-card-hover transition-shadow">
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
                <Mail className="h-6 w-6 text-accent-foreground" />
              </div>
              <CardTitle className="text-xl">William Kelvin</CardTitle>
              <CardDescription>Engenheiro de Dados</CardDescription>
            </CardHeader>
            <CardContent>
              <a
                href="mailto:william.kelvin@88i.io"
                className="text-primary hover:text-primary/80 font-medium flex items-center gap-2 transition-colors"
              >
                <Mail className="h-4 w-4" />
                william.kelvin@88i.io
              </a>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Card className="border-border bg-muted/30">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <MessageSquare className="h-6 w-6 text-primary" />
                <CardTitle className="text-xl">Como podemos ajudar?</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                • Dúvidas sobre KPIs e métricas
              </p>
              <p className="text-sm text-muted-foreground">
                • Interpretação de dados do dashboard
              </p>
              <p className="text-sm text-muted-foreground">
                • Solicitações de novas funcionalidades
              </p>
              <p className="text-sm text-muted-foreground">
                • Reportar erros ou inconsistências
              </p>
            </CardContent>
          </Card>

          <Card className="border-border bg-muted/30">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <HelpCircle className="h-6 w-6 text-secondary" />
                <CardTitle className="text-xl">Horário de Atendimento</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm">
                <span className="font-semibold">Segunda a Sexta:</span> 9h às 18h
              </p>
              <p className="text-sm text-muted-foreground">
                Respondemos normalmente em até 24 horas úteis.
              </p>
              <p className="text-sm text-muted-foreground">
                Para questões urgentes, mencione "URGENTE" no assunto do e-mail.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center bg-hero-gradient p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-primary-foreground mb-3">
            Feedback é sempre bem-vindo!
          </h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto">
            Sua opinião nos ajuda a melhorar continuamente nossa documentação e ferramentas.
            Não hesite em compartilhar sugestões, críticas ou elogios.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Contato;
