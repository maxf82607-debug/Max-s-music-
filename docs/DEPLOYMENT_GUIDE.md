# Max Fire Music v2.0 - Production Deployment Guide

## 1. Automated CI/CD Pipeline
Production deployments are fully automated via GitHub Actions in `.github/workflows/ci-cd.yml`.

### Deployment Pipeline Stages:
1. **Lint & Security Assertion**: Validates TypeScript syntax and executes `testRunner.runAllTests()`.
2. **Web Production Build**: Compiles optimized production bundle in `dist/`.
3. **Android App Bundle (.aab)**: Compiles signed Android release bundle using Gradle JDK 17.
4. **Firebase Deployment**: Atomic deployment of `firestore.rules`, `storage.rules`, and Hosting target.

## 2. Manual CLI Deployment
To perform an emergency manual deployment from local terminal:

```bash
chmod +x ./scripts/deploy.sh
./scripts/deploy.sh
```

## 3. Rollback Strategy
If an operational issue occurs in production:
1. Open Firebase Console -> Hosting -> Release History.
2. Select the prior stable deployment commit.
3. Click **Rollback** to instantly restore prior static assets.
