#!/usr/bin/env bash
# Max Fire Music v2.0 - Release Artifact Generator Script

set -e

VERSION="2.0.0"
OUTPUT_DIR="release_artifacts_v${VERSION}"

echo "=================================================="
echo "🚀 Bundling Max Fire Music Release v${VERSION}"
echo "=================================================="

mkdir -p ${OUTPUT_DIR}

echo "Building production web distribution..."
npm run build

echo "Packaging distribution ZIP..."
zip -r ${OUTPUT_DIR}/maxfire-web-v${VERSION}.zip dist/ docs/ metadata.json

echo "Copying Android configuration and release notes..."
cp -r android ${OUTPUT_DIR}/android_src
cp docs/RELEASE_CHECKLIST.md ${OUTPUT_DIR}/RELEASE_NOTES.md

echo "=================================================="
echo "✅ Release artifacts saved to ${OUTPUT_DIR}/"
echo "=================================================="
