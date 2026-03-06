#!/usr/bin/env node
/**
 * check-env.js
 * Verifies that required environment variables are set before running the project.
 * Run with: npm run check-env
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

// Load .env if present
const envPath = path.join(ROOT, '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf-8').split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [key, ...rest] = trimmed.split('=');
    if (key && !(key in process.env)) {
      process.env[key.trim()] = rest.join('=').trim();
    }
  }
} else {
  console.warn('\n[WARN] .env file not found. Copy .env.example to .env and fill in values.\n');
}

const REQUIRED = [
  'EVEN_HUB_API_KEY',
  'EVEN_HUB_APP_ID',
  'EVEN_HUB_ENVIRONMENT',
];

const OPTIONAL = [
  'EVEN_DEVICE_ID',
  'EVEN_DEVICE_BT_ADDRESS',
  'DEV_PORT',
  'DEV_HOST',
  'LOG_LEVEL',
  'ENABLE_SIMULATOR',
  'ENABLE_HOT_RELOAD',
];

let hasErrors = false;

console.log('\n=== Environment Check ===\n');

console.log('Required variables:');
for (const key of REQUIRED) {
  const val = process.env[key];
  if (!val || val.includes('your_') || val === '') {
    console.error(`  [MISSING] ${key}`);
    hasErrors = true;
  } else {
    console.log(`  [OK]      ${key}`);
  }
}

console.log('\nOptional variables:');
for (const key of OPTIONAL) {
  const val = process.env[key];
  if (!val || val === '') {
    console.log(`  [NOT SET] ${key}`);
  } else {
    console.log(`  [OK]      ${key} = ${val}`);
  }
}

console.log('');

if (hasErrors) {
  console.error('[FAIL] Some required variables are missing. Check your .env file.\n');
  process.exit(1);
} else {
  console.log('[PASS] All required environment variables are set.\n');
}
