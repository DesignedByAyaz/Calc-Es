const { contextBridge } = require("electron")
const { platform } = require("node:os")

contextBridge.exposeInMainWorld("appInfo", {
    platform: process.platform
})