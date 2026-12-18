# مَدَد · Midad

An Arabic RTL demo of a supply platform for interior fit-out work. The customer orders materials from a storefront, the system routes every line to the supplier that can actually cover it and pays the engineer the highest contracted commission, and the supplier and the customer never identify each other.

Built as a portfolio demo. Every supplier, customer, price and agreement in it is fictional, there is no payment step, and no order leaves the page.

Live demo: https://engadhamtamer.github.io/midad-fitout-routing/

## What it shows

Four views, switchable from the top bar:

| View | What it is for |
| --- | --- |
| المتجر (storefront) | The customer browses 16 finishing materials, builds a cart, picks a delivery area and a delivery speed, and places an order. No supplier is ever named. |
| المورد (supplier) | One supplier signs in and sees only its own lines: quantity, delivery area, its contracted commission, and a button to mark a line ready for pickup. No customer name, phone, address or sale price. |
| المهندس (engineer) | Every order, the supplier chosen for each line, the commission of each line and order, and the courier status. Each line can open the full routing decision: every supplier, why it was excluded, and why the chosen one won. |
| الدليفري (courier) | The engineer's shipping arm collects from the supplier warehouse and delivers to the customer. This is the only role that sees both sides, which is what keeps the other two apart. |

## The routing rule

`routeLine` in `app.js` is the whole product:

1. **Exclude** any supplier whose stock for that product is below the quantity, whose coverage zones do not include the order's area, or whose lead time is longer than the delivery speed the customer picked.
2. **Rank** the survivors by the commission per unit in that supplier's own agreement with the engineer, highest first. Ties break on the shorter lead time, then on the larger stock.
3. **Assign** the winner to the line. If nothing survives, the line is not forced onto a supplier: it is flagged as needing the engineer's decision (extend the delivery window or split the line).

The commission is a contracted rate inside each supplier's agreement. It is **not** a percentage of the customer's sale price, and each supplier's terms are independent of the others. The interface says this where the money is shown.

## Data model

Everything lives in `app.js`:

- `PRODUCTS`: 16 items with a fixed customer price per unit.
- `SUPPLIERS`: six suppliers, each with `zones` (areas it covers), `leadDays`, `stock` per product, and `commission` per category in EGP per unit. `warehouse` is the area its depot sits in.
- `SPEEDS`: normal (4 days) and fast (2 days), which set the maximum lead time a line may take.
- `SEED_ORDERS`: two orders already in flight, so the dashboard and the supplier portal are not empty on load.

State lives in memory: the cart, the orders, and the status of every line. A page reload resets the demo to its seed state.

## Assumptions in this demo

These are scaffolding for the prototype, not rules the client gave:

- Commission is defined per category, per supplier.
- The customer price is fixed and does not change with the supplier.
- Stock, coverage zones and lead times are the only coverage checks.
- A single supplier fulfils a whole line; lines are never split.

## Stack

Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies. Fonts are IBM Plex Sans Arabic (SIL Open Font License), self-hosted in `fonts/`. Product and hero images are AI-generated illustrations of generic materials, not photographs of real products.

Run it by opening `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deployment

Static site, no build step. It is published with GitHub Pages from the `main` branch root, so the live link above serves this repository directly. The same repository also imports into Vercel as framework preset "Other" with no build command and an empty output directory.
