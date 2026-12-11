// Knapsack Duels for the computer (#132, 11 Dec): one window that opens the newest game from the web,
// remembers its size and place, has no browser bars, and goes full screen with F11.
const {app,BrowserWindow,shell,Menu,ipcMain}=require('electron'),path=require('path'),fs=require('fs');
const URL='https://manuelmartinov-spec.github.io/knapsack-duels/',KEEP=path.join(app.getPath('userData'),'window.json');
const load=()=>{try{return JSON.parse(fs.readFileSync(KEEP,'utf8'))}catch(_){return{width:1280,height:820}}};
function open(){const s=load(),w=new BrowserWindow({...s,minWidth:360,minHeight:560,backgroundColor:'#1b2026',title:'Knapsack Duels',icon:path.join(__dirname,'icon.png'),autoHideMenuBar:true,webPreferences:{contextIsolation:true,sandbox:true,preload:path.join(__dirname,'preload.js')}});
 if(s.max)w.maximize();if(s.full)w.setFullScreen(true);
 const save=()=>{try{const b=w.getNormalBounds();fs.writeFileSync(KEEP,JSON.stringify({...b,max:w.isMaximized(),full:w.isFullScreen()}))}catch(_){}};
 w.on('close',save);w.on('resized',save);w.on('moved',save);
 w.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&i.key==='F11'){w.setFullScreen(!w.isFullScreen());e.preventDefault()}});
 w.webContents.setWindowOpenHandler(({url})=>{if(url.startsWith(URL))return{action:'allow'};shell.openExternal(url);return{action:'deny'}}); // the phone view opens in its own window
 w.webContents.on('did-fail-load',()=>w.loadFile(path.join(__dirname,'offline.html')));
 w.loadURL(URL)}
// #215: reports from the game (and the ones it hears from other players' phones) go into C:\Knapsac Duels\reports, one file each; only the game's own page may send them
const REPDIR=()=>{const a='C:\\Knapsac Duels';try{if(fs.existsSync(a))return path.join(a,'reports')}catch(_){}return path.join(app.getPath('documents'),'Knapsack Duels reports')};
ipcMain.handle('kd-report',(e,r)=>{try{if(!e.senderFrame||!String(e.senderFrame.url).startsWith(URL))return false;if(!r||typeof r!=='object'||!/^[a-z0-9]{6,20}$/.test(String(r.id))||typeof r.t!=='string')return false;
 const d=REPDIR();fs.mkdirSync(d,{recursive:true});const f=path.join(d,`report-${r.id}.txt`);if(fs.existsSync(f))return true;
 const s=v=>String(v==null?'':v).replace(/[\u0000-\u0008\u000b-\u001f]/g,'').slice(0,2100);
 fs.writeFileSync(f,`From: ${s(r.n)}\nWhen: ${s(r.at)}\nWhere: ${s(r.w)}\nVersion: ${s(r.v)}   Device: ${s(r.dev)}   Hero: ${s(r.h)}   Round: ${s(r.r)}   Mode: ${s(r.m)}\n${Array.isArray(r.e)&&r.e.length?'Errors: '+r.e.map(s).join(' | ')+'\n':''}\n${s(r.t)}\n`,'utf8');return true}catch(_){return false}});
Menu.setApplicationMenu(null);app.whenReady().then(open);app.on('window-all-closed',()=>app.quit());
