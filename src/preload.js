const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  selectFolder: () => ipcRenderer.invoke('select-folder'),
  getImages: (folderPath) => ipcRenderer.invoke('get-images', folderPath),
  getImageData: (imagePath) => ipcRenderer.invoke('get-image-data', imagePath),
});
