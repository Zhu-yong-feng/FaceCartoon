import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface AdvantageCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}

export function AdvantageCard({
  icon: Icon,
  title,
  description,
  className,
}: AdvantageCardProps) {
  return (
    <div
      className={cn(
        "relative p-6 rounded-xl bg-card border group hover:border-primary/50 transition-colors",
        className
      )}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
