import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/layout/footer";
import { SectionHeader } from "@/components/shared/section-header";
import { FeatureCard } from "@/components/shared/feature-card";
import { AdvantageCard } from "@/components/shared/advantage-card";
import { FAQAccordion } from "@/components/shared/faq-accordion";
import { CTASection } from "@/components/shared/cta-section";
import { showcases, faqs } from "@/data/homepage";
import { advantages } from "@/data/advantages";
import {
  Play,
  Palette,
  Zap,
  Sparkles,
  Video,
  Shield,
  Clock,
  Star,
  ChevronRight,
  Users,
  Smile,
  LucideIcon,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 sm:py-20 md:py-24 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            <span>Now with AI Video Generation</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent leading-tight">
            Transform Your Photos Into Cartoon Characters
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Upload a photo, choose a cartoon body, and create animated videos
            with AI. The easiest way to bring your digital avatar to life.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/workspace">
              <Button size="lg" className="text-lg w-full sm:w-auto">
                Start Creating Free
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="text-lg w-full sm:w-auto"
              asChild
            >
              <a
                href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </a>
            </Button>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 mt-10 sm:mt-12 text-xs sm:text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 sm:h-5 sm:w-5" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 sm:h-5 sm:w-5" />
              <span>5 free characters/month</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 sm:h-5 sm:w-5" />
              <span>10,000+ users</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/50 py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="How It Works"
            description="Create your cartoon character in three simple steps"
          />
          <div className="grid md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
            <FeatureCard
              icon={Palette}
              title="Upload Photo"
              description="Upload a frontal photo. Our AI will automatically extract your face with precision."
              index={1}
            />
            <FeatureCard
              icon={Sparkles}
              title="Customize Character"
              description="Choose from 10+ cartoon body templates or create your own with AI generation."
              index={2}
            />
            <FeatureCard
              icon={Video}
              title="Generate Video"
              description="Describe an action and watch your character come to life with AI-generated video."
              index={3}
            />
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Why Choose FaceCartoon"
            description="What sets us apart from other cartoon character creators"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {advantages.map((advantage, index) => {
              const iconMap: Record<string, LucideIcon> = {
                Zap,
                Shield,
                Sparkles,
                Video,
                Users,
                Smile,
              };
              const Icon = iconMap[advantage.icon];
              return (
                <AdvantageCard
                  key={index}
                  icon={Icon}
                  title={advantage.title}
                  description={advantage.description}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Created by Our Community"
            description="See what thousands of creators are making with FaceCartoon"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {showcases.map((showcase) => (
              <article
                key={showcase.id}
                className="group rounded-xl border bg-card overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="aspect-video relative overflow-hidden bg-muted">
                  <Image
                    src={showcase.image}
                    alt={`${showcase.title} - ${showcase.category} showcase`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                      {showcase.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Star
                        className="h-3 w-3 fill-yellow-400 text-yellow-400"
                        aria-hidden="true"
                      />
                      <span aria-label={`${showcase.likes} likes`}>
                        {showcase.likes}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-semibold">{showcase.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {showcase.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <Link href="/gallery">
              <Button variant="outline" size="lg">
                View More in Gallery
                <ChevronRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-muted/30 py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Frequently Asked Questions"
            description="Everything you need to know about FaceCartoon"
          />

          <div className="max-w-3xl mx-auto">
            <FAQAccordion faqs={faqs} />
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <Link href="/pricing">
              <Button variant="outline">
                View Pricing & Plans
                <ChevronRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Ready to Create Your Avatar?"
        description="Join 10,000+ creators using FaceCartoon to make unique cartoon content."
        buttonText="Start Now - It's Free"
        buttonHref="/workspace"
        additionalText="Unlimited creativity • Share anywhere • Cancel anytime"
      />

      <Footer />
    </div>
  );
}
