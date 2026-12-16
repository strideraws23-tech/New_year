# Merry & Mysterious

A personal Christmas and New Year card built as a small narrative website. It has five rooms: festive nonsense, a cookie-thief mystery, a cozy-creepy haunting, a shayari corner, and the genuinely heartfelt wishes.

The same experience can be switched to a Valentine theme by opening:

```text
http://localhost:5173/?occasion=valentine&to=Alex&from=Sam
```

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To check the production build locally:

```bash
npm run build
npm run preview
```

## Make it personal

Edit `src/config.js`:

```js
export const siteConfig = {
  recipient: 'Bestie',
  sender: 'Your Favourite Human',
}
```

You can also personalize it from the URL without changing any files:

```text
http://localhost:5173/?to=Alex&from=Sam
```

The recipient appears in the hero, globe plaque, mystery, ghost, shayari dedication, wishes, and letter. The sender signs the letter and footer.

## What is inside

- **Cheer** — snow globe, nice-list audit meter, and a cracker joke dispenser.
- **Mystery** — a three-suspect cookie case with clues, wrong-accusation feedback, and confetti when you catch the culprit.
- **Spooks** — a haunted door, a friendly ghost, and five cozy-creepy hauntings.
- **Shayari** — romantic, cute, wishing, and majak-udana shayari in a four-mood switcher with a surprise button.
- **Wishes** — a name-driven sweet-and-romantic wish generator, a quote carousel, a personal letter, a make-a-wish button, forever coupons, and a signable bestie attachment certificate.

## Styling notes

Tailwind CSS v4 is loaded through `src/index.css`. The site's visual system, custom fonts, animations, and responsive layout live in `src/App.css`. Fonts are self-hosted in `public/fonts/`, so the page does not need a runtime connection to Google Fonts.

Reduced-motion preferences disable snow, marquee movement, confetti, and reveal transitions.
