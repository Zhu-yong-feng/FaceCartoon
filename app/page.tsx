import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import { Play, Palette, Zap, Sparkles, Video, Shield, Clock, Star, ChevronRight } from "lucide-react";

export default function HomePage() {
  // 模拟案例数据
  const showcases = [
    {
      id: 1,
      title: "Super Hero Dad",
      category: "Social Media",
      description: "Created a superhero version of his dad for Father's Day",
      likes: "2.4K",
      image: "🦸",
    },
    {
      id: 2,
      title: "Anime Avatar",
      category: "Gaming",
      description: "Personal anime-style avatar for Twitch streaming",
      likes: "5.1K",
      image: "🎮",
    },
    {
      id: 3,
      title: "Dance Challenge",
      category: "Entertainment",
      description: "Viral TikTok dance video with custom character",
      likes: "12.8K",
      image: "💃",
    },
    {
      id: 4,
      title: "Brand Mascot",
      category: "Business",
      description: "Animated mascot for small business promotion",
      likes: "890",
      image: "🏪",
    },
    {
      id: 5,
      title: "Wedding Invite",
      category: "Personal",
      description: "Cute cartoon couple for wedding invitations",
      likes: "3.2K",
      image: "💒",
    },
    {
      id: 6,
      title: "Music Video",
      category: "Creative",
      description: "Animated music video with custom characters",
      likes: "7.6K",
      image: "🎵",
    },
  ];

  // FAQ数据
  const faqs = [
    {
      question: "What photo types work best?",
      answer: "For best results, use a clear, well-lit frontal photo with the face clearly visible. Avoid sunglasses, heavy shadows, or extreme angles. Passport-style photos work great!",
    },
    {
      question: "Can I use this commercially?",
      answer: "Yes! Pro and Team plans include commercial usage rights. You can use your characters and videos for social media, marketing, business presentations, and more.",
    },
    {
      question: "How long does video generation take?",
      answer: "Most videos are generated within 30-60 seconds. Longer videos or complex prompts may take up to 2 minutes. Pro users get priority processing for faster results.",
    },
    {
      question: "What video formats are supported?",
      answer: "We export videos in MP4 format (H.264 codec) which works everywhere - YouTube, TikTok, Instagram, etc. You can also export as GIF for sharing on messaging apps.",
    },
    {
      question: "Can I customize the cartoon bodies?",
      answer: "Absolutely! You can choose from our 10+ templates, adjust colors, add accessories, or use AI to generate completely custom bodies from text descriptions.",
    },
    {
      question: "Is my photo data secure?",
      answer: "Yes, we take privacy seriously. Your photos are processed securely, deleted after processing, and never sold to third parties. See our Privacy Policy for details.",
    },
  ];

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
            Upload a photo, choose a cartoon body, and create animated videos with AI.
            The easiest way to bring your digital avatar to life.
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
          <h2 className="text-3xl font-bold text-center mb-4">
            How It Works
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Create your cartoon character in three simple steps
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Feature 1 */}
            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Palette className="h-8 w-8 text-primary" />
              </div>
              <div className="text-4xl font-bold text-primary/20">01</div>
              <h3 className="text-xl font-semibold">Upload Photo</h3>
              <p className="text-muted-foreground">
                Upload a frontal photo. Our AI will automatically extract your face with precision.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <div className="text-4xl font-bold text-primary/20">02</div>
              <h3 className="text-xl font-semibold">Customize Character</h3>
              <p className="text-muted-foreground">
                Choose from 10+ cartoon body templates or create your own with AI generation.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Video className="h-8 w-8 text-primary" />
              </div>
              <div className="text-4xl font-bold text-primary/20">03</div>
              <h3 className="text-xl font-semibold">Generate Video</h3>
              <p className="text-muted-foreground">
                Describe an action and watch your character come to life with AI-generated video.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Created by Our Community</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              See what thousands of creators are making with FaceCartoon
            </p>
          </div>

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
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about FaceCartoon
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-card border space-y-3"
              >
                <h3 className="font-semibold text-lg">{faq.question}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              Still have questions?
            </p>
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
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto space-y-6 bg-gradient-to-br from-primary/10 to-purple-600/10 rounded-2xl p-12 border border-primary/20">
          <h2 className="text-4xl font-bold">Ready to Create Your Avatar?</h2>
          <p className="text-xl text-muted-foreground">
            Join thousands of creators using FaceCartoon to make unique cartoon content.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/workspace">
              <Button size="lg" className="text-lg">
                <Zap className="mr-2 h-5 w-5" />
                Start Now - It's Free
              </Button>
            </Link>
          </div>
          <p className="text-sm text-muted-foreground">
            No credit card required • 5 free characters per month • Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold">FaceCartoon</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Transform your photos into cartoon characters with AI.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/workspace" className="hover:text-primary transition-colors">Workspace</Link></li>
                <li><Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
                <li><Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Tutorials</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t pt-8 text-center text-sm text-muted-foreground">
            <p>© 2025 FaceCartoon. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
