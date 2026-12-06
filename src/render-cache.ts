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
