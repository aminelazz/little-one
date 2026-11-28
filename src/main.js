const path = require('path');
const fs = require('fs');
const zlib = require('zlib');
const {
  app,
  BrowserWindow,
  Tray,
  Menu,
  globalShortcut,
  ipcMain,
  screen,
  nativeImage
} = require('electron');
const { uiohookKeycodeToCode, getHandForCode } = require('./keymap');

// Linux transparent window support
if (process.platform === 'linux') {
  app.commandLine.appendSwitch('enable-transparent-visuals');
  app.commandLine.appendSwitch('disable-gpu-sandbox');
}

const BASE_WIDTH = 420;
const BASE_HEIGHT = 360;
const ASPECT_RATIO = BASE_WIDTH / BASE_HEIGHT;
const MIN_SCALE = 45;
const MAX_SCALE = 220;

const DEFAULT_SETTINGS = {
  x: null,
  y: null,
  scalePercent: 100,
  opacity: 1.0,
  locked: false,
  privacyMode: false,
  greenScreen: false,
  showKeyboard: true,
  showMouse: true,
  leftMouse: false,
  showMousepad: true,
  sleepMinutes: 1,
  hat: 'none',
  glasses: 'none',
  collar: 'none',
  autoNightcap: true,
  deskProp: 'none',
  inputMode: 'keyboard',
  showStats: false,
  soundEnabled: false,
  keySoundType: 'thock',
  purrEnabled: true,
  pomodoroMinutes: 0,
  activeProfile: '',
  profiles: [],
  coat: 'siamese',
  customColors: {
    fur: '#f3ede0',
    ear: '#4a3b32',
    paw: '#4a3b32',
    tail: '#4a3b32',
    eye: '#5ba4cf',
    keyboard: '#e8e4da',
    mouse: '#e8e4da'
  },
  proportions: {
    headSize: 1.0,
    bodyWidth: 1.0,
    eyeSize: 1.0,
    eyeSpread: 1.0,
    earSize: 1.0,
    pawSize: 1.0
  }
};

let mainWindow = null;
let tray = null;
let settings = null;
let saveTimer = null;
let cursorTimer = null;
let uiohookActive = false;
let uiohookError = null;
let drawerState = { open: false, savedBounds: null };

function getSettingsPath() {
  return path.join(app.getPath('userData'), 'settings.json');
}

function loadSettings() {
  try {
    const raw = fs.readFileSync(getSettingsPath(), 'utf8');
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      profiles: Array.isArray(parsed.profiles) ? parsed.profiles : [],
      customColors: { ...DEFAULT_SETTINGS.customColors, ...(parsed.customColors || {}) },
      proportions: { ...DEFAULT_SETTINGS.proportions, ...(parsed.proportions || {}) }
    };
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
  }
}

function saveSettingsDebounced() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      fs.mkdirSync(path.dirname(getSettingsPath()), { recursive: true });
      fs.writeFileSync(getSettingsPath(), JSON.stringify(settings, null, 2), 'utf8');
    } catch (err) {
      console.error('Failed to save settings:', err);
    }
  }, 200);
}

function clampScale(scalePercent) {
  return Math.max(MIN_SCALE, Math.min(MAX_SCALE, Math.round(scalePercent)));
}

function getDimensionsForScale(scalePercent) {
  const s = clampScale(scalePercent) / 100;
  return {
    width: Math.round(BASE_WIDTH * s),
    height: Math.round(BASE_HEIGHT * s)
  };
}

function getDefaultPosition(width, height) {
  const primary = screen.getPrimaryDisplay();
  const area = primary.workArea;
  return {
    x: Math.round(area.x + area.width - width - 28),
    y: Math.round(area.y + area.height - height - 24)
  };
}

