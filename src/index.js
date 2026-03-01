const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('node:path');
const fs = require('fs').promises;
const sharp = require('sharp');
const { exec } = require('child_process');
const os = require('os');
try {
  require('electron-reloader')(module);
} catch {}


let mainWindow;

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (require('electron-squirrel-startup')) {
  app.quit();
}

const createWindow = () => {
  // Create the browser window.
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  // and load the index.html of the app.
  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // Open the DevTools.
  mainWindow.webContents.openDevTools();
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  createWindow();

  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

ipcMain.handle('select-folder', async () => {
    const result = await dialog.showOpenDialog(mainWindow, {
      properties: ['openDirectory']
    });
  
    if (result.canceled) {
      return;
    }
  
    const folderPath = result.filePaths[0];
    return folderPath;
  });
  
  ipcMain.handle('get-images', async (event, folderPath) => {
      try {
          const files = await fs.readdir(folderPath);
          const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.arw', '.cr2', '.cr3'];
          const imageFiles = files.filter(file => {
              const extension = path.extname(file).toLowerCase();
              return imageExtensions.includes(extension);
          });
          return imageFiles;
      } catch (error) {
          console.error('Error reading directory:', error);
          return [];
      }
  });
  
  
  ipcMain.handle('get-image-data', async (event, imagePath) => {
    const extension = path.extname(imagePath).toLowerCase();
    const rawExtensions = ['.arw', '.cr2', '.cr3'];

    if (rawExtensions.includes(extension)) {
        const tempInputPath = path.join(os.tmpdir(), `image-viewer-input-${Date.now()}${extension}`);
        const tempOutputPath = path.join(os.tmpdir(), `image-viewer-output-${Date.now()}.jpg`);
        try {
            await fs.copyFile(imagePath, tempInputPath);
            return new Promise((resolve, reject) => {
                const command = `darktable-cli "${tempInputPath}" "${tempOutputPath}"`;
                exec(command, async (error, stdout, stderr) => {
                    await fs.unlink(tempInputPath); // Clean up the temporary input file
                    if (error) {
                        console.error(`Error executing darktable-cli: ${error}`);
                        reject(error);
                        return;
                    }
                    try {
                        const imageBuffer = await fs.readFile(tempOutputPath);
                        await fs.unlink(tempOutputPath); // Clean up the temporary output file
                        resolve(imageBuffer.toString('base64'));
                    } catch (readError) {
                        console.error('Error reading converted file:', readError);
                        reject(readError);
                    }
                });
            });
        } catch (copyError) {
            console.error('Error copying file to temp path:', copyError);
            return null;
        }
    } else {
        try {
            const imageBuffer = await sharp(imagePath).toBuffer();
            return imageBuffer.toString('base64');
        } catch (error) {
            console.error('Error processing image with sharp:', error);
            try {
              const fileData = await fs.readFile(imagePath);
              return fileData.toString('base64');
            } catch (readError) {
              console.error('Error reading file directly:', readError);
              return null;
            }
        }
    }
});

