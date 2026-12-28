import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Check, CreditCard, Mail, Package } from "lucide-react";

import { PackageCard } from "@/components/package-card";
import { Button } from "@/components/ui/button";
import { packages } from "@/lib/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LeverancierDirect | De juiste leverancier, zonder eindeloos zoeken" },
      {
        name: "description",
        content:
          "Kies een leverancierspakket, rond je betaling af en ontvang de leveranciersnummers na bevestiging per e-mail.",
      },
      { property: "og:title", content: "LeverancierDirect | Leverancierspakketten" },
      {
        property: "og:description",
        content: "Overzichtelijke leverancierspakketten vanaf €30, met contactnummers per e-mail.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const steps = [
  {
    number: "01",
    icon: Package,
    title: "Kies je pakket",
    description:
      "Kies de categorie of bundel die past bij wat je zoekt. Alle prijzen zijn duidelijk en eenmalig.",
  },
  {
    number: "02",
    icon: CreditCard,
    title: "Rond je betaling af",
    description:
      "Ga naar de checkout en kies een van de vier beschikbare betaalopties zodra deze gekoppeld zijn.",
  },
  {
    number: "03",
    icon: Mail,
    title: "Ontvang je leveranciersnummer",
    description:
      "Na een echte betalingsbevestiging gaan de contactnummers van je leverancier(s) naar je e-mailadres.",
  },
];

function HomePage() {
  const featuredIds = ["kleren-schoenen", "keuze-2", "mega-bundel"];
  const featuredPackages = packages.filter((item) => featuredIds.includes(item.id));

  return (
    <>
      <section className="hero-glow overflow-hidden border-b border-border/70">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" />
              Leverancierspakketten · vanaf €30
            </div>
            <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.03] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-7xl">
              De juiste leverancier.
              <span className="block text-primary">Zonder eindeloos zoeken.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Kies een pakket dat bij je past en ontvang de contactnummers van je leverancier(s)
              overzichtelijk per e-mail.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-full px-6">
                <Link to="/pakketten">
                  Bekijk alle pakketten
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-6">
                <a href="#hoe-het-werkt">
                  Zo werkt het
                  <ArrowDown />
                </a>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Check className="size-4 text-primary" /> 9 pakketten
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-primary" /> Maximaal €200
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-primary" /> Levering per e-mail
              </span>
            </div>
          </div>

          <div className="relative">
            <div
              className="absolute -inset-6 rounded-[2.5rem] bg-primary/5 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative rounded-3xl border border-border bg-card p-5 shadow-2xl shadow-primary/5 sm:p-7">
              <div className="flex items-center justify-between border-b border-border pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Jouw levering
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold tracking-[-0.03em]">
                    Alles op één plek
                  </p>
                </div>
                <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Mail className="size-5" />
                </span>
              </div>

              <div className="mt-6 rounded-2xl border border-border/70 bg-surface-subtle p-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    Combipakket
                  </span>
                  <span className="font-display text-2xl font-semibold tracking-[-0.04em]">
                    €70
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.04em]">
                  Kleren + schoenen
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Twee contactnummers in één pakket.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-2 rounded-xl bg-card px-3 py-3 text-sm">
                    <Check className="size-4 text-primary" /> Kleren
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-card px-3 py-3 text-sm">
                    <Check className="size-4 text-primary" /> Schoenen
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-primary">
                    1
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">Pakket gekozen</p>
                    <p className="text-xs text-muted-foreground">Kleren + schoenen</p>
                  </div>
                  <Check className="size-4 text-primary" />
                </div>
                <div className="ml-4 h-4 border-l border-border" />
                <div className="flex items-center gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-primary">
                    2
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">Betaling bevestigd</p>
                    <p className="text-xs text-muted-foreground">
                      Daarna wordt je e-mail voorbereid
                    </p>
                  </div>
                  <CreditCard className="size-4 text-muted-foreground" />
                </div>
                <div className="ml-4 h-4 border-l border-border" />
                <div className="flex items-center gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    3
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">Contactnummers per e-mail</p>
                    <p className="text-xs text-muted-foreground">Naar het opgegeven e-mailadres</p>
                  </div>
                  <Mail className="size-4 text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="hoe-het-werkt" className="scroll-mt-24 border-b border-border/70">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Zo werkt het
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">
              Van pakket naar leveranciersnummer in drie stappen.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-border bg-card p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <step.icon className="size-5" />
                  </span>
                  <span className="font-display text-sm font-semibold text-muted-foreground">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-7 font-display text-xl font-semibold tracking-[-0.035em]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border/70 bg-surface-subtle">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Uitgelicht
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">
                Kijk wat bij je past.
              </h2>
            </div>
            <Link
              to="/pakketten"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              Alle 9 pakketten <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {featuredPackages.map((item) => (
              <PackageCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-7 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-70">
              Jouw volgende stap
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.045em]">
              Klaar om je leverancier te vinden?
            </h2>
          </div>
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-background px-6 text-foreground hover:bg-background/90"
          >
            <Link to="/pakketten">
              Bekijk pakketten
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
