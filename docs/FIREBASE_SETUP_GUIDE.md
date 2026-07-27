# Max Fire Music v2.0 - Firebase Setup & Infrastructure Guide

## 1. Provisioned Firebase Services
- **Firebase Authentication**: Email/Password and Anonymous Auth.
- **Cloud Firestore**: Real-time database for profiles, playlists, and security logs.
- **Firebase Cloud Storage**: High-durability audio and cover art object storage.
- **Firebase App Check**: Prevents unauthorized API requests and scrapers.

## 2. Security Rules Deployment
Deploy Firestore & Storage security rules using Firebase CLI:

```bash
firebase deploy --only firestore:rules,storage:rules
```

## 3. Database Indexes
Ensure composite indexes defined in `firestore.indexes.json` are deployed to prevent query timeouts:

```bash
firebase deploy --only firestore:indexes
```