// Programmatic PNG icon generator (32x32 cute cat face) so no external binary icon is needed
function createCatIconNativeImage() {
  const size = 32;
  const rgba = Buffer.alloc(size * size * 4, 0);

  function setPixel(x, y, r, g, b, a = 255) {
    if (x < 0 || x >= size || y < 0 || y >= size) return;
    const idx = (y * size + x) * 4;
    rgba[idx] = r;
    rgba[idx + 1] = g;
    rgba[idx + 2] = b;
    rgba[idx + 3] = a;
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x - 15.5) / 11.5;
      const ny = (y - 17.5) / 9.8;
      const inHead = nx * nx + ny * ny <= 1.0;

      // Left & right triangle ears
      const inLeftEar = x >= 4 && x <= 12 && y >= 4 && y <= 14 && (y - 4) >= Math.abs(x - 7) * 1.15;
      const inRightEar = x >= 19 && x <= 27 && y >= 4 && y <= 14 && (y - 4) >= Math.abs(x - 24) * 1.15;

      if (inHead || inLeftEar || inRightEar) {
        // Warm cream cat fur with dark Siamese ears
        if ((inLeftEar || inRightEar) && !inHead) {
          setPixel(x, y, 74, 59, 50, 255);
        } else {
          setPixel(x, y, 245, 238, 224, 255);
        }
      }
    }
  }

  // Eyes (blue) & nose (pink)
  const drawDot = (cx, cy, r, col) => {
    for (let y = cy - r; y <= cy + r; y++) {
      for (let x = cx - r; x <= cx + r; x++) {
        if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r + 0.3) {
          setPixel(x, y, col[0], col[1], col[2], 255);
        }
      }
    }
  };
  drawDot(11, 17, 2, [45, 118, 175]);
  drawDot(20, 17, 2, [45, 118, 175]);
  drawDot(15, 20, 1, [235, 130, 145]);
  drawDot(16, 20, 1, [235, 130, 145]);

  // Encode raw RGBA to PNG
  const rawRows = Buffer.alloc(size * (1 + size * 4));
  for (let y = 0; y < size; y++) {
    const rowStart = y * (1 + size * 4);
    rawRows[rowStart] = 0; // filter None
    rgba.copy(rawRows, rowStart + 1, y * size * 4, (y + 1) * size * 4);
  }
  const compressed = zlib.deflateSync(rawRows);

  const crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crcTable[n] = c >>> 0;
  }
  const crc32 = (buf) => {
    let c = 0xffffffff;
    for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
  const chunk = (type, data) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, 'ascii');
    const crcBuf = Buffer.alloc(4);
    crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
    return Buffer.concat([len, typeBuf, data, crcBuf]);
  };

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', compressed),
    chunk('IEND', Buffer.alloc(0))
  ]);

  return nativeImage.createFromBuffer(png);
}

function broadcastSettings() {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send('settings-updated', {
      ...settings,
      uiohookActive,
      uiohookError
    });
  }
  rebuildTrayMenu();
}

function sendToast(message) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send('toast', message);
  }
}

function applyWindowState() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  mainWindow.setOpacity(Math.max(0.25, Math.min(1.0, settings.opacity)));
  if (settings.locked) {
    mainWindow.setIgnoreMouseEvents(true, { forward: true });
  } else {
    mainWindow.setIgnoreMouseEvents(false);
  }
}

function setLocked(locked) {
  settings.locked = !!locked;
  applyWindowState();
  saveSettingsDebounced();
  broadcastSettings();
  sendToast(
    settings.locked
      ? '🔒 Locked (Click-Through) — Ctrl+Alt+L to unlock'
      : '🔓 Unlocked — Drag to move or resize'
  );
}

function setPrivacyMode(privacyMode) {
  settings.privacyMode = !!privacyMode;
  saveSettingsDebounced();
  broadcastSettings();
  sendToast(
    settings.privacyMode
      ? '🛡️ Privacy Mode ON — Specific keys hidden'
      : '👀 Privacy Mode OFF'
  );
}

function applyScaleCentered(newScale) {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  const clamped = clampScale(newScale);
  const { width, height } = getDimensionsForScale(clamped);
  const bounds = mainWindow.getBounds();
  const centerX = bounds.x + bounds.width / 2;
  const bottomY = bounds.y + bounds.height;
  const nextX = Math.round(centerX - width / 2);
  const nextY = Math.round(bottomY - height);

  settings.scalePercent = clamped;
  settings.x = nextX;
  settings.y = nextY;

  mainWindow.setBounds({ x: nextX, y: nextY, width, height });
  saveSettingsDebounced();
  broadcastSettings();
  sendToast(`📐 Size: ${clamped}%`);
}

