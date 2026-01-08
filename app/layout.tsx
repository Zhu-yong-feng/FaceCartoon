import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FaceCartoon - AI-Powered Character Creator & Video Generator",
  description: "Transform your photos into unique cartoon characters and bring them to life with AI-generated videos. Create, customize, and animate your digital avatar in seconds.",
  keywords: ["cartoon avatar", "AI character creator", "video generation", "avatar maker", "cartoon yourself"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
