//MAIN.JS
const { app, BrowserWindow } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true
    }
  });

  // Abre index.html en la ventana
  win.loadFile("index.html");
}

// Se ejecuta cuando la app está lista
app.whenReady().then(createWindow);

// Cierra en Windows/Linux cuando no hay más ventanas
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

// Vuelve a abrir ventana si se reactiva la app (macOS)
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

/*function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true
    }
  });

  win.loadFile("index.html");

  // 👉 Abre DevTools automáticamente
  win.webContents.openDevTools();
}*/