function applyProfileByName(name) {
  const prof = (settings.profiles || []).find((p) => p.name === name);
  if (!prof) return;
  settings.activeProfile = prof.name;
  settings.coat = prof.coat;
  settings.customColors = { ...settings.customColors, ...(prof.customColors || {}) };
  settings.proportions = { ...settings.proportions, ...(prof.proportions || {}) };
  settings.hat = prof.hat || 'none';
  settings.glasses = prof.glasses || 'none';
  settings.collar = prof.collar || 'none';
  settings.deskProp = prof.deskProp || 'none';
  if (typeof prof.leftMouse === 'boolean') settings.leftMouse = prof.leftMouse;
  saveSettingsDebounced();
  broadcastSettings();
  sendToast(`🐾 Profile: ${prof.name}`);
}

function buildAppMenuTemplate() {
  const sizePresets = [
    { label: 'Mini (55%)', scale: 55 },
    { label: 'Small (75%)', scale: 75 },
    { label: 'Default (100%)', scale: 100 },
    { label: 'Large (135%)', scale: 135 },
    { label: 'XL (170%)', scale: 170 }
  ];
  const opacityPresets = [1.0, 0.85, 0.7, 0.5];
  const profileItems = (settings.profiles || []).map((prof) => ({
    label: prof.name,
    type: 'radio',
    checked: settings.activeProfile === prof.name,
    click: () => applyProfileByName(prof.name)
  }));

  return [
    {
      label: settings.locked ? 'Unlock Overlay (Ctrl+Alt+L)' : 'Lock / Click-Through (Ctrl+Alt+L)',
      type: 'checkbox',
      checked: settings.locked,
      click: () => setLocked(!settings.locked)
    },
    {
      label: 'Privacy Mode (Ctrl+Alt+P)',
      type: 'checkbox',
      checked: settings.privacyMode,
      click: () => setPrivacyMode(!settings.privacyMode)
    },
    {
      label: 'Customize Cat & Settings...',
      click: () => {
        if (settings.locked) setLocked(false);
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.show();
          mainWindow.webContents.send('open-panel', true);
        }
      }
    },
    ...(profileItems.length > 0
      ? [{ label: 'Saved Cat Profiles', submenu: profileItems }]
      : []),
    { type: 'separator' },
    {
      label: 'Gamepad Mode',
      type: 'checkbox',
      checked: settings.inputMode === 'gamepad',
      click: () => {
        settings.inputMode = settings.inputMode === 'gamepad' ? 'keyboard' : 'gamepad';
        saveSettingsDebounced();
        broadcastSettings();
        sendToast(settings.inputMode === 'gamepad' ? '🎮 Gamepad Mode ON' : '⌨️ Keyboard Mode ON');
      }
    },
    {
      label: 'Left-Handed Mouse',
      type: 'checkbox',
      checked: !!settings.leftMouse,
      click: () => {
        settings.leftMouse = !settings.leftMouse;
        saveSettingsDebounced();
        broadcastSettings();
      }
    },
    {
      label: 'Cozy Sound FX',
      type: 'checkbox',
      checked: !!settings.soundEnabled,
      click: () => {
        settings.soundEnabled = !settings.soundEnabled;
        saveSettingsDebounced();
        broadcastSettings();
      }
    },
    {
      label: 'Size',
      submenu: sizePresets.map((p) => ({
        label: p.label,
        type: 'radio',
        checked: Math.abs(settings.scalePercent - p.scale) <= 3,
        click: () => applyScaleCentered(p.scale)
      }))
    },
    {
      label: 'Opacity',
      submenu: opacityPresets.map((op) => ({
        label: `${Math.round(op * 100)}%`,
        type: 'radio',
        checked: Math.abs(settings.opacity - op) < 0.05,
        click: () => {
          settings.opacity = op;
          applyWindowState();
          saveSettingsDebounced();
          broadcastSettings();
        }
      }))
    },
    {
      label: 'Green Screen (OBS)',
      type: 'checkbox',
      checked: settings.greenScreen,
      click: () => {
        settings.greenScreen = !settings.greenScreen;
        saveSettingsDebounced();
        broadcastSettings();
      }
    },
    {
      label: 'Reset Position to Corner',
      click: () => {
        if (!mainWindow || mainWindow.isDestroyed()) return;
        const { width, height } = mainWindow.getBounds();
        const pos = getDefaultPosition(width, height);
        settings.x = pos.x;
        settings.y = pos.y;
        mainWindow.setPosition(pos.x, pos.y);
        saveSettingsDebounced();
      }
    },
    { type: 'separator' },
    {
      label: 'Quit LittleOne',
      click: () => app.quit()
    }
  ];
}

