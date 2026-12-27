# Deepak & Athira: Evening Reception Invitation

A mobile-first invitation in English, built with React and Vite (same setup as RSVP-AATHIRA).
The theme follows the client's printed card (`content_client/`): misty sky, terracotta mandapam, jasmine and olive ink. The sky then falls to dusk for the lamp-lit date reveal. Fonts: Kalnia and Alegreya Sans.
The earlier all-lamp design is saved in `backups/lamp-design-2026-12-26/`.

- **Opening page and hero:** the card's cover. **Open invitation** makes the couple's photo rise like a sun behind the mandapam. A link ending in `#letter` (or `#date`, `#venue`) opens it straight away.
- **Letter:** the printed card's wording, translated from Malayalam, under a jasmine garland.
- **Dusk:** the sky darkens into the lamp wall.
- **Date reveal:** a wall of unlit lamps. Tapping lights the ones that spell the date, then shows the full date, countdown and calendar buttons. The date is hidden everywhere else, including the link preview, until then.
- **Where and when:** thalikettu, wedding celebration and evening reception as three equal panels, under morning, midday and evening skies.
- **Photos** (from RSVP-AATHIRA).

## Edit

All text, dates, links and photos are in `src/data/wedding.js`. The lamps draw whatever two-digit `date.day` is set there.
Colours and fonts are at the top of `src/styles.css`.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Music

`public/audio/song1.m4a` starts at 0:33 when the guest opens the invitation, and loops back to 0:33.
Change the track or start time under `music` in `src/data/wedding.js`. With no track listed, the music button is hidden.

## Hosting

Deploy `dist/` to any static host. After hosting, change `og:image` in `index.html` to an absolute URL so WhatsApp shows the preview.
