export type AnimalPose={x:number;y:number;dx:number;dy:number;moving:boolean;grazing:boolean;frame:number};
const random=(seed:number)=>{const n=Math.sin(seed*127.1+311.7)*43758.5453;return n-Math.floor(n);};
/** Slow walks, still rests and grazing; no continuous sliding or synchronized bobbing. */
export function animalPose(seed:number,type:number,time:number):AnimalPose{
 const walk=[2.5,4,4.5,3.5][type%4],rest=[3,7,5,6][type%4],period=walk+rest,t=Math.max(0,time+random(seed+7)*period),step=Math.floor(t/period),phase=t%period;
 const point=(n:number)=>({x:.1+random(seed+n*19)*.8,y:.1+random(seed+n*19+53)*.8}),a=point(step),b=point(step+1),f=Math.min(1,phase/walk),moving=phase<walk;
 return{x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,dx:b.x-a.x,dy:b.y-a.y,moving,grazing:!moving&&phase>walk+rest*.3,frame:moving?Math.floor(t*(type===0?9:5))%2:0};
}
const sprites=[
 ['.......r....','......www...','..t..wwwwk..','..wwwwwwwo..','...wwwww....','....yy......','....y.y.....'],
 ['........cc......','.......wwww.....','..wwwwwwwwwk....','..wbwwwwwww.....','..wwwbbwwwwp....','t.wwwwwwwwww....','...wwwwwww......','...c.c..c.c.....','...c.c..c.c.....'],
 ['.........bb.....','........bbbb....','...bbbbbbbmmbk..','..bbbbbbbbbbb...','t.bbbbbbbbbbb...','tt.bbbbbbb......','....b.b..b.b....','....c.c..c.c....','....c.c..c.c....'],
 ['..........p.p...','...ppppppppp....','t.ppppppppppk...','..ppppppppppss..','...ppppppppp....','....p.p..p.p....','....c.c..c.c....']
];
const palette:Record<string,number>={r:0xc9513d,w:0xf2e5c4,k:0x273b35,o:0xe6a13d,y:0xd9a343,b:0x9a6846,c:0x544d42,p:0xe5a09a,s:0xc97f7b,t:0x715741,m:0x503f35};
export function animalPixels(type:number,pose:AnimalPose){
 const rows=sprites[type%4],pixels:{x:number;y:number;color:number}[]=[];
 rows.forEach((row,y)=>[...row].forEach((color,x)=>{if(color==='.')return;
  const leg=y>=rows.length-2,offset=leg&&pose.moving?(x%2===0?pose.frame:-pose.frame):0,head=pose.grazing&&x>row.length*.6?2:0;
  pixels.push({x:x+offset,y:y+head-rows.length,color:palette[color]});
 }));return pixels;
}
