# ShopLedger

This public edition uses synthetic customers, orders and payments. The regression fixtures are separate from the demo database.

ShopLedger is a retail and wholesale point-of-sale application. Operators can check sellable inventory, apply coupons, bill purchases to a customer's Khata credit account, record payments, cancel orders and print GST invoices. The GST Audit view compares each active order's invoice with its recorded tax and total.

The application uses Node.js, Express 4 and a plain HTML, CSS and JavaScript frontend. It stores data in `data/db.json`. No separate database service or frontend build is required.

## Run locally

1. Clone the repository and open a terminal in the folder containing `package.json`.
2. Install Node.js with npm if needed. This version was verified with Node.js 26.15.1 and npm 11.21.3.
3. Run the following commands in order.

```sh
npm ci
npm test
npm start
```

`npm ci` installs the versions pinned in `package-lock.json`. The first installation needs access to the npm registry or a populated npm cache. Open [ShopLedger](http://localhost:3000/) after startup. Set the `PORT` environment variable before starting to use another port. Press Ctrl+C to stop the server.

**Keep an untouched copy of the seed data.** Checkout, cancellation and settlement operations in the running app write to `data/db.json`. Use a separate clone for manual experiments. The automated tests use disposable copies and fixtures.

The configuration reads `SHOPLEDGER_ADMIN_KEY` from the environment. When unset, a random key is generated for that process. No key is needed for checkout, invoices, GST Audit or the tests.

## Challenge fixes

### Ticket 1 — Invoice and GST reconciliation

Invoices use checkout's shared pricing functions, stored item prices and HSN-based rates. Discounts reduce the taxable amount proportionally across items. The invoice preserves the recorded discount if the coupon has changed or expired. Line taxes are rounded to paise and GST is split into CGST and SGST.

All eight demo invoices reconcile. In the regression fixtures, order #1002 totals ₹963.90 including ₹45.90 GST and #1004 respects the ₹150 cap. The [reconciliation API](http://localhost:3000/api/reports/gst-reconciliation) still flags genuine differences.

### Ticket 2 — Order history and Khata

Order history compares year-first calendar keys while retaining stored `DD/MM/YYYY` dates. The date picker sends `YYYY-MM-DD`. Filters include both boundaries and work with either boundary alone, status and search. The demo orders appear newest first, from #1008 through #1001.

Settlements validate numeric input and accumulate payments in paise. In the regression fixture, a ₹500 payment for Demo Alpha raises the settled total from ₹1,200 to ₹1,700 and reduces the outstanding balance from ₹1,232.01 to ₹732.01. Invalid payments leave the ledger unchanged.

### Ticket 3 — Stock and cancellation

Checkout counts all lines for the same product against physical stock less reservations. Customers can buy the last sellable unit without consuming reserved stock. Cancellation uses the stored item ID to restore physical quantities once. It preserves reservations, Khata reversal and audit logging.

Cancelling pending order #1007 in the stock test fixture raises ghee stock from 1 to 3 and sunflower oil stock from 22 to 24. The four reserved oil units remain reserved.

## Regression tests

Run `npm test` with the server stopped or running. The suite uses Node's built-in test runner and strict assertions. HTTP tests start local Express instances on temporary ports, load isolated JSON fixtures and remove their temporary directories after execution.

| Suite | Passed | Failed |
| --- | ---: | ---: |
| Invoice and GST | 14 | 0 |
| Order history and Khata | 33 | 0 |
| Stock and cancellation | 10 | 0 |
| **Total** | **57** | **0** |

To run an individual suite, use one of the following commands.

```sh
node --test test/invoice.test.js
node --test test/history.test.js
node --test test/stock.test.js
```

## Project layout

| Path | Purpose |
| --- | --- |
| `server.js`, `config.js` | Express entry point, shop settings, coupons and GST slabs |
| `routes/` | Product, checkout, customer and reporting endpoints |
| `lib/` | Pricing, tax, invoice rendering, orders, inventory, ledger and persistence |
| `public/` | Browser interface and styles |
| `data/db.json` | Synthetic demo data |
| `test/` | Regression tests and isolated fixtures |

## Known limitations

- Historical lines do not always store a GST rate. Where only an HSN is available, the invoice uses the configured slab. Future rate changes may require reconciliation with the recorded transaction.
- The JSON store rewrites the complete file and has no cross-process transaction locking. Run one server per data file.
- Use a trusted local environment for evaluation. The application does not provide comprehensive access controls for a public deployment.
- Automated checks cover calculations, HTTP responses and invoice HTML. Printed page appearance depends on browser and printer settings.