function rebuildTrayMenu() {
  if (!tray) return;
  tray.setContextMenu(Menu.buildFromTemplate(buildAppMenuTemplate()));
}

function setupGlobalInputHook() {
  try {
    const { uIOhook } = require('uiohook-napi');
    const pressedCodes = new Set();

    uIOhook.on('keydown', (e) => {
      if (!mainWindow || mainWindow.isDestroyed()) return;
      const code = uiohookKeycodeToCode(e.keycode);
      if (!code) return;
      if (pressedCodes.has(code)) return;
      pressedCodes.add(code);

      if (settings.privacyMode) {
        const side = getHandForCode(code);
        mainWindow.webContents.send('global-input', {
          type: 'keydown',
          side,
          privacy: true
        });
      } else {
        mainWindow.webContents.send('global-input', {
          type: 'keydown',
          code,
          privacy: false
        });
      }
    });

    uIOhook.on('keyup', (e) => {
      if (!mainWindow || mainWindow.isDestroyed()) return;
      const code = uiohookKeycodeToCode(e.keycode);
      if (!code) return;
      pressedCodes.delete(code);

      if (settings.privacyMode) {
        const side = getHandForCode(code);
        mainWindow.webContents.send('global-input', {
          type: 'keyup',
          side,
          privacy: true
        });
      } else {
        mainWindow.webContents.send('global-input', {
          type: 'keyup',
          code,
          privacy: false
        });
      }
    });

    uIOhook.on('mousedown', (e) => {
      if (!mainWindow || mainWindow.isDestroyed()) return;
      mainWindow.webContents.send('global-input', {
        type: 'mousedown',
        button: e.button
      });
    });

    uIOhook.on('mouseup', (e) => {
      if (!mainWindow || mainWindow.isDestroyed()) return;
      mainWindow.webContents.send('global-input', {
        type: 'mouseup',
        button: e.button
      });
    });

    uIOhook.on('wheel', (e) => {
      if (!mainWindow || mainWindow.isDestroyed()) return;
      mainWindow.webContents.send('global-input', {
        type: 'wheel',
        rotation: e.rotation || 1
      });
    });

    uIOhook.start();
    uiohookActive = true;
    uiohookError = null;
  } catch (err) {
    uiohookActive = false;
    uiohookError = err && err.message ? err.message : String(err);
    console.warn('Global input hook unavailable:', uiohookError);
  }
}

function startCursorTracking() {
  let lastX = null;
  let lastY = null;

  cursorTimer = setInterval(() => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    try {
      const pt = screen.getCursorScreenPoint();
      if (pt.x === lastX && pt.y === lastY) return;
      lastX = pt.x;
      lastY = pt.y;

      const bounds = mainWindow.getBounds();
      const cx = bounds.x + bounds.width / 2;
      const cy = bounds.y + bounds.height * 0.38;
      const nx = Math.max(-28, Math.min(28, (pt.x - cx) / Math.max(120, bounds.width * 0.5)));
      const ny = Math.max(-28, Math.min(28, (pt.y - cy) / Math.max(120, bounds.height * 0.5)));
      const dist = Math.hypot(pt.x - cx, pt.y - cy);

      mainWindow.webContents.send('cursor-pos', {
        screenX: pt.x,
        screenY: pt.y,
        nx,
        ny,
        dist,
        insideWindow:
          pt.x >= bounds.x &&
          pt.x <= bounds.x + bounds.width &&
          pt.y >= bounds.y &&
          pt.y <= bounds.y + bounds.height
      });
    } catch {
      // Ignore transient screen query errors
    }
  }, 33);
}

