import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import DashboardOperacional from "./pages/DashboardOperacional";
import DashboardUberDaily from "./pages/DashboardUberDaily";
import UberDailyModule from "./pages/modules/UberDailyModule";
import ApoliceModule from "./pages/modules/ApoliceModule";
import FinanceiroModule from "./pages/modules/FinanceiroModule";
import SinistrosModule from "./pages/modules/SinistrosModule";
import AtuarialModule from "./pages/modules/AtuarialModule";
import CockpitModule from "./pages/modules/CockpitModule";
import ModeloDados from "./pages/ModeloDados";
import Glossario from "./pages/Glossario";
import Contato from "./pages/Contato";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard-operacional" element={<DashboardOperacional />} />
          <Route path="/dashboard-operacional/apolice" element={<ApoliceModule />} />
          <Route path="/dashboard-operacional/financeiro" element={<FinanceiroModule />} />
          <Route path="/dashboard-operacional/sinistros" element={<SinistrosModule />} />
          <Route path="/dashboard-operacional/atuarial" element={<AtuarialModule />} />
          <Route path="/dashboard-operacional/cockpit" element={<CockpitModule />} />
          <Route path="/dashboard-uber-daily" element={<DashboardUberDaily />} />
          <Route path="/dashboard-uber-daily/documentacao" element={<UberDailyModule />} />
          <Route path="/modelo-dados" element={<ModeloDados />} />
          <Route path="/glossario" element={<Glossario />} />
          <Route path="/contato" element={<Contato />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
