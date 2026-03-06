# Setup Guide

Complete instructions to set up the even-hub-test workspace from scratch.

---

## Prerequisites

| Tool | Minimum Version | Check |
|---|---|---|
| Node.js | 18.x | `node --version` |
| npm | 9.x | `npm --version` |
| Git | 2.x | `git --version` |
| Even Hub account | — | https://www.evenrealities.com |

---

## 1. Clone the Repository

```bash
git clone <repo-url>
cd even-hub-test
```

---

## 2. Run Automated Setup

```bash
npm run setup
```

This script will:
- Copy `.env.example` to `.env` (if `.env` doesn't exist)
- Check your Node.js version
- Run `npm install`

---

## 3. Configure Environment Variables

Open `.env` and fill in your credentials:

```bash
# Required
EVEN_HUB_API_KEY=<your api key from Even Hub dashboard>
EVEN_HUB_APP_ID=<your app id>
EVEN_HUB_ENVIRONMENT=development

# Optional (for physical device)
EVEN_DEVICE_ID=<device id>
```

To get your API key: log into Even Hub > Settings > API Access.

---

## 4. Verify Environment

```bash
npm run check-env
```

Expected output:
```
=== Environment Check ===

Required variables:
  [OK]      EVEN_HUB_API_KEY
  [OK]      EVEN_HUB_APP_ID
  [OK]      EVEN_HUB_ENVIRONMENT

[PASS] All required environment variables are set.
```

---

## 5. Start Development

```bash
npm run dev
```

---

## Adding a New App

Each app lives under `apps/<app-name>/` and has its own `package.json`.

```bash
mkdir apps/my-app
cd apps/my-app
npm init -y
```

The root workspace will automatically include it via npm workspaces.

---

## Cloud Workspace (GitHub Codespaces / Gitpod)

This repo is designed to work in cloud IDEs. On first open:

1. The workspace may auto-run `npm run setup` if a `postCreateCommand` is configured in `.devcontainer/devcontainer.json` (future improvement).
2. Manually run `npm run setup` if not triggered automatically.
3. Set your env vars via the cloud IDE's secret manager (do NOT paste real keys in `.env` if the workspace is shared).

---

## Rebuilding from Scratch

If you need to start clean:

```bash
rm -rf node_modules apps/*/node_modules
npm run setup
```
