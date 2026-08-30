# ✨ Royal Nikah Wedding Invitation Website

A luxury, editorial, cinematic digital Nikah wedding invitation website built with **Angular (Standalone Components)**, **TypeScript**, and **SCSS**, designed for **Er. I. Mohamed Aslam Bava & Er. A. Sumaiya Munavara**.

Deployed as a frontend-only static application optimized for **Vercel**.

---

## 💍 Event Information

* **Groom**: Er. I. Mohamed Aslam Bava, B.E. (EIE) — *Senior Software Engineer, Accenture, Chennai* (Son of Janab. Mr. B. Imathudeen & Mrs. I. Pownitha)
* **Bride**: Er. A. Sumaiya Munavara, B.E. (ECE), Aalim(a) — *Associate Software Engineer, Accenture, Chennai* (Daughter of Janab. Mr. S. Abdul Hameed Khan & Mrs. A. Vahitha Banu)
* **Date**: Sunday, 29 November 2026
* **Nikah Ceremony**: 10:30 AM IST onwards (Followed by Wedding Feast / Dawat)
* **Venue**: Raja Prabha Mahal, Gomathipuram, 5th Main Road, Melamadai, Madurai – 625 020

---

## 🌟 Key Features

1. **Gatefold Envelope & Wax Seal Opening Experience**:
   * Interactive luxury gatefold curtains with an embossed antique gold wax seal (`A ♥ S NIKAH`), Bismillah, and couple introduction.
   * Smooth 3D opening animation unfolding into the main invitation and unlocking ambient audio.

2. **Instant Bilingual Switcher (English ⇋ தமிழ்)**:
   * Reactive state management using **Angular Signals** (`LanguageService`).
   * Seamless instant translation of all headings, ceremony details, parents' names, venue, and navigation with zero page reloads.

3. **Dedicated Traditional Tamil Wedding Card (திருமண அழைப்பிதழ்)**:
   * Authentic digital recreation of the traditional printed invitation card using `Noto Serif Tamil` typography and customary Islamic Tamil phrasing.

4. **Live Timezone-Aware Countdown**:
   * Counts down to **29 November 2026, 10:30 AM IST (`Asia/Kolkata`)**.
   * Ornate Islamic timer units (Days, Hours, Minutes, Seconds) with an automatic celebration state when reached.

5. **Client-Side "Add to Calendar"**:
   * Direct native `.ics` file generation and download for Apple Calendar, Outlook, iOS, Android, macOS, and Windows.
   * 1-click Google Calendar template link.

6. **Responsive Google Maps & Navigation**:
   * Framed, responsive Google Maps embed of *Raja Prabha Mahal, Madurai*.
   * Quick-action buttons for Google Maps navigation and 1-click address copy with toast notifications.

7. **Prophetic Marriage Dua Section**:
   * Royal Emerald Velvet card featuring the sacred Prophet's (pbuh) marriage dua in Arabic calligraphy (`بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ`), transliteration, and English/Tamil translations.

8. **Ambient Soundtrack with Web Audio API**:
   * Soothing pentatonic harp and chimes synthesizer powered directly by the Web Audio API — plays gentle ambient background music without relying on external mp3 assets.
   * Browser-compliant: User must tap "Open Invitation" or click the audio icon to start playback.

9. **Mobile-First Floating Action Bar & Web Share API**:
   * Centered floating thumb bar on mobile devices (Directions, Calendar, Share, Language Toggle).
   * Native device share sheet integration with automatic fallback to clipboard URL copy.

---

## 🏗️ Architecture & Component Hierarchy

```text
src/
├── app/
│   ├── components/
│   │   ├── opening/             # Gatefold envelope & gold wax seal opening overlay
│   │   ├── navbar/              # Frosted glass header with language toggle & audio equalizer
│   │   ├── hero/                # Royal emerald showcase card, Bismillah, couple monogram
│   │   ├── invitation-message/  # Traditional parents' invitation letter
│   │   ├── couple/              # Split Groom & Bride credentials and lineage cards
│   │   ├── event-details/       # Date, Time, Venue, and Add to Calendar actions
│   │   ├── countdown/           # Live countdown timer (Asia/Kolkata)
│   │   ├── venue/               # Responsive framed Google Maps & Directions
│   │   ├── tamil-invitation/    # Dedicated traditional Tamil wedding card (திருமண அழைப்பிதழ்)
│   │   ├── dua/                 # Prophetic marriage blessing in Arabic & translations
│   │   ├── family/              # Host blessings from Imathudeen family & friends
│   │   ├── footer/              # Minimalist luxury footer with monogram & social share
│   │   ├── bottom-bar/          # Mobile floating thumb action bar
│   │   └── toast/               # Toast notification center
│   │
│   ├── core/
│   │   ├── data/
│   │   │   └── wedding-content.ts # Verified bilingual data (English & Tamil)
│   │   └── services/
│   │       ├── language.service.ts  # Reactive language state & document metadata
│   │       ├── countdown.service.ts # Timezone countdown calculations
│   │       ├── calendar.service.ts  # Client-side .ics & Google Calendar generator
│   │       ├── audio.service.ts     # Ambient Web Audio synthesizer & player
│   │       ├── share.service.ts     # Web Share API & clipboard copy
│   │       └── toast.service.ts     # Toast notification service
│   │
│   ├── app.ts                   # Root standalone component & scroll observer
│   ├── app.html                 # Vertical storytelling layout
│   └── app.scss                 # Master layout styles
│
├── styles/
│   ├── _variables.scss          # Royal emerald, antique gold, and ivory color tokens
│   ├── _mixins.scss             # Luxury cards, emerald velvet, and button mixins
│   └── _animations.scss         # Fade-up, arch unfold, and particle animations
│
├── styles.scss                  # Global styles, typography, and paper texture
├── index.html                   # SEO tags, OpenGraph metadata, and Google Fonts
└── vercel.json                  # Single-page routing configuration for Vercel
```

---

## 🎨 Design System

* **Royal Emeralds**: `#07231E`, `#0B332B`, `#114B3E`
* **Antique & Champagne Golds**: `#D4AF37`, `#C59B27`, `#F2DE9C`, `#FFF3D1`
* **Luxury Stationery Ivory**: `#FFFFFF`, `#FDFBF7`, `#F8F4EC`
* **Typography**:
  * English Headings: *Cormorant Garamond*, *Playfair Display*, *Cinzel*
  * Tamil Display & Body: *Noto Serif Tamil*, *Noto Sans Tamil*
  * Arabic Calligraphy: *Amiri*, *Noto Naskh Arabic*
  * UI Text: *Inter*, *Outfit*

---

## 🚀 Getting Started

### Prerequisites
* **Node.js**: v18+ (tested on Node v24)
* **npm**: v9+ (tested on npm v11)

### Installation
```bash
npm install
```

### Local Development Server
```bash
npm start
# or
ng serve
```
Open your browser and navigate to `http://localhost:4200/`.

### Production Build
```bash
npm run build
```
Compiled output will be placed in `dist/wedding-invite`.

---

## 🌐 Deploying to Vercel

This repository is pre-configured for zero-config static deployment on **Vercel**:

1. Push this repository to **GitHub** or import the folder in the **Vercel Dashboard**.
2. Select **Angular** as the Framework Preset.
3. Build Settings:
   * **Build Command**: `npm run build`
   * **Output Directory**: `dist/wedding-invite/browser` (or `dist/wedding-invite`)
4. The included `vercel.json` file handles all client-side URL rewrites automatically.

---

## 📄 License

Created with love and duas for the wedding celebration of **Mohamed Aslam Bava & Sumaiya Munavara** (2026).
