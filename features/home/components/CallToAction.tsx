import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CallToAction = () => {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
    >
      <div className="relative mx-auto w-full max-w-7xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-7 inset-x-7 md:inset-x-2 rounded-4xl bg-primary/10 blur-3xl dark:bg-primary/15 animate-pulse duration-1000  transition-all "
        />
        <div className="relative flex flex-col items-center gap-6 rounded-2xl border border-border bg-card px-6 py-14 text-center shadow-lg sm:px-10 sm:py-16 lg:py-20">
          <div className="flex max-w-5xl flex-col items-center gap-3">
            <h2
              id="cta-heading"
              className="font-heading text-3xl leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              Ready for a <span className="text-primary">quieter</span> way to
              talk?
            </h2>
            <p className="max-w-5xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Create your Parlo account and start your first real-time room in
              seconds.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="/sign-up"
              prefetch={false}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-11 px-6 text-sm shadow-xs"
              )}
            >
              Create free account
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
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
