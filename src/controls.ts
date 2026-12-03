export const HOLD_TO_PAN_MS=350;
export type DragIntent='pan'|'trace'|'move';
export function dragIntent(mode:string,heldMs:number,hasMovingObject=false,secondary=false,lineSelected=false):DragIntent{if(secondary||heldMs>=HOLD_TO_PAN_MS)return 'pan';if(mode==='move'&&hasMovingObject)return 'move';return mode==='trace'||(mode==='build'&&lineSelected)?'trace':'pan';}
export function isBuildTap(durationMs:number,moved:boolean,multi:boolean){return durationMs<HOLD_TO_PAN_MS&&!moved&&!multi;}
import {unproject} from './city';
export function zoomCamera(camera:{x:number;y:number;zoom:number;angle:number},factor:number,screen:{width:number;height:number},anchor?:{x:number;y:number}){const center=anchor||{x:screen.width/2,y:screen.height/2},offset=unproject((center.x-screen.width/2)/camera.zoom,(center.y-screen.height/2)/camera.zoom,camera.angle),before={x:camera.x+offset.x,y:camera.y+offset.y};camera.zoom=Math.max(.2,Math.min(2.3,camera.zoom*factor));const after=unproject((center.x-screen.width/2)/camera.zoom,(center.y-screen.height/2)/camera.zoom,camera.angle);camera.x=before.x-after.x;camera.y=before.y-after.y;}
