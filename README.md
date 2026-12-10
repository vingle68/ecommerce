# VikrantCart

VikrantCart is a responsive storefront demo for curated home goods, everyday wear, and wellness products. Browse the catalog, combine category and search filters, and preview the shopping bag on desktop or mobile.

## Run locally

Use Node.js 24 LTS.

```sh
npm ci
npm run dev
```

Run `npm run check` to check JavaScript syntax and build the site, then use `npm run preview` to serve the production build locally. Deploy `dist/` to a static HTTPS host. The build uses relative asset paths for hosting from a subdirectory.

## How the storefront works

| Component | Responsibility |
| --- | --- |
| [index.html](index.html) | Storefront markup, search and newsletter forms, cart dialog, and page metadata |
| [script.js](script.js) | Catalog, search, filtering, cart totals, and demo feedback |
| [styles.css](styles.css) | Responsive layout, keyboard focus indicators, and reduced-motion behavior |

The browser requests static assets, product photography from Unsplash, and fonts from Google Fonts. Shopping interactions run locally. Cart contents clear on reload. The checkout preview creates no order or payment, and the newsletter demo clears the email without sending or storing it. There is no account system, credential processing, session cookie, or application token.

Dynamic product text is built with DOM methods and `textContent`. The page's Content Security Policy restricts resources to the storefront and the font and image providers it uses. The repository workflow checks syntax, the production build, and dependency advisories.

## Launch checklist

- Configure an HTTPS storefront domain. Set the canonical URL and `og:url` to the final public address. Publish a sitemap once the indexable URLs are known.
- Configure the host's security response headers and verify them on deployed URLs. Set frame restrictions through an HTTP Content Security Policy header.
- Connect a backend or commerce platform for inventory, authoritative prices, order storage, payment webhooks, shipping, and taxes. Confirm the payment provider and launch currency before connecting checkout.
- Add store contact information, shipping and returns policies, and a privacy notice that reflects the live integrations. Connect a consent-based mailing list before enabling real newsletter subscriptions.
