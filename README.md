# even-hub-test

Development workspace for building and deploying apps on **Even Realities G1 smart glasses** via the **Even Hub** platform.

## Quick Start

```bash
# 1. Clone the repo
git clone <repo-url>
cd even-hub-test

# 2. Install dependencies
npm install

# 3. Copy and configure environment variables
cp .env.example .env
# Edit .env with your actual values

# 4. Verify environment
npm run check-env

# 5. Start development
npm run dev
```

## Project Structure

```
even-hub-test/
├── apps/           # Smart glasses app projects (one folder per app)
├── tools/          # Internal dev tools and helpers
├── config/         # Shared configuration files
├── scripts/        # Automation scripts (setup, deploy, check-env)
├── docs/           # Documentation
│   ├── setup.md
│   ├── workflow.md
│   └── troubleshooting.md
├── .env.example    # Environment variable template
├── .gitignore
└── package.json
```

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development mode |
| `npm start` | Start in production mode |
| `npm run check-env` | Verify required environment variables |
| `npm run setup` | First-time setup helper |

## Documentation

- [Setup Guide](docs/setup.md)
- [Development Workflow](docs/workflow.md)
- [Troubleshooting](docs/troubleshooting.md)

## Requirements

- Node.js >= 18
- npm >= 9
- Even Hub account + API credentials
- Even Realities G1 device (or simulator)

## Context

This repo is the base development platform for Even Hub app deployment.
All apps live under `apps/` and share config/tools from the root workspace.