function createWindow() {
  settings = loadSettings();
  const dims = getDimensionsForScale(settings.scalePercent);
  const defaultPos = getDefaultPosition(dims.width, dims.height);

  let x = typeof settings.x === 'number' ? settings.x : defaultPos.x;
  let y = typeof settings.y === 'number' ? settings.y : defaultPos.y;

  // Ensure initial position is visible on at least one display
  const displays = screen.getAllDisplays();
  const visible = displays.some((d) => {
    const a = d.workArea;
    return x + dims.width > a.x + 24 && x < a.x + a.width - 24 && y + dims.height > a.y + 24 && y < a.y + a.height - 24;
  });
  if (!visible) {
    x = defaultPos.x;
    y = defaultPos.y;
  }

  const iconImg = createCatIconNativeImage();

  mainWindow = new BrowserWindow({
    x,
    y,
    width: dims.width,
    height: dims.height,
    minWidth: Math.round(BASE_WIDTH * (MIN_SCALE / 100)),
    minHeight: Math.round(BASE_HEIGHT * (MIN_SCALE / 100)),
    maxWidth: Math.round(BASE_WIDTH * (MAX_SCALE / 100)),
    maxHeight: Math.round(BASE_HEIGHT * (MAX_SCALE / 100)),
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: true,
    hasShadow: false,
    backgroundColor: '#00000000',
    icon: iconImg,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: false
    }
  });

  mainWindow.setAlwaysOnTop(true, 'screen-saver');
  mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  mainWindow.setAspectRatio(ASPECT_RATIO);
  applyWindowState();

  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  mainWindow.webContents.on('console-message', (_event, level, message, line, sourceId) => {
    if (level >= 2) {
      console.error(`[Renderer Error] ${message} (${sourceId}:${line})`);
    }
  });

  if (process.argv.includes('--smoke-test')) {
    const rendererErrors = [];
    mainWindow.webContents.on('console-message', (_event, level, message) => {
      if (level >= 2) rendererErrors.push(message);
    });
    mainWindow.webContents.once('did-finish-load', async () => {
      try {
        await new Promise((r) => setTimeout(r, 600));
        if (process.env.LITTLEONE_CAPTURE) {
          await mainWindow.webContents.executeJavaScript(`
            window.__catScene.applySettings({
              ...window.__catScene.settings,
              hat: 'headset',
              glasses: 'round',
              collar: 'bell',
              deskProp: 'boba',
              leftMouse: true,
              inputMode: 'keyboard'
            });
          `);
          await new Promise((r) => setTimeout(r, 350));
          const propsImg = await mainWindow.webContents.capturePage();
          fs.writeFileSync(process.env.LITTLEONE_CAPTURE.replace(/\.png$/, '_props.png'), propsImg.toPNG());

          await mainWindow.webContents.executeJavaScript(`
            window.__catScene.applySettings({
              ...window.__catScene.settings,
              hat: 'witch',
              glasses: 'none',
              collar: 'bowtie',
              deskProp: 'plant',
              leftMouse: false,
              inputMode: 'gamepad'
            });
          `);
          await new Promise((r) => setTimeout(r, 350));
          const gpImg = await mainWindow.webContents.capturePage();
          fs.writeFileSync(process.env.LITTLEONE_CAPTURE.replace(/\.png$/, '_gamepad.png'), gpImg.toPNG());

          await mainWindow.webContents.executeJavaScript(`
            window.littleOneAPI.getInitialState().then(s => window.__catScene.applySettings(s));
          `);
        }
        const canvasInfo = await mainWindow.webContents.executeJavaScript(`(() => {
          const c = document.querySelector('#canvas-container canvas');
          const coats = document.querySelectorAll('.coat-card').length;
          return {
            hasCanvas: !!c,
            width: c ? c.width : 0,
            height: c ? c.height : 0,
            coatCount: coats
          };
        })()`);
        const beforeBounds = mainWindow.getBounds();
        applyScaleCentered(125);
        const scaledBounds = mainWindow.getBounds();
        applyScaleCentered(100);
        mainWindow.setPosition(beforeBounds.x + 20, beforeBounds.y + 10);
        const movedBounds = mainWindow.getBounds();
        mainWindow.setPosition(beforeBounds.x, beforeBounds.y);
        setPrivacyMode(true);
        setPrivacyMode(false);
        setLocked(true);
        setLocked(false);

        console.log('SMOKE_TEST_RESULT', JSON.stringify({
          uiohookActive,
          uiohookError,
          canvasInfo,
          beforeBounds,
          scaledBounds,
          movedBounds,
          rendererErrors
        }));
        const ok = canvasInfo.hasCanvas && canvasInfo.width > 0 && canvasInfo.height > 0 && canvasInfo.coatCount === 15 && scaledBounds.width > beforeBounds.width && movedBounds.x === beforeBounds.x + 20 && rendererErrors.length === 0;
        app.exit(ok ? 0 : 1);
      } catch (err) {
        console.error('SMOKE_TEST_FAILED', err);
        app.exit(1);
      }
    });
  }

  mainWindow.on('moved', () => {
    if (!mainWindow || mainWindow.isDestroyed() || drawerState.open) return;
    const b = mainWindow.getBounds();
    settings.x = b.x;
    settings.y = b.y;
    saveSettingsDebounced();
  });

  mainWindow.on('resized', () => {
    if (!mainWindow || mainWindow.isDestroyed() || drawerState.open) return;
    const b = mainWindow.getBounds();
    settings.scalePercent = clampScale((b.width / BASE_WIDTH) * 100);
    saveSettingsDebounced();
    broadcastSettings();
  });

  // Tray
  tray = new Tray(iconImg);
  tray.setToolTip('LittleOne Desktop Cat');
  tray.on('click', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.show();
    }
  });
  rebuildTrayMenu();

  // Global shortcuts
  globalShortcut.register('CommandOrControl+Alt+L', () => setLocked(!settings.locked));
  globalShortcut.register('CommandOrControl+Alt+P', () => setPrivacyMode(!settings.privacyMode));

  setupGlobalInputHook();
  startCursorTracking();
}

