import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { 
  FileText, 
  TrendingUp, 
  Database, 
  Filter,
  Layout
} from "lucide-react";

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { title: "Resumo", href: "#resumo", icon: FileText },
  { title: "Modelo de Dados", href: "#modelo-dados", icon: Layout },
  { title: "KPIs e Medidas", href: "#kpis-medidas", icon: TrendingUp },
  { title: "Medidas Base", href: "#medidas-base", icon: Database },
  { title: "Regras de Negócio", href: "#regras-negocio", icon: Filter },
];

const UberDailySidebar = () => {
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
                  ? "bg-secondary text-secondary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.title}
            </a>
          );
        })}
      </nav>
    </aside>
  );
};

export default UberDailySidebar;
