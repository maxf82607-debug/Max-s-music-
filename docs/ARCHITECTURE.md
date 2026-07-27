# Max Fire Music v2.0 - System Architecture & SRE Operational Guide

## 1. System Overview
Max Fire Music v2.0 is built on a full-stack, decoupled architecture optimized for mobile (Android Capacitor) and progressive web access.

```
[ Android App / Web SPA ]
       │
       ├──► [ Audio Engine ] ──► Web Audio API / 10-Band EQ / Crossfade Engine
       ├──► [ Audius Network ] ──► Decentralized Music Discovery & Streaming Nodes
       ├──► [ Max Fire AI Engine ] ──► Voice Search & Gemini 2.5 Sound Insights
       └──► [ Firebase Cloud ]
              ├── Firebase Auth (Google Sign-In / Anonymous)
              ├── Cloud Firestore (User Profiles, Playlists, Security Audit Logs)
              └── Firebase Storage (Avatars, Covers, Artist Uploads)
```

---

## 2. Directory Structure

```
/
├── .github/workflows/ci-cd.yml      # Automated GitHub Actions Pipeline
├── android/                         # Capacitor Native Android Project
├── docs/                            # Production Release & Legal Documentation
├── scripts/                         # Deployment, Backup & Bundling Shell Scripts
├── src/
│   ├── admin/                       # SRE Console, User Management & Moderation
│   ├── ai/                          # Voice Search & Gemini Recommendations Engine
│   ├── artist/                      # Artist Portal & Royalty Upload Workflow
│   ├── components/                  # Reusable UI Controls, Player, Modals
│   ├── services/
│   │   ├── appUpdateService.ts      # SemVer In-App Update Checker
│   │   ├── auditLogService.ts       # Tamper-Resistant Security Audit Logger
│   │   ├── audioService.ts / audioEngine.ts # Web Audio & EQ DSP Engine
│   │   ├── crashlyticsService.ts    # Uncaught Exception Tracker
│   │   ├── firebase.ts              # Authentication & Firestore Sync
│   │   ├── securityService.ts       # Rate Limiting & Input Sanitizer
│   │   ├── sreMonitoringService.ts  # Real-Time Telemetry & Health Tracker
│   │   └── testRunner.ts            # Automated QA & CI Assertion Suite
│   └── views/                       # Primary Tab Views (Home, Search, FireMix, Library)
├── firestore.rules                  # Production Security Rules
├── storage.rules                    # Production Storage Security Rules
└── package.json                     # Dependencies & Scripts
```

---

## 3. Disaster Recovery & Backup Procedures
1. **Firestore Automated Backup**: Run `./scripts/backup-firestore.sh` to trigger cloud bucket exports.
2. **Maintenance Mode Activation**: Administrators can toggle `maintenanceMode` in the Admin Settings tab or Header to lock platform mutations during upgrades.
3. **Emergency Rollback**: Deploy the prior web bundle artifact from `.github/workflows/ci-cd.yml` artifacts or Firebase Hosting release channels.
