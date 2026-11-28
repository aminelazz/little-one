import { CatScene, COAT_PRESETS } from './cat-scene.js';
import { SoundEngine } from './sound.js';

const api = window.littleOneAPI;
const keymap = window.LittleOneKeymap;
const sound = new SoundEngine();

const appRoot = document.getElementById('app');
const canvasContainer = document.getElementById('canvas-container');
const dragHandle = document.getElementById('drag-handle');
const resizeHandle = document.getElementById('resize-handle');
const settingsDrawer = document.getElementById('settings-drawer');
const toastEl = document.getElementById('toast');
const hookWarningEl = document.getElementById('hook-warning');
const statsPillEl = document.getElementById('stats-pill');
const statsWpmEl = document.getElementById('stats-wpm');
const statsKeysEl = document.getElementById('stats-keys');
const catBubbleEl = document.getElementById('cat-bubble');

const btnGamepad = document.getElementById('btn-gamepad');
const btnSound = document.getElementById('btn-sound');
const btnDemo = document.getElementById('btn-demo');
const btnPrivacy = document.getElementById('btn-privacy');
const btnSettings = document.getElementById('btn-settings');
const btnLock = document.getElementById('btn-lock');
const btnCloseDrawer = document.getElementById('btn-close-drawer');

const coatGrid = document.getElementById('coat-grid');
const profileListEl = document.getElementById('profile-list');
const profileNameInput = document.getElementById('profile-name-input');

let state = null;
let catScene = null;
let toastTimer = null;
let demoTimer = null;
let demoActive = false;

// WPM & Productivity tracking
let totalKeyCount = 0;
const keyTimestamps = [];
let pomodoroTimer = null;
let bubbleTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2200);
}

function triggerBreakReminder() {
  sound.playBreakChime();
  if (catScene) catScene.triggerBreakStretch();
  catBubbleEl.hidden = false;
  if (bubbleTimer) clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => {
    catBubbleEl.hidden = true;
  }, 15000);
}

function resetPomodoroTimer(minutes) {
  if (pomodoroTimer) {
    clearInterval(pomodoroTimer);
    pomodoroTimer = null;
  }
  if (minutes > 0) {
    pomodoroTimer = setInterval(triggerBreakReminder, minutes * 60000);
  }
}

function recordKeystroke(code) {
  totalKeyCount++;
  const now = performance.now();
  keyTimestamps.push(now);
  updateWpmDisplay(now);
  sound.playKey(code === 'Space');
}

function updateWpmDisplay(now = performance.now()) {
  const cutoff = now - 10000;
  while (keyTimestamps.length && keyTimestamps[0] < cutoff) {
    keyTimestamps.shift();
  }
  const wpm = Math.round((keyTimestamps.length / 5) * 6); // 10s window * 6 = per min
  const turbo = wpm >= 75;
  statsWpmEl.textContent = turbo ? `${wpm} WPM 🔥` : `${wpm} WPM`;
  statsKeysEl.textContent = `${totalKeyCount} keys`;
  statsPillEl.classList.toggle('is-turbo', turbo);
  if (catScene) catScene.setTurbo(turbo);
}

function buildCoatButtons() {
  coatGrid.innerHTML = '';
  for (const preset of COAT_PRESETS) {
    const btn = document.createElement('button');
    btn.className = 'coat-card';
    btn.dataset.coat = preset.id;
    btn.innerHTML = `<span class="coat-swatch" style="background:${preset.swatch}"></span><span>${preset.name}</span>`;
    btn.addEventListener('click', () => {
      api.updateSettings({ coat: preset.id, activeProfile: '' });
    });
    coatGrid.appendChild(btn);
  }
}

function renderProfiles(profiles, activeName) {
  profileListEl.innerHTML = '';
  if (!profiles || !profiles.length) {
    const hint = document.createElement('span');
    hint.style.cssText = 'font-size:10px;color:#8e8980;';
    hint.textContent = 'No saved profiles yet.';
    profileListEl.appendChild(hint);
    return;
  }
  for (const prof of profiles) {
    const pill = document.createElement('div');
    pill.className = 'profile-pill' + (prof.name === activeName ? ' active' : '');
    const label = document.createElement('span');
    label.textContent = prof.name;
    pill.appendChild(label);

    const del = document.createElement('button');
    del.className = 'profile-del';
    del.textContent = '×';
    del.title = `Delete ${prof.name}`;
    del.addEventListener('click', (e) => {
      e.stopPropagation();
      api.deleteProfile(prof.name);
    });
    pill.appendChild(del);

    pill.addEventListener('click', () => {
      api.applyProfile(prof.name);
    });
    profileListEl.appendChild(pill);
  }
}

