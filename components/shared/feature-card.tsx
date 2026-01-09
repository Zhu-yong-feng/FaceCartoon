import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index?: number;
  className?: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  index,
  className,
}: FeatureCardProps) {
  return (
    <div className={cn("text-center space-y-4", className)}>
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
        <Icon className="h-8 w-8 text-primary" />
      </div>
      {index !== undefined && (
        <div className="text-4xl font-bold text-primary/20">
          {String(index).padStart(2, "0")}
        </div>
      )}
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
