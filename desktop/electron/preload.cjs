const { contextBridge, ipcRenderer } = require("electron");

const computer = ipcRenderer.sendSync("computer:get");

contextBridge.exposeInMainWorld("desktop", {
  computerId: computer && typeof computer.computerId === "string" ? computer.computerId : "",
  hostname: computer && typeof computer.hostname === "string" ? computer.hostname : "",
  getSession: () => ipcRenderer.invoke("session:get"),
  setSession: (session) => ipcRenderer.invoke("session:set", session),
  clearToken: () => ipcRenderer.invoke("session:clear-token"),
  getSettings: () => ipcRenderer.invoke("settings:get"),
  setSettings: (settings) => ipcRenderer.invoke("settings:set", settings),
  discoverConsoles: () => ipcRenderer.invoke("consoles:discover"),
  getLiveWindowStatus: () => ipcRenderer.invoke("windows:live-status"),
  installPermissionHook: () => ipcRenderer.invoke("hook:install"),
  importCcSwitchOnce: () => ipcRenderer.invoke("cc-switch:import-once"),
  minimize: () => ipcRenderer.invoke("window:minimize"),
  maximize: () => ipcRenderer.invoke("window:maximize"),
  close: () => ipcRenderer.invoke("window:close"),
});
