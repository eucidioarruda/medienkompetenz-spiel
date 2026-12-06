import * as routing from '../src/transit-routes';
import {RouteSampler} from '../src/route-sampler';
import {withCityAnalysis} from '../src/city-analysis';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
import * as city from '../src/city';
import * as art from '../src/art';
import * as helpers from '../src/visual-kit/actors';
import * as cache from '../src/render-cache';
import * as start from '../src/start-map';
const source=readFileSync(new URL('../src/world.ts',import.meta.url),'utf8');
const js=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.ES2020}}).outputText.replace(/^import[^\n]+\n/gm,'').replace('export class World','class World');
const dependencies={...routing,RouteSampler,withCityAnalysis,...city,...art,...helpers,...cache,...start,Phaser:{Scene:class{}}};
const World=Function(...Object.keys(dependencies),js+';return World;')(...Object.values(dependencies));
function fixture(){
 const state=city.freshCity();state.objects=[];
 const generated:any[]=[],images:any[]=[],graphics:any[]=[];
 const graphic=()=>{const calls:any[]=[];const g:any=new Proxy({calls,commandBuffer:[] as number[]},{get(target,key){if(key in target)return (target as any)[key];return (...args:any[])=>{calls.push([key,...args]);if(key==='generateTexture')generated.push(args);return g;};}});graphics.push(g);return g;};
 const world=new World(()=>state,{});world.buildings=graphic();world.root={add(){}};world.stats={operational:new Set()};
 world.make={graphics:graphic};world.add={image(x:number,y:number,key:string){const image:any={x,y,key,visible:true};for(const name of ['setOrigin','setDisplaySize','setDepth','setAlpha','setTexture','setPosition','setVisible'])image[name]=(...args:any[])=>{image[name.slice(3)]=args;if(name==='setVisible')image.visible=args[0];return image;};images.push(image);return image;}};
 const o:city.Item={id:'legacy',kind:'house',x:10,y:15,rotation:0,residents:40,born:0,capacityScale:2};state.objects=[o];
 const g=graphic();world.staticLayers.set(o.id,g);return{world,state,o,g,generated,images,graphics};
}
test('stationary detailed artwork is baked once and reused on later redraws without changing city state',()=>{
 const {world,state,o,g,generated,images}=fixture(),before=structuredClone(state);
 world.mathArchitecture(g,o);assert.equal(generated.length,1);assert.equal(images.length,1);
 world.mathArchitecture(g,o);assert.equal(generated.length,1);assert.equal(images.length,1);
 const shifted={...o,id:'second',x:22,y:17};world.staticLayers.set(shifted.id,g);world.mathArchitecture(g,shifted);
 assert.equal(generated.length,1,'same geometry at another lot reuses the texture');assert.equal(images.length,2);
 assert.notDeepEqual(images[0].Position,images[1].Position);assert.deepEqual(state,before);
});
test('appearance, orientation, dimensions and camera changes cannot reuse stale artwork',()=>{
 const {world,state,o,g,generated}=fixture();world.mathArchitecture(g,o);
 o.design=3;world.mathArchitecture(g,o);o.facing=1;world.mathArchitecture(g,o);
 state.camera.angle=90;world.mathArchitecture(g,o);o.capacityScale=2.5;world.mathArchitecture(g,o);
 assert.equal(generated.length,5);
 const {architectureTextureKey:key}=cache;
 assert.notEqual(key('model',0,0,1,1),key('model',0,0,2,1));
});
test('cached images retain building depth, power dimming, floor separation and a transparent drawing margin',()=>{
 const {world,o,g,generated,images,graphics}=fixture();world.mathArchitecture(g,o);
 const image=images[0];assert.equal(image.Depth[0],world.depth(o));assert.equal(image.Alpha[0],.43);
 assert.ok(graphics[0].calls.some((c:any)=>c[0]==='fillPath'),'floor stays under pedestrians');
 assert.ok(graphics.at(-1).calls.some((c:any)=>c[0]==='translateCanvas'),'raster is placed in local bounds');
 const [,width,height]=generated[0];assert.ok(width>0&&height>0&&width<2048&&height<2048);
 world.stats.operational.add(o.id);world.mathArchitecture(g,o);assert.equal(image.Alpha[0],1);
});
test('bounds include every polygon, tree ellipse and stroke for all five designs at all camera quarters',()=>{
 for(const kind of Object.keys(city.CATALOG) as city.Kind[])for(let design=0;design<5;design++)for(const angle of [0,90,180,270]){
  const a=art.constructionArtwork(kind,design,2,{svg:false}),project=(p:number[])=>{const q=city.project(p[0],p[1],angle);return{x:q.x,y:q.y-(p[2]||0)*20};},b=cache.artworkBounds(a.primitives,project,2)!;
  assert.ok(b&&b.width>0&&b.height>0,kind);for(const shape of a.primitives)for(const point of shape.points){const p=project(point),rx=shape.type==='ellipse'?shape.rx*2:0,ry=shape.type==='ellipse'?shape.ry*2:0;assert.ok(p.x-rx>=b.x&&p.x+rx<=b.x+b.width&&p.y-ry>=b.y&&p.y+ry<=b.y+b.height,kind);}
 }
 assert.equal(cache.artworkBounds([],()=>({x:0,y:0}),1),null);
});

test('cache memory is bounded and falls back to the original vector artwork when full',()=>{
 const {world,state,o,g,generated}=fixture();world.texturePixels=8000000;
 const before=structuredClone(state);world.mathArchitecture(g,o);
 assert.equal(generated.length,0);assert.equal(world.staticSprites.size,0);
 assert.ok(g.calls.some((c:any)=>c[0]==='fillPath'),'full cache must still draw the building');
 assert.deepEqual(state,before);
});

test('screen-sized floor picture is reused during short pans and refreshed for construction, zoom and long pans',()=>{
 const {world,generated}=fixture();world.root={x:0,y:0,scaleX:1,add(){}};world.scale={width:800,height:600};world.ground={commandBuffer:[7,1,1],setVisible(){}};world.buildings.commandBuffer=[7,2,1];const removed:string[]=[];world.textures={remove(key:string){removed.push(key);}};
 world.cacheFloor();assert.equal(generated.length,1);assert.deepEqual(generated[0].slice(1),[992,792]);assert.equal(world.floorImage.Depth[0],-90001);
 world.root.x=-40;world.cacheFloor();assert.equal(generated.length,1,'small drag stays inside the prepared picture');
 world.root.x=-200;world.cacheFloor();assert.equal(generated.length,2);assert.equal(removed.length,1);
 world.floorRevision++;world.cacheFloor();assert.equal(generated.length,3,'new roads replace the floor picture');
 world.root.scaleX=.2;world.cacheFloor();assert.equal(generated.length,4);assert.deepEqual(generated.at(-1).slice(1),[992,792],'zooming out never creates a city-sized bitmap');
});
