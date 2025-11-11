import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3 } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  link: string;
}

const ProjectCard = ({ title, description, link }: ProjectCardProps) => {
  return (
    <Card className="group overflow-hidden border-border bg-card shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 flex flex-col h-full">
      <CardHeader className="flex-grow">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
          <BarChart3 className="h-6 w-6 text-secondary-foreground" />
        </div>
        <CardTitle className="text-2xl font-bold text-foreground">{title}</CardTitle>
        <CardDescription className="text-muted-foreground min-h-[3rem]">{description}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto">
        <Link to={link}>
          <Button className="w-full bg-primary text-accent hover:bg-primary/90 font-semibold group-hover:translate-x-1 transition-transform">
            Ver Documentação
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
