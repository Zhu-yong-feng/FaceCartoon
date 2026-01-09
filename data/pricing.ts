import { PricingPlan } from "@/types";

export const pricingPlans: PricingPlan[] = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for trying out FaceCartoon",
    features: [
      "5 characters per month",
      "3 videos per month",
      "5 body templates",
      "720p video quality",
      "Standard support",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$9.99",
    period: "per month",
    description: "For content creators and enthusiasts",
    features: [
      "100 characters per month",
      "30 videos per month",
      "All 10+ body templates",
      "1080p Full HD video",
      "AI body generation",
      "Priority processing",
      "Premium support",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$29.99",
    period: "per month",
    description: "For teams and small businesses",
    features: [
      "500 characters per month",
      "100 videos per month",
      "Everything in Pro",
      "Team collaboration",
      "Custom branding",
      "No watermark",
      "API access",
      "Dedicated support",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export const pricingFAQs = [
  {
    q: "Can I use FaceCartoon for commercial purposes?",
    a: "Yes! Pro and Team plans include commercial usage rights for your generated characters and videos.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Absolutely! You can cancel your subscription at any time. Your access will continue until the end of your billing period.",
  },
  {
    q: "Do you offer refunds?",
    a: "Yes, we offer a 14-day money-back guarantee for all paid plans if you're not satisfied.",
  },
];
