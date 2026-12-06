import {CATALOG,footprint,placement,type City,type GridPoint,type Item} from './city';
export type AvenueSegment=GridPoint&{rotation:0|1|2|3;avenueCorner?:boolean};
export function planAvenue(s:City,path:GridPoint[],rotation=0){
 const cells:AvenueSegment[]=[],replaceIds:string[]=[],fail=(error:string)=>({cells:[] as AvenueSegment[],cost:0,error,replaceIds:[] as string[]});
 if(!path.length)return{cells,cost:0,error:null,replaceIds};
 if(path.some((p,i)=>![p.x,p.y].every(Number.isInteger)||(i>0&&Math.abs(p.x-path[i-1].x)+Math.abs(p.y-path[i-1].y)!==1)))return fail('Zeichne eine zusammenhängende Straße.');
 const corners:AvenueSegment[]=[];
 const turnAt=(p:GridPoint,a:GridPoint,b:GridPoint):AvenueSegment=>{const port=(q:GridPoint)=>q.x>p.x?'E':q.x<p.x?'W':q.y>p.y?'S':'N',ports=[port(a),port(b)].sort().join('');return{...p,rotation:ports==='ES'?0:ports==='SW'?1:ports==='NW'?2:3,avenueCorner:true};};
 const roadCells=new Set(s.objects.filter(o=>o.kind==='avenue').flatMap(footprint).map(c=>`${c.x},${c.y}`));
 for(const end of [0,path.length-1]){if(path.length<2)continue;const p=path[end],towards=path[end===0?1:path.length-2],old=s.objects.find(o=>o.kind==='avenue'&&!o.avenueCorner&&footprint(o).some(c=>c.x===p.x&&c.y===p.y));if(!old)continue;const horizontal=towards.x!==p.x;if(horizontal===(old.rotation%2===1))continue;const options=(old.rotation%2?[{x:p.x-1,y:p.y},{x:p.x+1,y:p.y}]:[{x:p.x,y:p.y-1},{x:p.x,y:p.y+1}]).filter(q=>roadCells.has(`${q.x},${q.y}`)&&!footprint(old).some(c=>c.x===q.x&&c.y===q.y));if(options.length===1)corners.push(turnAt(p,options[0],towards));}

 for(let i=1;i<path.length-1;i++){const p=path[i],a=path[i-1],b=path[i+1];if((a.x-p.x)*(b.y-p.y)===(a.y-p.y)*(b.x-p.x))continue;const port=(q:GridPoint)=>q.x>p.x?'E':q.x<p.x?'W':q.y>p.y?'S':'N',ports=[port(a),port(b)].sort().join(''),turn=ports==='ES'?0:ports==='SW'?1:ports==='NW'?2:3;corners.push({...p,rotation:turn,avenueCorner:true});}
 const area=(p:AvenueSegment)=>footprint({kind:'avenue',...p}),reserved=new Set<string>();
 for(const p of corners)for(const c of area(p)){const key=`${c.x},${c.y}`;if(reserved.has(key))return fail('Zwischen zwei Kurven brauchst du mindestens zwei Felder Platz.');reserved.add(key);}
 for(const old of s.objects.filter(o=>o.kind==='avenue'))if(corners.some(p=>{const keys=new Set(area(p).map(c=>`${c.x},${c.y}`));return footprint(old).every(c=>keys.has(`${c.x},${c.y}`));}))replaceIds.push(old.id);
 const draft=structuredClone(s);draft.objects=draft.objects.filter(o=>!replaceIds.includes(o.id));
 const covered=new Set<string>(),existing=new Set(s.objects.filter(o=>o.kind==='avenue').flatMap(footprint).map(c=>`${c.x},${c.y}`));
 const add=(p:AvenueSegment)=>{const a=area(p),error=placement(draft,'avenue',p.x,p.y,p.rotation,undefined,{avenueCorner:p.avenueCorner});if(error)return error;cells.push(p);for(const c of a)covered.add(`${c.x},${c.y}`);return null;};
 for(const p of corners){const error=add(p);if(error)return fail(error);}
 for(let i=0;i<path.length;i++){
  const p=path[i],next=path[i+1]||path[i-1],r:0|1=next?(next.x!==p.x?1:0):(rotation%2 as 0|1),part={...p,rotation:r},a=area(part),keys=a.map(c=>`${c.x},${c.y}`);
  if(keys.every(k=>covered.has(k)||existing.has(k)))continue;
  if(keys.some(k=>covered.has(k)||existing.has(k)))return fail('Die Straße ist hier seitlich versetzt. Beginne am Ende beider Fahrbahnen.');
  const error=add(part);if(error)return fail(error);
 }
 const newFields=[...covered].filter(k=>!existing.has(k)).length,cost=newFields*CATALOG.avenue.cost/2;
 if(newFields===0)return{cells:[] as AvenueSegment[],cost:0,error:null,replaceIds:[] as string[]};
 if(cost>s.money)return fail('Für die ganze Doppelstraße fehlt Stadtenergie.');
 return{cells,cost,error:null,replaceIds};
}
export function commitAvenue(s:City,plan:ReturnType<typeof planAvenue>,design=0){
 if(plan.error)return{error:plan.error,count:0};if(!plan.cells.length)return{error:null,count:0};
 const draft=structuredClone(s);draft.objects=draft.objects.filter(o=>!plan.replaceIds.includes(o.id));
 for(const c of plan.cells){const error=placement(draft,'avenue',c.x,c.y,c.rotation,undefined,{avenueCorner:c.avenueCorner});if(error)return{error,count:0};const o:Item={id:crypto.randomUUID(),kind:'avenue',...c,residents:0,born:s.tick,capacityScale:1,visualVariant:0,stage:2,...(design?{design}:{})};draft.objects.push(o);}
 draft.money-=plan.cost;for(const c of plan.cells){draft.built++;if(draft.built%5===0){draft.points+=60;draft.stars++;}}
 Object.assign(s,draft);return{error:null,count:plan.cells.length};
}
