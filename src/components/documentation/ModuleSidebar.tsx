import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { 
  FileText, 
  TrendingUp, 
  AlertCircle, 
  Database, 
  Layout,
  ExternalLink
} from "lucide-react";

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { title: "Resumo", href: "#resumo", icon: FileText },
  { title: "KPIs Dinâmicos", href: "#kpis-dinamicos", icon: TrendingUp },
  { title: "KPIs Estáticos", href: "#kpis-estaticos", icon: AlertCircle },
  { title: "Medidas Base", href: "#medidas-base", icon: Database },
  { title: "Componentes Visuais", href: "#componentes-visuais", icon: Layout },
];

const ModuleSidebar = () => {
  const location = useLocation();
  const currentHash = location.hash || "#resumo";

  return (
    <aside className="sticky top-20 h-[calc(100vh-5rem)] w-64 border-r border-border bg-muted/30 p-6">
      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentHash === item.href;
          
          return (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all",
                isActive
                  ? "bg-primary text-white shadow-sm"
                  : "text-foreground hover:bg-primary hover:text-white"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.title}
            </a>
          );
        })}
        
        <div className="pt-4 mt-4 border-t border-border">
          <Link
            to="/modelo-dados"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-primary hover:text-white transition-all"
          >
            <ExternalLink className="h-4 w-4" />
            Modelo de Dados
          </Link>
        </div>
      </nav>
    </aside>
  );
};

export default ModuleSidebar;
