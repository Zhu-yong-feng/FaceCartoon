import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/layout/footer";
import { SectionHeader } from "@/components/shared/section-header";
import { FeatureCard } from "@/components/shared/feature-card";
import { CTASection } from "@/components/shared/cta-section";
import { showcases, faqs } from "@/data/homepage";
import { Play, Palette, Zap, Sparkles, Video, Shield, Clock, Star, ChevronRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            <span>Now with AI Video Generation</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Transform Your Photos Into Cartoon Characters
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Upload a photo, choose a cartoon body, and create animated videos
            with AI. The easiest way to bring your digital avatar to life.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/workspace">
              <Button size="lg" className="text-lg">
                Start Creating Free
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg">
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>
          <div className="flex justify-center items-center gap-8 mt-12 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span>5 free characters/month</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              <span>10,000+ users</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/50 py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="How It Works"
            description="Create your cartoon character in three simple steps"
          />
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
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

      {/* Showcase Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Created by Our Community"
            description="See what thousands of creators are making with FaceCartoon"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {showcases.map((showcase) => (
              <div
                key={showcase.id}
                className="group rounded-xl border bg-card overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-purple-600/20 flex items-center justify-center text-6xl">
                  {showcase.image}
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                      {showcase.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span>{showcase.likes}</span>
                    </div>
                  </div>
                  <h3 className="font-semibold">{showcase.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {showcase.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/gallery">
              <Button variant="outline" size="lg">
                View More in Gallery
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Frequently Asked Questions"
            description="Everything you need to know about FaceCartoon"
          />

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {faqs.map((faq, index) => (
              <article
                key={index}
                className="p-6 rounded-xl bg-card border space-y-3"
              >
                <h3 className="font-semibold text-lg">{faq.question}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <Link href="/pricing">
              <Button variant="outline">
                Contact Support
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Ready to Create Your Avatar?"
        description="Join thousands of creators using FaceCartoon to make unique cartoon content."
        buttonText="Start Now - It's Free"
        buttonHref="/workspace"
        additionalText="No credit card required • 5 free characters per month • Cancel anytime"
      />

      <Footer />
    </div>
  );
}
