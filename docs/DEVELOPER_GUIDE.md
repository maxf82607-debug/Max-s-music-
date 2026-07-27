# Max Fire Music v2.0 - Developer & Architecture Guide

## 1. Environment Requirements
- Node.js: >= 20.x
- npm: >= 10.x
- Java JDK: Zulu JDK 17 (for Capacitor Android builds)
- Android SDK: API Level 34 (Android 14)
- Capacitor CLI: v6.x

## 2. Project Architecture Overview
Max Fire Music is engineered with React 18, TypeScript, Tailwind CSS, Web Audio API, and Firebase.

### Tech Stack:
- **Frontend SPA**: React 18 + Vite + Lucide Icons + Framer Motion
- **Native Android Engine**: Capacitor 6.0 (`@capacitor/android`, `@capacitor/core`, `@capacitor/status-bar`)
- **Audio DSP Engine**: Web Audio API with 10-Band EQ Parametric Filters & Crossfade Engine
- **Music Catalog**: Decentralized Audius REST Endpoints + Local MP3 Indexer
- **AI Core**: Gemini 2.5 Sound Insights & Speech-to-Text Voice Command Engine
- **Backend Infrastructure**: Firebase Authentication, Cloud Firestore, Firebase Storage, and Security Rules

## 3. Getting Started

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```

### Running Static Type Checks & Linter
```bash
npm run lint
```

### Production Build Verification
```bash
npm run build
```

### Capacitor Android Sync
```bash
npx cap sync android
```
