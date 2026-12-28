import { describe, expect, it } from "vitest";

import { packages } from "@/lib/catalog";
import { paymentProviders } from "@/lib/payment-providers";

describe("Leverancierspakketten", () => {
  it("gebruikt de gevraagde prijzen voor de zes vaste pakketten", () => {
    const prices = Object.fromEntries(packages.map((item) => [item.id, item.price]));

    expect(prices).toMatchObject({
      kleren: 50,
      schoenen: 30,
      "kleren-schoenen": 70,
      "keuze-1": 50,
      "keuze-2": 80,
      "keuze-3": 180,
    });
  });

  it("heeft geen enkel product boven 200 euro", () => {
    expect(packages).toHaveLength(9);
    expect(packages.every((item) => item.price <= 200)).toBe(true);
    expect(Math.max(...packages.map((item) => item.price))).toBe(200);
  });

  it("bevat de drie gevraagde bundels", () => {
    const bundleNames = packages
      .filter((item) => item.category === "bundel")
      .map((item) => item.name);

    expect(bundleNames).toEqual(["Starter Bundel", "Pro Bundel", "Mega Bundel"]);
  });
});

describe("Betaalmethoden", () => {
  it("bevat uitsluitend de vier gevraagde keuzes", () => {
    expect(paymentProviders.map((provider) => provider.name)).toEqual([
      "EP Vista",
      "Card to Crypto",
      "ShieldClimb",
      "RiskPay",
    ]);
  });

  it("heeft een eigen plek voor de API-sleutel van elke aanbieder", () => {
    const secretNames = paymentProviders.map((provider) => provider.apiKeySecretName);

    expect(new Set(secretNames).size).toBe(4);
    expect(secretNames.every((name) => name.endsWith("_API_KEY"))).toBe(true);
  });
});
