import {footprint,itemDimensions,powerAllocation,busFleet,trafficRoute,type City,type Component,type Item,type GridPoint,type ServicePoint} from './city';
import {visibleFleetSize} from './visual-kit/actors';
export type TransitLine={id:string;depotId:string;stopIds:string[];route:ServicePoint[];vehicles:number};
const key=(p:GridPoint)=>`${p.x},${p.y}`;
const offsets=[[0,0],[1,0],[-1,0],[0,1],[0,-1]];
class StreetGraph{
 nodes:Map<string,Item>;trees=new Map<string,Map<string,GridPoint|null>>();
 constructor(public component:Component){this.nodes=new Map(component.cells.map(p=>[key(p),p]));}
 anchor(o:Item){const choices=new Map<string,Item>();for(const p of footprint(o))for(const [dx,dy]of offsets){const n=this.nodes.get(`${p.x+dx},${p.y+dy}`);if(n)choices.set(key(n),n);}return [...choices.values()].sort((a,b)=>Math.hypot(a.x-o.x,a.y-o.y)-Math.hypot(b.x-o.x,b.y-o.y)||a.x-b.x||a.y-b.y)[0];}
 tree(start:GridPoint){const id=key(start);let parents=this.trees.get(id);if(parents)return parents;parents=new Map([[id,null]]);const queue=[start];for(let n=0;n<queue.length;n++){const p=queue[n];for(const [dx,dy]of offsets.slice(1)){const id=`${p.x+dx},${p.y+dy}`,next=this.nodes.get(id);if(next&&!parents.has(id)){parents.set(id,p);queue.push(next);}}}this.trees.set(key(start),parents);return parents;}
 path(start:GridPoint,end:GridPoint){const parents=this.tree(start);if(!parents.has(key(end)))return [];const path:GridPoint[]=[];let p:GridPoint|null=end;while(p){path.push({x:p.x,y:p.y});p=parents.get(key(p))||null;}return path.reverse();}
 distance(start:GridPoint,end:GridPoint){return this.path(start,end).length-1;}
}
/** Local lines are derived from existing streets and stops, never saved over the city. */
export function neighborhoodTransitLines(s:City,c:Component,mode:'bus'|'tram'):TransitLine[]{
 const graph=new StreetGraph(c),depotKind=mode==='bus'?'busDepot':'tramDepot',stopKind=mode==='bus'?'busStop':'tramStop',live=powerAllocation(s);
 const depots=s.objects.filter(o=>o.kind===depotKind&&!o.damage&&live.has(o.id)).map(o=>({o,node:graph.anchor(o)})).filter((d):d is {o:Item;node:Item}=>!!d.node);
 const stops=s.objects.filter(o=>o.kind===stopKind&&!o.damage).map(o=>({o,node:graph.anchor(o)})).filter((d):d is {o:Item;node:Item}=>!!d.node);
 if(!depots.length||stops.length<2||!(mode==='bus'?c.houses.some(h=>h.residents>0):s.objects.some(h=>h.residents>0)))return [];
 const owners=new Map(depots.map(d=>[d.o.id,[] as typeof stops]));
 for(const stop of stops){const depot=[...depots].sort((a,b)=>graph.distance(a.node,stop.node)-graph.distance(b.node,stop.node)||a.o.id.localeCompare(b.o.id))[0];owners.get(depot.o.id)!.push(stop);}
 const lines:TransitLine[]=[];
 for(const depot of depots){let remaining=[...owners.get(depot.o.id)!];let groupsLeft=Math.ceil(remaining.length/3);
  while(remaining.length){remaining.sort((a,b)=>graph.distance(depot.node,b.node)-graph.distance(depot.node,a.node)||a.o.id.localeCompare(b.o.id));const seed=remaining.shift()!,size=Math.max(2,Math.min(4,Math.ceil((remaining.length+1)/Math.max(1,groupsLeft))));
   remaining.sort((a,b)=>graph.distance(seed.node,a.node)-graph.distance(seed.node,b.node)||a.o.id.localeCompare(b.o.id));const group=[seed,...remaining.splice(0,size-1)];groupsLeft--;
   if(group.length===1){const transfer=stops.filter(stop=>stop.o.id!==seed.o.id).sort((a,b)=>graph.distance(seed.node,a.node)-graph.distance(seed.node,b.node))[0];if(transfer)group.push(transfer);}
   const ordered:typeof stops=[];let cursor:GridPoint=depot.node,pending=[...group];while(pending.length){pending.sort((a,b)=>graph.distance(cursor,a.node)-graph.distance(cursor,b.node)||a.o.id.localeCompare(b.o.id));const next=pending.shift()!;ordered.push(next);cursor=next.node;}
   const {w,h}=itemDimensions(depot.o),bay={x:depot.o.x+w*.35-.5,y:depot.o.y+h*.65-.5,dwell:2.8},gate={x:depot.o.x+w*.68-.5,y:depot.o.y+h*.35-.5};
   const route:ServicePoint[]=mode==='bus'?[bay,gate,{x:depot.node.x,y:depot.node.y}]:[{x:depot.node.x,y:depot.node.y,dwell:2.8}];cursor=depot.node;
   for(const stop of ordered){route.push(...graph.path(cursor,stop.node).slice(1));route[route.length-1].dwell=1.8;cursor=stop.node;}
   route.push(...graph.path(cursor,depot.node).slice(1));if(mode==='bus')route.push(gate,bay);
   if(route.length>1)lines.push({id:`${mode}:${depot.o.id}:${lines.length}`,depotId:depot.o.id,stopIds:ordered.map(stop=>stop.o.id),route,vehicles:0});
  }
 }
 const budget=mode==='bus'?Math.max(lines.length,Math.min(24,Math.ceil(busFleet(s,c)))):Math.max(lines.length,Math.min(lines.length*2,8));
 lines.forEach((line,i)=>{const count=Math.floor(budget/lines.length)+(i<budget%lines.length?1:0);line.vehicles=visibleFleetSize(line.route,count);});return lines;
}
/** Keep ordinary local traffic visible even when public transport serves all commuters. */
export function neighborhoodCarRoutes(s:City,components:Component[],requested:number){
 const active=components.filter(c=>c.cells.length>=4&&c.houses.some(h=>h.residents>0));if(!active.length)return [];
 const people=active.reduce((n,c)=>n+c.houses.reduce((v,h)=>v+h.residents,0),0),baseline=Math.min(24,Math.max(3,Math.ceil(people/500))),budget=Math.min(60,Math.max(baseline,requested));
 return active.flatMap((c,index)=>{const count=Math.max(1,Math.round(budget*c.houses.reduce((n,h)=>n+h.residents,0)/Math.max(1,people))),graph=new StreetGraph(c),homes=c.houses.filter(h=>h.residents>0).sort((a,b)=>a.x-b.x||a.y-b.y),anchors=homes.map(h=>graph.anchor(h)).filter(Boolean);
  return Array.from({length:count},(_,slot)=>{const anchor=anchors[Math.floor(slot*anchors.length/count)%Math.max(1,anchors.length)];return trafficRoute(c.cells,(index+1)*137+slot*29+1,anchor);}).filter(route=>route.length>1);
 });
}
