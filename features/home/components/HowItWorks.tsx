interface StepItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

const STEPS: readonly StepItem[] = [
  {
    number: "01",
    title: "Create your profile",
    description:
      "Sign up with your username and email in seconds, backed by Supabase Auth.",
  },
  {
    number: "02",
    title: "Join or start a room",
    description:
      "Create focused topic channels like #design-sync or private 1-on-1 chats.",
  },
  {
    number: "03",
    title: "Stay effortlessly in sync",
    description:
      "Send messages, see live online status, and switch themes anytime.",
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-10 sm:gap-12">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
          <h2
            id="how-it-works-heading"
            className="font-heading text-3xl leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            From sign-up to <span className="text-primary">live sync</span> in
            under a minute.
          </h2>
          <p className="max-w-5xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            No complex workspace provisioning or bloated onboarding checklists.
          </p>
        </div>

        <ol className="grid w-full grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-col items-start gap-5 rounded-2xl border border-border bg-card p-6 text-start sm:p-7"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-accent text-xs font-semibold tabular-nums text-accent-foreground">
                {step.number}
              </span>
              <div className="space-y-2">
                <h3 className="font-sans text-base font-semibold leading-snug tracking-tight text-foreground sm:text-lg">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
