# مَدَد · Midad

An Arabic RTL demo of a supply platform for interior fit-out work. The customer orders materials from a storefront, the system routes every line to the supplier that can actually cover it and pays the engineer the highest contracted commission, and the supplier and the customer never identify each other. On top of that the demo now carries customer accounts, a customer portal with invoices and a three-stage payment plan, and a separate admin area.

The company, its suppliers and its six delivery areas are set in **Cairo, Egypt**: the areas are Cairo districts (Nasr City, Maadi, Heliopolis, Sheikh Zayed, Fifth Settlement, Mohandessin).

Built as a portfolio demo. Every supplier, customer, price, phone number and agreement in it is fictional, there is no payment step, and no order leaves the page.

Live demo: https://engadhamtamer.github.io/midad-fitout-routing/

## What it shows

Seven screens. Four are the original role switcher, three sit behind logins:

| Screen | What it is for |
| --- | --- |
| المتجر (storefront) | The customer browses 16 finishing materials, builds a cart, optionally names the unit (e.g. شقة ٣ - الدور الثاني), picks a delivery area and speed, and places an order. No supplier is ever named. |
| المورد (supplier) | One supplier signs in and sees only its own lines: quantity, delivery area, its contracted commission, and a button to mark a line ready for pickup. No customer name, phone, address or sale price. |
| المهندس (engineer) | Every order, the supplier chosen for each line, the commission of each line and order, and the courier status. Each line can open the full routing decision: every supplier, why it was excluded, and why the chosen one won. |
| الدليفري (courier) | The engineer's shipping arm collects from the supplier warehouse and delivers to the customer. This is the only role that sees both sides, which is what keeps the other two apart. |
| دخول العميل / حساب جديد (customer login and signup) | Phone, password and, on signup, name. Demo accounts are printed in plain text on the screen. |
| حسابي (customer portal) | Only the signed-in customer's data: every order with its total, its invoice, how much is paid and what remains, the three-stage payment plan per order, and spend grouped per apartment/unit. |
| الإدارة (admin) | Its own separate login, not the role switcher. Customers, orders, line statuses, payment stages and supplier commission agreements, all editable, with the effects showing up in the customer portal. |

## Demo logins

Printed on the screens themselves, because the demo has no server:

| Role | Login | Password |
| --- | --- | --- |
| Customer | 01001234567 (سارة عبد الرحمن, two units) | `demo1234` |
| Customer | 01112223344 (محمود السيد) | `demo1234` |
| Customer | 01223334455 (نور حسن) | `demo1234` |
| Admin | `admin` | `midad2026` |

**This is demo authentication, not security.** Accounts, passwords, sessions, orders and payments live in the browser's `localStorage` in plain text. There is no server, no hashing, no session token and no permission check anywhere. Anyone with the browser can read or edit all of it. The UI says so on the login screen, the admin login, the portal and the footer, and the README says it here. Do not enter real data.

`إعادة ضبط النموذج` in the admin header restores the seed data, and is the way out of any mess a demo makes.

## Payment stages

Every order carries the same three-stage plan, defined once in `STAGE_PLAN`:

| Stage | When | Share |
| --- | --- | --- |
| عربون عند الطلب | with the order confirmation | 30% |
| دفعة عند التوريد | when the materials are supplied | 40% |
| المتبقي عند التركيب | after installation and handover | 30% |

Each stage has an amount, a due point, a due date and a status of مستحق / مدفوع / متأخر. The customer sees paid and remaining per order and across the whole account, and the admin flips any stage between the three states. There is no gateway and no money moves: a stage marked مدفوع is a number in the browser.

## Accounts and the portal

- Sign up with name, phone (11 digits starting 01) and a password of 4+ characters; log in with phone and password; the session survives a reload.
- Seeded demo customers arrive with orders already in them, so the portal is populated on first visit.
- The unit is optional: it is only meaningful for a customer who is already a client with a unit under the company, so the checkout never forces it. When it is given, the dashboard groups spend, invoices and balance by that unit; orders without one sit in their own "بدون وحدة" group instead of being hidden. One seeded customer has two units on purpose, so the grouping is visible immediately.
- Invoice numbers are `INV-` plus the order number. The invoice block shows the items, the totals and the paid/remaining split, and never the supplier.

