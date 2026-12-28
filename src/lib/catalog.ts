export type SupplierPackage = {
  id: string;
  name: string;
  description: string;
  price: number;
  suppliers: number;
  category: "basis" | "keuze" | "bundel";
  includes: string[];
  badge?: string;
};

export const packages = [
  {
    id: "kleren",
    name: "Kleren leverancier",
    description: "Eén gespecialiseerde leverancier voor je kledingcollectie.",
    price: 50,
    suppliers: 1,
    category: "basis",
    includes: ["1 leveranciersnummer voor kleren", "Contactnummer per e-mail"],
  },
  {
    id: "schoenen",
    name: "Schoenen leverancier",
    description: "Eén gerichte keuze voor je schoenenassortiment.",
    price: 30,
    suppliers: 1,
    category: "basis",
    includes: ["1 leveranciersnummer voor schoenen", "Contactnummer per e-mail"],
  },
  {
    id: "kleren-schoenen",
    name: "Kleren + schoenen",
    description: "De twee basiscategorieën samen in één pakket.",
    price: 70,
    suppliers: 2,
    category: "basis",
    includes: ["Kleren leverancier", "Schoenen leverancier", "2 contactnummers per e-mail"],
    badge: "Combi voordeel",
  },
  {
    id: "keuze-1",
    name: "1 leverancier naar keuze",
    description: "Kies zelf één leverancier die bij je zoektocht past.",
    price: 50,
    suppliers: 1,
    category: "keuze",
    includes: ["1 leverancier naar keuze", "Contactnummer per e-mail"],
  },
  {
    id: "keuze-2",
    name: "2 leveranciers",
    description: "Twee leveranciers naar keuze voor een bredere start.",
    price: 80,
    suppliers: 2,
    category: "keuze",
    includes: ["2 leveranciers naar keuze", "2 contactnummers per e-mail"],
  },
  {
    id: "keuze-3",
    name: "3 leveranciers",
    description: "Drie leveranciers naar keuze voor meerdere mogelijkheden.",
    price: 180,
    suppliers: 3,
    category: "keuze",
    includes: ["3 leveranciers naar keuze", "3 contactnummers per e-mail"],
  },
  {
    id: "starter-bundel",
    name: "Starter Bundel",
    description: "Een laagdrempelige start met schoenen en een extra keuze.",
    price: 65,
    suppliers: 2,
    category: "bundel",
    includes: [
      "Schoenen leverancier",
      "1 extra leverancier naar keuze",
      "2 contactnummers per e-mail",
    ],
  },
  {
    id: "pro-bundel",
    name: "Pro Bundel",
    description: "Meer keuze voor wie zijn assortiment wil uitbreiden.",
    price: 110,
    suppliers: 3,
    category: "bundel",
    includes: [
      "Kleren leverancier",
      "2 extra leveranciers naar keuze",
      "3 contactnummers per e-mail",
    ],
    badge: "Uitgebreid",
  },
  {
    id: "mega-bundel",
    name: "Mega Bundel",
    description: "Ons meest complete pakket met vijf leveranciers.",
    price: 200,
    suppliers: 5,
    category: "bundel",
    includes: [
      "Kleren + schoenen leveranciers",
      "3 extra leveranciers naar keuze",
      "5 contactnummers per e-mail",
    ],
    badge: "Meest compleet",
  },
] satisfies SupplierPackage[];

export function getPackageById(id: string | undefined) {
  return packages.find((item) => item.id === id);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(price);
}