function syncUI(newState) {
  const prevPomodoro = state?.pomodoroMinutes;
  state = newState;

  appRoot.classList.toggle('is-locked', !!state.locked);
  document.body.classList.toggle('green-screen', !!state.greenScreen);

  btnLock.textContent = state.locked ? '🔒' : '🔓';
  btnPrivacy.classList.toggle('active', !!state.privacyMode);
  btnGamepad.classList.toggle('active', state.inputMode === 'gamepad');
  btnSound.textContent = state.soundEnabled ? '🔊' : '🔇';
  btnSound.classList.toggle('active', !!state.soundEnabled);
  statsPillEl.hidden = !state.showStats;

  sound.configure({
    soundEnabled: state.soundEnabled,
    keySoundType: state.keySoundType,
    purrEnabled: state.purrEnabled
  });

  if (prevPomodoro !== state.pomodoroMinutes) {
    resetPomodoroTimer(Number(state.pomodoroMinutes) || 0);
  }

  if (state.uiohookActive === false) {
    hookWarningEl.hidden = false;
    hookWarningEl.title =
      state.platform === 'linux'
        ? 'Global input hook inactive. On Linux, add your user to the "input" group (sudo usermod -aG input $USER) and relogin.'
        : `Global hook unavailable: ${state.uiohookError || 'unknown error'}`;
  } else {
    hookWarningEl.hidden = true;
  }

  for (const el of coatGrid.querySelectorAll('.coat-card')) {
    el.classList.toggle('active', el.dataset.coat === state.coat);
  }

  renderProfiles(state.profiles || [], state.activeProfile);

  // Gear choice chips
  for (const group of document.querySelectorAll('.chip-grid[data-setting]')) {
    const key = group.dataset.setting;
    const val = state[key] || 'none';
    for (const btn of group.querySelectorAll('.choice-chip')) {
      btn.classList.toggle('active', btn.dataset.value === val);
    }
  }

  // Custom colors
  const c = state.customColors || {};
  document.getElementById('col-fur').value = c.fur || '#f3ede0';
  document.getElementById('col-ear').value = c.ear || '#4a3b32';
  document.getElementById('col-paw').value = c.paw || '#4a3b32';
  document.getElementById('col-eye').value = c.eye || '#5ba4cf';
  document.getElementById('col-keyboard').value = c.keyboard || '#e8e4da';
  document.getElementById('col-mouse').value = c.mouse || '#e8e4da';

  // Proportions
  const p = state.proportions || {};
  for (const key of ['headSize', 'bodyWidth', 'eyeSize', 'eyeSpread', 'earSize', 'pawSize']) {
    const val = typeof p[key] === 'number' ? p[key] : 1.0;
    document.getElementById(`prop-${key}`).value = val;
    document.getElementById(`val-${key}`).textContent = val.toFixed(2);
  }

  // Overlay & Fun options
  document.getElementById('opt-scale').value = state.scalePercent;
  document.getElementById('val-scale').textContent = `${state.scalePercent}%`;

  document.getElementById('opt-opacity').value = state.opacity;
  document.getElementById('val-opacity').textContent = `${Math.round(state.opacity * 100)}%`;

  document.getElementById('opt-inputMode').value = state.inputMode || 'keyboard';
  document.getElementById('opt-leftMouse').checked = !!state.leftMouse;
  document.getElementById('opt-showStats').checked = !!state.showStats;
  document.getElementById('opt-soundEnabled').checked = !!state.soundEnabled;
  document.getElementById('opt-keySoundType').value = state.keySoundType || 'thock';
  document.getElementById('opt-purrEnabled').checked = state.purrEnabled !== false;
  document.getElementById('opt-pomodoroMinutes').value = String(state.pomodoroMinutes ?? 0);
  document.getElementById('opt-sleepMinutes').value = String(state.sleepMinutes ?? 1);
  document.getElementById('opt-showKeyboard').checked = state.showKeyboard !== false;
  document.getElementById('opt-showMouse').checked = state.showMouse !== false;
  document.getElementById('opt-privacyMode').checked = !!state.privacyMode;
  document.getElementById('opt-greenScreen').checked = !!state.greenScreen;
  document.getElementById('opt-autoNightcap').checked = state.autoNightcap !== false;
  document.getElementById('opt-showMousepad').checked = state.showMousepad !== false;

  if (catScene) {
    catScene.applySettings(state);
  }
}

