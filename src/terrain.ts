import type {City,Kind} from './city';
export type Terrain='land'|'river'|'island';
export const MAPS:{id:Terrain;name:string;description:string}[]=[{id:'land',name:'Grüne Ebene',description:'Viel Platz für deine erste Stadt.'},{id:'river',name:'Stadt am Fluss',description:'Zwei Ufer, verbunden durch deine Brücken.'},{id:'island',name:'Küste & große Insel',description:'Eine Insel mit mehr als einem Sechstel der Karte. Häfen verbinden die Stadtteile.'}];
export const BRIDGES:Kind[]=['bridge','archBridge','suspensionBridge'];
export const BOATS:Kind[]=['smallBoat','ferry','catamaran','cargoBoat','wasteBoat'];
export function terrainAt(s:Pick<City,'size'|'terrain'|'terrainMask'>,x:number,y:number):'land'|'water'{
 if(x<0||y<0||x>=s.size||y>=s.size)return 'water';
 if(s.terrainMask)return s.terrainMask[y*s.size+x]==='1'?'water':'land';
 if(s.terrain==='river')return Math.abs((x+.5)/s.size-.5)<.035?'water':'land';
 if(s.terrain==='island'){const nx=(x+.5)/s.size,ny=(y+.5)/s.size;if(nx<.43)return 'land';return ((nx-.79)/.195)**2+((ny-.5)/.43)**2<=1?'land':'water';}
 return 'land';
}
export function shore(s:City,x:number,y:number){return terrainAt(s,x,y)==='land'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>x+dx>=0&&y+dy>=0&&x+dx<s.size&&y+dy<s.size&&terrainAt(s,x+dx,y+dy)==='water');}

