import {test} from 'node:test';import assert from 'node:assert/strict';
import {CATALOG,freshCity,construct,constructLine,traceLine,harborMetrics,boatRoutes,transport,parseCity,networks,footprint,type City,type Kind} from '../src/city';
import {constructRailBridge} from '../src/rail-bridge';import {incomeAgeFactor,economyLedger} from '../src/economy';import {animalPose,animalPixels} from '../src/visual-kit/farm-animals';import {boatJourney} from '../src/shipping';
function empty(){const s=freshCity();s.objects=[];s.money=100000;s.guideComplete=true;return s;}
function put(s:City,kind:Kind,x:number,y:number){const r=construct(s,kind,x,y);assert.equal(r.error,undefined,r.error);return s.objects.at(-1)!;}
test('income stays unchanged for the first twenty minutes, then compounds by 2% every ten active minutes without touching savings',()=>{
 const s=empty();put(s,'solar',30,30);s.economySeconds=1200;s.playedSeconds=1200;const before=s.money,base=economyLedger(s);assert.equal(incomeAgeFactor(s),1);
 s.playedSeconds=1799;assert.equal(incomeAgeFactor(s),1);s.playedSeconds=1800;assert.equal(incomeAgeFactor(s),.98);assert.equal(economyLedger(s).inflow,Math.floor(base.inflow*.98));s.playedSeconds=2400;assert.equal(incomeAgeFactor(s),.98**2);assert.equal(economyLedger(s).operatingCosts,base.operatingCosts);s.lessonSeconds=0;assert.equal(incomeAgeFactor(s),.98**2);assert.equal(s.money,before);assert.equal(parseCity(s)!.playedSeconds,2400);
});
test('port displays conserve demand and nearby active buses increase demand and boat activity',()=>{
 const s=empty();s.terrain='river';const a=put(s,'harbor',57,30),b=put(s,'harbor',57,50);a.legacyPowered=b.legacyPowered=true;put(s,'road',57,32);put(s,'road',57,52);put(s,'solar',52,30);put(s,'smallBoat',62,30);put(s,'house',54,33).residents=40;put(s,'house',54,35).residents=40;put(s,'house',54,36).residents=40;
 const before=harborMetrics(s),oldRoute=boatRoutes(s)[0];assert.ok(before.byPort[a.id].waiting>0);assert.equal(before.demand,before.waiting+before.transported);
 for(let x=48;x<=56;x++)put(s,'road',x,32);const depot=put(s,'busDepot',50,33);depot.legacyPowered=true;put(s,'busStop',49,33);put(s,'busStop',55,33);
 assert.ok(transport(s).bus.length);const after=harborMetrics(s),route=boatRoutes(s)[0];assert.deepEqual(after.byPort[a.id].connections,['Bus']);assert.ok(after.demand>before.demand);assert.ok(route.activity>oldRoute.activity);assert.ok(route.route[0].dwell!<oldRoute.route[0].dwell!);assert.ok(boatJourney(route,6)!.distance>boatJourney(oldRoute,6)!.distance);assert.equal(after.demand,after.waiting+after.transported);assert.ok(after.transported<=10);assert.ok(parseCity(s));
});
test('railway bridge creates compatible bridge and track pairs across the river and supports a train network',()=>{
 const s=empty();s.terrainMask=Array.from({length:128*128},(_,i)=>i%128>=10&&i%128<=17?'1':'0').join('');put(s,'solar',30,30);
 constructLine(s,'rail',traceLine({x:4,y:13},{x:8,y:13}));constructLine(s,'rail',traceLine({x:19,y:13},{x:26,y:13}));const a=put(s,'hbf',4,10),b=put(s,'trainStation',23,11);a.legacyPowered=b.legacyPowered=true;
 const path=traceLine({x:9,y:13},{x:18,y:13}),before=s.money,result=constructRailBridge(s,path);assert.equal(result.error,null);assert.equal(result.count,20);assert.equal(s.money,before-10*(CATALOG.bridge.cost+CATALOG.rail.cost));for(const p of path){assert.ok(s.objects.some(o=>o.kind==='bridge'&&o.x===p.x&&o.y===p.y));assert.ok(s.objects.some(o=>o.kind==='rail'&&o.x===p.x&&o.y===p.y));}assert.equal(transport(s).train.length,1);assert.equal(networks(s).length,0);assert.ok(parseCity(s));const saved=structuredClone(s);assert.equal(constructRailBridge(s,path).count,0);assert.deepEqual(s,saved);
});
test('tram tracks cross street bridges and all-or-nothing railway construction preserves blocked cities',()=>{
 const s=empty();s.terrainMask=Array.from({length:128*128},(_,i)=>i%128>=10&&i%128<=17?'1':'0').join('');const path=traceLine({x:9,y:13},{x:18,y:13});assert.equal(constructLine(s,'bridge',path).error,null);assert.equal(constructLine(s,'tramTrack',path).error,null);assert.equal(networks(s,['tramTrack'])[0].cells.length,path.length);assert.ok(parseCity(s));
 const t=empty();put(t,'house',10,10);const before=structuredClone(t);assert.ok(constructRailBridge(t,traceLine({x:9,y:10},{x:12,y:10})).error);assert.deepEqual(t,before);
});
test('farm animals have distinct pixel silhouettes, bounded continuous walks, stationary rests and grazing',()=>{
 const shapes=new Set<string>();for(let type=0;type<4;type++){const poses=Array.from({length:300},(_,i)=>animalPose(17,type,i*.1));assert.ok(poses.some(p=>p.moving));assert.ok(poses.some(p=>p.grazing));assert.ok(poses.some((p,i)=>i>0&&!p.moving&&!poses[i-1].moving&&p.x===poses[i-1].x&&p.y===poses[i-1].y));for(let i=1;i<poses.length;i++){assert.ok(poses[i].x>=.1&&poses[i].x<=.9);assert.ok(poses[i].y>=.1&&poses[i].y<=.9);assert.ok(Math.hypot(poses[i].x-poses[i-1].x,poses[i].y-poses[i-1].y)<.1);}shapes.add(JSON.stringify(animalPixels(type,poses[0])));}assert.equal(shapes.size,4);
});
