const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('api', {
  store: {
    get: (key) => ipcRenderer.sendSync('store:get', key),
    set: (key, val) => ipcRenderer.send('store:set', key, val)
  }
})
