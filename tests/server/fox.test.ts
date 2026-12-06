import {test} from 'node:test';
import assert from 'node:assert/strict';
import {api as realApi,passwordHash,type Env} from '../../server/api.ts';
import {openDB} from '../../server/local-db.mjs';
const api=(req:Request,env:Env)=>realApi(req,env,Date.parse('2026-12-06T11:00:00Z'));
const origin='https://city.example';
async function setup(){return{DB:openDB(':memory:'),ADMIN_BOOTSTRAP_HASH:await passwordHash('test-only-password'),ADMIN_USERNAME:'teacher'} as Env;}
async function call(env:Env,path:string,data?:unknown,cookie='',method=data?'POST':'GET'){return api(new Request(origin+path,{method,headers:{Origin:origin,...(data?{'Content-Type':'application/json'}:{}),Cookie:cookie},body:data?JSON.stringify(data):undefined}),env);}
test('only an authenticated teacher can pause foxes; public status exposes no account data',async()=>{
 const env=await setup();
 assert.equal((await call(env,'/api/admin/fox',{paused:true})).status,401);
 const login=await call(env,'/api/admin/login',{username:'teacher',password:'test-only-password'}),cookie=login.headers.get('Set-Cookie')!.split(';')[0];
 assert.equal((await call(env,'/api/admin/fox',{paused:'true'},cookie)).status,400);
 assert.equal((await call(env,'/api/admin/fox',{paused:true},cookie)).status,200);
 const publicStatus=await api(new Request(origin+'/api/fox/config',{headers:{Origin:'https://eucidioarruda.github.io'}}),env),status=await publicStatus.json();
 assert.equal(status.paused,true);assert.ok(status.updatedAt>0);assert.deepEqual(Object.keys(status).sort(),['paused','updatedAt']);assert.equal(publicStatus.headers.get('Access-Control-Allow-Origin'),'*');assert.equal(publicStatus.headers.get('Cache-Control'),'no-store');
 assert.equal((await call(env,'/api/admin/fox/logout',{},cookie)).status,200);
 assert.equal((await call(env,'/api/admin/fox',{paused:false},cookie)).status,401);
 assert.equal((await(await call(env,'/api/fox/config')).json()).paused,true);
});
test('fox pause survives new sessions and never changes city settings or saved progress',async()=>{
 const env=await setup(),player=await call(env,'/api/player',{username:'Unchanged City'}),p=await player.json(),playerCookie=player.headers.get('Set-Cookie')!.split(';')[0];
 p.city.points=123;assert.equal((await call(env,'/api/city',{city:p.city,revision:0},playerCookie,'PUT')).status,200);
 const before=await env.DB.prepare('SELECT city,revision FROM players WHERE username = ?').bind('Unchanged City').first();
 const login=await call(env,'/api/admin/login',{username:'teacher',password:'test-only-password'}),cookie=login.headers.get('Set-Cookie')!.split(';')[0];
 const cityConfig=await(await call(env,'/api/config')).json();
 await call(env,'/api/admin/fox',{paused:true},cookie);await call(env,'/api/admin/fox',{paused:false},cookie);
 assert.deepEqual(await(await call(env,'/api/config')).json(),cityConfig);
 assert.deepEqual(await env.DB.prepare('SELECT city,revision FROM players WHERE username = ?').bind('Unchanged City').first(),before);
 assert.equal((await(await call(env,'/api/admin/fox',undefined,cookie)).json()).paused,false);
 const forged=await api(new Request(origin+'/api/admin/fox',{method:'POST',headers:{Origin:'https://eucidioarruda.github.io',Cookie:cookie,'Content-Type':'application/json'},body:'{"paused":true}'}),env);
 assert.equal(forged.status,403);
});
