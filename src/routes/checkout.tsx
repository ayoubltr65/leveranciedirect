import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Mail, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatPrice, getPackageById } from "@/lib/catalog";
import { deliveryEmailSchema } from "@/lib/checkout";
import { paymentProviders } from "@/lib/payment-providers";

const checkoutSearchSchema = z.object({
  pakket: z.string().optional(),
});

export const Route = createFileRoute("/checkout")({
  validateSearch: checkoutSearchSchema,
  head: () => ({
    meta: [
      { title: "Checkout | LeverancierDirect" },
      {
        name: "description",
        content: "Vul je e-mailadres in en bekijk de vier betaalopties voor je leverancierspakket.",
      },
      { property: "og:title", content: "Checkout | LeverancierDirect" },
      {
        property: "og:description",
        content: "Eén overzichtelijke checkout voor je gekozen leverancierspakket.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const search = Route.useSearch();
  const selectedPackage = getPackageById(search.pakket);
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const emailResult = deliveryEmailSchema.safeParse(email);
  const showEmailError = touched && !emailResult.success;
  const emailError = !emailResult.success ? emailResult.error.issues[0]?.message : undefined;

  return (
    <section className="hero-glow">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-16">
        <Link
          to="/pakketten"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Terug naar pakketten
        </Link>

        <div className="mt-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Checkout</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
            Rond je bestelling af.
          </h1>
          <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
            Vul het e-mailadres in waarop je de leveranciersnummers wilt ontvangen.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div className="space-y-6">
            <section
              className="rounded-2xl border border-border bg-card p-6 sm:p-7"
              aria-labelledby="gegevens-titel"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Mail className="size-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Stap 1
                  </p>
                  <h2
                    id="gegevens-titel"
                    className="mt-1 font-display text-xl font-semibold tracking-[-0.035em]"
                  >
                    Je e-mailadres
                  </h2>
                </div>
              </div>
              <div className="mt-6">
                <label htmlFor="checkout-email" className="text-sm font-medium text-foreground">
                  E-mailadres voor levering
                </label>
                <Input
                  id="checkout-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="jij@voorbeeld.nl"
                  value={email}
                  maxLength={255}
                  aria-invalid={showEmailError}
                  aria-describedby={showEmailError ? "checkout-email-error" : "checkout-email-help"}
                  onChange={(event) => setEmail(event.target.value)}
                  onBlur={() => setTouched(true)}
                  className="mt-2 h-12 rounded-xl bg-surface-subtle px-4"
                />
                {showEmailError ? (
                  <p
                    id="checkout-email-error"
                    className="mt-2 text-sm text-destructive"
                    role="alert"
                  >
                    {emailError}
                  </p>
                ) : (
                  <p
                    id="checkout-email-help"
                    className="mt-2 text-xs leading-5 text-muted-foreground"
                  >
                    Dit adres wordt gebruikt voor de levering van je pakket. Er wordt nu nog geen
                    e-mail verzonden.
                  </p>
                )}
              </div>
            </section>

            <section
              className="rounded-2xl border border-border bg-card p-6 sm:p-7"
              aria-labelledby="betaling-titel"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Stap 2
                  </p>
                  <h2
                    id="betaling-titel"
                    className="mt-1 font-display text-xl font-semibold tracking-[-0.035em]"
                  >
                    Kies je betaalmethode
                  </h2>
                </div>
                <span className="rounded-full border border-border bg-surface-subtle px-3 py-1 text-[11px] font-medium text-muted-foreground">
                  4 opties
                </span>
              </div>

              <div
                className="mt-6 grid gap-4 sm:grid-cols-2"
                role="group"
                aria-label="Beschikbare betaalmethoden"
              >
                {paymentProviders.map((provider) => (
                  <div
                    key={provider.id}
                    data-testid={`payment-provider-${provider.id}`}
                    className="rounded-2xl border border-border bg-surface-subtle p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-semibold tracking-[-0.025em]">
                        {provider.name}
                      </h3>
                      <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                        Placeholder
                      </span>
                    </div>
                    <p className="mt-2 min-h-10 text-xs leading-5 text-muted-foreground">
                      Nog niet gekoppeld. De echte API-sleutel en betalingsbevestiging moeten worden
                      toegevoegd.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      disabled
                      title={`${provider.name} is nog niet gekoppeld`}
                      className="mt-5 h-11 w-full rounded-xl disabled:opacity-100"
                    >
                      Betaal met {provider.name}
                    </Button>
                  </div>
                ))}
              </div>

              <div
                className="mt-6 flex gap-3 rounded-xl border border-border bg-surface-subtle p-4"
                role="note"
              >
                <ShieldAlert className="mt-0.5 size-5 shrink-0 text-primary" />
                <p className="text-xs leading-5 text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    Betaalkoppelingen zijn nog niet actief.
                  </span>{" "}
                  De knoppen starten geen betaling en er wordt geen e-mail verzonden. Zo voorkomen
                  we een neppe checkout.
                </p>
              </div>
            </section>
          </div>

          <aside
            className="rounded-2xl border border-border bg-card p-6 sm:p-7 lg:sticky lg:top-28"
            aria-labelledby="overzicht-titel"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Jouw bestelling
            </p>
            <h2
              id="overzicht-titel"
              className="mt-2 font-display text-xl font-semibold tracking-[-0.035em]"
            >
              Besteloverzicht
            </h2>

            {selectedPackage ? (
              <div className="mt-6">
                <div className="rounded-2xl bg-surface-subtle p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-[-0.03em]">
                        {selectedPackage.name}
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {selectedPackage.suppliers}{" "}
                        {selectedPackage.suppliers === 1 ? "leverancier" : "leveranciers"}
                      </p>
                    </div>
                    <span className="font-display text-2xl font-semibold tracking-[-0.04em] text-primary">
                      {formatPrice(selectedPackage.price)}
                    </span>
                  </div>
                  <ul className="mt-5 space-y-3 border-t border-border pt-5">
                    {selectedPackage.includes.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"
                      >
                        <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 flex items-center justify-between border-b border-border pb-5 text-sm">
                  <span className="text-muted-foreground">Totaal</span>
                  <span className="font-display text-xl font-semibold">
                    {formatPrice(selectedPackage.price)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-dashed border-border bg-surface-subtle p-5">
                <p className="font-medium">Nog geen pakket gekozen</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Kies eerst een pakket om je bestelling te bekijken.
                </p>
                <Button asChild variant="outline" className="mt-5 w-full rounded-xl">
                  <Link to="/pakketten">Kies een pakket</Link>
                </Button>
              </div>
            )}

            <div className="mt-6 space-y-4 text-xs leading-5 text-muted-foreground">
              <div className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  Na een echte betalingsbevestiging ontvang je de leveranciersnummers per e-mail.
                </span>
              </div>
              <div className="flex gap-3">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>Je betaalt eenmalig. Geen abonnement en geen product boven €200.</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
