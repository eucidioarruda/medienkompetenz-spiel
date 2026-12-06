/** Bounds for the existing artwork, including strokes and tree/rotor ellipses. */
export function artworkBounds(shapes:{type:string;points:number[][];rx?:number;ry?:number;sw?:number}[],project:(p:number[])=>{x:number;y:number},strokeScale:number){
 let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
 for(const shape of shapes){const pad=Math.max(3,(shape.sw||.7)*strokeScale*2),rx=shape.type==='ellipse'?(shape.rx||0)*strokeScale:0,ry=shape.type==='ellipse'?(shape.ry||0)*strokeScale:0;
  for(const point of shape.points){const p=project(point);left=Math.min(left,p.x-rx-pad);right=Math.max(right,p.x+rx+pad);top=Math.min(top,p.y-ry-pad);bottom=Math.max(bottom,p.y+ry+pad);}
 }
 if(!Number.isFinite(left))return null;
 const x=Math.floor(left),y=Math.floor(top);return{x,y,width:Math.max(1,Math.ceil(right)-x),height:Math.max(1,Math.ceil(bottom)-y)};
}
/** Positions deliberately stay out of the key: identical buildings share one picture. */
export function architectureTextureKey(geometryKey:string,facing:number,angle:number,w:number,h:number){return `${geometryKey}:${facing}:${angle}:${w}:${h}`;}

/** A bounded screen-sized picture, independent of the total city area. */
export function viewportPicture(root:{x:number;y:number;scaleX:number},screen:{width:number;height:number},margin=96){
 const zoom=root.scaleX,left=-root.x/zoom,top=-root.y/zoom;
 return{left:left-margin/zoom,top:top-margin/zoom,right:left+(screen.width+margin)/zoom,bottom:top+(screen.height+margin)/zoom,zoom,width:Math.ceil(screen.width+margin*2),height:Math.ceil(screen.height+margin*2)};
}
export function pictureCovers(picture:ReturnType<typeof viewportPicture>,root:{x:number;y:number;scaleX:number},screen:{width:number;height:number}){
 const left=-root.x/root.scaleX,top=-root.y/root.scaleX;
 return picture.zoom===root.scaleX&&left>=picture.left&&top>=picture.top&&left+screen.width/root.scaleX<=picture.right&&top+screen.height/root.scaleX<=picture.bottom;
}
