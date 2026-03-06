# Troubleshooting

Common issues and fixes for the even-hub-test workspace.

---

## Environment Issues

### `check-env` reports MISSING variables

**Symptom:**
```
[MISSING] EVEN_HUB_API_KEY
[FAIL] Some required variables are missing.
```

**Fix:**
1. Check that `.env` exists: `ls -la .env`
2. If missing: `cp .env.example .env`
3. Open `.env` and replace placeholder values with real credentials
4. Re-run: `npm run check-env`

---

### `.env` exists but values are still placeholder

**Symptom:** `check-env` shows `[MISSING]` even though the file exists.

**Fix:** The script detects values containing `your_`. Replace all `your_*_here` placeholders with real values.

---

## Node / npm Issues

### Wrong Node.js version

**Symptom:**
```
[FAIL] Node.js >= 18 required. Current: v16.x.x
```

**Fix (using nvm):**
```bash
nvm install 20
nvm use 20
node --version  # should be >= 18
```

**Fix (direct install):** Download from https://nodejs.org

---

### `npm install` fails with ERESOLVE

**Symptom:**
```
npm error ERESOLVE unable to resolve dependency tree
```

**Fix:**
```bash
npm install --legacy-peer-deps
```

---

### `node_modules` corrupted or stale

**Fix:**
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## Even Hub / Device Issues

### Cannot connect to device

**Checklist:**
- Bluetooth is enabled on your machine
- G1 glasses are powered on and in pairing mode
- `EVEN_DEVICE_ID` in `.env` matches your device
- Even Hub app is installed and logged in

**Try simulator first:**
```
ENABLE_SIMULATOR=true
```
in your `.env` to develop without physical hardware.

---

### API authentication error (401)

**Symptom:** `401 Unauthorized` from Even Hub API.

**Fix:**
1. Verify `EVEN_HUB_API_KEY` is correct (no extra spaces)
2. Check key has not expired in Even Hub dashboard
3. Confirm `EVEN_HUB_ENVIRONMENT` matches where the key was generated

---

### App deploy fails

**Symptom:** Deploy command errors or app doesn't appear on glasses.

**Checklist:**
- Verify `EVEN_HUB_APP_ID` is correct
- Check that the app manifest/config matches Even Hub requirements
- Ensure device is online and connected to the same network
- Check Even Hub platform status

---

## Git Issues

### Accidentally staged `.env`

```bash
git rm --cached .env
git commit -m "remove .env from tracking"
```

Then verify `.gitignore` contains `.env` (it should by default).

---

### Large files blocking push

If you accidentally added binary files or `node_modules`:
```bash
git rm -r --cached node_modules
echo "node_modules/" >> .gitignore
git add .gitignore
git commit -m "fix: remove node_modules from tracking"
```

---

## General Debugging

### Enable verbose logging

Set in `.env`:
```
LOG_LEVEL=debug
```

### Check Node.js / npm environment

```bash
node --version
npm --version
npm config list
```
