import {test} from 'node:test';import assert from 'node:assert/strict';
import {freshCity,construct,constructLine,traceLine,statistics,cycle,guideStep,guidedAvailable,cityNeeds,happinessReasons,updateNeighborhoods,neighborhood,waterCoverage,parseCity,type City,type Kind,type Item} from '../src/city';
function poweredTown(){const s=freshCity();s.objects=[];s.money=100000;s.maxPopulation=10000;s.guideComplete=true;
 for(const [kind,x,y]of [['house',10,10],['road',10,11],['solar',5,5]] as [Kind,number,number][])assert.equal(construct(s,kind,x,y).error,undefined);
 assert.equal(constructLine(s,'powerLine',traceLine({x:7,y:5},{x:10,y:11})).error,null);return s;
}
test('new and previously saved water-rule cities grow with electricity and roads without water infrastructure',()=>{
 for(const restored of [false,true]){const original=poweredTown(),s=restored?parseCity(original)!:original;assert.ok(s);const home=s.objects.find(o=>o.kind==='house')!;
  assert.equal(s.waterRules,2);assert.equal(waterCoverage(s).has(home.id),false);assert.ok(statistics(s).operational.has(home.id));
  cycle(s);assert.ok(home.residents>0);assert.ok(!cityNeeds(s).some(n=>/water/.test(n.key)));assert.ok(!happinessReasons(s).some(r=>r.title==='Wasser'));
 }
});
test('electricity still gates settlement and there is no water-related happiness penalty',()=>{
 const s=poweredTown(),legacy=structuredClone(s);delete legacy.waterRules;
 assert.equal(statistics(s).happiness,statistics(legacy).happiness);
 s.objects=s.objects.filter(o=>o.kind!=='powerLine');cycle(s);assert.equal(s.objects.find(o=>o.kind==='house')!.residents,0);
});
test('houses can reach their neighborhood quality without a water network',()=>{
 const s=poweredTown();for(const [kind,x,y]of [['school',12,13],['police',18,13],['supermarket',14,8],['tech',12,5],['park',7,12]] as [Kind,number,number][]){s.objects.push({id:'quality-'+kind,kind,x,y,rotation:0,residents:0,born:0,quality:1,stage:2});}
 const home=s.objects.find(o=>o.kind==='house')!;s.tick=3;assert.equal(waterCoverage(s).has(home.id),false);assert.equal(neighborhood(s,home).quality,2);updateNeighborhoods(s);assert.equal(home.quality,2);
});
test('tutorial goes directly from connecting power to homes; reading legacy water buildings preserves all stored progress',()=>{
 const s=freshCity();s.money=100000;assert.equal(guideStep(s)?.key,'guide-power');construct(s,'wind',40,15);assert.equal(guideStep(s)?.key,'guide-connect');constructLine(s,'powerLine',traceLine({x:39,y:16},{x:33,y:20}));
 assert.equal(guideStep(s)?.key,'guide-homes');assert.equal(guidedAvailable(s,'house'),true);assert.ok(!s.objects.some(o=>['waterTower','waterPipe','reservoir'].includes(o.kind)));
 s.guideComplete=true;construct(s,'waterTower',45,30);s.points=432;s.playedSeconds=999;s.objects.find(o=>o.kind==='waterTower')!.design=3;const saved=parseCity(s)!;const before=structuredClone(saved);
 cityNeeds(saved);happinessReasons(saved);assert.deepEqual(saved,before);const reopened=parseCity(saved)!;assert.ok(reopened);assert.deepEqual(reopened.objects,before.objects);assert.equal(reopened.points,432);assert.equal(reopened.playedSeconds,999);
});
