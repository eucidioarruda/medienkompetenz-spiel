import {construct,footprint,type City,type GridPoint} from './city';
import {BRIDGES} from './terrain';
/** A bridge and its rails are saved as the existing compatible object types. */
export function constructRailBridge(s:City,path:GridPoint[],rotation=0,design=0){
 const draft=structuredClone(s),seen=new Set<string>();let count=0;
 for(const [index,p] of path.entries()){const key=`${p.x},${p.y}`;if(seen.has(key))continue;seen.add(key);
  if(!draft.objects.some(o=>BRIDGES.includes(o.kind)&&footprint(o).some(c=>c.x===p.x&&c.y===p.y))){const next=path[index+1]||path[index-1],axis=next?(next.y!==p.y?1:0):rotation;const error=construct(draft,'bridge',p.x,p.y,axis,design).error;if(error)return{error,count:0};draft.objects[draft.objects.length-1].railOnly=true;count++;}
  if(!draft.objects.some(o=>o.kind==='rail'&&o.x===p.x&&o.y===p.y)){const error=construct(draft,'rail',p.x,p.y,rotation,design).error;if(error)return{error,count:0};count++;}
 }
 Object.assign(s,draft);return{error:null,count,reward:0};
}
