import { ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface CTASectionProps {
  title: string;
  description: string;
  buttonText?: string;
  buttonHref?: string;
  additionalText?: string;
  children?: ReactNode;
}

export function CTASection({
  title,
  description,
  buttonText,
  buttonHref = "/workspace",
  additionalText,
  children,
}: CTASectionProps) {
  return (
    <section className="container mx-auto px-4 py-20 text-center">
      <div className="max-w-3xl mx-auto space-y-6 bg-gradient-to-br from-primary/10 to-purple-600/10 rounded-2xl p-12 border border-primary/20">
        <h2 className="text-4xl font-bold">{title}</h2>
        <p className="text-xl text-muted-foreground">{description}</p>
        {buttonText && (
          <div className="flex justify-center gap-4">
            <Button size="lg" className="text-lg" asChild>
              <a href={buttonHref}>{buttonText}</a>
            </Button>
          </div>
        )}
        {additionalText && (
          <p className="text-sm text-muted-foreground">{additionalText}</p>
        )}
        {children}
      </div>
    </section>
  );
}
