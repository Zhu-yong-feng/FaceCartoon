"use client";

import Link from "next/link";
import {
  Twitter,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  Music,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";

const socialLinksData = [
  {
    name: "Twitter",
    url: "https://twitter.com/FaceCartoon",
    icon: Twitter,
    ariaLabel: "Follow us on Twitter",
  },
  {
    name: "Facebook",
    url: "https://facebook.com/FaceCartoon",
    icon: Facebook,
    ariaLabel: "Like us on Facebook",
  },
  {
    name: "Instagram",
    url: "https://instagram.com/FaceCartoon",
    icon: Instagram,
    ariaLabel: "Follow us on Instagram",
  },
  {
    name: "YouTube",
    url: "https://youtube.com/@FaceCartoon",
    icon: Youtube,
    ariaLabel: "Subscribe to our YouTube channel",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/company/FaceCartoon",
    icon: Linkedin,
    ariaLabel: "Connect with us on LinkedIn",
  },
  {
    name: "TikTok",
    url: "https://tiktok.com/@FaceCartoon",
    icon: Music,
    ariaLabel: "Follow us on TikTok",
  },
];

export function Footer() {
  const handleComingSoon = (linkName: string) => {
    console.log("Footer link clicked:", linkName);
    alert(`${linkName} page coming soon!`);
  };

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Logo iconSize={28} textClassName="text-xl" />
            </div>
            <p className="text-sm text-muted-foreground">
              Transform your photos into cartoon characters with AI.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/workspace"
                  className="hover:text-primary transition-colors"
                >
                  Workspace
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-primary transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="hover:text-primary transition-colors"
                >
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleComingSoon("Documentation");
                  }}
                  className="hover:text-primary transition-colors"
                >
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleComingSoon("Tutorials");
                  }}
                  className="hover:text-primary transition-colors"
                >
                  Tutorials
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleComingSoon("Blog");
                  }}
                  className="hover:text-primary transition-colors"
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleComingSoon("About");
                  }}
                  className="hover:text-primary transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleComingSoon("Privacy Policy");
                  }}
                  className="hover:text-primary transition-colors"
                >
                  Privacy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleComingSoon("Terms of Service");
                  }}
                  className="hover:text-primary transition-colors"
                >
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media Icons */}
        <div className="border-t pt-8">
          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center justify-center gap-4">
              {socialLinksData.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-background border border-muted-foreground/20 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:bg-primary/10 transition-all hover:scale-110"
                    aria-label={social.ariaLabel}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
            <p className="text-center text-sm text-muted-foreground">
              &copy; 2025 FaceCartoon. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
