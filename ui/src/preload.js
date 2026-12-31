/*
    Nudelta Console
    Copyright (C) 2022 Mohamed Gaber

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/
const { contextBridge, ipcRenderer } = require("electron");

// Never hand the IpcRendererEvent to the renderer: values crossing the
// contextBridge lose their prototype, so event.sender arrives without its
// ipcRenderer methods, and Electron's security guide recommends not exposing
// the event at all. Forward only the event's payload instead.
contextBridge.exposeInMainWorld("ipc", {
    onLoadConfig: (callback) =>
        ipcRenderer.on("load-config", (_event, { config }) =>
            callback({ config })
        ),
    onSaveConfig: (callback) =>
        ipcRenderer.on("save-config", (_event, { filePath }) =>
            callback({ filePath })
        ),
    sendSaveConfigReply: (payload) =>
        ipcRenderer.send("save-config-reply", payload),
    getKeyboardInfo: () => ipcRenderer.send("get-keyboard-info"),
    onGetKeyboardInfo: (callback) =>
        ipcRenderer.on("get-keyboard-info-reply", (_event, { info }) =>
            callback({ info })
        ),
    sendConfig: (remap) => ipcRenderer.send("write-yaml", remap),
    getVersion: () => ipcRenderer.send("get-version"),
    onGetVersion: (callback) =>
        ipcRenderer.on("get-version-reply", (_event, { version }) =>
            callback({ version })
        ),
});
