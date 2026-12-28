import { createFileRoute } from "@tanstack/react-router";

import { PackageCard } from "@/components/package-card";
import { packages } from "@/lib/catalog";

export const Route = createFileRoute("/pakketten")({
  head: () => ({
    meta: [
      { title: "Pakketten | LeverancierDirect" },
      {
        name: "description",
        content:
          "Bekijk alle leverancierspakketten en bundels van LeverancierDirect. Vanaf €30 en nooit meer dan €200.",
      },
      { property: "og:title", content: "Pakketten | LeverancierDirect" },
      {
        property: "og:description",
        content: "Kies uit negen overzichtelijke leverancierspakketten en bundels.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  const basePackages = packages.filter((item) => item.category !== "bundel");
  const bundles = packages.filter((item) => item.category === "bundel");

  return (
    <>
      <section className="hero-glow border-b border-border/70">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Pakkettenoverzicht
          </p>
          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="max-w-2xl font-display text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">
              Kies het pakket dat bij je past.
            </h1>
            <p className="max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
              Van één gerichte leverancier tot een complete bundel. Alle prijzen zijn eenmalig en
              maximaal €200.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <span className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
              9 pakketten
            </span>
            <span className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
              Vanaf €30
            </span>
            <span className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
              Contactnummers per e-mail
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Losse pakketten
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.04em]">
              Gericht kiezen
            </h2>
          </div>
          <span className="text-sm text-muted-foreground">6 opties</span>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {basePackages.map((item) => (
            <PackageCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="border-t border-border/70 bg-surface-subtle">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Bundels
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.04em]">
                Meer in één keer
              </h2>
            </div>
            <span className="text-sm text-muted-foreground">3 opties</span>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {bundles.map((item) => (
              <PackageCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
