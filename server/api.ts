import {cityPlayHours,CITY_PAUSE_MESSAGE} from './play-hours';
import {freshCity,parseCity} from '../src/city';
import {defaultLesson,lessonDurations} from '../src/lesson';
export type DB={prepare(sql:string):any;batch(queries:any[]):Promise<any[]>};
export type Env={DB:DB;ADMIN_BOOTSTRAP_HASH?:string;ADMIN_USERNAME?:string;ADMIN_EMAIL?:string;MAIL_API_KEY?:string;MAIL_FROM?:string};
const enc=new TextEncoder();
const hex=(bytes:ArrayBuffer|Uint8Array)=>Array.from(new Uint8Array(bytes instanceof ArrayBuffer?bytes:bytes.buffer,bytes instanceof Uint8Array?bytes.byteOffset:0,bytes instanceof Uint8Array?bytes.byteLength:bytes.byteLength)).map(b=>b.toString(16).padStart(2,'0')).join('');
const fromHex=(value:string)=>new Uint8Array(value.match(/.{2}/g)!.map(b=>parseInt(b,16)));
export async function digest(value:string){return hex(await crypto.subtle.digest('SHA-256',enc.encode(value)));}
export async function passwordHash(password:string,salt=hex(crypto.getRandomValues(new Uint8Array(16)))){const key=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);const hash=await crypto.subtle.deriveBits({name:'PBKDF2',salt:fromHex(salt),iterations:100000,hash:'SHA-256'},key,256);return `pbkdf2$100000$${salt}$${hex(hash)}`;}
export async function verifyPassword(password:string,encoded:string){if(typeof encoded!=='string'||!/^pbkdf2\$100000\$[a-f0-9]{32}\$[a-f0-9]{64}$/.test(encoded))return false;const candidate=await passwordHash(password,encoded.split('$')[2]);let diff=0;for(let i=0;i<encoded.length;i++)diff|=encoded.charCodeAt(i)^candidate.charCodeAt(i);return diff===0;}
const common={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin'};
function json(value:unknown,status=200,extra:Record<string,string>={}){return new Response(JSON.stringify(value),{status,headers:{...common,'Content-Type':'application/json; charset=utf-8',...extra}});}
function cookie(req:Request,key:string){return req.headers.get('Cookie')?.split(';').map(s=>s.trim()).find(s=>s.startsWith(key+'='))?.slice(key.length+1);}
async function session(req:Request,env:Env,role:string){const token=cookie(req,role==='admin'?'dorf_admin':'dorf_player');if(!token)return null;return env.DB.prepare('SELECT subject FROM sessions WHERE token_hash = ? AND role = ? AND expires_at > ?').bind(await digest(token),role,Date.now()).first();}
async function startSession(req:Request,env:Env,subject:string,role:string){const token=hex(crypto.getRandomValues(new Uint8Array(32)));await env.DB.prepare('INSERT INTO sessions(token_hash,subject,role,expires_at) VALUES(?,?,?,?)').bind(await digest(token),subject,role,Date.now()+8*3600000).run();const secure=new URL(req.url).protocol==='https:'?'; Secure':'';return `${role==='admin'?'dorf_admin':'dorf_player'}=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800${secure}`;}
async function limit(env:Env,key:string,max:number,seconds:number){const now=Date.now();const row=await env.DB.prepare('INSERT INTO attempts(key,count,expires_at) VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET count = CASE WHEN expires_at < ? THEN 1 ELSE count + 1 END, expires_at = CASE WHEN expires_at < ? THEN excluded.expires_at ELSE expires_at END RETURNING count').bind(key,now+seconds*1000,now,now).first();return row.count<=max;}
function validCityName(name:unknown):name is string{return typeof name==='string'&&name.length>=2&&name===name.trim()&&/^[\p{L}\p{N} _.-]+$/u.test(name);}
async function body(req:Request){if(!req.headers.get('Content-Type')?.startsWith('application/json'))throw Error('type');if(Number(req.headers.get('Content-Length')||0)>1000000)throw Error('size');const text=await req.text();if(text.length>1000000)throw Error('size');return JSON.parse(text);}
export async function api(req:Request,env:Env,now=Date.now()):Promise<Response>{
 const url=new URL(req.url),path=url.pathname;
 try{
 if(!env.DB)return json({error:'Speicherdienst ist noch nicht verfügbar.'},503);
 if(!['GET','HEAD'].includes(req.method)&&req.headers.get('Origin')!==url.origin)return json({error:'Diese Anfrage ist nicht erlaubt.'},403);
 if(path==='/api/config'&&req.method==='GET'){const row=await env.DB.prepare('SELECT * FROM lesson_config WHERE id = 1').first();return json({...(row?{minutes:row.minutes,paused:!!row.paused,ended:!!row.ended,limitAction:row.limit_action||'pause',taskTimers:!!row.task_timers,epoch:row.epoch}:defaultLesson),...cityPlayHours(now)});}
 if(path==='/api/health')return json({ok:true,storage:'server'});
 if(path==='/api/fox/config'&&req.method==='GET'){
 const row=await env.DB.prepare('SELECT paused,updated_at FROM fox_config WHERE id = 1').first();
 return json({paused:!!row?.paused,updatedAt:row?.updated_at||0},200,{'Access-Control-Allow-Origin':'*'});
 }
 if(path==='/api/player'&&req.method==='POST'){
 if(cityPlayHours(now).cityNightPaused)return json({error:CITY_PAUSE_MESSAGE},423);
 const b=await body(req),name=b.username;if(!validCityName(name))return json({error:'Mindestens 2 Zeichen: Buchstaben, Zahlen, Leerzeichen, Punkt oder Strich. Keine Leerzeichen am Rand.'},400);
 const key='player:'+await digest(req.headers.get('CF-Connecting-IP')||'local');if(!await limit(env,key,40,60))return json({error:'Bitte warte einen Moment.'},429);
 const id=crypto.randomUUID();await env.DB.prepare('INSERT INTO players(id,username,city,revision,updated_at) VALUES(?,?,?,0,?) ON CONFLICT(username) DO NOTHING').bind(id,name,JSON.stringify(freshCity(['land','river','island'].includes(b.terrain)?b.terrain:'land')),Date.now()).run();
 const player=await env.DB.prepare('SELECT id,username,city,revision FROM players WHERE username = ? COLLATE BINARY').bind(name).first();
 const restored=parseCity(player.city);if(!restored)return json({error:'Der gespeicherte Spielstand konnte nicht geöffnet werden. Er wurde nicht verändert. Bitte frage deine Lehrkraft.'},500);return json({username:player.username,city:restored,revision:player.revision},200,{'Set-Cookie':await startSession(req,env,player.id,'player')});
 }
 if(path==='/api/city'){
 const auth=await session(req,env,'player');if(!auth)return json({error:'Bitte melde dich mit deinem Stadtnamen an.'},401);
 if(req.method==='GET'){if(cityPlayHours(now).cityNightPaused)return json({error:CITY_PAUSE_MESSAGE},423);const row=await env.DB.prepare('SELECT username,city,revision,updated_at FROM players WHERE id = ?').bind(auth.subject).first();if(!row)return json({error:'Die gespeicherte Stadt wurde nicht gefunden.'},404);const restored=parseCity(row.city);if(!restored)return json({error:'Der gespeicherte Spielstand konnte nicht geöffnet werden. Er wurde nicht verändert. Bitte frage deine Lehrkraft.'},500);return json({username:row.username,city:restored,revision:row.revision,updatedAt:row.updated_at});}
 if(req.method==='PUT'){const b=await body(req),city=parseCity(b.city);if(!city||!Number.isSafeInteger(b.revision))return json({error:'Dieser Spielstand ist nicht gültig.'},400);
 const result=await env.DB.prepare('UPDATE players SET city = ?, revision = revision + 1, updated_at = ? WHERE id = ? AND revision = ?').bind(JSON.stringify(city),Date.now(),auth.subject,b.revision).run();if(!result.meta.changes)return json({error:'Diese Stadt wurde auf einem anderen Gerät geändert. Bitte neu laden.'},409);return json({revision:b.revision+1,saved:true});}
 }
 if(path==='/api/logout'&&req.method==='POST'){for(const name of ['dorf_admin','dorf_player']){const token=cookie(req,name);if(token)await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await digest(token)).run();}const headers=new Headers({...common,'Content-Type':'application/json'});headers.append('Set-Cookie','dorf_player=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0');headers.append('Set-Cookie','dorf_admin=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0');return new Response('{}',{headers});}
 if(path==='/api/admin/login'&&req.method==='POST'){
 const b=await body(req);if(typeof b.username!=='string'||typeof b.password!=='string'||b.password.length>256)return json({error:'Zugangsdaten fehlen.'},400);
 const key='admin:'+await digest((req.headers.get('CF-Connecting-IP')||'local')+b.username);if(!await limit(env,key,5,600))return json({error:'Zu viele Versuche. Bitte in zehn Minuten erneut versuchen.'},429);
 const row=await env.DB.prepare('SELECT * FROM admins WHERE username = ?').bind(b.username).first();
 const hash=row?.password_hash||(b.username===(env.ADMIN_USERNAME||'admin')?env.ADMIN_BOOTSTRAP_HASH:'');
 if(!hash||!await verifyPassword(b.password,hash))return json({error:'Benutzername oder Passwort stimmt nicht.'},401);
 if(!row)await env.DB.prepare('INSERT INTO admins(username,password_hash,email) VALUES(?,?,?) ON CONFLICT(username) DO NOTHING').bind(env.ADMIN_USERNAME||'admin',hash,env.ADMIN_EMAIL||'').run();
 return json({username:b.username},200,{'Set-Cookie':await startSession(req,env,b.username,'admin')});
 }
 if(path==='/api/admin/recover'&&req.method==='POST'){
 if(!env.MAIL_API_KEY||!env.MAIL_FROM)return json({error:'Der E-Mail-Versand ist noch nicht eingerichtet. Es wurde keine Nachricht versendet.'},503);
 const b=await body(req);if(typeof b.email!=='string'||b.email!==env.ADMIN_EMAIL)return json({message:'Falls die Adresse hinterlegt ist, wird eine Nachricht versendet.'});
 if(!await limit(env,'recovery',3,900))return json({error:'Bitte später erneut versuchen.'},429);
 const admin=await env.DB.prepare('SELECT username FROM admins WHERE email = ?').bind(b.email).first();if(!admin)return json({message:'Bitte zuerst das Verwaltungskonto aktivieren.'});
 const token=hex(crypto.getRandomValues(new Uint8Array(32))),hash=await digest(token);await env.DB.prepare('INSERT INTO resets(token_hash,username,expires_at) VALUES(?,?,?)').bind(hash,admin.username,Date.now()+900000).run();
 const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${env.MAIL_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:env.MAIL_FROM,to:[b.email],subject:'Baue dein Dorf! – Passwort zurücksetzen',text:`Öffne diesen Link innerhalb von 15 Minuten: ${url.origin}/administracao?reset=${token}`})});
 if(!response.ok){await env.DB.prepare('DELETE FROM resets WHERE token_hash = ?').bind(hash).run();return json({error:'Die Nachricht konnte nicht versendet werden.'},503);}return json({message:'Die Nachricht wurde versendet.'});
 }
 if(path==='/api/admin/reset'&&req.method==='POST'){
 const b=await body(req);if(typeof b.token!=='string'||typeof b.password!=='string'||b.password.length<10||b.password.length>256)return json({error:'Mindestens zehn Zeichen für das neue Passwort.'},400);
 const hash=await digest(b.token),row=await env.DB.prepare('SELECT username FROM resets WHERE token_hash = ? AND expires_at > ?').bind(hash,Date.now()).first();if(!row)return json({error:'Dieser Link ist ungültig oder abgelaufen.'},400);
 const result=await env.DB.batch([env.DB.prepare('UPDATE admins SET password_hash = ? WHERE username = (SELECT username FROM resets WHERE token_hash = ? AND expires_at > ?) RETURNING username').bind(await passwordHash(b.password),hash,Date.now()),env.DB.prepare('DELETE FROM sessions WHERE subject = (SELECT username FROM resets WHERE token_hash = ?) AND role = ?').bind(hash,'admin'),env.DB.prepare('DELETE FROM resets WHERE token_hash = ?').bind(hash)]);return result[0].results?.length?json({changed:true}):json({error:'Dieser Link wurde schon verwendet.'},400);
 }
 if(path.startsWith('/api/admin/')){
 const auth=await session(req,env,'admin');if(!auth)return json({error:'Admin-Anmeldung erforderlich.'},401);
 if(path==='/api/admin/fox/logout'&&req.method==='POST'){const token=cookie(req,'dorf_admin');await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await digest(token!)).run();return json({loggedOut:true},200,{'Set-Cookie':'dorf_admin=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0'});}
 if(path==='/api/admin/fox'&&req.method==='GET'){const row=await env.DB.prepare('SELECT paused,updated_at FROM fox_config WHERE id = 1').first();return json({paused:!!row?.paused,updatedAt:row?.updated_at||0});}
 if(path==='/api/admin/fox'&&req.method==='POST'){const b=await body(req);if(typeof b.paused!=='boolean')return json({error:'Ungültige Pauseneinstellung.'},400);const updatedAt=Date.now();await env.DB.prepare('INSERT INTO fox_config(id,paused,updated_at) VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET paused=excluded.paused,updated_at=excluded.updated_at').bind(b.paused?1:0,updatedAt).run();return json({paused:b.paused,updatedAt});}
 if(path==='/api/admin/config'&&req.method==='POST'){const b=await body(req);if(!lessonDurations.includes(b.minutes)||typeof b.paused!=='boolean'||typeof b.taskTimers!=='boolean'||(b.ended!==undefined&&typeof b.ended!=='boolean')||(b.limitAction!==undefined&&!['pause','end'].includes(b.limitAction))||(b.paused&&b.ended))return json({error:'Ungültige Unterrichtseinstellungen.'},400);const old=await env.DB.prepare('SELECT * FROM lesson_config WHERE id = 1').first();const epoch=b.restart?Date.now():(old?.epoch||0);await env.DB.prepare('INSERT INTO lesson_config(id,minutes,paused,task_timers,epoch,ended,limit_action) VALUES(1,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET minutes=excluded.minutes,paused=excluded.paused,task_timers=excluded.task_timers,epoch=excluded.epoch,ended=excluded.ended,limit_action=excluded.limit_action').bind(b.minutes,b.paused?1:0,b.taskTimers?1:0,epoch,b.ended?1:0,b.limitAction||old?.limit_action||'pause').run();return json({updated:true});}
 if(path==='/api/admin/players'&&req.method==='GET'){const q=(url.searchParams.get('q')||'').slice(0,100);const rows=await env.DB.prepare('SELECT id,username,updated_at,revision,city FROM players WHERE username LIKE ? ORDER BY updated_at DESC LIMIT 200').bind('%'+q+'%').all();return json({players:rows.results.map((r:any)=>{let s:any;try{s=JSON.parse(r.city);}catch{}const objects=Array.isArray(s?.objects)?s.objects:[];return{id:r.id,readable:!!s&&Array.isArray(s.objects),username:r.username,updatedAt:r.updated_at,revision:r.revision,population:objects.reduce((n:number,o:any)=>n+(Number.isFinite(o.residents)?o.residents:0),0),buildings:objects.length,playedSeconds:s?.playedSeconds??s?.economySeconds??s?.lessonSeconds??0,terrain:s?.terrain||'land'};}),recoveryConfigured:!!(env.MAIL_API_KEY&&env.MAIL_FROM),recoveryEmail:(await env.DB.prepare('SELECT email FROM admins WHERE username = ?').bind(auth.subject).first())?.email||''});}
 const playerMatch=path.match(/^\/api\/admin\/players\/([^/]+)$/);
 if(playerMatch&&['PATCH','DELETE'].includes(req.method)){
  const id=decodeURIComponent(playerMatch[1]),b=await body(req);if(id.length>100||typeof b.currentName!=='string'||!Number.isSafeInteger(b.revision)||b.revision<0)return json({error:'Ungültige Stadtauswahl. Bitte die Liste aktualisieren.'},400);
  const row=await env.DB.prepare('SELECT id,username,revision FROM players WHERE id = ?').bind(id).first();if(!row)return json({error:'Diese Stadt wurde nicht gefunden. Bitte die Liste aktualisieren.'},404);
  if(row.username!==b.currentName)return json({error:'Diese Stadt wurde inzwischen geändert. Bitte die Liste aktualisieren und erneut auswählen.'},409);
  if(req.method==='PATCH'){
   if(!validCityName(b.name))return json({error:'Mindestens 2 Zeichen: Buchstaben, Zahlen, Leerzeichen, Punkt oder Strich. Keine Leerzeichen am Rand.'},400);
   if(b.name===row.username)return json({renamed:false,username:row.username,revision:row.revision});
   const updated=await env.DB.prepare('UPDATE players SET username = ?, revision = revision + 1, updated_at = ? WHERE id = ? AND username = ? COLLATE BINARY AND NOT EXISTS (SELECT 1 FROM players WHERE username = ? COLLATE BINARY AND id <> ?) RETURNING id,username,revision').bind(b.name,Date.now(),id,b.currentName,b.name,id).all();
   if(!updated.results.length){const duplicate=await env.DB.prepare('SELECT id FROM players WHERE username = ? COLLATE BINARY AND id <> ?').bind(b.name,id).first();return json({error:duplicate?'Dieser Stadtname ist bereits vergeben. Wähle bitte einen anderen Namen.':'Diese Stadt wurde inzwischen geändert. Bitte die Liste aktualisieren.'},409);}
   return json({renamed:true,username:updated.results[0].username,revision:updated.results[0].revision});
  }
  if(b.confirmName!==row.username)return json({error:'Bitte den vollständigen Stadtnamen zur Bestätigung genau eingeben.'},400);
  const removed=await env.DB.batch([
   env.DB.prepare('DELETE FROM sessions WHERE role = ? AND subject IN (SELECT id FROM players WHERE id = ? AND username = ? COLLATE BINARY)').bind('player',id,b.currentName),
   env.DB.prepare('DELETE FROM players WHERE id = ? AND username = ? COLLATE BINARY RETURNING id').bind(id,b.currentName)
  ]);
  if(!removed[1].results?.length)return json({error:'Diese Stadt wurde inzwischen geändert. Bitte die Liste aktualisieren.'},409);
  return json({deleted:true});
 }
 if(path==='/api/admin/password'&&req.method==='POST'){const b=await body(req),row=await env.DB.prepare('SELECT password_hash FROM admins WHERE username = ?').bind(auth.subject).first();if(typeof b.current!=='string'||typeof b.password!=='string'||b.password.length<10||b.password.length>256||!await verifyPassword(b.current,row.password_hash))return json({error:'Aktuelles Passwort prüfen. Neues Passwort: mindestens zehn Zeichen.'},400);await env.DB.batch([env.DB.prepare('UPDATE admins SET password_hash = ? WHERE username = ?').bind(await passwordHash(b.password),auth.subject),env.DB.prepare('DELETE FROM sessions WHERE subject = ? AND role = ?').bind(auth.subject,'admin')]);return json({changed:true},200,{'Set-Cookie':await startSession(req,env,auth.subject,'admin')});}
 }
 return json({error:'Nicht gefunden.'},404);
 }catch{return json({error:'Die Anfrage konnte nicht verarbeitet werden. Bitte erneut versuchen.'},400);}
}
