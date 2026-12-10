import {CATALOG,buildingScale,footprint,isHouse,passengerBoatCapacity,type BoatRoute,type City,type GridPoint,type ServicePoint} from './city';
import type {TransitLine} from './transit-routes';
export type District={id:string;name:string;x:number;y:number;size:number;label:GridPoint;population:number};
export type RouteStop={id:string;name:string;point:GridPoint;demand:number;terminal?:boolean};
export type InspectableLine={id:string;label:string;name:string;type:'bus'|'boat';route:ServicePoint[];stops:RouteStop[];districts:District[];capacity:number;vehicles:number;visits:{distance:number;board:number;terminal:boolean}[]};
export type VehicleInspection={vehicleId:string;line:InspectableLine;passengers:number;stopped:boolean};
export type VehicleHit={vehicleId:string;lineId:string;x:number;y:number;depth:number;rx:number;ry:number;distance:number;stopped:boolean};
export function districtAt(p:GridPoint):District{const x=Math.max(0,Math.floor(p.x/16))*16,y=Math.max(0,Math.floor(p.y/16))*16,id=String.fromCharCode(65+x/16)+(y/16+1);return{id,name:'Viertel '+id,x,y,size:16,label:{x:p.x,y:p.y},population:0};}
function serviceAreas(s:City,stops:RouteStop[]){
 const districts=new Map<string,District>();for(const stop of stops){const d=districtAt(stop.point);if(!districts.has(d.id))districts.set(d.id,d);}
 for(const home of s.objects.filter(o=>isHouse(o)&&!o.damage&&o.residents>0)){
  const cells=footprint(home),point={x:cells.reduce((n,p)=>n+p.x,0)/cells.length,y:cells.reduce((n,p)=>n+p.y,0)/cells.length},stop=[...stops].sort((a,b)=>Math.hypot(a.point.x-point.x,a.point.y-point.y)-Math.hypot(b.point.x-point.x,b.point.y-point.y))[0];
  if(!stop||Math.hypot(stop.point.x-point.x,stop.point.y-point.y)>8)continue;
  stop.demand+=Math.ceil(home.residents*.15);const d=districtAt(point),existing=districts.get(d.id);if(existing)existing.population+=home.residents;else{d.population=home.residents;districts.set(d.id,d);}
 }
 return [...districts.values()].sort((a,b)=>a.id.localeCompare(b.id));
}
function visits(route:ServicePoint[],stops:RouteStop[],vehicles:number,capacity:number,type:'bus'|'boat'){
 let distance=0;const result:InspectableLine['visits']=[];
 for(let i=0;i<route.length-1;i++){const p=route[i];if(p.dwell){
  const nearest=[...stops].sort((a,b)=>Math.hypot(a.point.x-p.x,a.point.y-p.y)-Math.hypot(b.point.x-p.x,b.point.y-p.y))[0],terminal=type==='bus'&&i===0||!nearest||Math.hypot(nearest.point.x-p.x,nearest.point.y-p.y)>2;
  result.push({distance,board:terminal?0:Math.min(capacity,Math.ceil(nearest.demand/Math.max(1,vehicles))),terminal});
 }distance+=Math.hypot(route[i+1].x-p.x,route[i+1].y-p.y);}
 return result;
}
export function inspectableLines(s:City,buses:TransitLine[],boats:BoatRoute[]):InspectableLine[]{
 const point=(id:string)=>{const o=s.objects.find(o=>o.id===id)!,cells=footprint(o);return{x:cells.reduce((n,p)=>n+p.x,0)/cells.length,y:cells.reduce((n,p)=>n+p.y,0)/cells.length};};
 const busLines=buses.map((b,index)=>{const stops=b.stopIds.map((id,n)=>({id,name:`B${index+1} · Halt ${n+1}`,point:point(id),demand:0})),districts=serviceAreas(s,stops),depot=s.objects.find(o=>o.id===b.depotId),scale=depot?buildingScale(depot):1,capacity=scale>=3?100:scale>=2?75:50;
  return{id:b.id,label:`B${index+1}`,name:b.scope==='regional'?'Regiobus':'Stadtbus',type:'bus' as const,route:b.route,stops,districts,capacity,vehicles:b.vehicles,visits:visits(b.route,stops,b.vehicles,capacity,'bus')};});
 const boatLines=boats.map((b,index)=>{const stops=b.portIds.map((id,n)=>({id,name:`S${index+1} · Hafen ${n+1}`,point:{...b.docks[n].water},demand:0})),districts=serviceAreas(s,stops),capacity=b.portIds.length>1?passengerBoatCapacity(b.kind,b.scale):0;
  return{id:b.id,label:`S${index+1}`,name:CATALOG[b.kind].name,type:'boat' as const,route:b.route,stops,districts,capacity,vehicles:1,visits:visits(b.route,stops,1,capacity,'boat')};});
 return [...busLines,...boatLines];
}
/** Count the current leg, not the city's cumulative passengers or the whole fleet. */
export function passengersOnLeg(line:InspectableLine,distance:number){let load=0;for(const stop of line.visits){if(stop.distance>distance+.001)break;load=stop.terminal?0:Math.min(line.capacity,Math.floor(load*.4)+stop.board);}return load;}
export function hitVehicle(hits:VehicleHit[],point:GridPoint,zoom=1){return hits.filter(v=>((point.x-v.x)/(v.rx+6/zoom))**2+((point.y-v.y)/(v.ry+6/zoom))**2<=1).sort((a,b)=>b.depth-a.depth||Math.hypot(point.x-a.x,point.y-a.y)-Math.hypot(point.x-b.x,point.y-b.y))[0];}

export function lineColor(index:number){return [0x1979bd,0xb05b91,0x378974,0xc17b2c,0x725eb0,0x3b889b][index%6];}
