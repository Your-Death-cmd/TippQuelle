'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const PORT=Number(process.env.PORT)||3000,DB=path.join(__dirname,'users.json');
let users={};try{users=JSON.parse(fs.readFileSync(DB,'utf8'));}catch{}
const sessions=new Map(),rooms=new Map(),attempts=new Map();
const texts=['Heute lernen wir schnell und sicher mit zehn Fingern zu schreiben. Übung macht den Meister und jeder Schritt zählt.','Die Sonne scheint über der Stadt. Viele Menschen spazieren durch den Park und genießen den schönen Tag.','Mit Geduld und Übung wirst du immer schneller. Bleibe konzentriert und achte auf die richtige Schreibweise.'];
const write=()=>fs.writeFileSync(DB,JSON.stringify(users,null,2));
const respond=(res,status,obj)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(obj));};
const parse=req=>new Promise((resolve,reject)=>{let s='';req.on('data',c=>{s+=c;if(s.length>15000){reject(Error('Zu viele Daten'));req.destroy();}});req.on('end',()=>{try{resolve(JSON.parse(s||'{}'));}catch{reject(Error('Ungültige Daten'));}});req.on('error',reject);});
const hash=(pw,salt)=>crypto.scryptSync(pw,salt,64,{N:131072,r:8,p:1,maxmem:256*1024*1024}).toString('hex');
const safeUser=u=>({name:u.name,xp:u.xp,wins:u.wins,losses:u.losses,best:u.best});
function auth(req){const match=/^Bearer ([a-f0-9]{64})$/.exec(req.headers.authorization||'');if(!match)return null;const s=sessions.get(match[1]);if(!s||s.expires<Date.now()){if(s)sessions.delete(match[1]);return null;}return users[s.key]?{key:s.key,token:match[1],user:users[s.key]}:null;}
function login(key){const token=crypto.randomBytes(32).toString('hex');sessions.set(token,{key,expires:Date.now()+7*86400000});return token;}
function roomState(r){return {code:r.code,text:r.text,status:r.status,starts:r.starts,winner:r.winner,players:r.players.map(p=>({name:p.name,progress:p.progress,wpm:p.wpm,finished:p.finished}))};}
function broadcast(r){const message=`data: ${JSON.stringify(roomState(r))}\n\n`;for(const client of r.clients)if(!client.writableEnded)client.write(message);}
http.createServer(async(req,res)=>{const url=new URL(req.url,'http://localhost'),route=url.pathname;
if(req.method==='GET'&&route==='/api/me'){const a=auth(req);return a?respond(res,200,safeUser(a.user)):respond(res,401,{error:'Bitte anmelden'});}
if(req.method==='GET'&&route==='/api/rank')return respond(res,200,Object.values(users).map(safeUser).sort((a,b)=>b.wins-a.wins||b.xp-a.xp).slice(0,30));
if(req.method==='GET'&&route.startsWith('/api/room/')&&route.endsWith('/events')){const a=auth({headers:{authorization:`Bearer ${url.searchParams.get('token')||''}`}});if(!a)return respond(res,401,{error:'Bitte anmelden'});const r=rooms.get(route.split('/')[3]);if(!r||!r.players.some(p=>p.key===a.key))return respond(res,404,{error:'Raum nicht gefunden'});res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache','Connection':'keep-alive'});r.clients.add(res);res.write(`data: ${JSON.stringify(roomState(r))}\n\n`);const ping=setInterval(()=>{if(!res.writableEnded)res.write(': ping\n\n');},15000);req.on('close',()=>{clearInterval(ping);r.clients.delete(res);});return;}
if(req.method==='POST'&&route.startsWith('/api/')){let d;try{d=await parse(req);}catch(e){return respond(res,400,{error:e.message});}
if(route==='/api/register'||route==='/api/login'){
const name=String(d.name||'').trim(),key=name.toLowerCase(),pw=String(d.password||''),ip=req.socket.remoteAddress||'unknown',attempt=attempts.get(ip)||{count:0,until:0};if(attempt.until>Date.now())return respond(res,429,{error:'Bitte später erneut versuchen'});
if(!/^[a-zA-Z0-9_äöüÄÖÜ-]{3,20}$/.test(name)||pw.length<10||pw.length>128)return respond(res,400,{error:'Name: 3-20 Zeichen; Passwort: 10-128 Zeichen'});
if(route==='/api/register'){if(users[key])return respond(res,409,{error:'Benutzername ist bereits vergeben'});const salt=crypto.randomBytes(16).toString('hex');users[key]={name,salt,passwordHash:hash(pw,salt),xp:0,wins:0,losses:0,best:0};write();return respond(res,201,{token:login(key),user:safeUser(users[key])});}
const u=users[key];if(!u||!crypto.timingSafeEqual(Buffer.from(hash(pw,u.salt),'hex'),Buffer.from(u.passwordHash,'hex'))){attempt.count++;attempt.until=attempt.count>=6?Date.now()+60000:0;attempts.set(ip,attempt);return respond(res,401,{error:'Benutzername oder Passwort falsch'});}attempts.delete(ip);return respond(res,200,{token:login(key),user:safeUser(u)});
}
const a=auth(req);if(!a)return respond(res,401,{error:'Bitte anmelden'});
if(route==='/api/logout'){sessions.delete(a.token);return respond(res,200,{ok:true});}
if(route==='/api/room/create'){let code;do{code=crypto.randomBytes(3).toString('hex').toUpperCase();}while(rooms.has(code));rooms.set(code,{code,text:texts[crypto.randomInt(texts.length)],status:'waiting',starts:0,winner:null,players:[],clients:new Set(),created:Date.now()});return respond(res,200,{code});}
const code=String(d.code||'').toUpperCase(),r=rooms.get(code);if(!r)return respond(res,404,{error:'Raum nicht gefunden'});
if(route==='/api/room/join'){if(r.status!=='waiting'||r.players.length>=2)return respond(res,409,{error:'Raum voll oder bereits gestartet'});if(r.players.some(p=>p.key===a.key))return respond(res,409,{error:'Du bist bereits im Raum'});r.players.push({key:a.key,name:a.user.name,progress:0,wpm:0,finished:false});broadcast(r);return respond(res,200,roomState(r));}
const p=r.players.find(p=>p.key===a.key);if(!p)return respond(res,403,{error:'Du bist nicht im Raum'});
if(route==='/api/room/start'){if(r.status!=='waiting'||r.players.length!==2)return respond(res,409,{error:'Es müssen genau zwei Spieler da sein'});r.status='running';r.starts=Date.now()+3000;broadcast(r);return respond(res,200,{ok:true});}
if(route==='/api/room/progress'){if(r.status!=='running'||Date.now()<r.starts)return respond(res,409,{error:'Rennen nicht gestartet'});const input=String(d.input||'').slice(0,r.text.length);if(!r.text.startsWith(input))return respond(res,400,{error:'Tippfehler'});p.progress=Math.max(p.progress,input.length);p.wpm=Math.min(300,Math.round(p.progress/5/Math.max(.1,(Date.now()-r.starts)/60000)));if(p.progress===r.text.length&&!r.winner){p.finished=true;r.winner=p.name;r.status='finished';a.user.wins++;a.user.xp+=100;a.user.best=Math.max(a.user.best,p.wpm);const other=r.players.find(x=>x.key!==a.key);if(other&&users[other.key])users[other.key].losses++;write();}broadcast(r);return respond(res,200,{ok:true});}
if(route==='/api/room/leave'){r.players=r.players.filter(x=>x.key!==a.key);if(r.status==='running'){r.status='finished';r.winner=r.players[0]?.name||null;}broadcast(r);if(!r.players.length){for(const c of r.clients)c.end();rooms.delete(code);}return respond(res,200,{ok:true});}
return respond(res,404,{error:'Unbekannte Anfrage'});
}
if(req.method!=='GET')return respond(res,405,{error:'Nicht erlaubt'});const file=route==='/'?'index.html':route.slice(1);if(!['index.html','style.css','app.js'].includes(file))return respond(res,404,{error:'Nicht gefunden'});fs.readFile(path.join(__dirname,file),(e,b)=>{if(e)return respond(res,404,{error:'Nicht gefunden'});res.writeHead(200,{'Content-Type':{'index.html':'text/html; charset=utf-8','style.css':'text/css; charset=utf-8','app.js':'application/javascript; charset=utf-8'}[file]});res.end(b);});
}).listen(PORT,'0.0.0.0',()=>console.log('TippQuelle läuft auf Port '+PORT));
setInterval(()=>{for(const [code,r] of rooms)if(Date.now()-r.created>3600000){for(const c of r.clients)c.end();rooms.delete(code);}for(const [t,s] of sessions)if(s.expires<Date.now())sessions.delete(t);},60000).unref();
