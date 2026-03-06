/**
 * [TEST APP] hello-glasses-test — main.js
 *
 * This web page runs inside the Even Hub WebView.
 * It uses the Even Hub SDK to communicate with G1 glasses via the Even App bridge.
 *
 * Flow:
 *   Even Hub App (phone) <--BLE--> G1 Glasses
 *   Even Hub App         <--JS bridge--> this page (WebView)
 */

import {
  waitForEvenAppBridge,
  DeviceConnectType,
} from '@evenrealities/even_hub_sdk';

// ---------------------------------------------------------------------------
// UI helpers
// ---------------------------------------------------------------------------

const $ = (id) => document.getElementById(id);

function log(msg, type = 'info') {
  const el = $('log');
  const line = document.createElement('div');
  line.className = `log-${type}`;
  const time = new Date().toLocaleTimeString();
  line.textContent = `[${time}] ${msg}`;
  el.appendChild(line);
  el.scrollTop = el.scrollHeight;
}

function setBridgeStatus(ready) {
  $('bridge-dot').className = 'dot ' + (ready ? 'green' : 'yellow');
  $('bridge-status').textContent = ready ? 'Bridge ready' : 'Waiting for bridge...';
}

function setDeviceStatus(status) {
  const connected = status?.isConnected?.() ?? false;
  $('device-dot').className = 'dot ' + (connected ? 'green' : 'red');
  $('device-connect').textContent = status?.connectType ?? '—';
  $('device-battery').textContent = status?.batteryLevel != null ? `${status.batteryLevel}%` : '—';
  $('device-wearing').textContent = status?.isWearing != null ? (status.isWearing ? 'Yes' : 'No') : '—';
}

function enableButtons() {
  $('btn-hello').disabled = false;
  $('btn-status').disabled = false;
  $('btn-rebuild').disabled = false;
}

// ---------------------------------------------------------------------------
// Container IDs (keep stable across builds)
// ---------------------------------------------------------------------------

const CONTAINER = {
  LIST_ID:   1,
  LIST_NAME: 'menu-list',
  TEXT_ID:   2,
  TEXT_NAME: 'status-text',
};

// ---------------------------------------------------------------------------
// Main logic
// ---------------------------------------------------------------------------

async function main() {
  log('Waiting for Even App bridge...', 'info');
  setBridgeStatus(false);

  let bridge;
  try {
    bridge = await waitForEvenAppBridge();
    setBridgeStatus(true);
    log('Bridge ready!', 'ok');
  } catch (err) {
    log('Bridge init failed: ' + err.message, 'err');
    return;
  }

  // --- User info ---
  try {
    const user = await bridge.getUserInfo();
    $('user-uid').textContent = user.uid ?? '—';
    $('user-name').textContent = user.name ?? '—';
    $('user-country').textContent = user.country ?? '—';
    log(`User: ${user.name} (uid=${user.uid})`, 'ok');
  } catch (e) {
    log('getUserInfo failed: ' + e.message, 'warn');
  }

  // --- Device info ---
  try {
    const device = await bridge.getDeviceInfo();
    if (device) {
      $('device-model').textContent = device.model ?? '—';
      setDeviceStatus(device.status);
      log(`Device: ${device.model} SN=${device.sn}`, 'ok');
    } else {
      log('No device connected yet.', 'warn');
    }
  } catch (e) {
    log('getDeviceInfo failed: ' + e.message, 'warn');
  }

  // --- Watch device status changes ---
  bridge.onDeviceStatusChanged((status) => {
    setDeviceStatus(status);
    log(`Device status changed: ${status.connectType}, battery=${status.batteryLevel}%`, 'info');
  });

  // --- Watch EvenHub events (user input from glasses) ---
  bridge.onEvenHubEvent((event) => {
    if (event.listEvent) {
      const selected = event.listEvent.currentSelectItemName ?? '?';
      log(`List selected: "${selected}" (index=${event.listEvent.currentSelectItemIndex})`, 'info');
      // Update status text on glasses to confirm the selection
      updateText(bridge, `Selected: ${selected}`);
    } else if (event.sysEvent) {
      log(`System event: type=${event.sysEvent.eventType}`, 'info');
    }
  });

  // --- Create initial UI on glasses ---
  await createGlassesUI(bridge);

  enableButtons();

  // --- Button handlers ---
  $('btn-hello').onclick = () => updateText(bridge, 'Hello from Even Hub!');
  $('btn-status').onclick = () => updateText(bridge, 'Workspace OK - ' + new Date().toLocaleTimeString());
  $('btn-rebuild').onclick = () => createGlassesUI(bridge, true);
}

// ---------------------------------------------------------------------------
// Create the glasses UI (createStartUpPageContainer — called only once)
// ---------------------------------------------------------------------------

let uiCreated = false;

async function createGlassesUI(bridge, force = false) {
  if (uiCreated && !force) return;

  const container = {
    containerTotalNum: 2,
    listObject: [
      {
        containerID:   CONTAINER.LIST_ID,
        containerName: CONTAINER.LIST_NAME,
        xPosition: 0,
        yPosition: 0,
        width:  576,
        height: 200,
        itemContainer: {
          itemCount: 3,
          isItemSelectBorderEn: 1,
          itemName: ['Hello World', 'Status Check', 'Exit'],
        },
        isEventCapture: 1,
      },
    ],
    textObject: [
      {
        containerID:   CONTAINER.TEXT_ID,
        containerName: CONTAINER.TEXT_NAME,
        xPosition: 0,
        yPosition: 210,
        width:  576,
        height: 78,
        content: '[TEST] Even Hub workspace is running.',
        isEventCapture: 0,
      },
    ],
  };

  try {
    if (!uiCreated) {
      log('Creating glasses UI (createStartUpPageContainer)...', 'info');
      const result = await bridge.createStartUpPageContainer(container);
      if (result === 0) {
        uiCreated = true;
        log('Glasses UI created successfully.', 'ok');
      } else {
        log(`createStartUpPageContainer failed: result=${result}`, 'err');
      }
    } else {
      log('Rebuilding glasses UI...', 'info');
      const ok = await bridge.rebuildPageContainer(container);
      log(ok ? 'Rebuild OK.' : 'Rebuild failed.', ok ? 'ok' : 'err');
    }
  } catch (e) {
    log('createGlassesUI error: ' + e.message, 'err');
  }
}

// ---------------------------------------------------------------------------
// Update text container on glasses
// ---------------------------------------------------------------------------

async function updateText(bridge, text) {
  try {
    const ok = await bridge.textContainerUpgrade({
      containerID:   CONTAINER.TEXT_ID,
      containerName: CONTAINER.TEXT_NAME,
      contentOffset: 0,
      contentLength: text.length,
      content:       text,
    });
    log(`Text updated: "${text}" — ${ok ? 'OK' : 'FAILED'}`, ok ? 'ok' : 'err');
  } catch (e) {
    log('updateText error: ' + e.message, 'err');
  }
}

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------

main().catch((err) => {
  log('Fatal error: ' + err.message, 'err');
  console.error(err);
});
