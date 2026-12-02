# Meridian Watch Co.

A demo storefront with six sample watches and a browser-local shopping bag.

## Run locally

Run `npm start` with Node.js 20 or later. Open `http://localhost:3000`. Set `PORT` to use a different port. There are no third-party runtime packages to install.

| Route | Page |
| --- | --- |
| `/` | Home and featured watches |
| `/products` | Full product listing |
| `/products/the-arc` | Example product detail page |
| `/cart` | Shopping bag |

The shopping bag stores quantities in the current browser. It supports quantity changes and removal.

## SP beacon integration

Insert the vendor-provided SP beacon snippet at the marked location in the shared `<head>` in `index.html`. Each storefront route loads that document through normal page navigation. Product cards and details expose a stable `data-product-id` attribute, and add-to-bag buttons expose the same ID in `data-add`.
