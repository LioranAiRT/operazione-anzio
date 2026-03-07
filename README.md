# 🕵️ Operazione Anzio — Missione 2026

> *Official mission dashboard for a 17-person family vacation to Anzio, Italy — June 17-27, 2026.*

![Status](https://img.shields.io/badge/status-CLASSIFIED-red?style=flat-square)
![Operatives](https://img.shields.io/badge/operatives-17-blue?style=flat-square)
![Nights](https://img.shields.io/badge/nights-10-green?style=flat-square)
![PWA](https://img.shields.io/badge/PWA-enabled-blueviolet?style=flat-square)

A fully themed, interactive vacation planning dashboard built as a spy-ops HQ. Designed for mobile-first use with PWA support, real-time countdown, collaborative planning tools, and a whole lot of Italian flair.

🔗 **Live:** [anzio.lioran.org](https://anzio.lioran.org)

---

## ✨ Features

### 🕹️ Core Dashboard
- **Mission Countdown** — live countdown to departure day with animated timer
- **Identity System** — personalized experience per family member with optional PIN security
- **PWA Support** — installable on iOS/Android with offline caching and bottom navigation bar

### 📊 9 Main Sections

| Tab | Description |
|-----|-------------|
| ☀️ **Meteo** | 10-day weather forecast for Anzio with daily breakdowns |
| 👥 **Agenti** | Operative profiles, neural family map, fun zone & motivational board |
| 📋 **Quartiere Generale (HQ)** | Mission control center with 7 sub-tabs |
| 🏥 **Survival Calculator** | Travel essentials calculator (sunscreen, snacks, patience) |
| 🕵️ **Intel** | Curated intelligence about Anzio — beaches, restaurants, tips |
| 🇮🇹 **Italiano** | Survival Italian phrases with audio pronunciation |
| 🎮 **Giochi** | "Most Likely To" party game with randomized questions |
| 🗺️ **Guida Turistica** | Tourist guide with attractions, routes, and recommendations |
| 🤖 **AI** | AI-powered vacation assistant |

### 📋 HQ Sub-Tabs (Quartiere Generale)
- **📍 Ghid** — Tourist guide with attractions, restaurants, beaches, markets
- **📅 Planificator** — Daily planner for all 10 days (persistent, per-day notes)
- **📝 Notițe** — Shared notes board for quick memos
- **🤡 Propuneri** — Activity proposal system with voting per day
- **💰 Buget** — Shared budget tracker with EUR/RON/GBP conversion
- **⚙️ Logistică** — Pre-departure checklist and logistics info
- **Admin** — Admin panel (restricted access) with stats, exports, broadcasts, PIN reset manager

### 📝 Questionnaire
- Separate page for each family member to fill in preferences
- Auto-identity recognition (skips login if already identified)
- Submits data to Google Sheets with localStorage fallback

### 🔐 Security
- **Identity Confirmation** — returning users confirm their identity on each visit
- **Mandatory PIN Enforcement** — once a PIN ("Ac de Siguranță") is set, it becomes mandatory with no bypass paths; session is blocked until correct PIN is entered
- **Session Enforcement** — main content is hidden (opacity-blocked) until authenticated; periodic checks prevent dev tools bypass
- **Admin Access** — password-protected admin zone for dashboard owner
- **Admin PIN Reset** — admin can reset any user's forgotten PIN from the admin panel
- **Delete Protection** — destructive actions require a separate password

---

## 👨‍👩‍👧‍👦 The Operatives

| Family | Members |
|--------|---------|
| **Soiman** | Paul ☕, Roxana 🌺, Adela 🌟, Cezar ⚔️ |
| **Beta** | Ionuț 💰, Cristina 👑, Medeea 👶 |
| **Cochiorca — Lidia** | Lidia 🦋 |
| **Duma** | Cornel 🔧, Anamaria 🏡, Antonia 🔥, Amir 🚀, Aida 🗣️ |
| **Cochiorca — Dani & Angi** | Daniel 🇮🇹, Angi 💃 |
| **Cochiorca — Madalin & Paula** | Madalin 🏗️, Paula 🌸 |

---

## 🛠️ Tech Stack

- **Frontend:** Vanilla HTML, CSS, JavaScript (no frameworks)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) (CDN)
- **Fonts:** Space Grotesk, JetBrains Mono, DM Sans (Google Fonts)
- **PWA:** Service Worker + Web App Manifest
- **Hosting:** [Vercel](https://vercel.com/)
- **Data:** localStorage (client-side persistence)
- **Questionnaire Backend:** Google Sheets (via Apps Script)

---

## 📂 Project Structure

```
operazione-anzio/
├── index.html              # Main dashboard (~3080 lines)
├── app.js                  # Application logic (~4660 lines)
├── questionario.html       # Questionnaire page (~1030 lines)
├── manual.html             # User manual (full version)
├── manual-whatsapp.html    # User manual (WhatsApp-friendly compact version)
├── sw.js                   # Service Worker (PWA)
├── manifest.json           # PWA manifest
├── vercel.json             # Vercel routing config
├── favicon.svg             # App icon
├── README.md               # This file
└── Context/                # Planning documents & context files
```

---

## 🚀 Getting Started

1. **Clone the repo:**
   ```bash
   git clone https://github.com/LioranAiRT/operazione-anzio.git
   ```

2. **Serve locally:**
   ```bash
   # Any static file server works
   npx serve .
   # or
   python -m http.server 8000
   ```

3. **Open in browser:**
   ```
   http://localhost:8000
   ```

No build step, no dependencies, no package.json. Pure vanilla web.

---

## 💾 Data Persistence

All data is stored in the browser's `localStorage`:

| Key | Purpose |
|-----|---------|
| `anzio_username` | Current user identity |
| `anzio_pin_{name}` | User PIN (optional) |
| `anzio_planner` | Daily planner data |
| `anzio_notes` | Shared notes |
| `anzio_propuneri` | Activity proposals & votes |
| `anzio_budget` | Budget entries |
| `anzio_checklist` | Logistics checklist |
| `anzio_questionnaire` | Questionnaire responses |
| `anzio_admin_broadcasts` | Admin broadcast messages |
| `anzio_broadcast_dismissed` | Dismissed broadcast IDs |

> **Note:** All data is per-device/per-browser. Data entered on one device does not sync to another. Use the Export/WhatsApp features to share data across devices.

---

## 📱 PWA Features

- Installable on mobile devices (Add to Home Screen)
- Standalone display mode (no browser chrome)
- Portrait-primary orientation
- Quick-access bottom navigation bar with 5 shortcuts
- Offline-capable via Service Worker caching

---

## 🎨 Design

- **Theme:** Dark spy/military ops aesthetic with stone/amber color palette
- **Typography:** Space Grotesk (headings), JetBrains Mono (mono), DM Sans (body)
- **Effects:** Glassmorphism cards, gradient accents, smooth transitions
- **Responsive:** Mobile-first, wrapping tabs, adaptive layouts

---

## 📄 License

This is a personal family project. Not intended for public use or distribution.

---

<p align="center">
  <em>Construit cu 🤌 by The de Soimans Intelligence Agency</em><br>
  <em>Powered by ☕ espresso & 🍷 wine</em><br>
  <em>Last updated: March 2026 • v2.0</em>
</p>
