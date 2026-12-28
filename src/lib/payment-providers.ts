/**
 * Alleen presentatie en configuratie: er wordt hier bewust geen betaling gestart.
 * Voeg de echte sleutels later toe via Project Settings → Secrets en verwerk
 * betalingsbevestigingen altijd server-side via de officiële provider-koppeling.
 */
export const paymentProviders = [
  {
    id: "ep-vista",
    name: "EP Vista",
    apiKeySecretName: "EP_VISTA_API_KEY",
  },
  {
    id: "card-to-crypto",
    name: "Card to Crypto",
    apiKeySecretName: "CARD_TO_CRYPTO_API_KEY",
  },
  {
    id: "shieldclimb",
    name: "ShieldClimb",
    apiKeySecretName: "SHIELDCLIMB_API_KEY",
  },
  {
    id: "riskpay",
    name: "RiskPay",
    apiKeySecretName: "RISKPAY_API_KEY",
  },
] as const;
