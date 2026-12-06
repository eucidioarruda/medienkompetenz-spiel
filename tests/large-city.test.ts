import {test} from 'node:test';
import assert from 'node:assert/strict';
import {withCityAnalysis,reuseCityAnalysis} from '../src/city-analysis';
import {RouteSampler} from '../src/route-sampler';
import {largeCity} from './helpers/large-city';
import {freshCity,parseCity,statistics,powerSupply,rawLoads,needLocations,facingFor,footprint,isRoad,routePosition,type ServicePoint,type Item} from '../src/city';

test('32,000-person city locates disconnected buildings with one network calculation and unchanged saves',()=>{
 const s=largeCity(),before=JSON.stringify(s);assert.equal(statistics(s).population,32000);assert.ok(parseCity(s));
 const value=s.electricityRules;let reads=0;Object.defineProperty(s,'electricityRules',{enumerable:true,configurable:true,get(){reads++;return value;}});
 const points=needLocations(s,{key:'connection',title:'',task:'',kind:'powerLine',amount:1});
 assert.ok(reads<=2,'power network must not be rebuilt once for each building');assert.equal(points.length,0);assert.equal(JSON.stringify(s),before);
});
test('analysis results are reused inside one UI read and discarded before population, power and capacity changes',()=>{
 const s=freshCity();s.objects=[{id:'home',kind:'house',x:10,y:10,rotation:0,residents:40,born:0,capacityScale:1},{id:'power',kind:'solar',x:10,y:11,rotation:0,residents:0,born:0}];
 const before=structuredClone(s);let previous:ReturnType<typeof statistics>;
 withCityAnalysis(s,()=>{previous=statistics(s);assert.equal(statistics(s),previous);assert.equal(powerSupply(s),powerSupply(s));assert.equal(rawLoads(s),rawLoads(s));withCityAnalysis(s,()=>assert.equal(statistics(s),previous));});
 assert.deepEqual(s,before);s.objects[0].residents=20;s.objects[0].capacityScale=2;s.objects[1].damage='ruins';
 const now=statistics(s);assert.notEqual(now,previous!);assert.equal(now.population,20);assert.equal(now.capacity,80);assert.equal(now.generated,0);
 const other=freshCity();withCityAnalysis(s,()=>withCityAnalysis(other,()=>assert.notEqual(statistics(other),statistics(s))));
 assert.throws(()=>withCityAnalysis(s,()=>{reuseCityAnalysis(s,'probe',()=>41);throw new Error('test');}));
 assert.equal(withCityAnalysis(s,()=>reuseCityAnalysis(s,'probe',()=>42)),42,'exception must release the read scope');
});
test('indexed route sampling keeps original stops, reverse travel, crossings and travelled distance',()=>{
 const sampler=new RouteSampler();const routes:ServicePoint[][]=[[],[{x:0,y:0}],[{x:0,y:0,dwell:3},{x:0,y:0},{x:5,y:0,dwell:2},{x:5,y:8},{x:0,y:0}],Array.from({length:2000},(_,i)=>({x:i%120,y:Math.floor(i/120),...(i%37===0?{dwell:1.8}:{})}))];
 for(const route of routes)for(const speed of [.38,.75,.85,1.05,1.15])for(const t of [-30,-.1,0,.1,1.8,3,7,30,123.4,9999,NaN]){
  const expected=routePosition(route,t,speed),actual=sampler.position(route,t,speed);assert.equal(!!actual,!!expected);
  if(actual&&expected){for(const key of ['x','y','dx','dy','distance'] as const)assert.ok(Math.abs(actual[key]-expected[key])<1e-7,`${key}: ${actual[key]} / ${expected[key]}`);assert.equal(actual.stopped,expected.stopped);}
 }
 const changing=[{x:0,y:0},{x:2,y:0}];sampler.position(changing,.5);changing[1].x=4;sampler.clear();assert.deepEqual(sampler.position(changing,3),routePosition(changing,3));
});
test('indexed building orientation agrees with all street borders, curves, rotations and legacy lots',()=>{
 const s=largeCity();const oldFacing=(o:Item)=>{const d=o.legacySize?(o.rotation%2?{w:o.legacySize.h,h:o.legacySize.w}:o.legacySize):o.kind==='house'?{w:1,h:1}:{w:2,h:2};const scores=[0,0,0,0];for(const r of s.objects.filter(isRoad).flatMap(footprint)){if(r.y===o.y+d.h&&r.x>=o.x&&r.x<o.x+d.w)scores[0]++;if(r.x===o.x+d.w&&r.y>=o.y&&r.y<o.y+d.h)scores[1]++;if(r.y===o.y-1&&r.x>=o.x&&r.x<o.x+d.w)scores[2]++;if(r.x===o.x-1&&r.y>=o.y&&r.y<o.y+d.h)scores[3]++;}const best=Math.max(...scores);return best?scores.indexOf(best):(o.facing??o.rotation);};
 for(const o of s.objects.filter(o=>o.kind==='house').filter((_,i)=>i%17===0))for(const rotation of [0,1,2,3] as const){const item={...o,rotation};assert.equal(facingFor(s,item),oldFacing(item));const legacy={...item,kind:'townhouse' as const,legacySize:{w:3,h:1}};assert.equal(facingFor(s,legacy),oldFacing(legacy));}
});
