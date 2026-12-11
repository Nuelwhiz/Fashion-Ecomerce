This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Storefront and catalog

The storefront catalog is defined by the `Product` type and demo seed data in `data/product.ts`. The `/admin` dashboard includes product, order, customer, activity, cart, checkout, category, and settings pages. Product records support image URL lists, options, discounts, inventory, and publication status; the shared catalog is used by storefront pages. Demo data is persisted in the `emifex-demo-store-v1` Zustand store in the current browser.

The admin demo account is `admin@emifex.test` / `EmifexDemo123!`. Customer registration, role guards, account pages, order creation, inventory changes, activity monitoring, and payment choices are simulations only. Browser-local data is inspectable, not secure, and does not sync across devices or represent real payment processing. Product images are entered as URLs or paths under `public/`; image file upload is not implemented.

For production, connect the store actions to backend APIs/repositories, replace client-side demo authentication with server-side identity and authorization, persist customer/order/catalog data remotely, add media uploads, and integrate a payment provider. Contact, custom-design, and newsletter forms also need backend endpoints before accepting submissions.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
