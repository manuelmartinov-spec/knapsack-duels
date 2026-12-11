// Knapsack Duels for the computer (#132, 11 Dec): one window that opens the newest game from the web,
// remembers its size and place, has no browser bars, and goes full screen with F11.
const {app,BrowserWindow,shell,Menu}=require('electron'),path=require('path'),fs=require('fs');
const URL='https://manuelmartinov-spec.github.io/knapsack-duels/',KEEP=path.join(app.getPath('userData'),'window.json');
const load=()=>{try{return JSON.parse(fs.readFileSync(KEEP,'utf8'))}catch(_){return{width:1280,height:820}}};
function open(){const s=load(),w=new BrowserWindow({...s,minWidth:360,minHeight:560,backgroundColor:'#1b2026',title:'Knapsack Duels',icon:path.join(__dirname,'icon.png'),autoHideMenuBar:true,webPreferences:{contextIsolation:true,sandbox:true}});
 if(s.max)w.maximize();if(s.full)w.setFullScreen(true);
 const save=()=>{try{const b=w.getNormalBounds();fs.writeFileSync(KEEP,JSON.stringify({...b,max:w.isMaximized(),full:w.isFullScreen()}))}catch(_){}};
 w.on('close',save);w.on('resized',save);w.on('moved',save);
 w.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&i.key==='F11'){w.setFullScreen(!w.isFullScreen());e.preventDefault()}});
 w.webContents.setWindowOpenHandler(({url})=>{if(url.startsWith(URL))return{action:'allow'};shell.openExternal(url);return{action:'deny'}}); // the phone view opens in its own window
 w.webContents.on('did-fail-load',()=>w.loadFile(path.join(__dirname,'offline.html')));
 w.loadURL(URL)}
Menu.setApplicationMenu(null);app.whenReady().then(open);app.on('window-all-closed',()=>app.quit());
