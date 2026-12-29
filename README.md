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

## Database

`supabase/booking_requests.sql` is already applied. Supabase pauses free projects that go unused. If the admin page cannot load, open the Supabase dashboard and restore the project.

Saved requests appear in the admin page. The site does not send email alerts.

## Where things are

- `src/pages`: public pages
- `src/admin`: admin page
- `src/content.ts`: default text and media, and how saved content loads
- `src/routes.json`: page titles and descriptions for search engines
