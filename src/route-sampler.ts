/** Runtime-only indexes. Routes are replaced on a world redraw; saved cities are untouched. */
export type RouteNode={x:number;y:number;dwell?:number};
type Stage={x:number;y:number;endX:number;endY:number;end:number;duration:number;moving:boolean;distance:number;dx:number;dy:number};
type Timeline={stages:Stage[];total:number};
export class RouteSampler{
 private routes=new WeakMap<RouteNode[],Map<number,Timeline>>();
 clear(){this.routes=new WeakMap();}
 position(route:RouteNode[],seconds:number,speed=.85){
  if(route.length<2||!Number.isFinite(speed)||speed<=0)return null;
  let speeds=this.routes.get(route);if(!speeds){speeds=new Map();this.routes.set(route,speeds);}
  let timeline=speeds.get(speed);
  if(!timeline){const stages:Stage[]=[];let total=0,distance=0;
   for(let i=0;i<route.length-1;i++){const a=route[i],b=route[i+1];
    if(a.dwell){total+=a.dwell;stages.push({x:a.x,y:a.y,endX:a.x,endY:a.y,end:total,duration:a.dwell,moving:false,distance,dx:0,dy:0});}
    const duration=Math.hypot(b.x-a.x,b.y-a.y)/speed;total+=duration;stages.push({x:a.x,y:a.y,endX:b.x,endY:b.y,end:total,duration,moving:true,distance,dx:b.x-a.x,dy:b.y-a.y});distance+=duration*speed;
   }
   const first=stages.find(s=>s.moving);let next=first;for(let i=stages.length-1;i>=0;i--){const stage=stages[i];if(stage.moving)next=stage;else if(next){stage.dx=next.dx;stage.dy=next.dy;}}
   timeline={stages,total};speeds.set(speed,timeline);
  }
  if(!timeline.total)return null;const t=((seconds%timeline.total)+timeline.total)%timeline.total;if(!Number.isFinite(t))return null;
  const stages=timeline.stages;let left=0,right=stages.length;while(left<right){const middle=(left+right)>>>1;if(stages[middle].end>t)right=middle;else left=middle+1;}
  const stage=stages[left];if(!stage)return null;
  const elapsed=t-(stage.end-stage.duration),f=stage.duration?elapsed/stage.duration:0;
  return{x:stage.x+(stage.endX-stage.x)*f,y:stage.y+(stage.endY-stage.y)*f,dx:stage.dx,dy:stage.dy,stopped:!stage.moving,distance:stage.distance+(stage.moving?stage.duration*speed*f:0)};
 }
}
