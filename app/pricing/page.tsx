"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/layout/footer";
import { SectionHeader } from "@/components/shared/section-header";
import { CTASection } from "@/components/shared/cta-section";
import { pricingPlans, pricingFAQs } from "@/data/pricing";
import { Check } from "lucide-react";

export default function PricingPage() {
  const handleGetStarted = (planName: string) => {
    // TODO: Implement pricing plan selection
    console.log("Get started clicked for plan:", planName);
    alert(`You selected ${planName} plan! Redirecting to signup...`);
  };

  const handleContactSales = () => {
    // TODO: Implement contact sales functionality
    console.log("Contact sales clicked");
    alert("Contact sales functionality coming soon!");
  };

  const handleContactSupport = () => {
    // TODO: Implement contact support functionality
    console.log("Contact support clicked");
    alert("Contact support functionality coming soon!");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Hero */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Simple, Transparent Pricing
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Start free, upgrade when you need more. No hidden fees, cancel
          anytime.
        </p>
      </section>

      {/* Pricing Cards */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-2xl border-2 p-8 flex flex-col ${
                plan.highlighted
                  ? "border-primary shadow-xl scale-105"
                  : "border-border"
              }`}
            >
              {plan.highlighted && (
                <div className="text-center mb-4">
                  <span className="inline-block px-4 py-1 bg-primary text-primary-foreground rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">{plan.name}</h2>
                <p className="text-muted-foreground text-sm mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-muted-foreground">/{plan.period}</span>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {plan.cta === "Contact Sales" ? (
                <Button
                  className="w-full"
                  variant={plan.highlighted ? "default" : "outline"}
                  size="lg"
                  onClick={handleContactSales}
                >
                  {plan.cta}
                </Button>
              ) : (
                <Button
                  className="w-full"
                  variant={plan.highlighted ? "default" : "outline"}
                  size="lg"
                  onClick={() => handleGetStarted(plan.name)}
                >
                  {plan.cta}
                </Button>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-muted/50 py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Frequently Asked Questions"
            description="Everything you need to know about pricing"
          />
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {pricingFAQs.map((faq, i) => (
              <article key={i} className="space-y-2">
                <h3 className="font-semibold text-lg">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Create Amazing Content?"
        description="Join thousands of creators using FaceCartoon"
        buttonText="Get Started for Free"
        buttonHref="/workspace"
      />

      <Footer />
    </div>
  );
}
