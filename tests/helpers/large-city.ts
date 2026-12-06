import * as city from '../../src/city';
/** Synthetic stress fixture; no real player names or saves. */
export function largeCity(){
const s=city.freshCity();s.objects=[];s.size=128;s.money=100000;s.maxPopulation=32000;s.guideComplete=true;s.electricityRules=2;s.trained=12000;
const used=new Set();let serial=0;
function put(kind:city.Kind,x:number,y:number,residents=0){const o={id:'synthetic-'+serial++,kind,x,y,rotation:0 as const,residents,born:0,capacityScale:1,quality:1 as const,stage:2 as const};for(const p of city.footprint(o))used.add(`${p.x},${p.y}`);s.objects.push(o);return o;}
for(let x=4;x<125;x++)for(let y=4;y<125;y++)if((x-4)%6===0||(y-4)%6===0)put('road',x,y);
for(let x=5;x<124&&s.objects.filter(o=>o.kind==='house').length<800;x++)for(let y=5;y<124&&s.objects.filter(o=>o.kind==='house').length<800;y++)if(!used.has(`${x},${y}`)&&((x-4)%6===1||(y-4)%6===1))put('house',x,y,40);
function add(kind:city.Kind,count:number){let n=0;for(let x=5;x<122&&n<count;x+=6)for(let y=5;y<122&&n<count;y+=6){const o={kind,x,y,rotation:0 as const};if(city.footprint(o).every(p=>!used.has(`${p.x},${p.y}`))){const placed=put(kind,x,y);placed.legacyPowered=true;n++;}}return n;}
for(const [kind,count]of [['energyCenter',4],['school',20],['kita',12],['gymnasium',15],['hospital',10],['university',6],['police',8],['fire',8],['industry',20],['busDepot',3],['busStop',20],['library',8],['waterTower',6]] as [city.Kind,number][])add(kind,count);
for(const o of s.objects.filter(o=>o.kind==='road').slice(0,200))put('powerLine',o.x,o.y);
return s;
}
