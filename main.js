const { app, BrowserWindow, Menu } = require("electron");
const path = require("node:path");

function createWindow() {
    const win = new BrowserWindow({
        width: 310,
        height: 415,
        webPreferences: {
            preload: path.join(__dirname, "preload.js")
        }
    });

    win.loadFile("index.html");
}

app.whenReady().then(() => {
    Menu.setApplicationMenu(null)
    createWindow();

    app.on("activate", () => {
        if(BrowserWindow.getAllWindows().length === 0){
            createWindow();
        }
    });
});

app.on("windows-all-closed", () => {
    if(process.platform !== "darwin"){
        app.quit();
    }
})