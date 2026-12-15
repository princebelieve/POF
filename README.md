# POF Collections

POF Collections is a Nigerian kidswear storefront and content-managed shop. The project is organized as a React/Vite client and an Express/MongoDB API. It uses Paystack for NGN payments.

## Store features

- Responsive storefront, search, product pages and category browsing
- Basket, wishlist, comparison, customer accounts and checkout
- Paystack transaction initialization, server-side verification and signed webhooks
- Admin dashboard for products and images, category management, orders, delivery zones, site appearance, editable policy pages and blog posts
- POF product catalogue seeded from the supplied product photos

## Run locally

1. Copy `server/.env.example` to `server/.env` and set `MONGO_URI`, `JWT_SECRET`, `ADMIN_EMAILS` and a Paystack test key.
2. Install the workspace packages with `npm install` at the project root.
3. Start the API with `npm run server:dev`.
4. In `client/.env`, set `VITE_API_URL=http://localhost:4000`.
5. Start the storefront with `npm run dev` and open the Vite URL.

On first database connection, the API adds the initial POF catalogue, shop categories, journal articles and store settings. It only inserts missing products and will not reset existing product edits.

## Admin account

Set the owner email in `ADMIN_EMAILS`. Register an account with that address through `/sign-up`; admin addresses are assigned the admin role and can sign in at `/admin`. Customer email confirmation and password reset messages require the optional Gmail API settings.

## Production deployment

- Deploy `client` to Vercel and set `VITE_API_URL` to the public API URL at build time. Set `PUBLIC_SITE_URL` and `API_URL` for product/article share previews and the dynamic sitemap.
- Deploy `server` as a Node service with `npm install` and `npm start`. Configure the server variables from `server/.env.example`, including `CLIENT_URL`, `MONGO_URI`, `JWT_SECRET` and `PAYSTACK_SECRET_KEY`.
- Configure the Paystack webhook URL as `https://YOUR-API-DOMAIN/api/webhook` and subscribe to `charge.success`.
- Use Paystack test keys for sandbox checkout. Replace them with the live secret key only after the business account is ready for live payments.
- Set up Cloudflare R2 before using image uploads in the admin dashboard. Local starter photos are served from the client; uploaded product, blog and banner images use R2.
- Set delivery charges and delivery estimates in **Admin → Shipping settings** before launch. The starter Nigeria delivery option has a zero charge because no courier rate was provided; checkout displays its delivery note so the charge can be configured here.

The client uses `VITE_API_URL` to reach the API. Do not put server secrets or the Paystack secret key in any `VITE_` variable.
