"use strict";
const require$$0 = require("electron");
var preload = {};
var hasRequiredPreload;
function requirePreload() {
  if (hasRequiredPreload) return preload;
  hasRequiredPreload = 1;
  const { contextBridge, ipcRenderer } = require$$0;
  contextBridge.exposeInMainWorld("electronAPI", {
    ping: () => ipcRenderer.invoke("ping")
  });
  return preload;
}
requirePreload();
