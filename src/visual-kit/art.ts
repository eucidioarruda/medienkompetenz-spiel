// @ts-nocheck
// Original Meine Mathe-Stadt illustrated architecture kit, CC BY 4.0.
// Adaptation records the original 3D drawing primitives for the 360-degree city camera.
import {CATALOG,spec} from './catalog';
// Original modular illustration kit. Geometry and floor plans consume the same metric parameters.
export function artwork(modelId,params={},options={}){
 const def=CATALOG[modelId],data=spec(modelId,params),p=data.renderParams,v=def.variant,f=def.familyId;
 const S=12,pad=30,maxZ=['HOU','APT','SCH','KITA','MED','MKT','BAK','CIV'].includes(f)?p.height+5:f==='ENG'?15:f==='VEH'?2.4:f==='VEG'?5.4:f==='BRG'?3.2:f==='FUR'?5:11;
 const anchor={x:pad+p.length*S,y:pad+maxZ*S},width=(p.width+p.length)*S+pad*2,height=(p.width+p.length)*S/2+maxZ*S+pad*2;
 const P=(x,y,z=0)=>[anchor.x+(x-y)*S,anchor.y+(x+y)*S/2-z*S],xy=point=>point.map(n=>n.toFixed(2)).join(',');
 let shapes=[];const primitives=[];
 const poly=(pts,fill,stroke='#263f3b55',sw=.7,normal=null)=>{if(options.primitives)primitives.push({type:'poly',points:pts,fill,stroke,sw,normal});shapes.push('<polygon points="'+pts.map(a=>xy(P(...a))).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>');};
 const line=(a,b,color='#5a6660',sw=1)=>{if(options.primitives)primitives.push({type:'line',points:[a,b],stroke:color,sw});const A=P(...a),B=P(...b);shapes.push('<path d="M'+xy(A)+' L'+xy(B)+'" fill="none" stroke="'+color+'" stroke-width="'+sw+'" stroke-linecap="round"/>');};
 const ellipse=(x,y,z,rx,ry,fill,stroke='none')=>{if(options.primitives)primitives.push({type:'ellipse',points:[[x,y,z]],rx,ry,fill,stroke,sw:.7});const a=P(x,y,z);shapes.push('<ellipse cx="'+a[0]+'" cy="'+a[1]+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'"/>');};
 const text=(x,y,z,value,size=8,fill='#254238')=>{if(options.primitives)primitives.push({type:'text',points:[[x,y,z]],value,size,fill});const a=P(x,y,z);shapes.push('<text x="'+a[0]+'" y="'+a[1]+'" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="'+size+'" fill="'+fill+'">'+value.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</text>');};
 const rect=(x,y,w,l,z,fill)=>poly([[x,y,z],[x+w,y,z],[x+w,y+l,z],[x,y+l,z]],fill);
 function box(x,y,w,l,z,h,wall='#f0dfb8',side='#c0b393',top='#d9cdb6'){
 if(z===0)poly([[x-.04,y-.04,0],[x+w+.12,y-.04,0],[x+w+.18,y+l+.12,0],[x-.04,y+l+.12,0]],'#334a382e','none');
 poly([[x,y+l,z],[x+w,y+l,z],[x+w,y+l,z+h],[x,y+l,z+h]],wall,'#263f3b55',.7,[0,1]);if(options.primitives){poly([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],wall,'#263f3b55',.7,[0,-1]);poly([[x,y,z],[x,y+l,z],[x,y+l,z+h],[x,y,z+h]],side,'#263f3b55',.7,[-1,0]);}
 poly([[x+w,y,z],[x+w,y+l,z],[x+w,y+l,z+h],[x+w,y,z+h]],side,'#263f3b55',.7,[1,0]);
 rect(x,y,w,l,z+h,top);
 }
 function shrub(x,y,size=.6,flower=false){
 ellipse(x+.2,y+.2,0,size*10,size*4,'#31432a22');
 for(let i=0;i<7;i++){const a=i*2.39;ellipse(x+Math.cos(a)*size*.3,y+Math.sin(a)*size*.3,.4+i%2*.2,size*(4+i%3),size*(3+i%2),['#54783b','#6d9049','#8da858'][i%3]);}
 if(flower)for(let i=0;i<5;i++)ellipse(x+Math.sin(i*2)*size*.6,y+Math.cos(i*2)*size*.6,.9,1.3,1.3,['#dd95aa','#eed26e','#ddd4ef'][i%3]);
 }
 function tree(x,y,kind=1,size=1){
 // The trunk ends on the same ground plane as the streets; a tight contact shadow anchors it.
 ellipse(x+.08,y+.06,0,3.8*size,1.8*size,'#30452752');
 ellipse(x+.45,y+.3,.01,12*size,4*size,'#405a3224');
 if(options.primitives)line([x,y,0],[x+.1,y,3.6*size],'#7b6347',4*size);
 const root=P(x,y,0),fork=P(x+.06,y,2.7*size),top=P(x+.1,y,3.6*size);
 shapes.push('<path d="M'+(root[0]-2.1*size)+','+root[1]+' Q'+(fork[0]-1.2*size)+','+fork[1]+' '+top[0]+','+top[1]+' L'+(top[0]+1.2*size)+','+top[1]+' Q'+(fork[0]+2*size)+','+fork[1]+' '+(root[0]+2.7*size)+','+root[1]+' Z" fill="url(#bark)"/>');
 for(let i=0;i<5;i++){const a=i*2.39;line([x,y,1.6*size+i*.2*size],[x+Math.cos(a)*.65*size,y+Math.sin(a)*.65*size,3.1*size+i*.1*size],'#6b5940',1.2*size);}
 if(kind===2){
 for(let i=0;i<5;i++){const z=(1+i*.65)*size,r=(1.35-i*.2)*size;poly([[x-r,y,z],[x,y-r,z+.15*size],[x,y,(z/size+1.6)*size]],'#55764c');poly([[x,y-r,z+.15*size],[x+r,y,z],[x,y+r,z-.1*size],[x,y,(z/size+1.6)*size]],'url(#pine)');for(let j=0;j<7;j++){const t=j/7;line([x+r*t,y,(z/size+1.6*(1-t))*size],[x+r*(t+.12),y+.08*size,(z/size+1.4*(1-t))*size],'#73916a99',.5*size);}}
 }else{
 const flower=kind===3,fill=flower?'url(#blossom)':'url(#canopy)';
 ellipse(x,y,3.6*size,16*size,19*size,fill);
 ellipse(x-.45*size,y-.2*size,3.5*size,11*size,14*size,fill);
 ellipse(x+.5*size,y+.25*size,3.15*size,13*size,14*size,fill);
 const leaves=[];for(let i=0;i<145;i++){const zz=1-2*(i+.5)/145,a=i*2.399963,r=Math.sqrt(1-zz*zz),nx=Math.cos(a)*r,ny=Math.sin(a)*r;leaves.push({x:x+nx*1.1*size,y:y+ny*1.1*size,z:(3.5+zz*1.25)*size,nx,ny,zz,i});}
 leaves.sort((a,b)=>(a.x+a.y-a.z*2)-(b.x+b.y-b.z*2));
 for(const leaf of leaves){const light=leaf.zz*.65-leaf.nx*.15-leaf.ny*.2;const color=flower?(light>.2?'#e6bbca':light>-.2?'#c796b0':'#986e8a'):(light>.4?'#a1b56c':light>.05?'#7e9c57':light>-.35?'#5e8146':'#466b3d');ellipse(leaf.x,leaf.y,leaf.z,(1.6+leaf.i%3*.55)*size,(1.4+leaf.i%2*.5)*size,color);}
 }
 }
 function bench(x,y){box(x,y,1.5,.4,.5,.12,'#946d42','#684f36','#b38b5d');line([x,y,.6],[x,y,1.1],'#40544c',1);line([x,y,1.1],[x+1.5,y,1.1],'#916b46',3);for(let n of [.2,1.3])line([x+n,y,0],[x+n,y,.6],'#40544c',1);}
 function windowAt(x,y,z,axis='front',large=false){
 const w=large?1.4:.75,h=large?1.6:1.05;
 if(axis==='front'){
 poly([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],'#f6eee0','#c5b99d',1.5);
 poly([[x+.08,y+.01,z+.1],[x+w-.08,y+.01,z+.1],[x+w-.08,y+.01,z+h-.1],[x+.08,y+.01,z+h-.1]],'url(#glass)');
 line([x+w/2,y-.01,z+.1],[x+w/2,y-.01,z+h-.1],'#e9eadf',.7);line([x,y-.01,z+h/2],[x+w,y-.01,z+h/2],'#e9eadf',.7);
 line([x-.08,y+.05,z],[x+w+.08,y+.05,z],'#f4eed7',2);
 }else{
 poly([[x,y,z],[x,y+w,z],[x,y+w,z+h],[x,y,z+h]],'#f3e7d0','#ada68b',1.4);
 poly([[x+.01,y+.08,z+.1],[x+.01,y+w-.08,z+.1],[x+.01,y+w-.08,z+h-.1],[x+.01,y+.08,z+h-.1]],'url(#glass)');
 line([x,y+w/2,z],[x,y+w/2,z+h],'#dedfd1',.8);line([x,y,z+h/2],[x,y+w,z+h/2],'#dedfd1',.8);
 }
 }
 function roof(x,y,w,l,z,kind='gable',color='#a85f48'){
 if(kind==='flat'){box(x-.08,y-.08,w+.16,l+.16,z,.22,'#d7d4be','#a7aa9c','#b2b69a');for(let i=0;i<4;i++)line([x+i*w/4,y,z+.25],[x+i*w/4,y+l,z+.25],'#939b8c',.4);return;}
 const rise=Math.min(3,w*.48),e=.25;
 poly([[x-e,y-e,z],[x+w/2,y-e,z+rise],[x+w/2,y+l+e,z+rise],[x-e,y+l+e,z]],'#c87b59');
 poly([[x+w/2,y-e,z+rise],[x+w+e,y-e,z],[x+w+e,y+l+e,z],[x+w/2,y+l+e,z+rise]],color);
 poly([[x,y+l,z],[x+w,y+l,z],[x+w/2,y+l,z+rise]],'#e3d0a6','#263f3b55',.7,[0,1]);if(options.primitives)poly([[x,y,z],[x+w,y,z],[x+w/2,y,z+rise]],'#e3d0a6','#263f3b55',.7,[0,-1]);
 for(let i=1;i<=9;i++){let t=i/10;line([x+w/2+w/2*t,y-e,z+rise*(1-t)],[x+w/2+w/2*t,y+l+e,z+rise*(1-t)],'#e4ae8444',.9);}
 for(let i=0;i<=l*2;i++){let yy=y+i*.5;line([x+w/2,yy,z+rise],[x+w+.2,yy,z],'#653b3066',.6);}
 line([x+w/2,y-.3,z+rise],[x+w/2,y+l+.3,z+rise],'#d2946d',2);
 line([x+w+.25,y-.25,z],[x+w+.25,y+l+.25,z],'#493e37',1.7);
 box(x+w*.72,y+.5,.45,.5,z+rise*.35,1.3,'#9b6955','#7c5145','#c6ab83');
 }
 function block(x,y,w,l,floors=1,style='traditional',color='#f1e0b9'){
 const h=floors*p.floorHeight;box(x,y,w,l,0,.35,'#c3c0ac','#999d8b','#dad5bc');box(x,y,w,l,.35,h,color,style==='wood'?'#9b8b65':'#c7ba9b',color);
 if(style==='wood')for(let z=.65;z<h;z+=.3)line([x,y+l,z],[x+w,y+l,z],'#7e72554a',.6);
 else for(let z=.6;z<h;z+=.5){line([x+w,y,z],[x+w,y+l,z],'#a79c8326',.4);if(Math.round(z*2)%2)for(let yy=y;yy<y+l;yy+=1)line([x+w,yy,z],[x+w,yy,z+.4],'#9c91792a',.4);}
 for(let floor=0;floor<floors;floor++){
 const z=.9+floor*p.floorHeight;
 line([x,y+l,z-.5],[x+w,y+l,z-.5],'#e7d7af',1.7);line([x+w,y,z-.5],[x+w,y+l,z-.5],'#bbb299',1.4);
 for(let xx=x+.6;xx<x+w-.7;xx+=style==='modern'?2:1.7)windowAt(xx,y+l+.015,z,'front',style==='modern');
 for(let yy=y+.6;yy<y+l-.7;yy+=1.8)windowAt(x+w+.015,yy,z,'side',style==='modern');
 if(style==='fachwerk'){for(let xx=x+.1;xx<=x+w;xx+=w/3){line([xx,y+l+.04,.3+floor*p.floorHeight],[xx,y+l+.04,.3+(floor+1)*p.floorHeight],'#5d4a39',2.4);if(xx<x+w-.1)line([xx,y+l+.04,.4+floor*p.floorHeight],[xx+w/3,y+l+.04,.2+(floor+1)*p.floorHeight],'#5d4a39',1.8);}line([x,y+l+.05,z-.45],[x+w,y+l+.05,z-.45],'#5d4a39',2.2);}
 if(style==='balcony'){for(let xx=x+.4;xx<x+w-1;xx+=2){box(xx,y+l,.95,.65,z-.3,.12,'#d9d7c7','#979f91','#eae5d0');line([xx,y+l+.65,z-.2],[xx+.95,y+l+.65,z-.2],'#4c6460',1.3);line([xx,y+l+.65,z+.6],[xx+.95,y+l+.65,z+.6],'#4c6460',1.3);for(let j=0;j<4;j++)line([xx+j*.31,y+l+.65,z-.2],[xx+j*.31,y+l+.65,z+.6],'#657975',.7);}}
 }
 if(options.primitives){for(let floor=0;floor<floors;floor++){const zz=.9+floor*p.floorHeight;for(let xx=x+.6;xx<x+w-.7;xx+=style==='modern'?2:1.7)windowAt(xx,y-.035,zz,'front',style==='modern');for(let yy=y+.6;yy<y+l-.7;yy+=1.8)windowAt(x-.035,yy,zz,'side',style==='modern');}}
 const doorX=x+w*.45;poly([[doorX,y+l+.05,.35],[doorX+.8,y+l+.05,.35],[doorX+.8,y+l+.05,2],[doorX,y+l+.05,2]],'#6c684e');line([doorX+.6,y+l+.08,1.1],[doorX+.6,y+l+.08,1.2],'#eccf83',1.7);
 box(doorX-.2,y+l+.15,1.2,.65,0,.2,'#c8c3ac','#9ea293','#e4dfcb');
 roof(x,y,w,l,h+.35,style==='modern'?'flat':'gable',style==='fachwerk'?'#865b49':style==='balcony'?'#657076':'#b26b50');
 }
 function path(x,y,w,l){rect(x,y,w,l,.01,'url(#paving)');}
 function playground(x,y){rect(x,y,2.4,2,.05,'#c9b786');for(let xx of [x+.2,x+1.9])line([xx,y+.3,.1],[xx,y+.3,2],'#8a6e4a',2);line([x+.1,y+.3,2],[x+2,y+.3,2],'#9c7650',2);line([x+1,y+.3,1.9],[x+1,y+.3,.8],'#596f70',.7);box(x+.8,y+.2,.5,.4,.7,.08,'#d4a664');poly([[x+2,y+1.4,1.4],[x+2.7,y+1.8,0],[x+3.1,y+1.8,0],[x+2.4,y+1.4,1.4]],'#729ca5');}
 function solar(x,y,w=2,l=1.5,z=.2){poly([[x,y,z],[x+w,y,z],[x+w,y+l,z+.5],[x,y+l,z+.5]],'#355b75','#aebfb4',1.4);for(let i=1;i<4;i++)line([x+i*w/4,y,z],[x+i*w/4,y+l,z+.5],'#8ab1bc',.5);line([x,y+l/2,z+.25],[x+w,y+l/2,z+.25],'#8ab1bc',.5);}
 function vehicle(ox,oy,w,l,type=1,heading=1){
 const body=['#557c87','#d6b75f','#7d9a7a','#e3e7dd'][type-1]||'#799b81';
 const V=(x,y,z)=>[ox+(heading<0?w-x:x),oy+y,z];
 const face=(points,color,stroke='#344b4544',sw=.6)=>poly(points.map(a=>V(...a)),color,stroke,sw);
 const edge=(a,b,color,width=.6)=>line(V(...a),V(...b),color,width);
 const wheel=(x,y,r=.3)=>{for(const [radius,color]of [[r,'#263b3b'],[r*.58,'#b3b9ab'],[r*.24,'#526760']]){const points=[];for(let i=0;i<20;i++){const a=i*Math.PI/10;points.push(V(x+Math.cos(a)*radius,y,r+Math.sin(a)*radius));}poly(points,color,'#36534b77',.35);}};
 ellipse(ox+w/2,oy+l/2,.01,w*5.7,l*3.1,'#36503b22');
 if(type===5){
 for(let x of [.25,w-.25])wheel(x,l*.7,.4);
 edge([.25,l*.7,.4],[w*.45,l*.7,1.1],'#9c7355',1.2);edge([w*.45,l*.7,1.1],[w-.25,l*.7,.4],'#9c7355',1.2);edge([.25,l*.7,.4],[w*.58,l*.7,.4],'#9c7355',1.2);edge([w*.58,l*.7,.4],[w*.45,l*.7,1.1],'#9c7355',1.2);edge([w*.58,l*.7,.4],[w-.3,l*.7,1.2],'#445f56',.8);edge([w-.3,l*.7,1.2],[w-.1,l*.7,1.35],'#445f56',1);edge([w*.35,l*.7,1.15],[w*.57,l*.7,1.15],'#445f56',1.4);return;
 }
 const bus=type===2,van=type===4,truck=type===3,top=bus?1.95:van?1.65:1.32;
 wheel(w*.19,.12,bus?.35:.3);wheel(w*.81,.12,bus?.35:.3);
 // Rounded shoulder line, sloping windscreen and shaped bonnet replace stacked cuboids.
 const side=bus?[[.04,l,.45],[w-.05,l,.45],[w,l,.66],[w-.06,l,1.75],[w-.25,l,1.95],[.22,l,1.95],[.04,l,1.72]]:van?[[.05,l,.38],[w-.06,l,.38],[w,l,.62],[w-.1,l,1.05],[w*.78,l,1.14],[w*.66,l,1.65],[.27,l,1.65],[.06,l,1.35]]:truck?[[.05,l,.4],[w-.05,l,.4],[w,l,.8],[w*.93,l,1.5],[w*.7,l,1.6],[w*.64,l,1.15],[.1,l,1.15]]:[[.05,l,.34],[w-.08,l,.34],[w,l,.57],[w-.13,l,.79],[w*.78,l,.84],[w*.63,l,1.32],[w*.31,l,1.32],[w*.19,l,.84],[.06,l,.77]];
 face(side,body);
 const visibleEnd=heading<0?.05:w-.05;face([[visibleEnd,.12,.35],[visibleEnd,l,.35],[visibleEnd,l,bus?1.78:van?1.35:truck?1.6:.78],[visibleEnd,.12,bus?1.78:van?1.35:truck?1.6:.78]],bus?'#b59a52':van?'#c5cfc4':truck?'#657e62':'#56757a');
 if(bus){
 face([[.2,.1,top],[w-.25,.1,top],[w-.25,l,top],[.2,l,top]],'#e3d6a5');
 const count=Math.max(4,Math.floor(w/.9)),win=(w-.65)/count;
 for(let i=0;i<count;i++)face([[.25+i*win,l+.015,1.06],[.25+(i+1)*win-.05,l+.015,1.06],[.25+(i+1)*win-.05,l+.015,1.77],[.25+i*win,l+.015,1.77]],'url(#vehicle-glass)');
 for(const x of [w*.4,w-.98]){face([[x,l+.025,.46],[x+.65,l+.025,.46],[x+.65,l+.025,1.77],[x,l+.025,1.77]],'#47646a','#c9bc8e',.7);edge([x+.32,l+.03,.48],[x+.32,l+.03,1.75],'#c8d0ba',.5);}
 if(heading>0)face([[w-.04,.15,.98],[w-.04,l-.1,.98],[w-.04,l-.1,1.72],[w-.04,.15,1.72]],'url(#vehicle-glass)');else face([[.04,.18,1.2],[.04,l-.12,1.2],[.04,l-.12,1.7],[.04,.18,1.7]],'url(#vehicle-glass)');
 edge([.1,l+.02,.86],[w-.1,l+.02,.86],'#8a7847',.65);edge([.15,l+.02,.55],[w-.15,l+.02,.55],'#e9d491',.7);
 face([[w*.32,.4,top+.05],[w*.53,.4,top+.05],[w*.53,l-.3,top+.05],[w*.32,l-.3,top+.05]],'#bcc4b3');
 }else if(truck){
 face([[.15,.1,1.14],[w*.64,.1,1.14],[w*.64,l,1.14],[.15,l,1.14]],'#93aa89');
 face([[.15,l,1.14],[w*.64,l,1.14],[w*.58,l,1.85],[.35,l,1.9],[.1,l,1.6]],'#829d79');
 face([[.35,.1,1.9],[w*.58,.1,1.85],[w*.58,l,1.85],[.35,l,1.9]],'#adbc98');
 for(let x of [.8,w*.48])edge([x,l+.02,.65],[x,l+.02,1.7],'#4f7055',1);
 face([[w*.73,l+.02,1.05],[w*.91,l+.02,1.05],[w*.89,l+.02,1.48],[w*.74,l+.02,1.48]],'url(#vehicle-glass)');
 face([[w-.04,.15,.98],[w-.04,l-.1,.98],[w-.2,l-.1,1.42],[w-.2,.15,1.42]],'url(#vehicle-glass)');
 ellipse(ox+w*.74,oy+l*.5,1.66,2.5,2,'#d7ad55');
 }else{
 const start=van?.17:.31,end=van?.64:.63;
 face([[.06,.12,van?1.35:.77],[w*.2,.12,van?1.35:.84],[w*.2,l,van?1.35:.84],[.06,l,van?1.35:.77]],van?'#dae2d6':'#638b94');
 face([[w*start,.14,top],[w*end,.14,top],[w*end,l-.05,top],[w*start,l-.05,top]],van?'#edf0e3':'#769aa0');
 face([[w*end,.15,top-.04],[w*.79,.15,.85],[w*.79,l-.06,.85],[w*end,l-.06,top-.04]],'url(#vehicle-glass)');
 face([[w*.2,.15,.84],[w*start,.15,top-.04],[w*start,l-.06,top-.04],[w*.2,l-.06,.84]],'url(#vehicle-glass)');
 face([[w*.24,l+.02,.9],[w*.46,l+.02,.9],[w*.46,l+.02,top-.09],[w*.34,l+.02,top-.09]],'url(#vehicle-glass)');
 face([[w*.49,l+.02,.9],[w*.74,l+.02,.9],[w*.61,l+.02,top-.09],[w*.49,l+.02,top-.09]],'url(#vehicle-glass)');
 face([[w*.8,.12,.82],[w-.13,.12,.76],[w-.13,l,.76],[w*.8,l,.82]],van?'#e4e6d9':'#71939b');
 edge([w*.48,l+.03,.46],[w*.48,l+.03,.91],'#45676c',.55);edge([w*.54,l+.04,.8],[w*.62,l+.04,.8],'#d2d7c6',1);
 if(van){const cx=w*.35;edge([cx,l+.05,.72],[cx,l+.05,1.1],'#ac5b4e',2.2);edge([cx-.18,l+.05,.91],[cx+.18,l+.05,.91],'#ac5b4e',2.2);edge([w*.51,.45,top+.09],[w*.51,l-.25,top+.09],'#6b9aa6',2);}
 }
 for(let yy of [.22,l-.4])face([[visibleEnd,yy,.6],[visibleEnd,yy+.23,.6],[visibleEnd,yy+.23,.77],[visibleEnd,yy,.77]],heading<0?'#ab5c4d':'#f0e9c5');
 edge([visibleEnd,.2,.44],[visibleEnd,l-.15,.44],'#b7bca9',1);
 wheel(w*.19,l+.03,bus?.35:.3);wheel(w*.81,l+.03,bus?.35:.3);if(truck)wheel(w*.32,l+.03,.3);
 }
 const shade=[[.3,.3,0],[p.width+.8,.3,0],[p.width+2,p.length+1,0],[.5,p.length+1,0]];
 if(['PRK','FAR','ENG','REC'].includes(f))rect(0,0,p.width,p.length,.005,'#a8c28a44');
 if(['HOU','APT','BAK','MKT','CIV'].includes(f)){
 path(.3,p.length-1.6,p.width-.6,1.3);const bw=p.width-1.5,bl=p.length-2.7,floors=p.floorCount;
 if(f==='HOU'&&v===4){block(.3,.4,bw/2-.1,bl,floors);block(.3+bw/2,.4,bw/2-.1,bl,floors,'traditional','#e7d1b3');}
 else if((f==='APT'&&v===5)||(f==='MKT'&&v===5)){block(.4,.4,bw,bl*.4,floors,'modern');block(.4,.4+bl*.4,bw*.4,bl*.6,floors,'modern');path(bw*.5,bl*.55,bw*.45,bl*.4);bench(bw*.55,bl*.9);}
 else if(f==='CIV'&&v===2){block(.4,.4,bw,bl,1,'modern','#b4c1b6');for(let i=0;i<Math.max(1,p.units);i++){const xx=.7+i*(bw-.5)/Math.max(1,p.units);poly([[xx,bl+.42,.4],[xx+.65,bl+.42,.4],[xx+.65,bl+.42,2],[xx,bl+.42,2]],'#923e34');}block(.4,.4,1.5,1.8,3);}
 else {const style=(f==='HOU'&&v===2)?'fachwerk':(f==='HOU'&&v===3)||(f==='APT'&&v===3)||(f==='MKT'&&[2,4].includes(v))||(f==='BAK'&&v===3)?'modern':(f==='APT'&&v===4)?'balcony':(f==='CIV'&&v===3)||(f==='BAK'&&v===2)?'wood':'traditional';block(.4,.4,bw,bl,floors,style);}
 if(f==='APT'&&v===2){
 block(p.width*.38,p.length-2.7,1.8,.85,floors,'traditional','#eadcba');
 for(let floor=0;floor<floors;floor++)line([.4,p.length-2.28,floor*3+2.7],[p.width-1,p.length-2.28,floor*3+2.7],'#f4e6bd',2.2);
 }
 if(f==='MKT'&&v===2){for(let i=0;i<4;i++){line([1+i*1.6,p.length-.4,.03],[1+i*1.6,p.length-1.6,.03],'#eeedd8',.8);}for(let i=0;i<4;i++)line([p.width-1.4-i*.2,p.length-1.6,.1],[p.width-1.4-i*.2,p.length-1.6,.7],'#8b9b8c',.7);}
 if(f==='MKT'&&v===4){block(p.width-2.4,.4,1.5,2.4,1,'modern','#b4c7b5');solar(2,1.2,2,1.5,p.height+.65);text(p.width-1.5,3,1.3,'PFAND',4);}
 if(f==='BAK'&&v===2){box(1,.4,.7,.8,p.height,2.2,'#aa785a','#80513d','#b99a72');}
 if(f==='BAK'&&v===4){for(let i=0;i<2;i++){const x=1+i*2.2,y=p.length-1;line([x,y,.1],[x,y,1],'#776a4b',1.4);ellipse(x,y,1,7,3.8,'#bca371');for(let j of [-.7,.7])box(x+j,y,.35,.4,.5,.1,'#a28b64');ellipse(x,y,2.3,11,5,'#e5d6ab','#bca98b');line([x,y,1],[x,y,2.3],'#b8a57e',.7);}}
 if(f==='BAK'&&v===5){box(p.width-2.1,p.length-2.7,1.3,.8,.4,p.height-1,'#d7c6a5','#afac95','#e1d3ac');windowAt(p.width-1.9,p.length-1.88,1.2);}
 if(f==='HOU'&&v===5){for(let x=1;x<4;x+=1)line([x,p.length-2,0],[x,p.length-2,2.3],'#766c4e',1.5);rect(1,p.length-2.5,3,1,2.3,'#8e97735a');}
 if(f==='BAK'||f==='MKT'){const yy=bl+.6;for(let i=0;i<8;i++)poly([[.7+i*bw/8,yy,2.4],[.7+(i+1)*bw/8,yy,2.4],[.7+(i+1)*bw/8,yy+.7,2],[.7+i*bw/8,yy+.7,2]],i%2?'#f0dfb5':'#bd6f55');text(p.width/2,yy+.05,2.7,f==='BAK'?'BÄCKEREI':v===3?'MARKTHALLE':'MARKT',6);}
 if(f==='CIV'&&v===1){block(p.width*.4,.5,1.6,2,floors+1);ellipse(p.width*.8,1,Math.max(1,p.height),4,5,'#ece7ce','#62685a');text(p.width/2,p.length-2.2,2.7,'RATHAUS',6);}
 if(f==='CIV'&&v===4){box(.7,p.length-1.6,.6,.5,0,1.1,'#d5af45');text(p.width/2,p.length-2.2,2.8,'POST',7);}
 if(f==='HOU'&&v===1){roof(p.width*.4,p.length-3,1.2,1.2,2.1);for(let i=0;i<3;i++)shrub(.4+i*1.1,p.length-.5,.35,true);}
 for(let i=0;i<3;i++)shrub(p.width-.6,.7+i*1.5,.35,i%2===0);
 tree(.6,p.length-.8,v===5?3:1,.7);
 }
 else if(['SCH','KITA','MED'].includes(f)){
 path(0,p.length-2,p.width,2);const cols=Math.ceil(Math.sqrt(p.roomCount)),n=p.roomCount,rows=Math.ceil(n/cols),moduleW=Math.min(2.8,(p.width-1)/cols-.2),moduleL=Math.min(2.8,(p.length-2.4)/rows-.2);data.modelRooms=[];
 for(let i=0;i<n;i++){const x=.5+i%cols*(moduleW+.2),y=.4+Math.floor(i/cols)*(moduleL+.2);data.modelRooms.push({x,y,width:moduleW,length:moduleL});block(x,y,moduleW,moduleL,p.floorCount,v===2?'modern':v===4?'wood':'traditional',f==='MED'?'#e6e9de':f==='KITA'?'#e6dcb1':'#dfd7ba');}
 if(v===1){const x=p.width/2,y=p.length-2;ellipse(x,y,3.5,5,6,'#eee8cd','#7b806b');line([x,y,3.5],[x+.2,y,3.8],'#4a615b',1);line([x,y,3.5],[x,y,3.15],'#4a615b',1);}
 if(v===2)solar(1,1,2,1.5,p.height+.6);
 if(v===3){for(let i=0;i<n-1;i++)path(.5+(i%cols)*(moduleW+.2),.4+Math.floor(i/cols)*(moduleL+.2)+moduleL,moduleW,.2);}
 if(v===4){tree(p.width-1,p.length-1,1,.7);shrub(1,p.length-1,.4,true);}
 if(v===5){rect(p.width-3,p.length-2.2,2.8,1.8,.1,'#709f80');line([p.width-3,p.length-1.3,.15],[p.width-.2,p.length-1.3,.15],'#e1e2c9',.7);}
 if(f!=='MED')playground(1,p.length-1.8);else{text(p.width/2,p.length-2,3,'+',16,'#b9554b');box(p.width-2,p.length-1.5,1.6,.9,.3,.7,'#e6e7dc','#bdc6c0','#eceee8');}
 for(let i=0;i<3;i++)shrub(.4+i*1.3,p.length-.4,.3,true);
 }
 else if(f==='BRG'){
 const n=p.segments,step=p.segmentLength;
 for(let i=0;i<n;i++){const x=i*step;if(p.renderLayer!=='front'){box(x,0,step-.04,p.length,-.35,.35,v===1?'#b29364':v===2?'#bcb9a3':'#b5bfc0','#7e8d88',v===1?'#c5a274':'#bfc9bf');
 if(v===2){poly([[x+.2,0,-1.2],[x+.5,0,-.1],[x+step-.5,0,-.1],[x+step-.2,0,-1.2]],'#c0bca7');}
 else for(let yy of [.3,p.length-.3])box(x+.1,yy,.3,.3,-1.3,1.25,'#939f8e');
 }
 for(let yy of p.renderLayer==='base'?[0]:p.renderLayer==='front'?[p.length]:[0,p.length]){line([x,yy,.8],[x+step,yy,.8],v===3?'#718b8d':'#7e8271',1.4);for(let j=0;j<=3;j++)line([x+j,yy,.02],[x+j,yy,v===3?1.8:1.0],'#7b8b81',.8);if(v===3){line([x,yy,1.8],[x+step,yy,1.8],'#6f8588',1.3);line([x,yy,.02],[x+step,yy,1.8],'#6f8588',1.2);}}
 if(p.renderLayer!=='front'&&v===1)for(let xx=x;xx<x+step;xx+=.3)line([xx,0,.01],[xx,p.length,.01],'#896e4d',.5);
 if(p.renderLayer!=='front'&&v===5){for(let yy of [1,p.length-1])line([x,yy,.025],[x+step,yy,.025],'#424f4e',1.5);for(let xx=x;xx<x+step;xx+=.5)line([xx,.8,.025],[xx,p.length-.8,.025],'#685b4c',1);}
 }
 }
 else if(f==='WAT'){
 if(v<=2){const cx=p.width/2,cy=p.length/2,base=v===1?4:0;for(let xx of [cx-1,cx+1])line([xx,cy,0],[xx,cy,base],'#9b9682',5);box(cx-2,cy-2,4,4,base,2.8,'#aec7bd','#829f9d','#c2d0b9');rect(cx-1.8,cy-1.8,3.6,3.6,base+2.8,'#527d8a');rect(cx-1.7,cy-1.7,3.4,3.4,base+2.85,'#73b5c7');if(v===1){const bottom=P(cx,cy,base),top=P(cx,cy,base+2.8);shapes.push('<path d="M'+(bottom[0]-25)+','+bottom[1]+' L'+(top[0]-25)+','+top[1]+' A25 11 0 0 1 '+(top[0]+25)+','+top[1]+' L'+(bottom[0]+25)+','+bottom[1]+' A25 11 0 0 1 '+(bottom[0]-25)+','+bottom[1]+'" fill="#9dbeb4" stroke="#6e9287" stroke-width="1"/>');ellipse(cx,cy,base+2.8,25,11,'#ccd5b9','#829d8b');}
 const level=Math.min(1,p.fill/p.tankCapacity);poly([[cx-2,cy+2,base],[cx+2,cy+2,base],[cx+2,cy+2,base+level*2.8],[cx-2,cy+2,base+level*2.8]],'#569eaeaa');if(p.fill>p.tankCapacity){for(let i=0;i<5;i++){ellipse(cx+i*.6,cy+2.6,.02,6,2,'#73b5c7aa');}line([cx+1.5,cy+2,base+2.8],[cx+2,cy+2.6,.1],'#7dbbcb',2.2);}
 line([cx+2.05,cy+1.8,base],[cx+2.05,cy+1.8,base+2.8],'#e1dac6',1);for(let i=0;i<7;i++)line([cx+2.05,cy+1.8,base+i*.4],[cx+2.05,cy+1.5,base+i*.4],'#e1dac6',.7);if(v===1)roof(cx-2.1,cy-2.1,4.2,4.2,base+2.9);}
 else if(v===4){for(let i=0;i<4;i++){const x=.4+i%2*3,y=.4+Math.floor(i/2)*3;box(x,y,2.7,2.7,0,.5,'#9baea3');rect(x+.2,y+.2,2.3,2.3,.52,'#729f9f');line([x,y+1.3,.7],[x+2.7,y+1.3,.7],'#dddcc7',1.5);}}
 else {block(.5,.5,p.width-2,p.length-2,1,'wood');if(v===5){rect(1,p.length-2,p.width-2,1.8,.03,'#72b0ba');box(1,p.length-2,1.6,1.4,0,.8,'#9baca0');line([2,p.length-1,.7],[p.width-1,p.length-1,.7],'#557d7f',3);block(p.width-2,.3,1.6,2,1,'modern');}for(let x of [1,p.width-1])line([x,p.length-1,.2],[x,p.length-1,1.5],'#637e7e',3);box(p.width-2,.5,1.4,2,0,1.3,'#869a8e');}
 }
 else if(f==='REC'){
 if(v<=2){box(.3,.3,p.width-1,p.length*.4,0,1.8,'#adbd9f','#829c8c','#b1bea5');if(v===2){box(2,p.length*.4,1.7,1,0,2.2,'#68897d','#537467','#a8baa1');text(2.8,p.length*.4+1,1.6,'PFAND',5);ellipse(2.8,p.length*.4+1,.9,4,4,'#233c38');}}
 else if(v===5)block(.5,.5,p.width-1,p.length-2,1,'modern');else if(v===4){for(let i=0;i<3;i++){box(.5,i*2+.4,p.width-1,1.5,0,.4,'#7a7854');rect(.7,i*2+.5,p.width-1.4,1.2,.5,'#6e7350');}}
 for(let i=0;i<Math.min(8,p.units);i++){const x=.5+i%4*1.8,y=p.length-1.7-Math.floor(i/4)*1.6;box(x,y,1.2,1.1,0,1.2,['#7b9d91','#bda95c','#8d9eae','#9a8b7b'][i%4]);box(x-.03,y-.03,1.26,1.16,1.2,.12,'#566d61');}
 }
 else if(f==='FAR'){
 if(v===1){block(.3,.3,3.8,4,2,'fachwerk');block(4.5,.5,3.8,5,1,'wood','#b1a17f');}
 else if(v===2){block(.3,.3,p.width-1,p.length-2,1,'wood');for(let i=0;i<4;i++){ellipse(1.3+i*1.6,p.length-1,.4,4,3,'#eee9cc');ellipse(1.7+i*1.6,p.length-1,.55,2,2,'#685c4b');}}
 else {if(v===3){box(.2,.2,p.width-.4,p.length-.4,0,2,'#bad0c544','#8aa9a055','#cbddd344');for(let x=1;x<p.width;x++)line([x,.2,0],[x,.2,2],'#6c8c7c',.7);}
 for(let y=0;y<p.rows;y++){rect(1,y+1,p.columns,.75,.03,'#8d7750');for(let x=0;x<p.columns;x++)if(v===4)tree(x+1.5,y+1.5,1,.4);else shrub(x+1.5,y+1.4,.15,false);}
 }
 for(let yy=1;yy<p.length-1;yy+=1)line([p.width,yy,0],[p.width,yy,1],'#b49a70',1);line([p.width,1,.8],[p.width,p.length-1,.8],'#bcab7c',1.2);
 }
 else if(f==='ENG'){
 if(v===1){for(let i=0;i<Math.min(24,p.units);i++)solar(.5+i%3*2.3,.5+Math.floor(i/3)*2.1);}
 else if(v===2){for(let i=0;i<Math.min(5,p.units);i++){const x=1.5+i%2*4,y=1.5+Math.floor(i/2)*3;box(x-.3,y-.3,.6,.6,0,.3,'#a9b5a3');line([x,y,.3],[x,y,9],'#d7ddc9',3);for(let k=0;k<3;k++){const a=k*Math.PI*2/3-.5;line([x,y,9],[x+Math.cos(a)*2.8,y,9+Math.sin(a)*2.8],'#e0e5cf',2.5);}ellipse(x,y,9,2,2,'#9bad9e');}}
 else if(v===3){block(1,1,4,4,1,'wood');for(let i=0;i<9;i++){const a=i*Math.PI/4.5;line([6,3,1.5],[6,3+Math.cos(a)*1.3,1.5+Math.sin(a)*1.3],'#7c745a',1.4);}line([6,1.6,1.5],[6,4.4,1.5],'#796f56',2);}
 else if(v===4){for(let i=0;i<6;i++)box(.6+i%3*2,.6+Math.floor(i/3)*3,1.2,2,0,2,'#9baea3');for(let i=0;i<3;i++)line([1+i*2,0,2.3],[1+i*2,6,2.3],'#536d61',.8);}
 else{block(.4,.4,p.width-1,p.length-2,1,'modern');solar(2,2,3,2,3.6);tree(1,p.length-1,1,.6);}
 }
 else if(f==='TRN'){
 path(0,0,p.width,p.length);
 if(v===1){for(let x of [1,4])line([x,1,0],[x,1,2.5],'#748a7f',1.5);rect(.7,.5,3.6,1.8,2.5,'#a4bca7');bench(1.5,1);line([6,2,0],[6,2,2.3],'#718575',1);ellipse(6,2,2.3,4,5,'#e7d88e');text(6,2,2.1,'H',5);}
 else if(v===2){rect(1,1,p.width-2,1.5,2.7,'#a8b8aa');for(let i=0;i<(p.busCount||3);i++)vehicle(.7,1+i*2.1,7.6,1.5,2,1);}
 else if(v===3){block(.4,.4,4,4,2);text(2.5,4.45,3.5,'BAHNHOF',5);for(let y of [5,6])line([0,y,.1],[p.width,y,.1],'#5d6e65',1.3);for(let x=0;x<p.width;x+=.5)line([x,4.8,.07],[x,6.2,.07],'#918169',1);}
 else if(v===4){rect(.5,.5,p.width-1,3,2.5,'#a4bca5');for(let x=.8;x<p.width-1;x+=.8){line([x,1,0],[x,1,1],'#70887b',1);ellipse(x,1,.4,3,4,'transparent','#566d64');}}
 else{block(.5,.5,p.width-1,p.length-2,1,'modern');for(let i=0;i<4;i++)poly([[1+i*2, p.length-1.48,0],[2.5+i*2,p.length-1.48,0],[2.5+i*2,p.length-1.48,2],[1+i*2,p.length-1.48,2]],'#78988b');}
 }
 else if(f==='PRK'){
 if(p.cells){for(const cell of p.cells){rect(cell.x,cell.y,1,1,.05,'#b1aa73');shrub(cell.x+.5,cell.y+.5,.25,true);}}
 path(p.width/2-.6,0,1.2,p.length);path(0,p.length/2-.6,p.width,1.2);
 if(p.shape){const points=[],n=p.shape==='Dreieck'?3:p.shape==='Sechseck'?6:p.shape==='Achteck'?8:p.shape==='Kreis'?40:4;for(let i=0;i<n;i++){const a=i*Math.PI*2/n;points.push([p.width/2+Math.cos(a)*(p.width/2-.3),p.length/2+Math.sin(a)*(p.length/2-.3),.15]);}if(['Quadrat','Rechteck','zwei Rechtecke','geteiltes Rechteck'].includes(p.shape)){rect(.3,.3,p.width-.6,p.length-.6,.15,'url(#paving)');if(p.shape.includes('Rechtecke')||p.shape==='geteiltes Rechteck')line([p.width/2,.3,.16],[p.width/2,p.length-.3,.16],'#708675',1.3);}else poly(points,'url(#paving)','#7d977b',1.2);}
 if(p.combinations)for(let i=0;i<6;i++){bench(.5+i%3*2.5,.5+Math.floor(i/3)*3);shrub(1.7+i%3*2.5,.5+Math.floor(i/3)*3,.3,true);}
 if(p.flowerBeds)for(let i=0;i<p.flowerBeds;i++)shrub(1+i%2*4,1+Math.floor(i/2)*3,.6,true);
 if(v===2)playground(2,2);
 else if(v===3){box(p.width/2-1,p.length/2-1,2,2,0,.3,'#b7b9a2');rect(p.width/2-.8,p.length/2-.8,1.6,1.6,.35,'#7eb0b6');line([p.width/2,p.length/2,.4],[p.width/2,p.length/2,1.7],'#badce0',1.5);}
 else if(v===4){rect(.6,.6,p.width-1.2,p.length-1.2,.1,'#709e79');rect(.8,.8,p.width-1.6,p.length-1.6,.12,'transparent');for(let x of [1,p.width-1])line([x,p.length/2-1,.1],[x,p.length/2+1,.1],'#ebe6c7',1);}
 for(let x of [1,p.width-1])for(let y of [1,p.length-1])tree(x,y,v===5?1:3,.65);bench(1,p.length/2+.5);if(v===1)for(let i=0;i<6;i++)shrub(1+i%3*2,1+Math.floor(i/3)*(p.length-2),.4,true);
 // Fence follows the computed outer perimeter, including alternate equal-area rectangles.
 for(let x=0;x<=p.width;x++)line([x,p.length,0],[x,p.length,.7],'#a49d77',.6);line([0,p.length,.5],[p.width,p.length,.5],'#b1aa7f',.8);
 }
 else if(f==='ST'||f==='RIV'){
 if(p.cells)for(const cell of p.cells)rect(cell.x,cell.y,1,1,.04,'#8e9d91');
 const color=f==='RIV'?['#88a16f','url(#paving)','#b9ac8a','#91ae78','#81a478'][v-1]:['#a6aaa1','#969e97','url(#paving)','#a28773','url(#paving)'][v-1];rect(0,0,p.width,p.length,.03,color);
 if(f==='ST'&&v===5){bench(1,.4);bench(p.width-2.6,.4);for(let x of [.5,p.width-.5]){line([x,p.length-.4,0],[x,p.length-.4,2.5],'#6c8071',1);ellipse(x,p.length-.4,2.5,2.5,3,'#e5ddad');}}
 if(f==='ST'&&v<=2){line([0,p.length/2,.04],[p.width,p.length/2,.04],'#ece9d2',1);for(let y of [.25,p.length-.25])line([0,y,.05],[p.width,y,.05],'#cdd0bc',2);}
 if(f==='RIV'){for(let x=0;x<p.width;x+=1.5)if(v===2)box(x,0,.15,.15,0,.5,'#9aa58d');else shrub(x,.6,.5,v===4);}
 }
 else if(f==='VEH'){vehicle(.05,.05,p.width-.1,p.length-.1,v,p.heading||1);}
 else if(f==='VEG'){if(v<=3)tree(p.width/2,p.length/2,v,1.1);else for(let i=0;i<4;i++)shrub(i*.4+.4,1,.4,v===5);}
 else if(f==='FUR'){
 if(v===1)bench(.2,.8);
 else if(v===2){line([1,1,0],[1,1,4.5],'#687968',1.5);ellipse(1,1,4.5,3,4,'#ece1ab','#6d8470');}
 else if(v===3)box(.5,.5,1,1,0,1.3,'#829883','#526d5d','#b0b99a');
 else if(v===4){box(0,0,2,2,0,.3,'#c1bea1');rect(.15,.15,1.7,1.7,.35,'#82b1ba');line([1,1,.35],[1,1,1.8],'#c3dde1',1);}
 else for(let i=0;i<3;i++){line([.3+i*.6,.7,0],[.3+i*.6,.7,1],'#849988',1);line([.3+i*.6,.7,1],[.3+i*.6,1.4,1],'#849988',1);}
 }
 if(options.primitives)return {primitives,width,height,anchor,data};
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'"><defs><linearGradient id="vehicle-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#345966"/><stop offset=".46" stop-color="#7fa8ad"/><stop offset=".5" stop-color="#c6d7ce"/><stop offset=".57" stop-color="#608f99"/><stop offset="1" stop-color="#294d58"/></linearGradient><linearGradient id="bark"><stop stop-color="#9d8460"/><stop offset=".4" stop-color="#7b6347"/><stop offset="1" stop-color="#584b37"/></linearGradient><radialGradient id="canopy" cx="30%" cy="22%" r="78%"><stop stop-color="#b0c47c"/><stop offset=".5" stop-color="#799956"/><stop offset="1" stop-color="#3f653b"/></radialGradient><radialGradient id="blossom" cx="30%" cy="20%" r="80%"><stop stop-color="#f1d3d9"/><stop offset=".5" stop-color="#d5a5bf"/><stop offset="1" stop-color="#8d6383"/></radialGradient><linearGradient id="pine" x2="1" y2=".3"><stop stop-color="#829b6b"/><stop offset=".4" stop-color="#5b7d52"/><stop offset="1" stop-color="#36593e"/></linearGradient><linearGradient id="glass" x2="1" y2="1"><stop stop-color="#487b8b"/><stop offset=".45" stop-color="#9fc6c9"/><stop offset=".48" stop-color="#e0e6cd"/><stop offset=".53" stop-color="#76a4ac"/><stop offset="1" stop-color="#3c6874"/></linearGradient><pattern id="grass" width="17" height="13" patternUnits="userSpaceOnUse"><rect width="17" height="13" fill="#a5bf81"/><path d="M1 3l2 1m5 5l1-2m4 5l3-1" stroke="#698a4c" stroke-opacity=".14" stroke-width=".7"/></pattern><pattern id="paving" width="10" height="6" patternUnits="userSpaceOnUse"><rect width="10" height="6" fill="#c6c5af"/><path d="M0 0h10v6H0zm5 0v3M0 3h10" fill="none" stroke="#8e9984" stroke-opacity=".35" stroke-width=".6"/></pattern></defs>'+shapes.join('')+'</svg>';
 return {svg,width,height,anchor,data};
}
