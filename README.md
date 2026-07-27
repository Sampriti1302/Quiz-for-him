# For Him ❤️

A birthday surprise web game: 27 challenges, a hidden heart with two secret riddles, a private message, and 7 wishes.

## Setup

1. **Add photos** (from your chat) into `public/`:
   - `main-bg.jpg` — temple night photo (main background)
   - `message-bg.jpg` — mall photo (hidden message background)

2. Install and run:

```bash
cd C:\Users\Sampriti\Projects\for_him
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## How it works

- **27 challenges**: 7 memory, 7 quiz, 7 riddles, 6 games — one wrong answer resets the whole game.
- **Hidden heart**: small faint heart (bottom-right). Click it for two secret questions (nickname **pookie**, date **07-06-2026**), then your birthday letter on the mall photo.
- **7 wishes**: after all 27 are correct, he fills seven wishes; they save in the browser (`localStorage`) on that device.

## Customize

Edit questions, answers, and the hidden message in `src/data/content.js`.

## Deploy (optional)

```bash
npm run build
```

Upload the `dist` folder to Netlify, Vercel, or GitHub Pages so he can open a link on his phone.
