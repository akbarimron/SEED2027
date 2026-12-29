# S.E.E.D. 2027 website

Sustainable Ideas through Education, Engineering, and Design. January 13–15, 2027, Universitas Pendidikan Indonesia, Bandung.

Built with React 19, React Router, Motion and Vite.

## Run it

```
pnpm install
pnpm dev
```

`pnpm build` writes the finished site to `dist/`.

## Change the content

All text and data live in `src/data/`. No page code needs to change.

| File | What it holds |
| --- | --- |
| `event.js` | Dates, registration link, guideline, map, contacts, about text, stages |
| `competition.js` | Categories, scoring, fees, awards, document requirements, terms |
| `program.js` | Three-day agenda, parallel sessions, competition rooms |
| `people.js` | Speakers, committee, welcome letters |
| `teams.json` | Participating teams, with a one-sentence description in `blurb` |
| `travel.js` | Hotels, routes to UPI, venue photos |
| `logos.js` | Sponsor, organizer and university logos, with files in `public/img/logos/` |

Team photos are in `public/img/teams/` as `<id>.webp` (large) and `<id>-sm.webp` (560 px wide). To add a missing photo, save both files and set `photo` to that id in `teams.json`.

Never add participants' email addresses, phone numbers or birth dates to these files: everything here is public.

## Deploy

The site runs on Vercel. `vercel deploy --prod` publishes a new version. `vercel.json` sends every address to the app, so links such as `/program?day=2` open directly.
