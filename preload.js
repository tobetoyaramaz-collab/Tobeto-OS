
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("tobeto", {
  platform: process.platform,

  bilgiAl: () => ipcRenderer.invoke("tobeto:bilgi"),

  uygulamaAc: (uygulama) =>
    ipcRenderer.invoke("tobeto:uygulama-ac", uygulama),

  sistemBilgisi: () =>
    ipcRenderer.invoke("tobeto:sistem-bilgisi")
});
