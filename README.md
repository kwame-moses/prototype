# Northern Music · Interactive prototype

A clickable prototype of **Northern Music**, a streaming platform for music from Northern Ghana.
It was built for showing the idea to the business owners and getting their approval.

> **Demonstration only.** Every artist, song, album, statistic, user and payment here is fictional.
> The music is synthesised in the browser. There is **no backend, no database, no real sign-in and no real payment**.
> Nothing you type is saved or sent anywhere. Prices (GH₵10/month, GH₵100/year) are proposed, not final.
> No artist royalty percentage is shown as final.

## What's inside

| Address | What it shows |
|---|---|
| `/#/` | Listener app: home, discover, search, genres, artists, songs, albums and EPs, playlists, library, sign in, profile, Premium and a mock checkout. The bar at the top switches between Guest, Free and Premium. |
| `/#/?plan=premium` | Listener app starting as a Premium listener (also `?plan=guest`). |
| `/#/studio` | Artist Studio: stats, my music, submitting a single, EP or album with rights per track, audience, earnings, profile, and the new-applicant view. |
| `/#/admin` | Admin Console: review queue, artists, listeners, catalogue, subscriptions, payments, reports and audit log, roles. Switch role at the top. |
| `/#/brand` | Brand guide: colours, type, patterns, logo. |
| `/#/phone` | The listener app inside a phone-sized frame, for showing the mobile layout on a laptop. |

The layout adapts to desktop, tablet and mobile. Free listeners hear 30-second previews; Premium plays full songs.

## Run it on Windows

1. Install **Node.js 22 LTS** from https://nodejs.org (pick the "LTS" Windows Installer and accept the defaults).
2. Unzip `northern-music-prototype.zip`, for example to `C:\Projects\northern-music-prototype`.
3. Open **Command Prompt** or **PowerShell** and run:

```bat
cd C:\Projects\northern-music-prototype
node -v
npm install
npm run dev
```

`node -v` should print `v22...` (v20.19 or newer works). `npm run dev` opens the site at http://localhost:5173. Press `Ctrl + C` in the window to stop it.

To build the production version and check it locally:

```bat
npm run build
npm run preview
```

The finished site is written to the `dist` folder, and `npm run preview` serves it at http://localhost:4173.

If PowerShell says "running scripts is disabled", use Command Prompt instead, or run `npm.cmd install` and `npm.cmd run dev`.

## Checking the mobile layout

The site adapts to small Android phones (320–360px), standard phones (375–430px), tablets (768–1024px) and desktops (1280px and up). The responsive rules live in `src/styles/responsive.css`.

To check it on your computer: run `npm run dev`, open http://localhost:5173 in Chrome, press `F12`, then `Ctrl + Shift + M` to turn on the device toolbar. Pick a phone from the list, or type a width such as 320, 360, 390, 430, 768 or 1280. Reload after you change the width.

To confirm a deployed site has the latest version, scroll to the bottom of the listener home page: the footer shows the prototype version (currently **1.3**).

Older phones are supported too: the layout uses plain media queries (no container queries), and the build targets Safari 13+ and Chrome 80+, so iPhone 6s/7/8 on iOS 15 get the phone layout.

To check it on a real phone on the same Wi-Fi: run `npm run dev -- --host`, then open the "Network" address it prints (for example `http://192.168.1.20:5173`) on the phone. Windows may ask to allow Node.js through the firewall; allow it on private networks.

## Deploy to Vercel

**Option A: from GitHub (recommended)**

1. Put this folder in a GitHub repository (on github.com: New repository, then "uploading an existing file", and drag in everything except `node_modules` and `dist`).
2. On https://vercel.com, choose **Add New → Project** and import the repository.
3. Vercel detects Vite. The settings are already in `vercel.json`: Framework **Vite**, Build command `npm run build`, Output directory `dist`.
4. Click **Deploy**. You get a link like `https://northern-music-prototype.vercel.app`.

**Option B: from your computer**

```bat
npm install -g vercel
cd C:\Projects\northern-music-prototype
vercel
vercel --prod
```

Answer the questions with the defaults. The first command makes a preview link; `vercel --prod` publishes the main link.

The site is marked `noindex` so search engines don't list it. To keep it private, turn on **Vercel Authentication** or **Password Protection** under the project's Settings → Deployment Protection.

## Project structure

```
index.html              page shell, fonts, favicon
vercel.json             Vercel build settings
public/favicon.svg      logo mark
src/main.jsx            starts React
src/App.jsx             hash router (#/, #/studio, #/admin, #/brand, #/phone)
src/index.css           page-wide styles
src/apps/ListenerApp.jsx    listener app, demo data and in-browser audio
src/apps/ArtistStudio.jsx   Artist Studio
src/apps/AdminConsole.jsx   Admin Console
src/apps/BrandGuide.jsx     brand guide
src/apps/PhonePreview.jsx   phone-sized frame
src/components/         shared artist portrait and track row
src/styles/             CSS for each app, plus responsive.css for phones and tablets
```

Demo data (genres, artists, songs, albums, playlists, prices) sits at the top of each file in `src/apps/`. Prices are in `PRICE` and the preview length in `PREVIEW_SEC` in `ListenerApp.jsx`.

All artwork is drawn with CSS and SVG, so there are no image files to manage. Fonts (Bricolage Grotesque and Inter) load from Google Fonts, so the first load needs internet.

## Not built yet (on purpose)

Real accounts, a database, music storage and streaming, Mobile Money or card payments, artist payouts and real analytics. Before any of this goes live it needs signed rights and permissions for every song, a privacy review (listener statistics stay grouped, and groups under 50 are hidden), and payment confirmation from the provider's server, never just from the app.