// IPC Handlers
ipcMain.handle('app:get-state', () => ({
  ...settings,
  baseWidth: BASE_WIDTH,
  baseHeight: BASE_HEIGHT,
  minScale: MIN_SCALE,
  maxScale: MAX_SCALE,
  platform: process.platform,
  uiohookActive,
  uiohookError
}));

ipcMain.handle('settings:update', (_event, patch) => {
  if (!patch || typeof patch !== 'object') return settings;
  if (patch.customColors) {
    settings.customColors = { ...settings.customColors, ...patch.customColors };
  }
  if (patch.proportions) {
    settings.proportions = { ...settings.proportions, ...patch.proportions };
  }
  const { customColors, proportions, ...rest } = patch;
  Object.assign(settings, rest);

  if (typeof patch.scalePercent === 'number' && !drawerState.open) {
    applyScaleCentered(patch.scalePercent);
    return settings;
  }

  applyWindowState();
  saveSettingsDebounced();
  broadcastSettings();
  return settings;
});

ipcMain.on('window:move-by', (_event, { dx, dy }) => {
  if (!mainWindow || mainWindow.isDestroyed() || settings.locked) return;
  const b = mainWindow.getBounds();
  const nextX = Math.round(b.x + dx);
  const nextY = Math.round(b.y + dy);
  mainWindow.setPosition(nextX, nextY);
  if (!drawerState.open) {
    settings.x = nextX;
    settings.y = nextY;
    saveSettingsDebounced();
  }
});

ipcMain.on('window:set-position', (_event, { x, y }) => {
  if (!mainWindow || mainWindow.isDestroyed() || settings.locked) return;
  mainWindow.setPosition(Math.round(x), Math.round(y));
  if (!drawerState.open) {
    settings.x = Math.round(x);
    settings.y = Math.round(y);
    saveSettingsDebounced();
  }
});

ipcMain.handle('window:get-bounds', () => {
  if (!mainWindow || mainWindow.isDestroyed()) return null;
  return mainWindow.getBounds();
});

