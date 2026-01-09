"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/layout/footer";
import { AlertCircle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-20 flex items-center justify-center">
        <div className="text-center max-w-lg space-y-6">
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertCircle className="h-10 w-10 text-destructive" />
            </div>
          </div>
          <h1 className="text-4xl font-bold">Something went wrong!</h1>
          <p className="text-muted-foreground text-lg">
            We apologize for the inconvenience. An unexpected error has occurred.
          </p>
          <div className="flex justify-center gap-4">
            <Button onClick={reset} size="lg">
              Try again
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/">Go home</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
