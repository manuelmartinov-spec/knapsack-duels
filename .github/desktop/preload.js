// #215 (11 Dec): the game page may hand a report to the app, and the app writes it into a folder on this computer. Nothing else is open to the page.
const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('kdApp',{saveReport:r=>ipcRenderer.invoke('kd-report',r)});
