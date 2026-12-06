import {test} from 'node:test';import assert from 'node:assert/strict';
import {api,passwordHash,type Env} from '../../server/api';import {openDB} from '../../server/local-db.mjs';
const origin='https://city.example',day=Date.parse('2026-12-06T17:59:59Z'),night=Date.parse('2026-12-06T18:00:00Z'),morning=Date.parse('2026-12-07T04:00:00Z');
async function setup(){return{DB:openDB(':memory:'),ADMIN_BOOTSTRAP_HASH:await passwordHash('test-only-password'),ADMIN_USERNAME:'teacher'} as Env;}
function call(env:Env,path:string,now:number,data?:unknown,cookie='',method=data?'POST':'GET'){return api(new Request(origin+path,{method,headers:{Origin:origin,Cookie:cookie,...data?{'Content-Type':'application/json'}:{}},body:data?JSON.stringify(data):undefined}),env,now);}
const cookie=(r:Response)=>r.headers.get('Set-Cookie')!.split(';')[0];
test('closed hours block new city access on the server without creating players or leaking a return time',async()=>{
 const env=await setup(),closed=await call(env,'/api/player',night,{username:'Night city'});assert.equal(closed.status,423);
 const response=await closed.json();assert.match(response.error,/pausiert/);assert.ok(!/05|5:00|Uhr|morgen/.test(response.error));
 assert.equal((await env.DB.prepare('SELECT count(*) AS total FROM players').first()).total,0);
 const config=await(await call(env,'/api/config',night)).json();assert.equal(config.cityNightPaused,true);assert.equal(config.paused,false);assert.equal(config.cityCloseAt,0);assert.equal(config.reopensAt,undefined);
 assert.equal((await call(env,'/api/player',morning,{username:'Night city'})).status,200);
});
test('night pause allows the final autosave and the exact city reopens with its progress intact',async()=>{
 const env=await setup(),login=await call(env,'/api/player',day,{username:'Preserved city'}),p=await login.json(),c=cookie(login);
 assert.equal((await call(env,'/api/city',night,undefined,c)).status,423);
 p.city.points=543;p.city.playedSeconds=777;
 const save=await call(env,'/api/city',night,{city:p.city,revision:0},c,'PUT');assert.equal(save.status,200);
 const reopened=await(await call(env,'/api/player',morning,{username:'Preserved city'})).json();assert.equal(reopened.city.points,543);assert.equal(reopened.city.playedSeconds,777);assert.equal(reopened.revision,1);assert.deepEqual(reopened.city.objects,p.city.objects);
});
test('admin remains available overnight; reopening preserves manual pause and never changes fox controls',async()=>{
 const env=await setup(),login=await call(env,'/api/admin/login',night,{username:'teacher',password:'test-only-password'});assert.equal(login.status,200);const c=cookie(login);
 assert.equal((await call(env,'/api/admin/players',night,undefined,c)).status,200);
 const foxBefore=await(await call(env,'/api/fox/config',day)).json();
 assert.equal((await call(env,'/api/admin/config',night,{minutes:120,paused:true,ended:false,taskTimers:false,limitAction:'pause'},c)).status,200);
 const next=await(await call(env,'/api/config',morning)).json();assert.equal(next.cityNightPaused,false);assert.equal(next.paused,true);assert.equal(next.minutes,120);assert.equal(next.taskTimers,false);
 assert.deepEqual(await(await call(env,'/api/fox/config',morning)).json(),foxBefore);
});
