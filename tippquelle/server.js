const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const PORT=Number(process.env.PORT)||3000;
const root=path.join(__dirname,'public');
const dbPath=path.join(__dirname,'leaderboard.json');
let scores=[];try{scores=JSON.parse(fs.readFileSync(dbPath,'utf8'));if(!Array.isArray(scores))scores=[];}catch{}
const rooms=new Map();
const texts=[
 'Die Sonne scheint über den Bergen und der Wind weht leise durch die Bäume. Heute ist ein guter Tag, um schnell und genau zu tippen.',
 'Auf dem Schreibtisch stehen eine Tasse Tee und ein kleiner Kalender. Mit jeder Übung werden die Finger sicherer und die Wörter flüssiger.',
 'In der modernen Stadt fahren Busse durch breite Straßen. Menschen treffen sich im Park und genießen die frische Luft am Morgen.',
 'Übung macht den Meister. Bleibe ruhig, achte auf deine Fehler und versuche beim Schreiben nicht auf die Tastatur zu schauen.',
 'Ein neues Abenteuer beginnt mit einem einzigen Schritt. Wer regelmäßig übt, wird mit der Zeit schneller und genauer schreiben.'
];
function json(res,status,data){res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'});res.end(JSON.stringify(data));}
function body(req){return new Promise((resolve,reject)=>{let s='';req.on('data',c=>{s+=c;if(s.length>12000){reject(Error('Zu viele Daten'));req.destroy();}});req.on('end',()=>{try{resolve(JSON.parse(s||'{}'));}catch{reject(Error('Ungültiges JSON'));}});req.on('error',reject);});}
function safeName(v){return String(v||'Gast').trim().slice(0,22).replace(/[<>\r\n]/g,'')||'Gast';}
function publicRoom(r){return {code:r.code,text:r.text,status:r.status,startsAt:r.startsAt,players:[...r.players.values()].map(p=>({id:p.id,name:p.name,progress:p.progress,wpm:p.wpm,accuracy:p.accuracy,finished:p.finished}))};}
function broadcast(r){const data=`data: ${JSON.stringify(publicRoom(r))}\n\n`;for(const res of r.listeners){if(!res.writableEnded)res.write(data);}}
function cleanRooms(){for(const [code,r] of rooms){if(Date.now()-r.updated>1000*60*60){for(const res of r.listeners)res.end();rooms.delete(code);}}}
setInterval(cleanRooms,60000).unref();
const server=http.createServer(async(req,res)=>{
 const url=new URL(req.url,'http://localhost');const route=url.pathname;
 if(route==='/api/leaderboard'&&req.method==='GET')return json(res,200,scores.slice().sort((a,b)=>b.wpm-a.wpm||b.accuracy-a.accuracy).slice(0,50));
 if(route==='/api/leaderboard'&&req.method==='POST'){
  try{const d=await body(req);const wpm=Number(d.wpm),accuracy=Number(d.accuracy);if(!Number.isFinite(wpm)||wpm<1||wpm>350||!Number.isFinite(accuracy)||accuracy<0||accuracy>100)return json(res,400,{error:'Ungültiges Ergebnis'});
   scores.push({name:safeName(d.name),wpm:Math.round(wpm),accuracy:Math.round(accuracy),date:new Date().toISOString()});scores=scores.sort((a,b)=>b.wpm-a.wpm).slice(0,200);fs.writeFileSync(dbPath,JSON.stringify(scores,null,2));return json(res,200,{ok:true});
  }catch{return json(res,400,{error:'Ungültige Anfrage'});}
 }
 if(route==='/api/rooms'&&req.method==='POST'){
  let d;try{d=await body(req);}catch{return json(res,400,{error:'Ungültige Anfrage'});}
  const action=String(d.action||'');
  if(action==='create'){
   let code;do{code=crypto.randomBytes(3).toString('hex').toUpperCase();}while(rooms.has(code));
   const r={code,text:texts[Math.floor(Math.random()*texts.length)],status:'waiting',startsAt:0,players:new Map(),listeners:new Set(),updated:Date.now()};rooms.set(code,r);return json(res,200,{code});
  }
  const code=String(d.code||'').toUpperCase().trim();const r=rooms.get(code);if(!r)return json(res,404,{error:'Raum nicht gefunden'});r.updated=Date.now();
  if(action==='join'){
   if(r.status!=='waiting')return json(res,409,{error:'Rennen läuft bereits'});
   if(r.players.size>=12)return json(res,409,{error:'Raum ist voll'});
   const id=crypto.randomUUID();r.players.set(id,{id,name:safeName(d.name),progress:0,wpm:0,accuracy:100,finished:false});broadcast(r);return json(res,200,{id,room:publicRoom(r)});
  }
  const p=r.players.get(String(d.id||''));if(!p)return json(res,403,{error:'Bitte Raum erneut betreten'});
  if(action==='start'){
   if(r.status!=='waiting')return json(res,409,{error:'Bereits gestartet'});
   r.status='running';r.startsAt=Date.now()+3000;broadcast(r);return json(res,200,{ok:true});
  }
  if(action==='progress'){
   if(r.status!=='running')return json(res,409,{error:'Rennen nicht gestartet'});
   if(Date.now()<r.startsAt)return json(res,409,{error:'Countdown läuft'});
   const n=Number(d.progress),w=Number(d.wpm),a=Number(d.accuracy);
   if(![n,w,a].every(Number.isFinite))return json(res,400,{error:'Ungültige Werte'});
   p.progress=Math.max(p.progress,Math.min(r.text.length,Math.floor(n)));p.wpm=Math.max(0,Math.min(350,Math.round(w)));p.accuracy=Math.max(0,Math.min(100,Math.round(a)));
   if(p.progress>=r.text.length)p.finished=true;
   if([...r.players.values()].every(x=>x.finished))r.status='finished';broadcast(r);return json(res,200,{ok:true});
  }
  if(action==='leave'){r.players.delete(p.id);if(!r.players.size){for(const listener of r.listeners)listener.end();rooms.delete(code);}else broadcast(r);return json(res,200,{ok:true});}
  return json(res,400,{error:'Unbekannte Aktion'});
 }
 if(route.startsWith('/api/rooms/')&&route.endsWith('/events')&&req.method==='GET'){
  const code=route.split('/')[3];const r=rooms.get(code);if(!r)return json(res,404,{error:'Raum nicht gefunden'});
  res.writeHead(200,{'content-type':'text/event-stream; charset=utf-8','cache-control':'no-cache, no-transform','connection':'keep-alive','x-accel-buffering':'no'});
  r.listeners.add(res);res.write(`data: ${JSON.stringify(publicRoom(r))}\n\n`);
  const heartbeat=setInterval(()=>{if(!res.writableEnded)res.write(': ping\n\n');},15000);
  req.on('close',()=>{clearInterval(heartbeat);r.listeners.delete(res);});return;
 }
 if(req.method!=='GET')return json(res,404,{error:'Nicht gefunden'});
 let file=route==='/'?'index.html':decodeURIComponent(route.slice(1));if(!['index.html','style.css','app.js'].includes(file))return json(res,404,{error:'Nicht gefunden'});
 const mime={'index.html':'text/html; charset=utf-8','style.css':'text/css; charset=utf-8','app.js':'application/javascript; charset=utf-8'};
 fs.readFile(path.join(root,file),(err,data)=>{if(err)return json(res,404,{error:'Nicht gefunden'});res.writeHead(200,{'content-type':mime[file]});res.end(data);});
});
server.listen(PORT,'0.0.0.0',()=>console.log(`TippQuelle gestartet: http://localhost:${PORT}`));
