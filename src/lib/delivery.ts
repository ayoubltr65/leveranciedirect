/**
 * Aansluitpunt voor de echte e-maillevering.
 *
 * De verzending hoort uitsluitend te starten vanuit een geverifieerde,
 * server-side betalingsbevestiging. Deze configuratie verstuurt zelf niets:
 * zo kan de checkout nooit een neppe betaling of e-mail suggereren.
 */
export const supplierDeliveryConfig = {
  emailApiKeySecretName: "SUPPLIER_DELIVERY_API_KEY",
  fromEmailSecretName: "SUPPLIER_DELIVERY_FROM_EMAIL",
  contactsSecretName: "SUPPLIER_CONTACTS_JSON",
} as const;
