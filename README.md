# LittleOne Desktop Cat 🐾

A lightweight, cross-platform (**Windows, Linux, macOS**) transparent desktop overlay companion built with **Electron**, **Three.js**, and **`uiohook-napi`**. An interactive flat-2D/rim-outlined cat sits on your screen with a cat-facing mini mechanical keyboard, mouse, or gamepad—mirroring your global keystrokes, mouse clicks, cursor movement, and scroll wheel in real time.

---

## Features

- **Real-Time Global Input Mirroring**:
  - Tracks system-wide keyboard presses, mouse clicks, scroll wheel, and cursor position across all apps and games.
  - Cat-facing 60% mechanical keyboard with individual depressing/glowing keycaps and floating keycap chips.
  - **Left-Handed Mouse Mode**: Flip the mouse & mousepad to the opposite side of the keyboard and swap paw assignments.
  - **Gamepad / Controller Mode (`🎮`)**: Swap the keyboard and mouse for a 3D retro controller supporting physical controllers (`navigator.getGamepads()`) as well as keyboard/mouse controls.
- **Expressive Cat Animations & Personality**:
  - Head and pupils smoothly track your mouse cursor across the screen and dilate when your pointer approaches.
  - **Petting**: Click and hold the cat's head to make it lean in, blush, and squint into happy `^ ^` eyes.
  - **Idle & Playful Behaviors**: Random blinking, ear twitches, looking around, paw licking / face washing, big yawns, front-paw stretches, cursor swat/pounce when waving fast near the cat, and sleeping with floating `Zzz` + wake-up head shake.
- **Customization Studio (`🎨`)**:
  - **15 Coat Presets** (Siamese, Orange Tabby, Orange & White, Tuxedo, Calico, Tortie, Cream, White, Black·Gold, Black·Blue, Blue-Gray, Silver Shaded, Golden Shaded, Brown Tabby, Sakura) + Custom Color Mixer.
  - **Wearables & Desk Props**: Gamer Headset, Witch Hat, Leaf Sprout, Crown, Auto Sleeping Nightcap, Round Glasses, Sunglasses, Bell Collar, Bow Tie, Steaming Coffee Mug, Boba Milk Tea, and Succulent Plant.
  - **Proportions Sliders**: Adjust head size, body width, eye size/spacing, ear size, and paw size.
  - **Saved Cat Profiles**: Save and switch named cat setups directly from the drawer or System Tray.
- **Desktop Overlay & Streamer Tools**:
  - **Move & Resize**: Drag anywhere on the unlocked overlay (or the `⠿ Move` pill) to reposition; drag the bottom-right `◢` handle, use **`Ctrl + Mouse Wheel`**, or choose presets (`55%`–`170%`) to resize.
  - **Click-Through Lock (`Ctrl+Alt+L`)**: Let clicks pass straight through the cat to windows or games underneath.
  - **Privacy Mode (`Ctrl+Alt+P`)**: Obfuscates specific keycaps and only animates generic left/right paw taps while typing passwords or screen-sharing.
  - **OBS Green Screen**: One-click chroma-key green background for streaming.
  - **Cozy WebAudio SFX (`🔊`)**: Procedural Thocky / Clicky / Bubble key sounds, mouse clicks, petting purrs/chirps, and break chimes.
  - **WPM Counter & Pomodoro Break Reminder**: Optional live WPM/keystrokes pill with Turbo mode (`> 75 WPM` `🔥`/`⚡` FX) and configurable break stretch reminders.

---

## Tech Stack

- **Shell & Windowing**: [Electron](https://www.electronjs.org/) (frameless, transparent, always-on-top `screen-saver` window + System Tray)
- **3D Rendering**: [Three.js](https://threejs.org/) with a 2D rim-outline post-processing shader pass (`WebGLRenderTarget`)
- **Global Input Hook**: [`uiohook-napi`](https://github.com/SnosMe/uiohook-napi) (`libuiohook` N-API bindings)
- **Audio**: Procedural Web Audio API synthesizer (`src/sound.js`)

---

## Project Structure

```text
├── package.json         # Dependencies, run scripts, and electron-builder config
├── .gitignore
└── src/
    ├── main.js          # Electron main process, tray, shortcuts, persistence, global hook
    ├── preload.js       # Context-isolated IPC bridge (window.littleOneAPI)
    ├── keymap.js        # Cat-perspective 60% keyboard layout & uiohook keycode mapping
    ├── cat-scene.js     # Procedural Three.js cat, accessories, props, gamepad & animations
    ├── sound.js         # Procedural WebAudio key/mouse/purr/chime synthesizer
    ├── index.html       # Overlay HUD & 4-tab customization drawer
    ├── styles.css       # Transparent overlay, glass HUD, key chips & drawer styling
    └── renderer.js      # UI state sync, drag/resize handlers, WPM, Pomodoro & gamepad loop
```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended; tested on Node v22)

### Install & Run

```bash
npm install
```

- **Windows / macOS**:
  ```bash
  npm start
  ```
- **Linux**:
  ```bash
  npm run start:linux
  ```
  > **Linux Global Input Permissions:** If the cat only reacts when focused and shows `⚠️ Local input only`, add your user to the `input` group so `libuiohook` can read global keyboard/mouse events (especially on Wayland), then log out and back in:
  > ```bash
  > sudo usermod -aG input $USER
  > ```
  > **macOS Permissions:** Grant **Input Monitoring** (and Accessibility if prompted) in *System Settings → Privacy & Security*.

---

## Controls & Shortcuts

| Action | Control |
| :--- | :--- |
| Move overlay | Click and drag anywhere on the cat/desk (or `⠿ Move` pill) |
| Resize overlay | Drag bottom-right `◢` handle, **`Ctrl + Scroll`**, or Tray / Settings presets |
| Pet the cat | Click and hold on the cat's head |
| Swat / pounce | Wave your mouse cursor rapidly right in front of the cat |
| Toggle Click-Through Lock | **`Ctrl + Alt + L`** (or **`⌘ + ⌥ + L`** on macOS) |
| Toggle Privacy Mode | **`Ctrl + Alt + P`** (or **`⌘ + ⌥ + P`** on macOS) |
| Context Menu | Right-click the cat or click the System Tray icon |

---

## Packaging Installers

Configured with `electron-builder` in `package.json`:

- **Windows** (`.exe` NSIS installer + portable executable):
  ```bash
  npm run dist:win
  ```
- **Linux** (`.AppImage` + `.deb`):
  ```bash
  npm run dist:linux
  ```

Built artifacts are output to the `dist/` directory.

---

## Verification

Run the built-in smoke test to verify Three.js WebGL initialization, `uiohook-napi` status, window resizing/moving, and zero renderer console errors:

```bash
npx electron . --smoke-test
```
