# Deepak & Athira: Evening Reception Invitation

A mobile-first invitation in English, built with React and Vite (same setup as RSVP-AATHIRA).
The theme is a night of lamps, because Deepak means "lamp": plum, marigold, brass and blush. Fonts: Kalnia and Alegreya Sans.

- **Opening page:** a small lamp with the names. **Open invitation** makes its flame fill the screen, then clear. A link ending in `#letter` (or `#date`, `#venue`) skips it.
- **Hero:** the couple's photo is the flame of a brass lamp, with rising embers. The names slide in letter by letter and part as the page scrolls.
- **Letter:** the printed card's wording, translated from Malayalam.
- **Date reveal:** a wall of unlit lamps. Tapping lights the ones that spell the date, then shows the full date, countdown and calendar buttons. The date is hidden everywhere else, including the link preview, until then.
- **Where and when:** the thalikettu at Guruvayur, the wedding celebration at M. D. Convention Centre (from the bride's card), then the evening reception.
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

Put a track in `public/audio/` and list it in `music.files` in `src/data/wedding.js`. It starts when the guest opens the invitation.
With no track listed, the music button is hidden.

## Hosting

Deploy `dist/` to any static host. After hosting, change `og:image` in `index.html` to an absolute URL so WhatsApp shows the preview.
