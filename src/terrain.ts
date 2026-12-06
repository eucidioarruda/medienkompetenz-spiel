import {footprint,ROAD,TRACK,type City,type Kind} from './city';
export type Terrain='land'|'river'|'island';
export const MAPS:{id:Terrain;name:string;description:string}[]=[{id:'land',name:'Grüne Ebene',description:'Viel Platz für deine erste Stadt.'},{id:'river',name:'Stadt am Fluss',description:'Zwei Ufer, verbunden durch deine Brücken.'},{id:'island',name:'Küste & große Insel',description:'Eine Insel mit mehr als einem Sechstel der Karte. Häfen verbinden die Stadtteile.'}];
export const BRIDGES:Kind[]=['bridge','archBridge','suspensionBridge'];
export const BOATS:Kind[]=['ferry','catamaran','cargoBoat','wasteBoat'];
export function terrainAt(s:Pick<City,'size'|'terrain'|'terrainMask'>,x:number,y:number):'land'|'water'{
 if(x<0||y<0||x>=s.size||y>=s.size)return 'water';
 if(s.terrainMask)return s.terrainMask[y*s.size+x]==='1'?'water':'land';
 if(s.terrain==='river')return Math.abs((x+.5)/s.size-.5)<.035?'water':'land';
 if(s.terrain==='island'){const nx=(x+.5)/s.size,ny=(y+.5)/s.size;if(nx<.43)return 'land';return ((nx-.79)/.195)**2+((ny-.5)/.43)**2<=1?'land':'water';}
 return 'land';
}
export function shore(s:City,x:number,y:number){return terrainAt(s,x,y)==='land'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>x+dx>=0&&y+dy>=0&&x+dx<s.size&&y+dy<s.size&&terrainAt(s,x+dx,y+dy)==='water');}

export type TerrainPlan={terrain:Terrain;mask:string;bridgeIds:string[];error:string|null};
/** Terrain editing never moves or deletes a saved construction. */
export function planTerrainChange(s:City,terrain:Terrain):TerrainPlan{
 const size=s.size,n=size*size,protectedLand=new Set<number>(),fixedWater=new Set<number>(),index=(x:number,y:number)=>y*size+x;
 const infrastructure=(k:Kind)=>ROAD.includes(k)||TRACK.includes(k)||['powerLine','waterPipe'].includes(k);
 for(const o of s.objects){
  if(BOATS.includes(o.kind)||BRIDGES.includes(o.kind)){for(const p of footprint(o))fixedWater.add(index(p.x,p.y));continue;}
  if(infrastructure(o.kind))continue;
  for(const p of footprint(o))for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){const x=p.x+dx,y=p.y+dy;if(x>=0&&y>=0&&x<size&&y<size)protectedLand.add(index(x,y));}
  if(o.kind==='harbor')for(const p of footprint(o))for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=p.x+dx,y=p.y+dy;if(x>=0&&y>=0&&x<size&&y<size&&terrainAt(s,x,y)==='water')fixedWater.add(index(x,y));}
 }
 // Quays retain their land footprint, with their original water directly beside them.
 for(const k of fixedWater)protectedLand.delete(k);
 let mask=Array.from({length:n},(_,i)=>terrainAt({size,terrain},i%size,Math.floor(i/size))==='water'?'1':'0');
 if(terrain==='river'){
  let channel:number[]|null=null;
  for(const radius of [3,2,1,0]){
   const clear=(x:number,y:number)=>{if(x<radius||x>=size-radius||y<0||y>=size)return false;for(let dx=-radius;dx<=radius;dx++)for(let dy=-radius;dy<=radius;dy++){const yy=y+dy;if(yy>=0&&yy<size&&protectedLand.has(index(x+dx,yy)))return false;}return true;};
   const starts=Array.from({length:size},(_,x)=>x).sort((a,b)=>Math.abs(a-size/2)-Math.abs(b-size/2)).filter(x=>clear(x,0)),parents=new Map<number,number|null>(),queue:number[]=[];
   for(const x of starts){const k=index(x,0);parents.set(k,null);queue.push(k);}let goal:number|undefined;
   for(let i=0;i<queue.length;i++){const k=queue[i],x=k%size,y=Math.floor(k/size);if(y===size-1){goal=k;break;}for(const [dx,dy] of [[0,1],[1,0],[-1,0],[0,-1]]){const xx=x+dx,yy=y+dy,j=index(xx,yy);if(clear(xx,yy)&&!parents.has(j)){parents.set(j,k);queue.push(j);}}}
   if(goal===undefined)continue;channel=[];let k:number|null=goal;while(k!==null){const x=k%size,y=Math.floor(k/size);for(let dx=-radius;dx<=radius;dx++)for(let dy=-radius;dy<=radius;dy++){const yy=y+dy;if(yy>=0&&yy<size)channel.push(index(x+dx,yy));}k=parents.get(k)??null;}break;
  }
  if(!channel)return{terrain,mask:'',bridgeIds:[],error:'Für einen durchgehenden Fluss gibt es keinen freien Korridor. Deine Stadt bleibt unverändert. Wähle die Küstenkarte oder schaffe eine freie Verbindung.'};
  mask=Array(n).fill('0');for(const k of channel)mask[k]='1';
 }
 for(const k of protectedLand)mask[k]='0';for(const k of fixedWater)mask[k]='1';
 if(terrain==='island'){
  const seen=new Set<number>();let islandArea=0;
  for(let k=0;k<n;k++){if(mask[k]!=='0'||seen.has(k))continue;const queue=[k];seen.add(k);let edge=false;for(let i=0;i<queue.length;i++){const j=queue[i],x=j%size,y=Math.floor(j/size);if(x===0||y===0||x===size-1||y===size-1)edge=true;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy,next=index(xx,yy);if(xx>=0&&yy>=0&&xx<size&&yy<size&&mask[next]==='0'&&!seen.has(next)){seen.add(next);queue.push(next);}}}if(!edge)islandArea=Math.max(islandArea,queue.length);}
  if(islandArea<n/6)return{terrain,mask:'',bridgeIds:[],error:'Die bestehenden Bauwerke würden die große Insel mit dem Festland verbinden. Wähle den Fluss oder die Ebene; es wird nichts versetzt.'};
 }
 const bridgeIds=s.objects.filter(o=>infrastructure(o.kind)&&footprint(o).some(p=>mask[index(p.x,p.y)]==='1')).map(o=>o.id);
 return{terrain,mask:mask.join(''),bridgeIds,error:null};
}
export function applyTerrainChange(s:City,plan:TerrainPlan){
 if(plan.error)return plan.error;
 // Recheck the proposal against the current city so an outdated preview cannot flood a new building.
 const checked=planTerrainChange(s,plan.terrain);if(checked.error)return checked.error;if(checked.mask!==plan.mask)return 'Die Stadt wurde inzwischen verändert. Bitte die Vorschau neu öffnen.';
 s.terrain=plan.terrain;s.terrainMask=plan.mask;s.terrainRevision=(s.terrainRevision||0)+1;s.terrainVersion=1;
 const ids=new Set(checked.bridgeIds);for(const o of s.objects){if(ids.has(o.id))o.bridgeDeck=true;else delete o.bridgeDeck;}
 return null;
}