async function toggleDrawer(forceOpen) {
  const open = typeof forceOpen === 'boolean' ? forceOpen : settingsDrawer.hidden;
  settingsDrawer.hidden = !open;
  appRoot.classList.toggle('drawer-open', open);
  await api.setDrawerOpenHeight(open);
  if (catScene) catScene.resize();
}

function toggleDemo() {
  demoActive = !demoActive;
  btnDemo.classList.toggle('active', demoActive);
  if (demoActive) {
    showToast('▶ Demo Mode ON (press any key to take over)');
    const sampleKeys = ['KeyH', 'KeyE', 'KeyL', 'KeyL', 'KeyO', 'Space', 'KeyW', 'KeyO', 'KeyR', 'KeyL', 'KeyD', 'Enter'];
    let idx = 0;
    demoTimer = setInterval(() => {
      if (!catScene) return;
      const code = sampleKeys[idx % sampleKeys.length];
      idx++;
      catScene.handleKeyEvent('keydown', code);
      setTimeout(() => catScene && catScene.handleKeyEvent('keyup', code), 95);

      if (idx % 5 === 0) {
        catScene.setCursorPos({
          screenX: 600 + Math.sin(idx) * 200,
          screenY: 400 + Math.cos(idx) * 150,
          nx: Math.sin(idx * 0.5) * 0.7,
          ny: Math.cos(idx * 0.4) * 0.4,
          dist: 180,
          insideWindow: false
        });
      }
      if (idx % 9 === 0) {
        catScene.handleMouseButton('mousedown', 1);
        setTimeout(() => catScene && catScene.handleMouseButton('mouseup', 1), 110);
      }
    }, 150);
  } else {
    if (demoTimer) clearInterval(demoTimer);
    demoTimer = null;
    showToast('⏹ Demo Mode OFF');
  }
}

// Virtual gamepad mapping from keyboard/mouse when in Gamepad Mode without a physical controller
const virtualGp = {
  lx: 0,
  ly: 0,
  rx: 0,
  ry: 0,
  buttons: { a: false, b: false, x: false, y: false, dpad: false }
};

function updateVirtualGamepadFromKey(code, isDown) {
  if (code === 'KeyA') virtualGp.lx = isDown ? -1 : 0;
  else if (code === 'KeyD') virtualGp.lx = isDown ? 1 : 0;
  else if (code === 'KeyW') virtualGp.ly = isDown ? -1 : 0;
  else if (code === 'KeyS') virtualGp.ly = isDown ? 1 : 0;
  else if (code === 'ArrowLeft') virtualGp.rx = isDown ? -1 : 0;
  else if (code === 'ArrowRight') virtualGp.rx = isDown ? 1 : 0;
  else if (code === 'ArrowUp') virtualGp.ry = isDown ? -1 : 0;
  else if (code === 'ArrowDown') virtualGp.ry = isDown ? 1 : 0;
  else if (code === 'Space' || code === 'KeyJ') virtualGp.buttons.a = isDown;
  else if (code === 'KeyK' || code === 'Escape') virtualGp.buttons.b = isDown;
  else if (code === 'KeyU' || code === 'Enter') virtualGp.buttons.x = isDown;
  else if (code === 'KeyI' || code === 'ShiftLeft') virtualGp.buttons.y = isDown;
  else virtualGp.buttons.dpad = isDown;
  if (catScene) catScene.updateGamepadState(virtualGp);
}

