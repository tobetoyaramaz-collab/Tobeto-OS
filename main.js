
const { app, BrowserWindow, ipcMain, shell } = require("electron");
const os = require("os");

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    title: "TOBETO OS",
    autoHideMenuBar: true,
    backgroundColor: "#101522",
    webPreferences: {
      preload: __dirname + "/preload.js",
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile("TOBETO_OS_PENCERE_YERLESIMI.html");
}

ipcMain.handle("tobeto:bilgi", () => ({
  ad: "TOBETO OS",
  platform: process.platform
}));

ipcMain.handle("tobeto:sistem-bilgisi", () => ({
  islemci: os.cpus()[0]?.model || "Bilinmiyor",
  cekirdek: os.cpus().length,
  bellekGB: Math.round(os.totalmem() / 1024 ** 3),
  mimari: os.arch(),
  platform: os.platform()
}));

ipcMain.handle("tobeto:uygulama-ac", async (_, uygulama) => {
  const izinli = {
    tarayici: "https://www.google.com",
    destek: "https://github.com/tobetoyaramaz-collab/Tobeto-OS"
  };

  if (!izinli[uygulama]) {
    return { basarili: false, mesaj: "İzin verilmeyen uygulama." };
  }

  await shell.openExternal(izinli[uygulama]);
  return { basarili: true };
});

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