ipcMain.on('window:set-bounds', (_event, bounds) => {
  if (!mainWindow || mainWindow.isDestroyed() || settings.locked) return;
  const width = Math.max(
    Math.round(BASE_WIDTH * (MIN_SCALE / 100)),
    Math.min(Math.round(BASE_WIDTH * (MAX_SCALE / 100)), Math.round(bounds.width))
  );
  const height = Math.round(width / ASPECT_RATIO);
  mainWindow.setBounds({
    x: Math.round(bounds.x),
    y: Math.round(bounds.y),
    width,
    height
  });
  settings.scalePercent = clampScale((width / BASE_WIDTH) * 100);
  settings.x = Math.round(bounds.x);
  settings.y = Math.round(bounds.y);
  saveSettingsDebounced();
  broadcastSettings();
});

ipcMain.on('window:resize-scale', (_event, { scalePercent }) => {
  if (drawerState.open) return;
  applyScaleCentered(scalePercent);
});

ipcMain.on('window:reset-position', () => {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  const b = mainWindow.getBounds();
  const pos = getDefaultPosition(b.width, b.height);
  mainWindow.setPosition(pos.x, pos.y);
  settings.x = pos.x;
  settings.y = pos.y;
  saveSettingsDebounced();
});

ipcMain.handle('window:set-drawer-mode', (_event, { isOpen }) => {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  if (isOpen && !drawerState.open) {
    const b = mainWindow.getBounds();
    drawerState.open = true;
    drawerState.savedBounds = { ...b };
    const minW = 440;
    const minH = 490;
    if (b.width < minW || b.height < minH) {
      const nextW = Math.max(b.width, minW);
      const nextH = Math.max(b.height, minH);
      mainWindow.setAspectRatio(0);
      mainWindow.setBounds({
        x: Math.round(b.x + (b.width - nextW) / 2),
        y: Math.round(b.y + (b.height - nextH)),
        width: nextW,
        height: nextH
      });
    }
  } else if (!isOpen && drawerState.open) {
    drawerState.open = false;
    mainWindow.setAspectRatio(ASPECT_RATIO);
    if (drawerState.savedBounds) {
      const dims = getDimensionsForScale(settings.scalePercent);
      const cur = mainWindow.getBounds();
      mainWindow.setBounds({
        x: Math.round(cur.x + (cur.width - dims.width) / 2),
        y: Math.round(cur.y + (cur.height - dims.height)),
        width: dims.width,
        height: dims.height
      });
      drawerState.savedBounds = null;
    }
  }
});

ipcMain.handle('profiles:save', (_event, name) => {
  const cleanName = String(name || '').trim().slice(0, 28);
  if (!cleanName) return settings;
  const entry = {
    name: cleanName,
    coat: settings.coat,
    customColors: { ...settings.customColors },
    proportions: { ...settings.proportions },
    hat: settings.hat,
    glasses: settings.glasses,
    collar: settings.collar,
    deskProp: settings.deskProp,
    leftMouse: settings.leftMouse
  };
  const list = Array.isArray(settings.profiles) ? [...settings.profiles] : [];
  const idx = list.findIndex((p) => p.name.toLowerCase() === cleanName.toLowerCase());
  if (idx >= 0) list[idx] = entry;
  else list.push(entry);
  settings.profiles = list;
  settings.activeProfile = cleanName;
  saveSettingsDebounced();
  broadcastSettings();
  sendToast(`💾 Saved profile "${cleanName}"`);
  return settings;
});

ipcMain.handle('profiles:apply', (_event, name) => {
  applyProfileByName(name);
  return settings;
});

ipcMain.handle('profiles:delete', (_event, name) => {
  settings.profiles = (settings.profiles || []).filter((p) => p.name !== name);
  if (settings.activeProfile === name) settings.activeProfile = '';
  saveSettingsDebounced();
  broadcastSettings();
  return settings;
});

ipcMain.on('context-menu:popup', () => {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  const menu = Menu.buildFromTemplate(buildAppMenuTemplate());
  menu.popup({ window: mainWindow });
});

app.whenReady().then(() => {
  // Small delay on Linux so X11/Wayland compositors prepare RGBA transparency cleanly
  const delay = process.platform === 'linux' ? 300 : 0;
  setTimeout(createWindow, delay);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
  if (cursorTimer) clearInterval(cursorTimer);
  try {
    const { uIOhook } = require('uiohook-napi');
    uIOhook.stop();
  } catch {
    // Ignore if not started
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
