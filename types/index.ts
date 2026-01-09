// Homepage types
export interface Showcase {
  id: number;
  title: string;
  category: string;
  description: string;
  likes: string;
  image: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

// Gallery types
export interface Character {
  id: number;
  name: string;
  template: string;
  createdAt: string;
  imageUrl?: string;
}

export interface Video {
  id: number;
  name: string;
  characterId: number;
  duration: string;
  createdAt: string;
  thumbnailUrl?: string;
}

// Pricing types
export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
}

// Workspace types
export interface BodyTemplate {
  id: string;
  name: string;
  category?: string;
  icon?: string;
}

export interface Adjustment {
  headSize: number;
  positionX: number;
  positionY: number;
  rotation: number;
}

export interface Accessory {
  id: string;
  name: string;
  icon?: string;
}

// Common types
export interface NavItem {
  href: string;
  label: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}
