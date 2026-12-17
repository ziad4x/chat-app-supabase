import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, Zap } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import HeroChatPreview from "@/features/home/components/HeroChatPreview";

const HERO_HIGHLIGHTS = [
  {
    icon: Zap,
    label: "Instant Realtime",
    detail: "Live messages & typing signals",
  },
  {
    icon: ShieldCheck,
    label: "Supabase RLS",
    detail: "Row-level access built in",
  },
  {
    icon: Sparkles,
    label: "Calm Workspace",
    detail: "Editorial clarity, light or dark",
  },
] as const;

const Hero = () => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left column: headline, copy, CTAs, and highlights */}
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-2xs backdrop-blur-xs">
            <span className="size-2 rounded-full bg-success" aria-hidden="true" />
            <span>Real-time chat</span>
          </div>

          <div className="space-y-4">
            <h1
              id="hero-heading"
              className="font-heading text-4xl leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Conversations that feel{" "}
              <span className="text-primary">alive</span>, without the noise.
            </h1>
            <p className="max-w-7xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Parlo is a thoughtfully crafted messaging space for teams and
              friends—combining sub-second Supabase Realtime sync, live presence,
              and distraction-free rooms.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/sign-up"
              prefetch={false}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-11 gap-2 px-6 text-sm shadow-xs"
              )}
            >
              <span>Start chatting</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/login"
              prefetch={false}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 bg-card/80 px-6 text-sm"
              )}
            >
              Sign in
            </Link>
          </div>

          <div className="grid w-full grid-cols-1 gap-4 border-t border-border/80 pt-6 sm:grid-cols-3">
            {HERO_HIGHLIGHTS.map(({ icon: Icon, label, detail }) => (
              <div key={label} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    {label}
                  </p>
                  <p className="text-xs leading-snug text-muted-foreground">
                    {detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: interactive live chat room preview */}
        <HeroChatPreview />
      </div>
    </section>
  );
};

export default Hero;
