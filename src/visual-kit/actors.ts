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
export function vehicleCanAdvance(candidate:FleetPoint,others:FleetPoint[],minimumGap=1.15){
 const l=Math.hypot(candidate.dx,candidate.dy)||1,hx=candidate.dx/l,hy=candidate.dy/l;
 return !others.some(other=>{if(other.id===candidate.id)return false;const dx=other.x-candidate.x,dy=other.y-candidate.y,distance=Math.hypot(dx,dy),ol=Math.hypot(other.dx,other.dy)||1,dot=(hx*other.dx+hy*other.dy)/ol,ahead=dx*hx+dy*hy,lateral=Math.abs(dx*hy-dy*hx);
  if(dot>.7&&lateral<.22&&ahead>-.02&&ahead<minimumGap)return ahead>.02||candidate.id>other.id;
  if(Math.abs(dot)<.7&&distance<.7)return candidate.id>other.id;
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
