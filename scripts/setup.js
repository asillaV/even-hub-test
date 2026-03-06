#!/usr/bin/env node
/**
 * setup.js
 * First-time workspace setup helper.
 * Run with: npm run setup
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const ENV_EXAMPLE = path.join(ROOT, '.env.example');
const ENV_FILE = path.join(ROOT, '.env');

console.log('\n=== Even Hub Workspace — Setup ===\n');

// 1. Check .env
if (!fs.existsSync(ENV_FILE)) {
  if (fs.existsSync(ENV_EXAMPLE)) {
    fs.copyFileSync(ENV_EXAMPLE, ENV_FILE);
    console.log('[OK]  Created .env from .env.example');
    console.log('      --> Open .env and fill in your Even Hub credentials.\n');
  } else {
    console.warn('[WARN] .env.example not found. Skipping .env creation.');
  }
} else {
  console.log('[OK]  .env already exists. Skipping.');
}

// 2. Check Node version
const nodeVersion = process.version;
const major = parseInt(nodeVersion.slice(1).split('.')[0], 10);
if (major < 18) {
  console.error(`[FAIL] Node.js >= 18 required. Current: ${nodeVersion}`);
  process.exit(1);
} else {
  console.log(`[OK]  Node.js version: ${nodeVersion}`);
}

// 3. Install dependencies
console.log('\n[...] Installing dependencies...');
try {
  execSync('npm install', { cwd: ROOT, stdio: 'inherit' });
  console.log('[OK]  Dependencies installed.\n');
} catch (e) {
  console.error('[FAIL] npm install failed. See error above.');
  process.exit(1);
}

// 4. Final instructions
console.log('=== Setup complete ===\n');
console.log('Next steps:');
console.log('  1. Edit .env with your Even Hub API key and credentials');
console.log('  2. Run: npm run check-env');
console.log('  3. Run: npm run dev\n');
