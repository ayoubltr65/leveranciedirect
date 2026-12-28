# LeverancierDirect

Een Nederlandstalige, donkere webshop voor leverancierspakketten. De site heeft een homepage, een pakkettenoverzicht en een checkout met een e-mailveld.

## Pakketten

De catalogus staat in `src/lib/catalog.ts` en bevat negen pakketten. Geen product kost meer dan €200.

## Betaalproviders: alleen placeholders

De checkout toont uitsluitend deze vier keuzes:

| Aanbieder      | Plek voor de API-sleutel |
| -------------- | ------------------------ |
| EP Vista       | `EP_VISTA_API_KEY`       |
| Card to Crypto | `CARD_TO_CRYPTO_API_KEY` |
| ShieldClimb    | `SHIELDCLIMB_API_KEY`    |
| RiskPay        | `RISKPAY_API_KEY`        |

De metadata staat in `src/lib/payment-providers.ts`. De knoppen zijn bewust uitgeschakeld: er wordt geen betaling gestart en er is geen neppe provider-integratie.

Voor een echte koppeling horen de sleutels via **Project Settings → Secrets** te worden toegevoegd. De provider moet server-side worden aangeroepen en de betalingsbevestiging moet worden geverifieerd voordat een bestelling als betaald wordt gemarkeerd.

## E-maillevering

`src/lib/delivery.ts` is het aansluitpunt voor de echte levering. Daar staan deze configuratienamen:

- `SUPPLIER_DELIVERY_API_KEY` — sleutel van de gekozen e-maildienst.
- `SUPPLIER_DELIVERY_FROM_EMAIL` — geverifieerd afzenderadres.
- `SUPPLIER_CONTACTS_JSON` — de echte koppeling tussen leveranciers en hun contactnummers.

De beoogde volgorde is: geverifieerde betalingsbevestiging → server-side ophalen van de gekochte contactnummers → e-mail naar het ingevulde adres. Er wordt op dit moment niets verzonden.

## Ontwikkelen

```sh
bun dev
bun test
```
