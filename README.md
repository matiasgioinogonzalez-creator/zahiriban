# ZAHIR IBAN storefront

Responsive Spanish-language storefront shell for ZAHIR IBAN, built with Vite and vanilla JavaScript.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Data verification status

The public source is https://zahiriban.mitiendanube.com/. Exact official product URLs were recovered for **Remera Bape dólar negra** and **Remera Casablanca**. Their current prices, images, descriptions and per-size stock could not be reliably verified in this environment, so this project deliberately does not fabricate those values or claim that either item is in stock. The cards link directly to the respective source pages. Product photos are identified as pending, not replaced with generic images.

The full live catalog, logo asset, exact policies and official brand/social assets were not retrievable here. The original logo is therefore not recreated; the brand name is rendered as plain text. The customer's requested contact details are included: WhatsApp +54 9 223 341 5100 and zahirbenjita@gmail.com. The official store has its own "Cómo comprar" and "Encargos" pages; all other unverified policy content is explicitly marked for direct confirmation.

There is no payment, inventory, customer account, or shipping integration. The cart opens a clear explanation and links to the official shop or WhatsApp rather than simulating a purchase. Search, catalog sorting, hash navigation, responsive navigation and the WhatsApp contact shortcut are implemented.

## Remaining verification needed

- Obtain/verify the original logo and product photography from the live store.
- Confirm the complete catalog, latest prices, variant sizes and stock.
- Verify exact return policy, size guide, FAQ, delivery terms and official social accounts.
- Integrate an authorized checkout/inventory provider if this is to process purchases directly.
