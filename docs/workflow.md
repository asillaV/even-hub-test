# Development Workflow

How to develop, test, and deploy apps for Even Realities G1 smart glasses.

---

## Overview

```
[Write code] --> [npm run dev] --> [Test on simulator/device] --> [Deploy via Even Hub] --> [Iterate]
```

---

## Daily Workflow

### 1. Pull latest changes

```bash
git pull origin main
```

### 2. Check environment

```bash
npm run check-env
```

### 3. Start development

```bash
# Develop a specific app
npm run dev --workspace=apps/<app-name>

# Or from inside the app folder
cd apps/<app-name>
npm run dev
```

### 4. Test

- **Simulator:** Set `ENABLE_SIMULATOR=true` in `.env`
- **Physical device:** Ensure glasses are connected via Bluetooth, `ENABLE_SIMULATOR=false`

### 5. Commit changes

```bash
git add <specific-files>
git commit -m "feat: describe what you changed"
git push origin main
```

---

## Creating a New App

```bash
# 1. Create app directory
mkdir apps/my-new-app
cd apps/my-new-app

# 2. Initialize package
npm init -y

# 3. Add Even Hub SDK (when available)
# npm install @even-realities/hub-sdk

# 4. Create entry point
touch index.js

# 5. Return to root and install
cd ../..
npm install
```

---

## Branching Strategy

| Branch | Purpose |
|---|---|
| `main` | Stable, deployable code |
| `dev` | Active development |
| `feature/<name>` | New features |
| `fix/<name>` | Bug fixes |

**Basic flow:**
```
feature/<name> --> dev --> main
```

---

## Deploying to Even Hub

> Note: Exact deploy commands depend on the Even Hub CLI/SDK version. Update this section once the SDK is integrated.

Placeholder flow:
```bash
# 1. Build the app
npm run build --workspace=apps/<app-name>

# 2. Deploy to Even Hub
npx even-hub deploy --app-id $EVEN_HUB_APP_ID --env $EVEN_HUB_ENVIRONMENT

# 3. Verify on device
```

---

## Environment Promotion

| Stage | `EVEN_HUB_ENVIRONMENT` value |
|---|---|
| Local dev | `development` |
| Staging | `staging` |
| Production | `production` |

Always test on `development` before promoting to `production`.

---

## Keeping the Workspace Clean

```bash
# Remove all installed packages (for fresh install)
rm -rf node_modules apps/*/node_modules

# Re-install everything
npm install

# Check for outdated packages
npm outdated
```
