# Priyabrata Sahu — Cinematographer

A personal portfolio for Priyabrata Sahu (Dablu), built with Next.js, React, TypeScript, and Tailwind CSS.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Production

```bash
npm run build
npm start
```

Set `NEXT_PUBLIC_SITE_URL` to the canonical site URL when deploying outside Vercel. Vercel deployments use the platform-provided production URL when the variable is not set.

## Content

The portfolio currently presents confirmed biography, commercial cinematography practice, camera details, and public Instagram contact. All copy lives in `src/app/content.ts` and `src/app/page.tsx`. Do not add project names, clients, awards, dates, or locations without confirmation.

The loops in `public/film/` are cut from Dablu's own shoots. To change one, replace its `.mp4` and matching `.jpg` poster and keep the file name. The stills in `public/photo/` are listed in `photoRows` in `src/app/content.ts`; clicking any film or photo opens the Drive folder set in `filmsUrl`. Titles describe the footage; brand, client and artist names are left out until confirmed.

## Motion

Layout and motion follow the supplied reference recording: a stepped loader, hero montage, sheared tiles, a pinned four-slide reel, words rising line by line, counters, drifting rows, and a glowing cursor. The reference's footage, logos, and unverified claims are not reused.

`src/app/components/motion.tsx` drives reveals, counters, video playback, and the cursor. Footage plays only near the viewport. With reduced motion requested, footage and animation stay still and all content is visible.