## Admin

Behind `#/admin` and its own login. It edits:

- customers: name and phone, with their order count, spend, paid and remaining;
- orders: the unit name, the status of every line (the four delivery steps) and the state of each payment stage;
- suppliers: lead time, coverage zones and the per-category commission that supplier pays the engineer.

Every edit is saved to `localStorage` immediately and re-renders the affected views. Editing a commission changes the routing outcome in the engineer dashboard, because the routing rule reads the same agreements the admin edits. `افتح حسابه` on a customer row opens that customer's portal in one click, which is how the effect on the customer's numbers is demonstrable without a server.

## The routing rule

`routeLine` in `app.js` is still the whole product, unchanged by this layer:

1. **Exclude** any supplier whose stock for that product is below the quantity, whose coverage zones do not include the order's area, or whose lead time is longer than the delivery speed the customer picked.
2. **Rank** the survivors by the commission per unit in that supplier's own agreement with the engineer, highest first. Ties break on the shorter lead time, then on the larger stock.
3. **Assign** the winner to the line. If nothing survives, the line is not forced onto a supplier: it is flagged as needing the engineer's decision (extend the delivery window or split the line).

The commission is a contracted rate inside each supplier's agreement. It is **not** a percentage of the customer's sale price, and each supplier's terms are independent of the others. The interface says this where the money is shown.

## Who sees what

Unchanged by the accounts layer, and re-checked against the rendered screens:

| | Sees | Never sees |
| --- | --- | --- |
| Customer (portal) | own orders, own invoices, own payment stages, per-unit spend | the supplier of any line, any commission |
| Supplier | its own lines, quantities, delivery area, its own commission | customer name, phone, address, sale price |
| Courier | line, supplier warehouse, delivery area and customer contact | commission, sale price |
| Engineer | everything about routing and commission | nothing held back |
| Admin | everything, including the customer/supplier join | nothing held back |

The admin is the platform operator, not a supplier or a customer, so it is the only screen that holds both sides together.

## Contact numbers

The supplier cards, the engineer card, the courier card and the footer company line carry WhatsApp click-to-chat links (`wa.me`). Every number is invented for the demo and labelled وهمي where it appears:

`+20 100 000 0140` company, `+20 100 000 0141`–`+20 111 000 0146` the six suppliers, `+20 100 000 0147` courier, `+20 122 000 0148` engineer.

## Data model

Everything lives in `app.js`:

- `PRODUCTS`: 16 items with a fixed customer price per unit.
- `SUPPLIERS`: six suppliers, each with `zones` (areas it covers), `leadDays`, `stock` per product, a fictional `phone`, and `commission` per category in EGP per unit. `warehouse` is the area its depot sits in. The admin edits a copy of this held in `state.suppliers`.
- `SPEEDS`: normal (4 days) and fast (2 days), which set the maximum lead time a line may take.
- `STAGE_PLAN` / `STAGE_STATE`: the three payment stages and their three states.
- `DEMO_CUSTOMERS` and `ADMIN_LOGIN`: the demo accounts.
- `SEED_ORDERS`: four orders across three customers and four units, dated relative to first load, with one payment stage already late.
- `localStorage` key `midad.demo.v3`: customers, orders, statuses, suppliers, session and the next order number.

## Assumptions in this demo

These are scaffolding for the prototype, not rules the client gave:

- Commission is defined per category, per supplier.
- The customer price is fixed and does not change with the supplier.
- Stock, coverage zones and lead times are the only coverage checks.
- A single supplier fulfils a whole line; lines are never split.
- The payment split is a flat 30/40/30 of the order total, and the deposit is due at order time.
- Admin edits re-route every line, including lines already delivered, because routing is computed live from the current agreements.

## Stack

Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies. Fonts are IBM Plex Sans Arabic (SIL Open Font License), self-hosted in `fonts/`. Product and hero images are AI-generated illustrations of generic materials, not photographs of real products.

Run it by opening `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deployment

Static site, no build step. It is published with GitHub Pages from the `main` branch root, so the live link above serves this repository directly. The same repository also imports into Vercel as framework preset "Other" with no build command and an empty output directory.
