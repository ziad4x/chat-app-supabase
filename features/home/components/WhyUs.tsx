import {
  MonitorSmartphone,
  PenLine,
  RefreshCw,
  Shield,
  type LucideIcon,
} from "lucide-react";

interface Pillar {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly description: string;
}

const PILLARS: readonly Pillar[] = [
  {
    icon: RefreshCw,
    title: "Supabase Realtime Sync",
    description:
      "Instant message broadcasts and live presence state across every open session.",
  },
  {
    icon: Shield,
    title: "Postgres + RLS Foundation",
    description:
      "Clean relational profiles and database-enforced channel security out of the box.",
  },
  {
    icon: PenLine,
    title: "Zero-Clutter Interface",
    description:
      "Clear message hierarchy crafted with DM Serif Display and Manrope.",
  },
  {
    icon: MonitorSmartphone,
    title: "Responsive Everywhere",
    description:
      "Seamless desktop workspace and slide-over mobile drawer for conversations on the move.",
  },
];

const WhyUs = () => {
  return (
    <section
      id="about"
      aria-labelledby="why-us-heading"
      className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col items-start gap-5 lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-2xs backdrop-blur-xs">
            <span
              className="size-2 rounded-full bg-primary"
              aria-hidden="true"
            />
            <span>Why Parlo</span>
          </div>

          <h2
            id="why-us-heading"
            className="font-heading text-3xl leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Software that <span className="text-primary">respects</span> your
            attention.
          </h2>

          <div className="space-y-4">
            <p className="max-w-5xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Most chat apps compete for your focus with relentless unread
              badges, nested sidebars, and noisy visual chrome. Conversations
              turn into an endless stream of interruptions.
            </p>
            <p className="max-w-5xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Parlo takes the opposite approach: a warm paper-inspired canvas,
              clear editorial typography, and a focused workspace where every
              message has room to breathe.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card px-6 py-2 sm:px-8 sm:py-3 lg:col-span-7">
          <ul className="divide-y divide-border/80">
            {PILLARS.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-4 py-5 sm:py-6">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground"
                >
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0 space-y-1">
                  <h3 className="font-sans text-base font-semibold leading-snug tracking-tight text-foreground">
                    {title}
                  </h3>
                  <p className="max-w-5xl text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;