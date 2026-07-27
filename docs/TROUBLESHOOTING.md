# Max Fire Music v2.0 - SRE & Operational Troubleshooting Guide

## 1. Audio Playback Issues
- **Problem**: Song fails to start or stutters.
- **Cause**: Web Audio context suspended or transient Audius CDN node offline.
- **Resolution**: Click anywhere on the player interface to resume Web Audio Context. The player automatically fails over to secondary Audius discovery nodes.

## 2. Offline Mode & Downloads
- **Problem**: Downloaded songs not appearing in Offline Library.
- **Resolution**: Verify browser local storage or IndexedDB space. Clear stale cached metadata from Settings -> Storage Management.

## 3. Rate Limiting Triggers
- **Problem**: "Rate limit exceeded" error message.
- **Resolution**: Wait 60 seconds for the sliding window rate limiter to reset.
