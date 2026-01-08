# FaceCartoon

<div align="center">

**FaceCartoon** - AI-Powered Character Creator & Video Generator

Transform your photos into unique cartoon characters and bring them to life with AI-generated videos.

[![Next.js](https://img.shields.io/badge/Next.js-15.1-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

</div>

## 🌟 Overview

FaceCartoon is a modern web application that allows users to:
- Upload photos and automatically extract faces using AI
- Choose from 10+ cartoon body templates or generate custom ones with AI
- Combine faces and bodies to create unique characters
- Generate animated videos from character images

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
facecaton/
├── app/                    # Next.js 15 App Router
│   ├── page.tsx           # Homepage
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── workspace/         # Workspace page
│   ├── gallery/           # Gallery page
│   └── pricing/           # Pricing page
├── components/            # React components
│   ├── ui/               # Shadcn UI components
│   └── navbar.tsx        # Navigation bar
├── lib/                  # Utility functions
│   └── utils.ts          # Helper functions
├── public/               # Static assets
├── PRD.md               # Product Requirements Document
├── package.json         # Project dependencies
├── tsconfig.json        # TypeScript configuration
├── tailwind.config.ts   # TailwindCSS configuration
└── next.config.js       # Next.js configuration
```

## 🎨 Pages

### Homepage (`/`)
- Hero section with product introduction
- Feature showcase
- Call-to-action buttons

### Workspace (`/workspace`)
- Three-panel layout for character creation
- Left panel: Body templates & AI generation
- Center: Canvas for preview and editing
- Right panel: Adjustment controls

### Gallery (`/gallery`)
- Display created characters and videos
- Edit, delete, and download options

### Pricing (`/pricing`)
- Three pricing tiers (Free, Pro, Team)
- FAQ section

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Styling** | TailwindCSS + Shadcn UI |
| **Icons** | Lucide React |
| **Deployment** | Vercel (recommended) |

## 📦 Key Dependencies

```json
{
  "next": "^15.1.3",
  "react": "^18.3.1",
  "typescript": "^5",
  "tailwindcss": "^3.4.1",
  "lucide-react": "^0.344.0",
  "@radix-ui/react-slot": "^1.0.2"
}
```

## 🎯 Development Roadmap

### Phase 1: Core Features (Current)
- [x] Project setup and basic pages
- [ ] Photo upload functionality
- [ ] AI face extraction
- [ ] Body template system
- [ ] Character composition editor

### Phase 2: Video Generation
- [ ] Video generation integration
- [ ] Action templates
- [ ] Prompt-based video creation

### Phase 3: Advanced Features
- [ ] User authentication
- [ ] Database integration
- [ ] Payment integration
- [ ] Multi-language support

## 🤝 Contributing

This is a private project. For questions or suggestions, please contact the development team.

## 📄 License

Copyright © 2025 FaceCartoon. All rights reserved.

---

**Status:** 🚧 In Development

**Next Steps:**
1. Implement photo upload functionality
2. Integrate AI face detection API
3. Build character composition editor
4. Add video generation capabilities
