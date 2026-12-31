# A Little New Year Surprise – 2027 ✨

A personalized, interactive, mobile-first New Year 2027 greeting experience built for **Afreen (Dr. Feenu PT)** by **Syed Zaid Ali**.

Designed like a warm digital scrapbook under a midnight starry sky — with soft lavender, blush pink, and champagne gold accents, smooth Framer Motion transitions, an animated opening envelope, an interactive 5-question quiz saved in `localStorage`, a handwritten New Year wishes & duas letter, confetti bursts, canvas fireworks, and a gentle opt-in Web Audio music-box toggle (OFF by default).

## Tech Stack

- **React 18 + Vite + TypeScript**
- **Tailwind CSS v3**
- **Framer Motion**
- **Lucide React**
- **canvas-confetti**
- **Web Audio API** (synthesized ambient music box — zero external MP3 dependencies)
- **LocalStorage** (no backend, no login, no database)

## Personalization

All names, dates, story milestones, quiz questions, wishes, and captions live in **one file**:

- [`src/config/surpriseConfig.ts`](src/config/surpriseConfig.ts)

Edit the top block to change any personal detail:

```ts
myName: 'Syed Zaid Ali',
herName: 'Afreen',
herNickname: 'Dr. Feenu PT',
herDegree: 'Bachelor in Physiotherapy',
friendshipStarted: 'April 2026',
plannedMeetingDate: '5 January 2027',
platform: 'Snapchat',
year: 2027,
```

## Local Development

```bash
npm install
npm run dev
```

To verify TypeScript types and create a production build:

```bash
npm run lint
npm run build
npm run preview
```

## Environment Variables (Optional Google Drive + Sheets Saving)

By default, answers stay only in the visitor's browser (`localStorage`).

To automatically save her answers inside a folder in **your Google Drive** as a spreadsheet (downloadable as **Excel `.xlsx`**):

1. Open [script.google.com](https://script.google.com) and click **New project**.
2. Replace everything in `Code.gs` with the contents of [`google-apps-script/Code.gs`](google-apps-script/Code.gs) and click **Save**.
3. Select **`setupDriveFolderNow`** from the toolbar dropdown and click **Run** once to grant Google Drive & Sheets access (this immediately creates the **`New Year 2027 - Afreen Answers`** folder and **`Afreen 2027 Quiz Responses`** spreadsheet in your Drive).
4. Click **Deploy → New deployment**:
   - **Type:** Web app
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Click **Deploy** and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).
6. For local testing, copy `.env.example` to `.env` and set:
   ```env
   VITE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```
7. On **Vercel** (Settings → Environment Variables) or **Render** (Environment), add `VITE_SHEET_WEBHOOK_URL` with that same URL, then redeploy.

To download answers as Excel anytime: open **`Afreen 2027 Quiz Responses`** inside Google Drive → **File → Download → Microsoft Excel (.xlsx)**.

## Deploy to Vercel (Primary Target)

1. Push this project folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Vercel will automatically detect **Vite** (configured in `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**.
6. Share the live `.vercel.app` link on Snapchat or WhatsApp! (Open Graph preview metadata is already configured in `index.html`.)

## Deploy to Render (Secondary Target)

1. Push this project to a GitHub repository.
2. Go to [render.com](https://render.com) → **New +** → **Static Site**.
3. Connect your GitHub repository.
4. Configure:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
5. Under **Redirects/Rewrites**, add:
   - **Source:** `/*`
   - **Destination:** `/index.html`
   - **Action:** `Rewrite`
6. Click **Create Static Site**.

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── config/
│   │   └── surpriseConfig.ts      # Single personalization config
│   ├── hooks/
│   │   ├── useLocalStorage.ts     # Safe typed LocalStorage hook
│   │   └── useMusic.ts            # Music toggle hook (OFF by default)
│   ├── utils/
│   │   ├── ambientMusic.ts        # Gentle Web Audio API music-box synth
│   │   └── confetti.ts            # Pastel celebration confetti helpers
│   ├── components/
│   │   ├── StarryBackground.tsx   # Stars, aurora glow & drifting hearts
│   │   ├── MusicToggle.tsx        # Minimal floating music toggle pill
│   │   ├── ScrollProgress.tsx     # Delicate top scroll progress hairline
│   │   ├── FireworksCanvas.tsx    # Pastel fireworks canvas for finale
│   │   ├── WelcomeSection.tsx     # Section 1: Animated envelope intro
│   │   ├── StoryTimeline.tsx      # Section 2: Story timeline + calendar card
│   │   ├── LittleThingsSection.tsx# Section 3: 4 animated appreciation cards
│   │   ├── QuizSection.tsx        # Section 4: 5-question interactive quiz
│   │   ├── WishesLetter.tsx       # Section 5: Handwritten digital letter
│   │   ├── SpecialDateCard.tsx    # Section 6: 05 Jan 2027 memory card
│   │   └── FinalSection.tsx       # Section 7: Fireworks finale & replay
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
├── vercel.json
└── vite.config.ts
```

## Notes

- Music is **OFF by default** and starts only when the visitor taps the **Music** button in the top-right corner.
- Quiz answers and interaction progress are saved strictly on the visitor's own device via `localStorage` and can be cleared anytime with **Experience Again ↻** or **Change answers**.
- Respects `prefers-reduced-motion` for comfortable viewing.
