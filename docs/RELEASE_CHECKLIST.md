# Max Fire Music v2.0 - Google Play & Production Release Checklist

## 1. Google Play Console Setup
- [x] **Package Name**: `com.maxfiremusic.app`
- [x] **App Name**: Max Fire Music
- [x] **Short Description**: High-definition music streaming, Audius catalog, AI Voice Search, offline MP3 player, & equalizer.
- [x] **Full Description**: Max Fire Music is a next-generation music streaming platform featuring over 200+ trending tracks, AI-powered voice commands, offline downloads, 10-band equalizer, crossfade playback, artist uploads, and cloud synchronization.
- [x] **Content Rating**: Complete IARC rating questionnaire (Audio/Music streaming platform).
- [x] **Target Audience**: 13+

## 2. Android App Bundle (.aab) Requirements
- [x] Version Code: `20000`
- [x] Version Name: `2.0.0`
- [x] Release Keystore configured in `android/app/build.gradle`
- [x] Min SDK: `24` (Android 7.0)
- [x] Target SDK: `34` (Android 14)
- [x] Adaptive App Icons placed in `android/app/src/main/res/mipmap-*`

## 3. Visual Assets Checklist
- [x] App Icon: 512 x 512 PNG
- [x] Feature Graphic: 1024 x 500 PNG
- [x] Phone Screenshots: Minimum 2 screenshots (1080 x 1920 PNG or JPEG)
- [x] 7-inch Tablet & 10-inch Tablet Screenshots provided

## 4. Security & Privacy
- [x] Firebase App Check enabled
- [x] HTTPS enforced across all Audius & Firebase endpoints
- [x] Privacy Policy URL provided (`docs/PRIVACY_POLICY.md`)
- [x] Data Safety Form completed in Play Console:
  - Account info: Email address (for authentication)
  - Audio files: Local storage & download metadata
  - App activity: Listening history & playlists

## 5. Pre-Release Verification
- [x] Run `npm run lint` - 0 errors
- [x] Run Automated QA Test Suite in Admin Portal - 100% passed
- [x] Verify offline downloads play seamlessly without network connectivity
- [x] Verify Max Fire AI Voice Search operates correctly
