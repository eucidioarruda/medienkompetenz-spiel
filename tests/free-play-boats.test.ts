import {test} from 'node:test';import assert from 'node:assert/strict';
import {CATALOG,buildingPower,GROWING_KINDS,freshCity,construct,constructLine,traceLine,guideStep,guidedAvailable,available,boatRoutes,passengerBoatCapacity,advanceWaste,statistics,parseCity,footprint,type City,type Kind,type Item} from '../src/city';
import {GROUPS,HIDDEN_BUILD_KINDS,categoryKinds} from '../src/build-menu';import {terrainAt} from '../src/terrain';import {CityAdviser} from '../src/guidance';
function river(){const s=freshCity('river');s.objects=[];s.money=100000;s.guideComplete=true;const put=(kind:Kind,x:number,y:number)=>{const r=construct(s,kind,x,y);assert.equal(r.error,undefined,r.error);return s.objects.at(-1)!;};put('solar',52,30);const harbor=put('harbor',57,30);put('road',57,32);harbor.legacyPowered=true;return{s,put};}
test('water infrastructure is absent from every menu while existing saved models and progress remain unchanged',()=>{
 const s=freshCity();s.money=10000;s.guideComplete=true;for(const [i,kind]of HIDDEN_BUILD_KINDS.entries())assert.equal(construct(s,kind,40+i*4,40).error,undefined);
 for(const o of s.objects){o.quality??=1;o.stage??=2;}s.points=456;s.playedSeconds=999;const before=structuredClone(s),menu=Object.values(GROUPS).flatMap(groups=>groups.flatMap(g=>g.kinds));for(const kind of HIDDEN_BUILD_KINDS){assert.ok(!menu.includes(kind));assert.equal(CATALOG[kind].upkeep,0);assert.equal(CATALOG[kind].power,0);assert.ok(!GROWING_KINDS.includes(kind));}assert.equal(categoryKinds('Energie')[0],'wind');for(const kind of categoryKinds('Energie'))assert.ok(!HIDDEN_BUILD_KINDS.includes(kind));const reopened=parseCity(s)!;assert.ok(reopened);assert.deepEqual(reopened,before);assert.deepEqual(s,before);
});
test('connecting electricity releases every visible type regardless of population or mission progress',()=>{
 const s=freshCity();s.money=100000;assert.equal(guidedAvailable(s,'school'),false);assert.equal(guidedAvailable(s,'coal'),true);
 construct(s,'wind',40,15);constructLine(s,'powerLine',traceLine({x:39,y:16},{x:33,y:20}));assert.equal(guideStep(s),null);
 for(const kind of Object.values(GROUPS).flatMap(groups=>groups.flatMap(g=>g.kinds))){assert.equal(available(s,kind),true,kind);assert.equal(guidedAvailable(s,kind),true,kind);}assert.equal(s.maxPopulation,0);assert.equal(s.mission,0);
});
test('all three passenger boats have exact requested base capacities and sail real water routes',()=>{
 const {s,put}=river();for(const [kind,y,capacity]of [['smallBoat',30,10],['catamaran',31,100],['ferry',32,400]] as [Kind,number,number][]){put(kind,62,y);assert.equal(passengerBoatCapacity(kind),capacity);}
 const destination=put('harbor',57,50);put('road',57,52);destination.legacyPowered=true;const boats=boatRoutes(s);assert.equal(boats.length,3);for(const b of boats){assert.ok(b.route.length>2);for(const p of b.route)assert.equal(terrainAt(s,p.x,p.y),'water');}
 put('villa',54,33).residents=300;put('villa',50,33).residents=300;put('villa',46,33).residents=300;put('house',42,33).residents=40;
 const a=statistics(s);a.population=10000;advanceWaste(s,a);assert.equal(s.lastBoatPassengers,510);assert.ok(parseCity(s));
});
test('legacy ferries and catamarans retain their saved identities, footprints, styles and upgrades',()=>{
 const {s,put}=river(),ferry=put('ferry',62,30),cat=put('catamaran',62,31);ferry.capacityScale=2;ferry.design=3;cat.capacityScale=1.5;cat.design=4;const before=structuredClone(s.objects),reopened=parseCity(s)!;assert.ok(reopened);assert.deepEqual(reopened.objects,before);assert.equal(passengerBoatCapacity('ferry',2),800);assert.equal(passengerBoatCapacity('catamaran',1.5),150);assert.deepEqual(footprint(reopened.objects.find(o=>o.id===ferry.id)!),footprint(ferry));
});
test('optional ideas rotate without changing the saved city or needing the current idea to be completed',()=>{
 const s=freshCity();s.objects=[];s.guideComplete=true;s.economySeconds=40;s.money=10000;s.maxPopulation=1000;s.objects.push({id:'home',kind:'house',x:10,y:10,rotation:0,residents:40,born:0},{id:'solar',kind:'solar',x:40,y:40,rotation:0,residents:0,born:0});
 const adviser=new CityAdviser();adviser.choose(s);s.economySeconds+=31;const first=adviser.choose(s);assert.ok(first);s.economySeconds+=91;const before=structuredClone(s);const next=adviser.choose(s);assert.ok(next);assert.notEqual(first.key,next.key);assert.deepEqual(s,before);
});