function startGamepadPolling() {
  const poll = () => {
    requestAnimationFrame(poll);
    if (!catScene) return;
    if (typeof navigator.getGamepads === 'function') {
      const pads = navigator.getGamepads();
      const pad = pads && Array.from(pads).find((p) => p && p.connected);
      if (pad) {
        const dz = (v) => (Math.abs(v) > 0.12 ? v : 0);
        const gp = {
          lx: dz(pad.axes[0] || 0),
          ly: dz(pad.axes[1] || 0),
          rx: dz(pad.axes[2] || 0),
          ry: dz(pad.axes[3] || 0),
          buttons: {
            a: !!pad.buttons[0]?.pressed,
            b: !!pad.buttons[1]?.pressed,
            x: !!pad.buttons[2]?.pressed,
            y: !!pad.buttons[3]?.pressed,
            dpad: !!(pad.buttons[12]?.pressed || pad.buttons[13]?.pressed || pad.buttons[14]?.pressed || pad.buttons[15]?.pressed)
          }
        };
        catScene.updateGamepadState(gp);
      }
    }
  };
  requestAnimationFrame(poll);
}

function setupWindowInteractions() {
  let dragState = null;

  function beginWindowDrag(e) {
    if (state?.locked) return;
    dragState = {
      startScreenX: e.screenX,
      startScreenY: e.screenY,
      lastScreenX: e.screenX,
      lastScreenY: e.screenY,
      moved: false
    };
  }

  dragHandle.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    beginWindowDrag(e);
    dragHandle.setPointerCapture(e.pointerId);
  });

  canvasContainer.addEventListener('pointerdown', (e) => {
    if (state?.locked) return;
    if (e.button === 2) {
      api.openContextMenu();
      return;
    }
    if (e.button !== 0) return;

    const hitHead = catScene && catScene.hitTestHead(e.clientX, e.clientY);
    if (hitHead && !e.shiftKey) {
      catScene.setPetting(true);
      sound.startPurr();
    }
    beginWindowDrag(e);
    dragState.startedOnHead = hitHead;
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragState) return;
    const totalDist = Math.hypot(e.screenX - dragState.startScreenX, e.screenY - dragState.startScreenY);
    if (!dragState.moved && totalDist > 5) {
      dragState.moved = true;
      if (catScene) catScene.setPetting(false);
      sound.stopPurr();
    }
    if (dragState.moved) {
      const dx = e.screenX - dragState.lastScreenX;
      const dy = e.screenY - dragState.lastScreenY;
      if (dx !== 0 || dy !== 0) {
        api.moveWindowBy(dx, dy);
        dragState.lastScreenX = e.screenX;
        dragState.lastScreenY = e.screenY;
      }
    }
  });

  const endDrag = () => {
    dragState = null;
    if (catScene) catScene.setPetting(false);
    sound.stopPurr();
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  window.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    api.openContextMenu();
  });

  let resizeState = null;
  resizeHandle.addEventListener('pointerdown', async (e) => {
    if (e.button !== 0 || state?.locked) return;
    e.stopPropagation();
    const bounds = await api.getWindowBounds();
    if (!bounds) return;
    resizeState = { startScreenX: e.screenX, startBounds: bounds };
    resizeHandle.setPointerCapture(e.pointerId);
  });

  window.addEventListener('pointermove', (e) => {
    if (!resizeState) return;
    const dx = e.screenX - resizeState.startScreenX;
    api.setWindowBounds({
      x: resizeState.startBounds.x,
      y: resizeState.startBounds.y,
      width: resizeState.startBounds.width + dx
    });
  });

  window.addEventListener('pointerup', () => {
    resizeState = null;
  });

  window.addEventListener(
    'wheel',
    (e) => {
      if (state?.locked || !settingsDrawer.hidden) return;
      if (e.ctrlKey) {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 6 : -6;
        api.resizeScale((state?.scalePercent || 100) + delta);
      } else if (catScene && !state?.uiohookActive) {
        catScene.handleWheel(e.deltaY > 0 ? 1 : -1);
      }
    },
    { passive: false }
  );

  window.addEventListener('keydown', (e) => {
    if (demoActive) toggleDemo();
    if (!state?.uiohookActive && catScene) {
      recordKeystroke(e.code);
      if (state?.inputMode === 'gamepad') {
        updateVirtualGamepadFromKey(e.code, true);
      } else if (state?.privacyMode) {
        catScene.handleKeyEvent('keydown', null, keymap.getHandForCode(e.code));
      } else {
        catScene.handleKeyEvent('keydown', e.code);
      }
    }
  });
  window.addEventListener('keyup', (e) => {
    if (!state?.uiohookActive && catScene) {
      if (state?.inputMode === 'gamepad') {
        updateVirtualGamepadFromKey(e.code, false);
      } else {
        catScene.handleKeyEvent('keyup', state?.privacyMode ? null : e.code);
      }
    }
  });
}

