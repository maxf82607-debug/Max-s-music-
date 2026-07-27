# 🔥 Max Fire Music v2.0 (Release Candidate 1 - RC1)

> **High-Definition Music Streaming, Decentralized Discovery, AI Voice Assistant, & Native Android Engine**

Max Fire Music is a next-generation full-stack music streaming platform built with **React 18**, **TypeScript**, **Tailwind CSS**, **Capacitor 6 Android**, **Firebase**, and **Gemini AI**.

---

## 🌟 Key Features

### 🎧 User Experience & Audio DSP
- **HD Streaming Engine**: Streaming catalog powered by decentralized Audius discovery nodes with seamless failover.
- **10-Band Parametric Equalizer**: Custom audio equalizer with presets (Bass Boost, Vocal, Electronic, Rock, Acoustic, Flat) and 3D Spatializer.
- **Crossfade & Gapless Playback**: Adjustable crossfade duration (0s - 12s) and Web Audio API DSP filters.
- **Offline Library & MP3 Player**: Authorized offline downloads stored locally with offline playback capability.
- **Sync Lyrics**: Real-time line-by-line synchronized lyric display.

### 🤖 Max Fire AI Engine
- **Voice Search Assistant**: Hands-free voice commands to play songs, artists, genres, or liked songs.
- **Gemini Sound Insights**: Automated listening analysis, daily mood boards, and smart genre recommendations.

### 📱 Native Android & Capacitor
- **Background Media Playback**: System notification controls, lock screen media controls, and Bluetooth integration.
- **Responsive Layout**: Designed for phones, tablets, foldables, and desktop viewports.

### 👑 Artist Portal & Admin SRE Console
- **Artist Portal**: Upload tracks, manage album releases, monitor analytics, and request verification.
- **Admin SRE Dashboard**: SRE telemetry, streaming success rate monitoring, rate limit protection, Crashlytics exception feeds, and security audit logs.
- **Automated Test Suite**: Built-in QA runner executing 100% of security, rate limiting, and playback assertions.

---

## 📁 Project Architecture

```
/
├── .github/workflows/ci-cd.yml   # GitHub Actions Production CI/CD Pipeline
├── android/                      # Capacitor Native Android Project (API Level 34)
├── docs/                         # Production Guides, Security Policy & Checklists
│   ├── ADMIN_GUIDE.md
│   ├── ARCHITECTURE.md
│   ├── ARTIST_GUIDE.md
│   ├── DEPLOYMENT_GUIDE.md
│   ├── DEVELOPER_GUIDE.md
│   ├── FIREBASE_SETUP_GUIDE.md
│   ├── PRIVACY_POLICY.md
│   ├── RELEASE_CANDIDATE_SUMMARY.md
│   ├── RELEASE_CHECKLIST.md
│   ├── TERMS_OF_SERVICE.md
│   └── TROUBLESHOOTING.md
├── scripts/                      # Deployment, Backup & Bundling Shell Scripts
├── src/
│   ├── admin/                    # Admin Dashboard & SRE Telemetry Console
│   ├── ai/                       # Voice Search Engine & Gemini Sound Insights
│   ├── artist/                   # Artist Upload Portal & Analytics
│   ├── components/               # Audio Player, Equalizer, Modals & UI Controls
│   ├── i18n/                     # Localization Dictionary (EN, FR, ES, PT, AR)
│   ├── services/                 # Audio DSP, Security, Audit Logs, SRE Telemetry
│   └── views/                    # Primary Application Views (Home, Search, FireMix)
├── firestore.rules               # Hardened Production Firestore Rules
└── storage.rules                 # Production Firebase Storage Security Rules
```

---

## 🚀 Quick Start Guide

### 1. Installation
```bash
npm install
```

### 2. Development Mode
```bash
npm run dev
```

### 3. TypeScript Type-Checking & Lint
```bash
npm run lint
```

### 4. Build Production Web Distribution
```bash
npm run build
```

### 5. Sync Native Android Engine
```bash
npx cap sync android
```

---

## 🛡️ Security & Compliance
- **Firestore Security Rules**: Role-based data access enforcing strict user and artist ownership (`firestore.rules`).
- **Input Sanitization & Rate Limiting**: Built-in sliding window rate limiter and XSS sanitization (`src/services/securityService.ts`).
- **Audit Logging**: Tamper-resistant log recorded in `src/services/auditLogService.ts`.
- **Copyright Policy**: DMCA takedown handling and authorized upload enforcement.

---

## ✅ Release Candidate Checklist (RC1)

```text
🔥 Max Fire Music v2.0
Production Ready
Release Candidate (RC1)
```

- [x] React Application Builds Successfully (`npm run build`)
- [x] TypeScript & Linter Verification (`npm run lint` - 0 errors)
- [x] Automated QA Test Suite Executed (100% Passed)
- [x] Firebase Security & Storage Rules Hardened
- [x] Android Capacitor Sync & Gradle Build Configured
- [x] Multi-Language i18n Configured (English, French, Spanish, Portuguese, Arabic)
- [x] Production Documentation Complete in `docs/`
