import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatPrice, type SupplierPackage } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function PackageCard({ item }: { item: SupplierPackage }) {
  return (
    <article
      data-testid={`package-card-${item.id}`}
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition duration-300",
        "hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            {item.suppliers} {item.suppliers === 1 ? "leverancier" : "leveranciers"}
          </p>
          <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.035em] text-card-foreground">
            {item.name}
          </h3>
        </div>
        {item.badge ? (
          <span className="shrink-0 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary">
            {item.badge}
          </span>
        ) : null}
      </div>

      <p className="mt-3 min-h-12 text-sm leading-6 text-muted-foreground">{item.description}</p>

      <div className="mt-6 flex items-end gap-2 border-b border-border pb-6">
        <span className="font-display text-4xl font-semibold tracking-[-0.05em] text-foreground">
          {formatPrice(item.price)}
        </span>
        <span className="pb-1 text-xs text-muted-foreground">eenmalig</span>
      </div>

      <ul className="mt-6 flex flex-1 flex-col gap-3">
        {item.includes.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-3 text-sm leading-5 text-muted-foreground"
          >
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Check className="size-3" strokeWidth={2.5} />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        asChild
        variant="outline"
        className="mt-8 h-11 w-full rounded-xl group-hover:border-primary/40"
      >
        <Link to="/checkout" search={{ pakket: item.id }}>
          Kies dit pakket
          <ArrowUpRight />
        </Link>
      </Button>
    </article>
  );
}