function setupControls() {
  btnGamepad.addEventListener('click', () => {
    const next = state.inputMode === 'gamepad' ? 'keyboard' : 'gamepad';
    api.updateSettings({ inputMode: next });
    showToast(next === 'gamepad' ? '🎮 Gamepad Mode ON' : '⌨️ Keyboard Mode ON');
  });

  btnSound.addEventListener('click', () => {
    const next = !state.soundEnabled;
    api.updateSettings({ soundEnabled: next });
    showToast(next ? '🔊 Cozy Sound FX ON' : '🔇 Sound FX OFF');
  });

  btnDemo.addEventListener('click', toggleDemo);
  btnPrivacy.addEventListener('click', () => {
    api.updateSettings({ privacyMode: !state.privacyMode });
  });
  btnSettings.addEventListener('click', () => toggleDrawer());
  btnCloseDrawer.addEventListener('click', () => toggleDrawer(false));
  btnLock.addEventListener('click', () => {
    if (!settingsDrawer.hidden) toggleDrawer(false);
    api.updateSettings({ locked: !state.locked });
    showToast(!state.locked ? '🔒 Locked (Click-Through) — Ctrl+Alt+L to unlock' : '🔓 Unlocked');
  });

  catBubbleEl.addEventListener('click', () => {
    catBubbleEl.hidden = true;
  });

  for (const tabBtn of document.querySelectorAll('.tab-btn')) {
    tabBtn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      tabBtn.classList.add('active');
      document.getElementById(`tab-${tabBtn.dataset.tab}`).classList.add('active');
    });
  }

  // Gear choice chips
  for (const group of document.querySelectorAll('.chip-grid[data-setting]')) {
    const key = group.dataset.setting;
    for (const btn of group.querySelectorAll('.choice-chip')) {
      btn.addEventListener('click', () => {
        api.updateSettings({ [key]: btn.dataset.value });
      });
    }
  }

  // Save profile
  document.getElementById('btn-save-profile').addEventListener('click', async () => {
    const name = profileNameInput.value.trim();
    if (!name) {
      showToast('Enter a profile name first');
      return;
    }
    await api.saveProfile(name);
    profileNameInput.value = '';
  });

  // Custom color pickers
  const furKeys = ['fur', 'ear', 'paw', 'eye'];
  for (const key of ['fur', 'ear', 'paw', 'eye', 'keyboard', 'mouse']) {
    const input = document.getElementById(`col-${key}`);
    input.addEventListener('input', () => {
      const patch = { customColors: { [key]: input.value } };
      if (key === 'ear') patch.customColors.tail = input.value;
      if (furKeys.includes(key)) patch.coat = 'custom';
      api.updateSettings(patch);
    });
  }

  // Proportions sliders
  for (const key of ['headSize', 'bodyWidth', 'eyeSize', 'eyeSpread', 'earSize', 'pawSize']) {
    const input = document.getElementById(`prop-${key}`);
    input.addEventListener('input', () => {
      const val = parseFloat(input.value);
      document.getElementById(`val-${key}`).textContent = val.toFixed(2);
      api.updateSettings({ proportions: { [key]: val } });
    });
  }

  document.getElementById('btn-reset-shape').addEventListener('click', () => {
    api.updateSettings({
      proportions: {
        headSize: 1.0,
        bodyWidth: 1.0,
        eyeSize: 1.0,
        eyeSpread: 1.0,
        earSize: 1.0,
        pawSize: 1.0
      }
    });
  });

  const scaleSlider = document.getElementById('opt-scale');
  scaleSlider.addEventListener('input', () => {
    const s = parseInt(scaleSlider.value, 10);
    document.getElementById('val-scale').textContent = `${s}%`;
    api.updateSettings({ scalePercent: s });
  });

  for (const pill of document.querySelectorAll('.pill-btn[data-scale]')) {
    pill.addEventListener('click', () => {
      api.updateSettings({ scalePercent: parseInt(pill.dataset.scale, 10) });
    });
  }

  const opacitySlider = document.getElementById('opt-opacity');
  opacitySlider.addEventListener('input', () => {
    const op = parseFloat(opacitySlider.value);
    document.getElementById('val-opacity').textContent = `${Math.round(op * 100)}%`;
    api.updateSettings({ opacity: op });
  });

  for (const toggleId of [
    'showKeyboard',
    'showMouse',
    'privacyMode',
    'greenScreen',
    'leftMouse',
    'showStats',
    'soundEnabled',
    'purrEnabled',
    'autoNightcap',
    'showMousepad'
  ]) {
    const cb = document.getElementById(`opt-${toggleId}`);
    cb.addEventListener('change', () => {
      api.updateSettings({ [toggleId]: cb.checked });
    });
  }

  document.getElementById('opt-inputMode').addEventListener('change', (e) => {
    api.updateSettings({ inputMode: e.target.value });
  });
  document.getElementById('opt-keySoundType').addEventListener('change', (e) => {
    api.updateSettings({ keySoundType: e.target.value });
  });
  document.getElementById('opt-pomodoroMinutes').addEventListener('change', (e) => {
    api.updateSettings({ pomodoroMinutes: parseFloat(e.target.value) });
  });
  document.getElementById('opt-sleepMinutes').addEventListener('change', (e) => {
    api.updateSettings({ sleepMinutes: parseFloat(e.target.value) });
  });
  document.getElementById('btn-test-break').addEventListener('click', () => {
    toggleDrawer(false);
    triggerBreakReminder();
  });

  document.getElementById('btn-reset-pos').addEventListener('click', () => {
    api.resetPosition();
  });

  document.getElementById('btn-lock-from-drawer').addEventListener('click', async () => {
    await toggleDrawer(false);
    api.updateSettings({ locked: true });
    showToast('🔒 Locked (Click-Through) — Ctrl+Alt+L to unlock');
  });
}

