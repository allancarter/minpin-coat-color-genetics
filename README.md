# 🐾 Min Pin Coat Color Genetics Calculator

**Live app:** https://allancarter.github.io/minpin-coat-color-genetics/

**GitHub repo:** https://github.com/allancarter/minpin-coat-color-genetics

An interactive Punnett square calculator for Miniature Pinscher coat color genetics, covering the **E, A, B, and D loci**. Built as a Progressive Web App (PWA) — installable on Android and iPhone home screens, works fully offline after first visit.

## Features

- 4-locus coat color prediction (E · A · B · D)
- Dynamic Punnett square — only shows loci that vary between offspring
- Fixed loci (including K locus, fixed at Ky/Ky breed-wide) shown as footnotes
- AKC breed standard fault warnings
- Facebook share button (copies results to clipboard)
- Fully offline-capable via service worker
- Installable as a home screen app on Android and iOS

## Coat Colors Predicted

| Color | Genotype Requirements |
|---|---|
| Black & Rust | E_, at/at, B_, D_ |
| Chocolate & Rust | E_, at/at, bb, D_ |
| Blue & Rust | E_, at/at, B_, dd |
| Isabella & Rust | E_, at/at, bb, dd |
| Stag Red | E_, ay/_ |
| Clear Red | ee |

## Deploying to GitHub Pages

### Step 1 — Create the repository

1. Log into [github.com](https://github.com)
2. Click **+** → **New repository**
3. Name it `minpin-genetics` (or whatever you like)
4. Set it to **Public**
5. Click **Create repository**

### Step 2 — Upload the files

You need to upload these 5 files:

```
index.html
manifest.json
sw.js
icon-192.png
icon-512.png
```

**Option A — GitHub web interface (easiest):**
1. On your new repo page, click **Add file** → **Upload files**
2. Drag all 5 files into the upload area
3. Click **Commit changes**

**Option B — Git command line:**
```bash
git clone https://github.com/YOUR_USERNAME/minpin-genetics.git
cd minpin-genetics
# Copy your 5 files into this folder, then:
git add .
git commit -m "Initial release"
git push
```

### Step 3 — Enable GitHub Pages

1. In your repository, go to **Settings** → **Pages** (left sidebar)
2. Under **Source**, select **Deploy from a branch**
3. Branch: **main** · Folder: **/ (root)**
4. Click **Save**

GitHub will build and deploy your site. After about 60 seconds, your app will be live at:

```
https://YOUR_USERNAME.github.io/minpin-genetics/
```

### Step 4 — Install as an app (optional)

**Android (Chrome):**
- Visit the URL above in Chrome
- Tap the menu (⋮) → **Add to Home screen**
- Or wait for the automatic install banner to appear

**iPhone (Safari):**
- Visit the URL in Safari
- Tap the Share button (box with arrow)
- Tap **Add to Home Screen**
- Tap **Add**

The app icon will appear on your home screen and open full-screen, just like a native app. It works offline after the first visit.

## Updating the App

When you make changes to the calculator:

1. Update `index.html` with your changes
2. In `sw.js`, increment the cache version number:
   ```js
   const CACHE_NAME = 'minpin-genetics-v2'; // bump this
   ```
3. Upload the updated files to GitHub
4. GitHub Pages will redeploy automatically within ~60 seconds
5. Users will get the update on their next visit (the service worker updates in the background)

## Locus Reference

| Locus | Gene | Effect |
|---|---|---|
| E | Extension | ee = Clear Red (masks all); E_ = other loci expressed |
| A | Agouti | at/at = tan points (rust); ay/_ = Stag Red |
| B | Brown | BB/Bb = black pigment; bb = chocolate, liver nose |
| D | Dilution | D_ = full color; dd = dilutes black→blue, choc→isabella |
| K | Dominant Black | Fixed at Ky/Ky in all Min Pins; allows A locus expression |

## Notes

- All breed-standard Min Pins are `at/at` at the A locus
- The K locus is fixed at `Ky/Ky` breed-wide and is not shown in the calculator
- Blue and Isabella are disqualifying faults per AKC breed standard
- A red or stag red dog with `bb` will have a liver/brown nose — an AKC fault
