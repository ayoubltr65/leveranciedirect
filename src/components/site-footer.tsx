import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-surface-subtle">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Link to="/" className="font-display text-lg font-semibold tracking-[-0.04em]">
              Leverancier<span className="text-primary">Direct</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
              Leveranciersnummers, overzichtelijk gebundeld en per e-mail geleverd na
              betalingsbevestiging.
            </p>
          </div>
          <div className="flex gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Navigatie
              </p>
              <div className="mt-4 flex flex-col gap-3 text-sm">
                <Link
                  to="/"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Home
                </Link>
                <Link
                  to="/pakketten"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Pakketten
                </Link>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Zo werkt het
              </p>
              <div className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
                <span>Kies je pakket</span>
                <span>Rond je betaling af</span>
                <span>Ontvang je e-mail</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 LeverancierDirect</span>
          <span>Geen product boven €200.</span>
        </div>
      </div>
    </footer>
  );
}
