# Rivaado

Website for Rivaado bespoke tailoring. React, Vite, Tailwind and Supabase, hosted on Vercel.

## Run it

```sh
npm install
npm run dev
npm run build
```

## Change the site without code

Open `/admin`, sign in, and choose a tab:

- **Bookings:** requests from the booking form
- **Looks:** garments and accessories, each with extra photos and videos
- **Photos & videos:** the homepage gallery and the main pictures
- **Text & contact:** homepage text, contact details, social links and reviews

## One-time setup

Run `supabase/booking_requests.sql` in the Supabase SQL Editor. Until then, the booking form offers email instead.

Saved requests appear in the admin page. The site does not send email alerts.

## Where things are

- `src/pages`: public pages
- `src/admin`: admin page
- `src/content.ts`: default text and media, and how saved content loads
- `src/routes.json`: page titles and descriptions for search engines
