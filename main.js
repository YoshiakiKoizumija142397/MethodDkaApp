const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // メイン画面を読み込む
  win.loadFile('index.html');

  // ================================
  //   完全日本語化メニュー
  // ================================
  const template = [
    {
      label: 'ファイル',
      submenu: [
        { role: 'quit', label: '終了' }
      ]
    },
    {
      label: '表示',
      submenu: [
        { role: 'reload', label: '再読み込み' },
        { role: 'toggledevtools', label: '開発者ツール' },
        { type: 'separator' },
        { role: 'resetzoom', label: 'ズームをリセット' },
        { role: 'zoomin', label: 'ズームイン' },
        { role: 'zoomout', label: 'ズームアウト' },
        { type: 'separator' },
        { role: 'togglefullscreen', label: '全画面表示' }
      ]
    },
    {
      label: 'ヘルプ',
      submenu: [
        {
          label: 'MethodDka ヘルプを開く',
          click: () => {
            const helpWin = new BrowserWindow({
              width: 900,
              height: 700
            });

            // MSI に同梱された help.html を読み込む
            helpWin.loadFile(path.join(process.resourcesPath, 'help.html'));
          }
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

// アプリ起動
app.whenReady().then(createWindow);

// macOS 対応（Windows では特に影響なし）
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});