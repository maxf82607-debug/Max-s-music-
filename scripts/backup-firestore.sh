#!/usr/bin/env bash
# Max Fire Music v2.0 - Automated Firestore Backup Script

set -e

PROJECT_ID="max-fire-music"
BUCKET_NAME="gs://max-fire-music-backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

echo "=================================================="
echo "📦 Max Fire Music Firestore Backup"
echo "=================================================="
echo "Project: ${PROJECT_ID}"
echo "Bucket:  ${BUCKET_NAME}"
echo "Time:    ${TIMESTAMP}"

# Trigger Google Cloud Firestore Export
gcloud firestore export ${BUCKET_NAME}/firestore_export_${TIMESTAMP} --project=${PROJECT_ID}

echo "✅ Backup successfully created at ${BUCKET_NAME}/firestore_export_${TIMESTAMP}"
