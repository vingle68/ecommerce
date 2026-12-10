# VikrantCart

VikrantCart is a static storefront demo implemented in HTML, CSS, and browser JavaScript.

## Run locally

Use a Node.js version supported by the Vite dependency. Run `npm ci` followed by `npm run dev`. Use `npm run build` to generate the static site in `dist/`.

## Authentication and request flow

VikrantCart has no application authentication. Visitors can browse, search, filter products, and use the cart without signing in.

- [index.html](index.html) defines the storefront, email signup form, and cart drawer. [styles.css](styles.css) supplies the presentation.
- [script.js](script.js) renders the catalog from a hard-coded product list. Cart actions update a JavaScript array in memory, so a reload clears the cart.
- The browser loads the storefront assets and requests fonts and images from external providers. Search, cart updates, and checkout run entirely in the browser. The checkout button displays a confirmation alert and submits no order or payment.
- The newsletter handler prevents the form's default submission and shows a confirmation locally. It does not send or save the email address.

There are no login endpoints, user records, password fields, session cookies, access tokens, or refresh tokens in the application. The storefront does not read or store credentials in browser storage or send an Authorization header. The GitHub connection used to publish these files is independent of the storefront.
