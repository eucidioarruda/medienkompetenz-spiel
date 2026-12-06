/** Pure visual helpers. These never change a city, route or transport capacity. */
export type Point={x:number;y:number};
export type RoutePoint=Point&{dwell?:number};
export type MovingPoint=Point&{dx:number;dy:number};
export type FleetPoint=MovingPoint&{id:string};
export function fleetPhaseClock(route:RoutePoint[],slot:number,count:number,speed=.75){
 const length=route.slice(1).reduce((sum,p,n)=>sum+Math.hypot(p.x-route[n].x,p.y-route[n].y),0);let distance=length*Math.max(0,slot)/Math.max(1,count),clock=0;
 for(let n=0;n<route.length-1;n++){const a=route[n],b=route[n+1],segment=Math.hypot(b.x-a.x,b.y-a.y);clock+=a.dwell||0;if(distance<=segment&&segment>0)return clock+distance/speed;clock+=segment/speed;distance-=segment;}return clock;
}
export function vehicleLanePoint(p:MovingPoint,lane=.25){const length=Math.hypot(p.dx,p.dy)||1;return{...p,x:p.x-p.dy/length*lane,y:p.y+p.dx/length*lane};}
export function vehicleCanAdvance(candidate:FleetPoint,others:FleetPoint[],minimumGap=1.15,junctions:Point[]=[]){
 const l=Math.hypot(candidate.dx,candidate.dy)||1,hx=candidate.dx/l,hy=candidate.dy/l;
 return !others.some(other=>{if(other.id===candidate.id)return false;const dx=other.x-candidate.x,dy=other.y-candidate.y,distance=Math.hypot(dx,dy),ol=Math.hypot(other.dx,other.dy)||1,dot=(hx*other.dx+hy*other.dy)/ol,ahead=dx*hx+dy*hy,lateral=Math.abs(dx*hy-dy*hx);
  if(dot>.7&&lateral<.22&&ahead>-.02&&ahead<minimumGap)return ahead>.02||candidate.id>other.id;
  if(Math.abs(dot)<.7&&distance<.7){const committed=junctions.find(j=>Math.hypot(candidate.x-j.x,candidate.y-j.y)<.85);if(committed&&Math.hypot(other.x-committed.x,other.y-committed.y)>=.85)return false;return candidate.id>other.id;}
  return false;
 });
}
type Lot=Point&{w:number;h:number;facing?:number};
function yardPoint(lot:Lot,metrics:{width:number;length:number},wander:Point,zone:{minX:number;maxX:number;minY:number;maxY:number}){
 const u=(zone.minX+(zone.maxX-zone.minX)*Math.max(0,Math.min(1,wander.x)))/metrics.width,v=(zone.minY+(zone.maxY-zone.minY)*Math.max(0,Math.min(1,wander.y)))/metrics.length,turn=-(lot.facing||0)*Math.PI/2,cos=Math.cos(turn),sin=Math.sin(turn),x=.5+(u-.5)*cos-(v-.5)*sin,y=.5+(u-.5)*sin+(v-.5)*cos;
 return{x:lot.x+x*lot.w,y:lot.y+y*lot.h};
}
export function educationYardPoint(lot:Lot,metrics:{width:number;length:number},wander:Point){return yardPoint(lot,metrics,wander,{minX:1.15,maxX:3.3,minY:metrics.length-1.65,maxY:metrics.length-.28});}
export function studentYardPoint(lot:Lot,metrics:{width:number;length:number},wander:Point){return yardPoint(lot,metrics,wander,{minX:.7,maxX:3.7,minY:metrics.length-1.7,maxY:metrics.length-.5});}
export function pavementActorDepth(point:Point,nearby:{x:number;y:number;w:number;h:number;depth:number}[],project:(x:number,y:number)=>Point){
 const p=project(point.x,point.y);let depth=p.y*10+4;for(const o of nearby){const centre=project(o.x+o.w/2,o.y+o.h/2),distance=Math.hypot(Math.max(o.x-point.x,0,point.x-o.x-o.w),Math.max(o.y-point.y,0,point.y-o.y-o.h));if(distance<=.8&&p.y>=centre.y-.1)depth=Math.max(depth,o.depth+3);}return depth;
}

export function educationActorProfile(kind:string){if(kind==='library')return{role:'visitor' as const,scale:.46,adult:true};if(kind==='university'||kind==='hochschule')return{role:'student' as const,scale:.48,adult:true};if(kind==='training')return{role:'trainee' as const,scale:.46,adult:true};return{role:'child' as const,scale:.36,adult:false};}

/** A representative fleet keeps short streets usable without changing passenger capacity. */
export function visibleFleetSize(route:RoutePoint[],available:number,minimumGap=3){
 if(available<=0||route.length<2)return 0;
 const edges=new Set<string>();let length=0;
 for(let i=1;i<route.length;i++){const a=route[i-1],b=route[i],pa=`${a.x},${a.y}`,pb=`${b.x},${b.y}`,key=pa<pb?pa+'|'+pb:pb+'|'+pa;if(edges.has(key))continue;edges.add(key);length+=Math.hypot(b.x-a.x,b.y-a.y);}
 return Math.min(Math.floor(available),8,Math.max(1,Math.floor(length/(minimumGap*2))));
}
/** Red lights stop traffic at the entry line; committed vehicles always clear the crossing. */
export function intersectionHold(vehicle:FleetPoint,others:FleetPoint[],junctions:Point[],green:(junction:Point)=>boolean){
 const l=Math.hypot(vehicle.dx,vehicle.dy)||1,hx=vehicle.dx/l,hy=vehicle.dy/l;
 for(const junction of junctions){const dx=junction.x-vehicle.x,dy=junction.y-vehicle.y,ahead=dx*hx+dy*hy,lateral=Math.abs(dx*hy-dy*hx);
  if(ahead<.85||ahead>1.55||lateral>.45)continue;
  if(!green(junction))return true;
  if(others.some(other=>other.id!==vehicle.id&&Math.hypot(other.x-junction.x,other.y-junction.y)<.8))return true;
 }
 return false;
}

export function pedestrianCrossingAhead(vehicle:MovingPoint,walker:MovingPoint){
 const l=Math.hypot(vehicle.dx,vehicle.dy)||1,wl=Math.hypot(walker.dx,walker.dy)||1;
 if(Math.abs((vehicle.dx*walker.dx+vehicle.dy*walker.dy)/(l*wl))>.6)return false;
 const dx=walker.x-vehicle.x,dy=walker.y-vehicle.y,ahead=(dx*vehicle.dx+dy*vehicle.dy)/l,lateral=Math.abs(dx*vehicle.dy-dy*vehicle.dx)/l;
 return ahead>0&&ahead<.85&&lateral<.26;
}
