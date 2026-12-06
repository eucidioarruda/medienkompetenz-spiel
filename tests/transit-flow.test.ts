import {test} from 'node:test';import assert from 'node:assert/strict';
import {visibleFleetSize,intersectionHold,pedestrianCrossingAhead,vehicleCanAdvance,vehicleLanePoint,fleetPhaseClock} from '../src/visual-kit/actors';
import {RouteSampler} from '../src/route-sampler';
import {busFleet,transport,statistics,signalGreen} from '../src/city';
import {largeCity} from './helpers/large-city';

test('short routes and a 32,000-person city show a spaced representative fleet without reducing transport capacity or changing saves',()=>{
 const s=largeCity(),before=JSON.stringify(s),t=transport(s),capacity=t.busCapacity,loop=[{x:0,y:0},{x:8,y:0},{x:0,y:0}];
 assert.ok(busFleet(s,t.bus[0])>8);assert.ok(visibleFleetSize(loop,100)<=2);
 assert.equal(visibleFleetSize([],100),0);assert.equal(visibleFleetSize(loop,0),0);
 const long=[{x:0,y:0},{x:100,y:0},{x:0,y:0}];assert.equal(visibleFleetSize(long,100),8);
 assert.equal(visibleFleetSize(long,3),3);assert.equal(transport(s).busCapacity,capacity);assert.equal(statistics(s).population,32000);assert.equal(JSON.stringify(s),before);
});
test('red signals stop traffic before the intersection and never trap a committed bus at its center',()=>{
 const junctions=[{x:0,y:0}],bus={id:'bus',x:-1.1,y:.25,dx:1,dy:0};
 assert.equal(intersectionHold(bus,[],junctions,()=>false),true);
 assert.equal(intersectionHold({...bus,x:-.5},[],junctions,()=>false),false);
 assert.equal(intersectionHold({...bus,x:.3},[],junctions,()=>false),false);
 assert.equal(intersectionHold(bus,[],junctions,()=>true),false);
 assert.equal(intersectionHold(bus,[{id:'other',x:.25,y:0,dx:0,dy:1}],junctions,()=>true),true);
 assert.equal(intersectionHold(bus,[{id:'other',x:.25,y:1.2,dx:0,dy:1}],junctions,()=>true),false);
});
test('people walking along the pavement do not stop buses; a pedestrian crossing in front does',()=>{
 const bus={x:1,y:.25,dx:1,dy:0};
 assert.equal(pedestrianCrossingAhead(bus,{x:1.4,y:.415,dx:1,dy:0}),false);
 assert.equal(pedestrianCrossingAhead(bus,{x:1.4,y:.415,dx:-1,dy:0}),false);
 assert.equal(pedestrianCrossingAhead(bus,{x:1.4,y:.25,dx:0,dy:1}),true);
 assert.equal(pedestrianCrossingAhead(bus,{x:.8,y:.25,dx:0,dy:1}),false);
});
test('dense crossing buses continue through alternating traffic lights instead of forming a permanent lock',()=>{
 const sampler=new RouteSampler(),routes=[[{x:-12,y:0,dwell:1},{x:12,y:0,dwell:1},{x:-12,y:0}],[{x:0,y:-12,dwell:1},{x:0,y:12,dwell:1},{x:0,y:-12}]],junctions=[{x:0,y:0}];
 const vehicles=routes.flatMap((route,line)=>{const count=visibleFleetSize(route,100);return Array.from({length:count},(_,slot)=>({id:`bus-${line}-${slot}`,route,clock:fleetPhaseClock(route,slot,count,.75),advances:0,wait:0,maxWait:0}));});
 const dt=.06;
 for(let tick=0;tick<3000;tick++){
  const peers=vehicles.map(v=>({id:v.id,...vehicleLanePoint(sampler.position(v.route,v.clock,.75)!)}));
  for(const vehicle of vehicles){const current=sampler.position(vehicle.route,vehicle.clock,.75)!,future=sampler.position(vehicle.route,vehicle.clock+dt,.75)!,p=vehicleLanePoint(current),candidate={id:vehicle.id,...vehicleLanePoint(future)};
   const hold=intersectionHold({id:vehicle.id,...p},peers,junctions,j=>signalGreen(j.x,j.y,tick*dt,current.dx,current.dy));
   if(!hold&&vehicleCanAdvance(candidate,peers,1.3,junctions)){vehicle.clock+=dt;vehicle.advances+=dt;vehicle.wait=0;}else{vehicle.wait+=dt;vehicle.maxWait=Math.max(vehicle.maxWait,vehicle.wait);}
  }
 }
 assert.equal(vehicles.length,8);
 for(const v of vehicles){assert.ok(v.advances>130,`${v.id} only moved ${v.advances}s`);assert.ok(v.maxWait<15,`${v.id} waited ${v.maxWait}s`);}
});

test('a bus clearing the junction has priority over entry queues while still respecting its lane leader',()=>{
 const bus={id:'z',x:-.25,y:.4,dx:0,dy:1},waiting={id:'a',x:-.86,y:.25,dx:1,dy:0},junctions=[{x:0,y:0}];
 assert.equal(vehicleCanAdvance(bus,[waiting],1.3),false);
 assert.equal(vehicleCanAdvance(bus,[waiting],1.3,junctions),true);
 assert.equal(vehicleCanAdvance(bus,[{id:'leader',x:-.25,y:1,dx:0,dy:1}],1.3,junctions),false);
});
