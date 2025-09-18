const { app, BrowserWindow, ipcMain } = require('electron')
const Store = require('electron-store')
const path = require('path')
const store = new Store()

let win
async function createWindow () {
  win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  })
  // electron-vite tự xử lý loadURL/ loadFile theo mode
  if (process.env.ELECTRON_RENDERER_URL) {
    win.loadURL(process.env.ELECTRON_RENDERER_URL)
  } else {
    win.loadFile(path.join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(createWindow)
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow() })

ipcMain.on('store:set', (_e, key, value) => store.set(key, value))
ipcMain.on('store:get', (e, key) => { e.returnValue = store.get(key) })
