This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Storefront and catalog

The storefront catalog is defined by the `Product` type and demo seed data in `data/product.ts`. The admin page at `/admin` supports creating, editing, featuring, hiding, and removing products. Product records are persisted in the browser with the `emifex-products-v1` Zustand store and are shared by the shop, collections, search, product detail, and home-page product sections. Product images are supplied as a URL or a path under `public/`.

This is frontend-only demo persistence: browser changes do not sync across devices and the admin route is not authenticated. For production, connect the product-store actions to an API/repository using the existing product shape, add server-side admin authorization, and store uploaded image files in a media service. Contact, custom-design, newsletter, checkout, and payment screens are presentation/validation flows only; connect them to backend endpoints and a payment provider before accepting submissions or orders.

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
