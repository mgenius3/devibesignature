# De Vibe Signature

Website for De Vibe Signature: hotel, restaurant and lounge at 35 Diya Street, Gbagada, Lagos.
Built with Next.js 16, React 19 and Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run build` then `npm start` | Production build and server |
| `npm test` | Tests for dates, prices and booking checks |
| `npm run lint` / `npm run typecheck` | Code checks |

## Before you launch

Everything marked `sample: true` is made up and shows a "Sample" tag on the site. Replace the details, then set
`sample: false` to remove the tag.

| What | File |
|---|---|
| Phone, WhatsApp, email, check-in and check-out times | `src/content/site.ts` |
| Rooms, prices, sizes and features | `src/content/rooms.ts` |
| Extras and their prices | `src/content/extras.ts` |
| Offers and codes | `src/content/offers.ts` |
| Hotel amenities | `src/content/amenities.ts` |
| Photos, with their credits | `src/content/photos.ts` and `src/assets/photos/` |

Empty phone, WhatsApp, email and time values stay hidden. The photos are illustrative stock pictures, except the two
of Lagos. Set `illustrative: false` when you add your own. The gallery page also says its photos are illustrative, so
update that line in `src/app/gallery/page.tsx`.

## Receiving booking requests

The booking page sends a request. It does not take payment or check live availability.

1. Copy `.env.example` to `.env.local` and fill in the three values. Requests are then emailed through
   [Resend](https://resend.com), which needs a verified sending domain.
2. Set `whatsapp` in `src/content/site.ts` to also give guests a pre-filled WhatsApp message.

Until one of these is set, the last step tells the guest that the hotel has not received the request, and asks them to
copy it and send it on Instagram.

Prices are recalculated on the server, so a changed page or link cannot change the total you receive.
