# PlayNest

A frontend-only React project for client design review. The storefront uses soft lavender, peach, sky blue and mint surfaces, Baloo 2 display type, Nunito interface type, vector toy illustrations, subtle motion and faded background stickers. The owner workspace at `/admin` uses conventional forms, tables and a responsive sidebar. Customer login and registration use a conventional adult-facing account card with Nunito headings and standard form labels. Login and Register are visible in the storefront header on desktop and mobile. Decorative background toys repeat across the page in an eight-toy pattern with stars and accents, alongside larger faded stickers. The repeating pattern uses 23% opacity (21% on mobile) and stays behind content.

## Run locally

Requires Node 22.12+ and npm.

```sh
npm install
npm run dev
```

Open **http://127.0.0.1:5176** for the store and **http://127.0.0.1:5176/admin** for the owner workspace. Dependencies and the lockfile are part of this standalone project; Tagtails is not required to run it.

```sh
npm run build       # TypeScript check + production build
npm run preview     # Serve the production build locally
npm test            # Commerce and catalog tests
npm run check:routes # Render all route templates
npm run typecheck
npm run format
```

## Structure

The code follows the current Desktop `tagtailweb` conventions, including directory casing, route arrays, layout shells, and `index.tsx` page files:

```text
playnestweb/
├── public/                     # Favicon and static-hosting files
├── src/
│   ├── Components/
│   │   ├── Common/             # Navbar, Footer, Brand, cards, forms, store
│   │   ├── Admin/              # Admin UI, tables, demo management state
│   │   └── UI/                 # Reusable Button, Badge and Dialog
│   ├── Layouts/
│   │   ├── NonAuthLayout.tsx   # Public storefront: navbar + footer
│   │   ├── VerticalLayout.tsx  # Customer account shell
│   │   └── AdminLayout.tsx     # Owner shell and 11-section navigation
│   ├── Routes/
│   │   ├── allRoutes.tsx       # Public, auth, portal and admin route arrays
│   │   ├── AuthProtected.tsx   # Demo customer session gate
│   │   └── index.tsx           # React Router layout composition
│   ├── pages/
│   │   ├── Public/<Page>/index.tsx
│   │   ├── Authentication/
│   │   ├── Portal/<Page>/index.tsx
│   │   └── Admin/<Page>/index.tsx
│   ├── helpers/                # Typed demo data, commerce and CSV helpers
│   ├── hooks/                  # Reusable React hooks
│   ├── auth/                   # In-memory demo user context
│   ├── assets/fonts/           # Bundled fonts and their licences
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css              # Shared theme + responsive styles
├── scripts/check-routes.mjs
├── tests/
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

There is **no API folder**, no query layer, no backend SDK, no server application and no API requests. React Router, Vite, TypeScript, Tailwind support, Lucide icons and Sonner follow the reference project's stack. The app uses shared components and ordinary responsive DOM, not embedded full-page SVG designs.

## Pages

| Area             | Routes                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------- |
| Store            | `/`, `/shop`, `/products/:id`, `/categories`, `/gifting`, `/wishlist`                                         |
| Purchase         | `/cart`, `/checkout`, `/order-confirmed/:id`                                                                  |
| Help             | `/track-order`, `/about`, `/faqs`, `/contact`, `/returns`                                                     |
| Policies         | `/policies/shipping`, `/policies/returns`, `/policies/privacy`, `/policies/terms`                             |
| Account access   | `/login`, `/signup`, `/verify-email`, `/forgot-password`, `/reset-password`                                   |
| My nest          | `/app`, `/app/orders`, `/app/orders/:id`, `/app/addresses`, `/app/rewards`, `/app/account`, `/app/returns`    |
| Owner            | `/admin`, `/admin/login`, `/admin/orders`, `/admin/orders/:id`, `/admin/customers`                            |
| Catalog          | `/admin/products`, `/admin/products/new`, `/admin/products/:id/edit`, `/admin/categories`, `/admin/inventory` |
| Store operations | `/admin/discounts`, `/admin/payments`, `/admin/shipping`, `/admin/reports`, `/admin/settings`                 |

There are 42 route templates. The policy template supplies four policy views; unknown URLs show a designed 404 page. Both customer and admin layouts adapt to mobile. All 11 admin navigation items have their own route and page.

## Explore the demo

- **Sign in:** click “Use demo account.” The sample account is Ananya (`ananya@example.com`). Preview email sign-in accepts a syntactically valid email and an eight-character sample password. Passwords are never stored or sent.
- **Guest tracking:** order `PN-1042`, mobile `9876543210`.
- **Member pricing:** signed-in checkout applies a fixed 10% discount. Guest checkout uses regular prices.
- **Coupon:** `PLAY50` gives ₹50 off a subtotal of ₹1,000 or more.
- **Gift wrap:** ₹49 once per order. The gift message is saved with the local demo order and shown in the owner’s order details.
- **GST:** the toy subtotal already includes the product's 12% or 18% rate. The summary shows included toy tax without adding it again. Gift wrap has a separate illustrative fee.
- **COD:** use `123456` in the OTP field. No SMS or payment service is contacted. Online payment choices skip collecting financial details and go directly to a demo confirmation.
- **Owner:** `/admin` is open for design review. Use product forms, draft/hide controls, stock adjustments, category edits, order fulfilment, COD collection, refund previews, CSV downloads, report dates and local settings.
- **Product photos:** files selected in the owner form show local previews. They are not uploaded or attached to the demo catalog. Product cards use editable vector illustrations.

Cart and wishlist IDs/quantities persist in browser local storage. Account, addresses, orders, catalog edits and settings are in memory and reset on reload. Demo order IDs begin after PN-1042 and are shared with the admin order list in the same session. Use sample personal information only.

## Boundaries of this design

This is a client design, not a live commerce system. Admin routes are intentionally open; real authentication, authorisation, verification, payment, courier services and notifications must be added during backend implementation. Client route guards are not a security boundary.

The sample catalog covers all 11 categories. Product stock, prices, reviews and illustrations are demo content. BIS certificate references, material, dimensions, SKU, weight, offer expiry/usage, shipping rules and notification templates are form-design fields awaiting full persistence and business logic. Checkout implements the fixed member discount and PLAY50; other configured offers and shipping rules are preview-only. Reward conversion and final store policies require owner decisions.

Draft and hidden products are excluded from browsing and purchase. Admin stock changes are reflected by the catalog and checkout checks. The report's GST figure is explicitly a catalog estimate before order discounts; it is not an accounting report. Invoice and refund actions are labelled previews.

Typography is bundled for offline use. Animation respects reduced-motion settings. Forms have native validation and labels, dialogs use native focus management, status updates use toast announcements, and navigation has a mobile drawer and keyboard access.

## Validation

The production build, TypeScript check, 12 commerce/filter tests, and server-render checks for all 42 route templates pass. A browser connection was unavailable during creation, so live interaction, screenshots and responsive visual QA remain unverified.

## Static hosting

Deploy `dist/` after `npm run build`. This uses BrowserRouter: configure your host to serve `index.html` for unknown paths so refreshes on `/admin`, product pages and account routes work. `public/_redirects` supplies the common Netlify/Cloudflare Pages SPA rewrite; configure an equivalent rewrite on other hosts. No hosting was published during this task.
