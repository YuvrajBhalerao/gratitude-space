# The Gratitude Space 🌷

**A little gratitude, a beautiful life.**

Gratitude Space is a calm, private, browser-based gratitude journaling web application and Progressive Web App (PWA). It helps you build a daily gratitude habit with five-minute guided exercises, a multi-point gratitude list journal, streak tracking, a visual calendar, and curated daily reflections — all stored locally in your browser with zero backend or external dependencies.

---

## ✨ Features

- **My Sanctuary (Dashboard)**
  - Daily reminder hero with quick access to today's gratitude practice
  - Live **Current Streak**, **Best Streak**, and **Days Practised** counters
  - Mini monthly gratitude calendar preview
  - **Words to Live By** daily reflection card with cycling inspiration
- **Daily Gratitude Practice**
  - Rotating 5-minute guided exercises (*Count Your Blessings*, *The Magic Rock*, *Grateful for Someone*, *Gratitude for Your Dreams*, *Appreciate the Ordinary*, *Thank Yourself*)
  - Saves your daily reflection directly in `localStorage` and updates your streak and calendar immediately
- **My Gratitude Journal**
  - Create gratitude topics/titles with as many individual gratitude points as you like
  - Dynamically add and remove individual gratitude points
  - Read full lists in a clean modal reader, edit existing topics and points, or delete entries
  - Live search across titles and gratitude points, date filtering (*All entries*, *This month*, *This year*), and sorting (*Newest first*, *Oldest first*)
- **My Gratitude Calendar**
  - Full interactive monthly calendar with month-by-month navigation
  - Visual indicators for completed gratitude days and today's date
  - Monthly completed day count and overall consistency percentage since your first practice
- **Gratitude & Inspiration Collection**
  - Dedicated library of brief excerpts and original reflections inspired by gratitude literature
- **Privacy-First & Installable PWA**
  - 100% static HTML, CSS, and vanilla JavaScript — no backend, database, account, or API keys required
  - Existing `localStorage` key (`gratitude-space-data-v1`) preserved for seamless data compatibility
  - Installable as a Progressive Web App (`manifest.json` + app icons) with offline caching (`service-worker.js`)
  - Relative asset paths (`./`) compatible with both root domains and GitHub Pages project subpaths

---

## 📁 Project Structure

```text
gratitude-space/
├── index.html              # Main application entry point
├── manifest.json           # PWA web app manifest
├── service-worker.js       # Offline caching service worker
├── README.md               # Project documentation
├── LICENSE                 # MIT License
├── .gitignore              # Git ignore rules
├── css/
│   └── styles.css          # Responsive layout, theme variables, and components
├── js/
│   ├── data.js             # Daily gratitude exercises and quote collection
│   ├── storage.js          # localStorage persistence (gratitude-space-data-v1)
│   └── app.js              # UI rendering, streaks, calendar, journal CRUD, SW registration
└── icons/
    ├── icon.svg            # Vector app icon / favicon
    ├── icon-192.png        # PWA icon (192x192)
    ├── icon-512.png        # PWA icon (512x512)
    ├── icon-maskable-512.png # Maskable PWA icon (512x512)
    └── apple-touch-icon.png  # iOS home screen icon (180x180)
```

---

## 🚀 Running Locally

Because Gratitude Space is a pure static web application, you can run it with any local HTTP server (recommended so the Service Worker and PWA manifest work properly):

### Option 1: Using Python
```bash
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

### Option 2: Using Node.js (`npx serve`)
```bash
npx serve .
```

### Option 3: VS Code Live Server
Open the project folder in VS Code and click **Go Live** using the *Live Server* extension.

> **Note:** Opening `index.html` directly via `file://` works for journaling, streaks, and `localStorage`, though browsers restrict Service Workers (`service-worker.js`) and PWA installation to `http://localhost` or `https://`.

---

## 📸 Screenshots

| Sanctuary Dashboard | Daily Practice |
| :---: | :---: |
| *Add a screenshot of the Sanctuary view here (`screenshots/sanctuary.png`)* | *Add a screenshot of the Daily Practice view here (`screenshots/practice.png`)* |

| My Gratitude Journal | Gratitude Calendar & Mobile |
| :---: | :---: |
| *Add a screenshot of the Journal view here (`screenshots/journal.png`)* | *Add a screenshot of the Calendar or Mobile view here (`screenshots/calendar.png`)* |

---

## 🌐 Deploying to GitHub Pages

All asset URLs, manifest paths, and Service Worker caches use relative paths (`./`), so the app works seamlessly at `https://<your-username>.github.io/<repo-name>/`.

1. Push this repository to GitHub (see setup instructions or use `git push origin main`).
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder, then click **Save**.
5. Wait 1–2 minutes for GitHub Pages to build, then visit `https://<your-username>.github.io/<your-repo-name>/`.

---

## 🔒 Data & Privacy

All journal entries, gratitude points, and daily practice completions are stored locally in your browser via `localStorage` under the key `gratitude-space-data-v1`. Nothing is sent to any external server.

---

## 📄 License

This project is licensed under the [MIT License](./LICENSE).
