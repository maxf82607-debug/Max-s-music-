#!/usr/bin/env bash
# Max Fire Music v2.0 - Automated Deployment Script

set -e

echo "=================================================="
echo "🔥 Max Fire Music v2.0 Production Deployment"
echo "=================================================="

echo "[1/5] Running TypeScript Linter & Security Check..."
npm run lint

echo "[2/5] Building Web Production Assets..."
npm run build

echo "[3/5] Deploying Firestore Security Rules..."
npx firebase-tools deploy --only firestore:rules,storage:rules

echo "[4/5] Deploying Cloud Functions (if present)..."
if [ -d "functions" ]; then
  npx firebase-tools deploy --only functions
fi

echo "[5/5] Deploying Web Hosting Target..."
npx firebase-tools deploy --only hosting

echo "=================================================="
echo "✅ Max Fire Music v2.0 Deployment Complete!"
echo "=================================================="
