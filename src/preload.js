const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('littleOneAPI', {
  getInitialState: () => ipcRenderer.invoke('app:get-state'),
  updateSettings: (patch) => ipcRenderer.invoke('settings:update', patch),
  moveWindowBy: (dx, dy) => ipcRenderer.send('window:move-by', { dx, dy }),
  setWindowPosition: (x, y) => ipcRenderer.send('window:set-position', { x, y }),
  getWindowBounds: () => ipcRenderer.invoke('window:get-bounds'),
  setWindowBounds: (bounds) => ipcRenderer.send('window:set-bounds', bounds),
  resizeScale: (scalePercent) => ipcRenderer.send('window:resize-scale', { scalePercent }),
  resetPosition: () => ipcRenderer.send('window:reset-position'),
  openContextMenu: () => ipcRenderer.send('context-menu:popup'),
  setDrawerOpenHeight: (isOpen) => ipcRenderer.invoke('window:set-drawer-mode', { isOpen }),
  saveProfile: (name) => ipcRenderer.invoke('profiles:save', name),
  applyProfile: (name) => ipcRenderer.invoke('profiles:apply', name),
  deleteProfile: (name) => ipcRenderer.invoke('profiles:delete', name),

  onGlobalInput: (callback) => {
    const handler = (_event, data) => callback(data);
    ipcRenderer.on('global-input', handler);
    return () => ipcRenderer.removeListener('global-input', handler);
  },
  onCursorPos: (callback) => {
    const handler = (_event, data) => callback(data);
    ipcRenderer.on('cursor-pos', handler);
    return () => ipcRenderer.removeListener('cursor-pos', handler);
  },
  onSettingsUpdated: (callback) => {
    const handler = (_event, data) => callback(data);
    ipcRenderer.on('settings-updated', handler);
    return () => ipcRenderer.removeListener('settings-updated', handler);
  },
  onToast: (callback) => {
    const handler = (_event, data) => callback(data);
    ipcRenderer.on('toast', handler);
    return () => ipcRenderer.removeListener('toast', handler);
  },
  onOpenPanel: (callback) => {
    const handler = (_event, data) => callback(data);
    ipcRenderer.on('open-panel', handler);
    return () => ipcRenderer.removeListener('open-panel', handler);
  }
});