async function init() {
  buildCoatButtons();
  catScene = new CatScene(canvasContainer, keymap);
  window.__catScene = catScene;

  const initialState = await api.getInitialState();
  syncUI(initialState);

  setupWindowInteractions();
  setupControls();
  startGamepadPolling();
  setInterval(() => updateWpmDisplay(), 1000);

  window.addEventListener('resize', () => {
    if (catScene) catScene.resize();
  });

  api.onGlobalInput((ev) => {
    if (!catScene) return;
    if (ev.type === 'keydown' || ev.type === 'keyup') {
      if (demoActive && ev.type === 'keydown') toggleDemo();
      if (ev.type === 'keydown') recordKeystroke(ev.code);
      if (state?.inputMode === 'gamepad') {
        updateVirtualGamepadFromKey(ev.code, ev.type === 'keydown');
      } else {
        catScene.handleKeyEvent(ev.type, ev.code || null, ev.side || null);
      }
    } else if (ev.type === 'mousedown' || ev.type === 'mouseup') {
      if (ev.type === 'mousedown') sound.playMouseClick();
      if (state?.inputMode === 'gamepad') {
        virtualGp.buttons.a = ev.type === 'mousedown' && ev.button === 1;
        virtualGp.buttons.b = ev.type === 'mousedown' && ev.button === 2;
        catScene.updateGamepadState(virtualGp);
      } else {
        catScene.handleMouseButton(ev.type, ev.button);
      }
    } else if (ev.type === 'wheel') {
      catScene.handleWheel(ev.rotation);
    }
  });

  api.onCursorPos((data) => {
    if (catScene) catScene.setCursorPos(data);
  });

  api.onSettingsUpdated((updated) => {
    syncUI(updated);
  });

  api.onToast((msg) => {
    showToast(msg);
  });

  api.onOpenPanel((open) => {
    toggleDrawer(!!open);
  });
}

init();
