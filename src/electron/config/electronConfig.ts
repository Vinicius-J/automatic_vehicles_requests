import path from "path";

export const browserConfig: Electron.BrowserWindowConstructorOptions = {
  width: 800,
  height: 600,

  minWidth: 800,
  minHeight: 600,
  maxWidth: 800,
  maxHeight: 600,

  resizable: false,
  maximizable: false,
  fullscreenable: false,
  fullscreen: false,

  minimizable: true,
  closable: true,

  movable: false,
  autoHideMenuBar: true,
  webPreferences: {
    contextIsolation: true,
    preload: path.join(__dirname, "..", "preloadElectron.js"),
  },
};
