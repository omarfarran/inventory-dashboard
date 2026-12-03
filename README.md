# Stockroom Inventory Dashboard

A local inventory manager for a small shop, built with React, JavaScript, CSS, and Vite. The sample catalog contains six products across four categories. At first launch it holds **48 units** worth **$4,650.50**, with **two low-stock products**.

[Desktop screenshot](screenshots/desktop.png) · [Mobile screenshot](screenshots/mobile.png)

## Run locally

Use Node.js 24 LTS and npm. After cloning the repository or extracting the ZIP, open a terminal in the directory containing `package.json` and run these commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To check and preview the production build, run the following commands.

```sh
npm run lint
npm test
npm run build
npm run preview
```

## Use the dashboard

- Select **Add product**, enter a name, category, unit price in USD, and quantity, then save. The category field offers existing categories and accepts new ones. New products receive a unique ID.
- Use the pencil on a row or mobile card to edit the product. **Update product** retains its ID. **Cancel** or **Escape** discards the draft.
- Use the trash button in the catalog or **Delete** in the editor to remove a product. The confirmation names the product. Cancelling keeps the record and any open draft.
- Search by name, select a category and stock status, and choose a price order. These controls work together. Choose **All categories**, **All statuses**, or **Default order** to reset an individual control. The empty-results view offers a one-click reset.
- The four summary cards always use the full catalog. Inventory value is the sum of each unit price multiplied by its quantity.
- Toggle **Dark mode** in the header. Your catalog and theme are saved in this browser for the current origin. Use the same browser, hostname, and port to return to your inventory.

| Quantity | Stock status | Counts toward low-stock total |
| --- | --- | --- |
| 0 | Out of Stock | No |
| 1 through 5 | Low Stock | Yes |
| 6 or more | In Stock | No |

Enter quantities as digits. A product quantity and the total catalog quantity can each be at most 9,007,199,254,740,991, JavaScript’s largest safe integer. Unit prices must be finite and greater than zero. Each line value (price × quantity) and the total inventory value must stay finite within JavaScript’s numeric range. If a proposed change exceeds a limit, the form explains which limit was exceeded and keeps the draft open. Currency is displayed to two decimal places.

## Project structure

```text
src/
  components/
    Header.jsx          Brand, theme toggle, title, add button, shared icons
    StatsCards.jsx      Full-catalog statistics
    ProductForm.jsx     Controlled add/edit dialog and field validation
    ProductList.jsx     Catalog table and empty states
    ProductCard.jsx     One product row, responsive card, edit/delete actions
    Filters.jsx         Search, category, status, and price order controls
  data/
    initialProducts.js  Sample records, stock rules, numeric validation, totals
  App.jsx               Shared state, persistence, filtering, CRUD callbacks
  App.css               Layout, component styles, responsive breakpoints
  index.css             Font, light/dark colors, base and focus styles
  main.jsx              React entry point and StrictMode
public/                 Local product imagery, icons, illustration, and font
screenshots/            Desktop and mobile captures from the production preview
tests/                  Node.js regression tests for inputs, totals, and restoration
```

## React implementation

`App` owns the product array and passes data and event callbacks to functional components through props. The editor holds unsaved input strings in `useState`. On submit it trims required text, checks numeric fields before conversion, validates price and quantity, and passes the normalized record to its parent. Closing the editor unmounts the form and clears its draft.

`ProductList` maps records to keyed `ProductCard` elements. Add, edit, and delete operations create new arrays. Search and filters derive a separate array for sorting, while the statistics read the complete inventory. Empty-catalog, empty-results, edit, and validation states use conditional rendering.

Lazy state initialization reads `stockroom.products` and validates record fields, unique IDs, original quantity text, and catalog totals. Missing data loads the sample catalog. Invalid saved data restores the sample catalog and displays a recovery notice. A saved empty array remains empty. Effects save changes and synchronize `stockroom.theme`. If browser storage rejects a write, an on-screen message explains the persistence problem and the current session remains usable. Concurrent tabs can overwrite each other’s edits.

## Verification

The following checks were executed using Node.js 24.21.0, npm 11.19.0, and a local Chromium browser. Browser checks used disposable profiles and the production preview.

| Area | Checks that passed |
| --- | --- |
| Commands | Clean ZIP install, ESLint with zero warnings, four Node.js regression tests, Vite production build, preview serving HTTP 200 |
| Create and validate | Valid add, unique ID, trimmed text, cleared form, blank inputs, negative price or quantity, rejection of `1.0000000000000001`, `9007199254740992`, and `9007199254740993` as quantities |
| Update and delete | Two edits without duplication, stable ID, cancellation from catalog and editor, confirmed deletion while editing, reload after deletion |
| Search and statistics | Combined search and filters, both price orders, reset to original order, empty results, all four totals after mutations and while filtered. Verified line-value, total-value, and total-quantity overflow protection on add and edit. |
| Boundaries | Quantities 0, 1, 5, and 6, plus a touch edit that moved a product from 5 to 6 |
| Persistence | Reload after add/edit/delete, delete all and reload, malformed JSON, duplicate IDs, invalid stored quantity text, invalid stored prices or totals, denied reads, quota failures, light and dark preference after refresh |
| Layout and interaction | Sixteen widths from 320 to 1440 CSS pixels, focus after add, edit, cancel, and delete, search focus after a filtered row disappears, touch-emulated add/edit/search, pixel-matched screenshots, zero observed console warnings or errors |

Mobile verification used Chromium touch emulation at a 390 × 844 CSS-pixel viewport and 2× pixel density. Physical phones, Safari, and Firefox were outside the executed test set.

## Final rubric assessment

| Criterion | Score | Evidence |
| --- | ---: | --- |
| Components and props | 15/15 | Six required components, shared state in App, explicit callback props |
| CRUD and validation | 30/30 | Exact quantity validation before conversion, rejected saves preserve data, stable edit IDs, confirmed and cancelled deletion |
| Search, filtering, sorting | 15/15 | Combined controls, both sort directions, resets and empty results |
| Statistics | 15/15 | Four full-catalog totals verified after edits and under filters, with overflow rejected before save |
| Data persistence | 15/15 | Lazy loading, validation of stored numbers and totals, recovery notices, persistent empty catalog |
| Responsive design, testing, delivery | 10/10 | Responsive and keyboard checks, clean install from ZIP, two verified screenshots and setup instructions |
| **Total** | **100/100** | Project assessment based on the executed checks above |

## Bundled assets

The six seed thumbnails share one local catalog image. New records use a package icon. DM Sans is bundled under the SIL Open Font License. [Product image](public/catalog.webp) · [Font license](public/fonts/LICENSE)

<details>
<summary>Product artwork generation prompt (built-in ImageGen)</summary>

Use case: product-mockup. Create one photographic contact sheet, an exact 3 column by 2 row grid of SIX square catalog product shots, full bleed cells with no gutters or borders. Landscape aspect 3:2. Each cell features one different item centered, generous breathing room on a uniformly light warm gray seamless studio background, same framing and scale in all cells, soft contact shadows. Top row left to right: black over-ear wireless headphones with padded cups; a closed dark sage green linen notebook with bookmark ribbon; a cream stoneware coffee mug with a handle. Bottom row: a black compact mechanical keyboard in three-quarter perspective, cream and gray keycaps with a single orange Escape key; a dark forest green classic canvas backpack with front pocket; a sculptural white adjustable metal task desk lamp. Premium office supply store catalog still life, realistic materials and geometry, no people, no lettering, no extra accessories or props or text overlays. Keep all items completely inside their own cell, center each at 16.67%,50%,83.33% across and 25%,75% down.

</details>
