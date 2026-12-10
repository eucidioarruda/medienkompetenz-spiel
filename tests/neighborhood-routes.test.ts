import {test} from 'node:test';import assert from 'node:assert/strict';
import {freshCity,networks,transport,trafficState,footprint,CATALOG,parseCity,type City,type Kind,type Item} from '../src/city';
import {neighborhoodTransitLines,neighborhoodCarRoutes} from '../src/transit-routes';
import {largeCity} from './helpers/large-city';
function town(){const s=freshCity();s.objects=[];s.money=100000;s.maxPopulation=32000;s.guideComplete=true;let serial=0;
 const put=(kind:Kind,x:number,y:number,residents=0)=>{const o:Item={id:`fixture-${serial++}`,kind,x,y,rotation:0,residents,born:0,capacityScale:1,legacyPowered:true};s.objects.push(o);return o;};
 for(let x=10;x<=50;x++)for(const y of [20,40])put('road',x,y);
 for(let y=21;y<40;y++)for(const x of [10,30,50])put('road',x,y);
 put('solar',60,60);put('villa',14,17,300);put('villa',44,17,300);put('villa',14,41,300);put('villa',44,41,300);
 const depot=put('busDepot',27,21),stops=[put('busStop',12,21),put('busStop',12,39),put('busStop',48,21),put('busStop',48,39)];return{s,put,depot,stops};
}
test('one depot serves western and eastern neighborhoods on different local lines with every stop covered',()=>{
 const {s,depot,stops}=town(),before=JSON.stringify(s),capacity=transport(s).busCapacity,lines=neighborhoodTransitLines(s,networks(s)[0],'bus');
 assert.equal(lines.filter(l=>l.scope!=='regional').length,2);assert.ok(lines.some(l=>l.scope==='regional'));assert.ok(lines.every(l=>l.depotId===depot.id&&l.vehicles>=1));
 assert.deepEqual(new Set(lines.flatMap(l=>l.stopIds)),new Set(stops.map(o=>o.id)));
 assert.equal(new Set(lines.map(l=>JSON.stringify(l.route))).size,lines.length);
 const west=new Set(stops.slice(0,2).map(o=>o.id)),east=new Set(stops.slice(2).map(o=>o.id));
 assert.ok(lines.some(l=>l.stopIds.every(id=>west.has(id))));assert.ok(lines.some(l=>l.stopIds.every(id=>east.has(id))));
 assert.ok(lines.every(l=>l.route.some(p=>p.dwell===1.8)));
 assert.equal(transport(s).busCapacity,capacity);assert.equal(JSON.stringify(s),before);assert.ok(parseCity(s));
});
test('multiple depots are actually used and isolated stops never enter a line',()=>{
 const {s,put,stops}=town(),second=put('busDepot',47,41),isolated=put('busStop',95,95),lines=neighborhoodTransitLines(s,networks(s)[0],'bus');
 assert.ok(new Set(lines.map(l=>l.depotId)).size>=2);assert.ok(lines.some(l=>l.depotId===second.id));assert.ok(!lines.some(l=>l.stopIds.includes(isolated.id)));
 assert.ok(stops.every(stop=>lines.some(l=>l.stopIds.includes(stop.id))));
});
test('trams stay on every track segment, including road overlays, even when no home borders the rails',()=>{
 const s=freshCity();s.objects=[];s.maxPopulation=4000;s.money=100000;let serial=0;const put=(kind:Kind,x:number,y:number,residents=0)=>{const o:Item={id:'tram-'+serial++,kind,x,y,rotation:0,residents,born:0,legacyPowered:true};s.objects.push(o);return o;};
 for(let x=10;x<=50;x++){put('road',x,25);put('tramTrack',x,25);}put('house',10,10,40);put('solar',60,60);put('tramDepot',10,26);put('tramStop',16,26);put('tramStop',30,26);put('tramStop',47,26);
 const t=transport(s);assert.equal(t.tram.length,1);assert.equal(t.tram[0].houses.length,0);
 const before=JSON.stringify(s),lines=neighborhoodTransitLines(s,t.tram[0],'tram'),tracks=new Set(t.tram[0].cells.map(p=>`${p.x},${p.y}`));assert.ok(lines.length);assert.ok(lines.every(l=>l.vehicles>0));
 for(const line of lines){assert.deepEqual(line.route[0].x,line.route.at(-1)!.x);assert.deepEqual(line.route[0].y,line.route.at(-1)!.y);for(let n=0;n<line.route.length;n++){const p=line.route[n];assert.ok(tracks.has(`${p.x},${p.y}`));if(n)assert.ok(Math.abs(p.x-line.route[n-1].x)+Math.abs(p.y-line.route[n-1].y)<=1);}assert.ok(line.route.filter(p=>p.dwell===1.8).length>=2);}
 assert.equal(JSON.stringify(s),before);
});
test('local cars remain visible and start near occupied neighborhoods even with complete transit coverage',()=>{
 const {s}=town();s.lastBoatPassengers=100000;const pressure=trafficState(s);assert.equal(pressure.unserved,0);
 const before=JSON.stringify(s),components=networks(s),routes=neighborhoodCarRoutes(s,components,pressure.cars);assert.ok(routes.length>=3);assert.ok(routes.some(r=>r[0].x<20));assert.ok(routes.some(r=>r[0].x>40));
 const roads=new Set(components.flatMap(c=>c.cells).map(p=>`${p.x},${p.y}`));for(const route of routes)for(const p of route)assert.ok(roads.has(`${p.x},${p.y}`));assert.equal(JSON.stringify(s),before);
});
test('large legacy city planning preserves saved data and all transport capacities',()=>{
 const s=largeCity(),before=JSON.stringify(s),t=transport(s),capacity=t.busCapacity,lines=t.bus.flatMap(c=>neighborhoodTransitLines(s,c,'bus')),cars=neighborhoodCarRoutes(s,networks(s),trafficState(s).cars);
 assert.ok(lines.length>1);assert.ok(new Set(lines.map(l=>JSON.stringify(l.route))).size>1);assert.ok(cars.length>=24);assert.equal(transport(s).busCapacity,capacity);assert.equal(JSON.stringify(s),before);
});
