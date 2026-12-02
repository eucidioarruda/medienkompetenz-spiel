export type Definition={name:string;category:string;icon:string;w:number;h:number;cost:number;population:number;unlock:number;power:number;output:number;jobs:number;qualified:number;upkeep:number};
const d=(name:string,category:string,icon:string,w=1,h=1,cost=30,extra:Partial<Definition>={}):Definition=>({name,category,icon,w,h,cost,population:0,unlock:0,power:0,output:0,jobs:0,qualified:0,upkeep:0,...extra});
export const CATALOG={
 house:d('Kleines Haus','Häuser','house',1,1,80,{population:40,power:1}),
 cottage:d('Doppelhaus','Häuser','cottage',2,1,170,{population:100,unlock:100,power:2}),
 townhouse:d('Wohnhaus','Häuser','townhouse',3,1,280,{population:150,unlock:300,power:3}),
 villa:d('Wohnviertel','Häuser','villa',2,2,520,{population:300,unlock:700,power:5}),
 tower:d('Hochhaus','Häuser','tower',2,3,2000,{population:600,unlock:5001,power:10}),
 skyscraper:d('Wohnturm','Häuser','skyscraper',3,3,3800,{population:1200,unlock:5001,power:18}),
 road:d('Asphaltstraße','Straßen','road',1,1,5),dirt:d('Feldweg','Straßen','dirt',1,1,3),
 tree:d('Baum','Garten','tree',1,1,8),flowers:d('Blumen','Garten','flowers',1,1,6),
 park:d('Park','Garten','park',2,2,95,{upkeep:2}),playground:d('Spielplatz','Garten','playground',2,2,120,{upkeep:3}),
 fence:d('Holzzaun','Garten','fence',1,1,8),pond:d('Teich','Garten','pond',2,2,85,{unlock:100}),
 farm:d('Bauernhof','Arbeit','farm',4,4,350,{jobs:20,power:3,upkeep:5}),
 shop:d('Laden','Arbeit','shop',2,1,220,{jobs:25,power:2,unlock:200,upkeep:4}),
 industry:d('Fabrik','Arbeit','industry',3,2,600,{jobs:60,power:8,unlock:300,qualified:.2,upkeep:12}),
 tech:d('Technologiefirma','Arbeit','tech',3,2,950,{jobs:40,power:6,unlock:800,qualified:1,upkeep:10}),
 wind:d('Windkraft','Energie','wind',2,2,240,{output:45,upkeep:4}),
 solar:d('Solarpark','Energie','solar',3,2,420,{output:70,upkeep:3}),
 coal:d('Kohlekraftwerk','Energie','coal',3,3,650,{output:180,upkeep:18,unlock:300}),
 school:d('Schule','Dienste','school',3,2,360,{unlock:100,power:4,upkeep:18,jobs:10}),
 police:d('Polizei','Dienste','police',2,2,450,{unlock:500,power:3,upkeep:12,jobs:10}),
 fire:d('Feuerwehr','Dienste','fire',2,2,450,{unlock:500,power:3,upkeep:12,jobs:10}),
 training:d('Lernwerkstatt','Dienste','training',2,2,480,{unlock:800,power:4,upkeep:12,jobs:10}),
 stadium:d('Fußballstadion','Dienste','stadium',4,4,1400,{unlock:1000,power:8,upkeep:25,jobs:20}),
 busStop:d('Bushaltestelle','Verkehr','busStop',1,1,35,{unlock:200}),
 busDepot:d('Busbahnhof','Verkehr','busDepot',2,2,320,{unlock:200,power:2,upkeep:8}),
 tramTrack:d('Straßenbahngleis','Verkehr','tramTrack',1,1,8,{unlock:700}),
 tramStop:d('Tramhaltestelle','Verkehr','tramStop',1,1,45,{unlock:700}),
 tramDepot:d('Tramdepot','Verkehr','tramDepot',2,2,450,{unlock:700,power:3,upkeep:10}),
 rail:d('Eisenbahngleis','Verkehr','rail',1,1,8,{unlock:1500}),
 trainStation:d('Bahnhof','Verkehr','trainStation',3,2,800,{unlock:1500,power:4,upkeep:15}),
} satisfies Record<string,Definition>;
export type Kind=keyof typeof CATALOG;
export type Item={id:string;kind:Kind;x:number;y:number;rotation:0|1|2|3;facing?:number;autoFacing?:boolean;residents:number;born:number};
export type City={version:3;size:48|64;objects:Item[];money:number;points:number;stars:number;maxPopulation:number;trained:number;food:number;tick:number;milestones:number[];mission:number;built:number;bonus:number;passengers:number;lastBusPassengers:number;lastTramPassengers:number;camera:{x:number;y:number;zoom:number;angle:number};taskElapsed:number;lessonSeconds:number;lessonEpoch:number;taskOfferUsed:boolean;nextDouble:boolean};
export const ROAD:Kind[]=['road','dirt'];
export const TRACK:Kind[]=['tramTrack','rail'];
export const thresholds=[100,200,300,500,700,800,1000,1500,2000,5001];
export const cropNames=['Mais','Soja','Tomaten'];
export function freshCity():City {const objects:Item[]=[];for(const [x,y] of [[18,21],[19,20],[28,19],[31,22],[18,29],[30,30],[22,32],[32,26]])objects.push({id:`nature-${x}-${y}`,kind:'tree',x,y,rotation:0,residents:0,born:0});for(let x=21;x<=28;x++)objects.push({id:`starter-road-${x}`,kind:'road',x,y:25,rotation:0,residents:0,born:0});return{version:3,size:48,objects,money:2500,points:0,stars:0,maxPopulation:0,trained:0,food:320,tick:0,milestones:[],mission:0,built:0,bonus:0,passengers:0,lastBusPassengers:0,lastTramPassengers:0,camera:{x:24,y:24,zoom:.9,angle:0},taskElapsed:0,lessonSeconds:0,lessonEpoch:0,taskOfferUsed:false,nextDouble:false};}
export function dimensions(kind:Kind,rotation=0){const def=CATALOG[kind];return{w:rotation%2?def.h:def.w,h:rotation%2?def.w:def.h};}
export function footprint(o:Pick<Item,'kind'|'x'|'y'|'rotation'>){const {w,h}=dimensions(o.kind,o.rotation),cells:{x:number;y:number}[]=[];for(let dx=0;dx<w;dx++)for(let dy=0;dy<h;dy++)cells.push({x:o.x+dx,y:o.y+dy});return cells;}
export function isHouse(o:Item){return CATALOG[o.kind].population>0;}
export function isRoad(o:Item){return ROAD.includes(o.kind);}
export function available(s:City,k:Kind){return s.maxPopulation>=CATALOG[k].unlock;}
export function at(s:City,x:number,y:number){return s.objects.find(o=>!TRACK.includes(o.kind)&&footprint(o).some(c=>c.x===x&&c.y===y))||s.objects.find(o=>footprint(o).some(c=>c.x===x&&c.y===y));}
export function placement(s:City,k:Kind,x:number,y:number,r=0,ignore?:string):string|null{
 if(!Number.isInteger(x)||!Number.isInteger(y))return 'Wähle ein Feld.';
 if(!available(s,k))return `Ab ${CATALOG[k].unlock.toLocaleString('de-DE')} Einwohnern frei.`;
 const cells=footprint({kind:k,x,y,rotation:r as 0|1|2|3});if(cells.some(c=>c.x<0||c.y<0||c.x>=s.size||c.y>=s.size))return 'Das passt nicht auf die Karte.';
 for(const c of cells)for(const o of s.objects){if(o.id===ignore)continue;if(!footprint(o).some(p=>p.x===c.x&&p.y===c.y))continue;if((k==='tramTrack'&&isRoad(o))||(ROAD.includes(k)&&o.kind==='tramTrack'))continue;return 'Hier ist schon etwas gebaut.';}
 if(!ignore&&s.money<CATALOG[k].cost)return 'Dafür fehlt Stadtenergie.';return null;
}
export function construct(s:City,k:Kind,x:number,y:number,r=0){const error=placement(s,k,x,y,r);if(error)return{error};s.objects.push({id:crypto.randomUUID(),kind:k,x,y,rotation:r as 0|1|2|3,facing:r,autoFacing:true,residents:0,born:s.tick});orientHomes(s);s.money-=CATALOG[k].cost;s.built++;let reward=0;if(s.built%5===0){reward=60;s.points+=reward;s.stars++;}return{reward};}
export function demolish(s:City,id:string){const o=s.objects.find(o=>o.id===id);if(!o)return null;const loss=isHouse(o)?Math.min(s.points,100):Math.min(s.points,10);s.points-=loss;s.objects=s.objects.filter(o=>o.id!==id);orientHomes(s);return{loss,object:o};}
export function relocate(s:City,id:string,x:number,y:number){const o=s.objects.find(o=>o.id===id);if(!o)return 'Kein Gebäude gewählt.';const error=placement(s,o.kind,x,y,o.rotation,id);if(error)return error;o.x=x;o.y=y;orientHomes(s);return null;}
export function adjacent(a:Pick<Item,'kind'|'x'|'y'|'rotation'>,b:{x:number;y:number},distance=1){return footprint(a).some(c=>Math.abs(c.x-b.x)+Math.abs(c.y-b.y)<=distance);}
export function roadAccess(s:City,o:Item,kinds:Kind[]=ROAD){return s.objects.some(r=>kinds.includes(r.kind)&&adjacent(o,r));}
export type Component={cells:Item[];houses:Item[];route:{x:number;y:number}[]};
export function networks(s:City,kinds:Kind[]=ROAD):Component[]{
 const roads=s.objects.filter(o=>kinds.includes(o.kind)),map=new Map(roads.map(o=>[`${o.x},${o.y}`,o])),seen=new Set<string>(),result:Component[]=[];
 for(const first of roads){if(seen.has(`${first.x},${first.y}`))continue;const cells:Item[]=[],route:{x:number;y:number}[]=[];
 function walk(p:Item){seen.add(`${p.x},${p.y}`);cells.push(p);for(const [x,y] of [[p.x+1,p.y],[p.x,p.y+1],[p.x-1,p.y],[p.x,p.y-1]]){const next=map.get(`${x},${y}`);if(next&&!seen.has(`${x},${y}`)){route.push(next);walk(next);route.push(p);}}}
 route.push(first);walk(first);result.push({cells,route,houses:s.objects.filter(o=>isHouse(o)&&cells.some(r=>adjacent(o,r)))});
 }return result;
}
export function transport(s:City){const roads=networks(s),trams=networks(s,['tramTrack']),rails=networks(s,['rail']);
 const active=(components:Component[],stop:Kind,depot:Kind)=>components.filter(c=>c.cells.length>=4&&s.objects.filter(o=>o.kind===stop&&c.cells.some(r=>adjacent(o,r))).length>=2&&s.objects.some(o=>o.kind===depot&&c.cells.some(r=>adjacent(o,r))));
 const bus=active(roads,'busStop','busDepot'),tram=active(trams,'tramStop','tramDepot');
 const train=rails.filter(c=>c.cells.some(r=>r.x===0||r.y===0||r.x===s.size-1||r.y===s.size-1)&&s.objects.some(o=>o.kind==='trainStation'&&c.cells.some(r=>adjacent(o,r))));
 return{bus,tram,train,busCapacity:bus.length*50,tramCapacity:tram.length*100};
}
export function statistics(s:City){
 const population=s.objects.reduce((n,o)=>n+o.residents,0),capacity=s.objects.reduce((n,o)=>n+CATALOG[o.kind].population,0),generated=s.objects.reduce((n,o)=>n+CATALOG[o.kind].output,0),demand=s.objects.reduce((n,o)=>n+CATALOG[o.kind].power,0),powered=s.money>0||generated>=demand;
 const accessible=s.objects.filter(o=>roadAccess(s,o)),workforce=Math.floor(population*.5),jobs=accessible.reduce((n,o)=>n+CATALOG[o.kind].jobs,0);
 const skilledJobs=accessible.reduce((n,o)=>n+Math.ceil(CATALOG[o.kind].jobs*CATALOG[o.kind].qualified),0),skilled=Math.min(s.trained,skilledJobs,workforce),basicJobs=jobs-skilledJobs;
 const staffed:Record<string,number>={};let remaining=powered?workforce:0,qualifiedRemaining=powered?Math.min(s.trained,workforce):0;for(const o of [...accessible].sort((a,b)=>CATALOG[b.kind].qualified-CATALOG[a.kind].qualified)){const needed=Math.ceil(CATALOG[o.kind].jobs*CATALOG[o.kind].qualified),assigned=Math.min(needed,qualifiedRemaining,remaining);staffed[o.id]=assigned;qualifiedRemaining-=assigned;remaining-=assigned;}for(const o of accessible){const basic=CATALOG[o.kind].jobs-Math.ceil(CATALOG[o.kind].jobs*CATALOG[o.kind].qualified),assigned=Math.min(basic,remaining);staffed[o.id]=(staffed[o.id]||0)+assigned;remaining-=assigned;}const employed=Object.values(staffed).reduce((a,b)=>a+b,0),unfilled=Math.max(0,jobs-employed),upkeep=s.objects.reduce((n,o)=>n+CATALOG[o.kind].upkeep,0);
 const foodUse=Math.ceil(population/40),income=Math.floor(population*.12+employed*.65),pollution=s.objects.filter(o=>o.kind==='coal').length*18+s.objects.filter(o=>o.kind==='industry').length*8;
 const leisure=s.objects.filter(o=>['park','tree','playground'].includes(o.kind)).length,unemployment=workforce?1-employed/workforce:0;
 const strike=workforce>=100&&unemployment>.7&&s.tick%8>=5;
 const homes=s.objects.filter(isHouse),police=s.objects.filter(o=>o.kind==='police'&&roadAccess(s,o)&&(staffed[o.id]||0)>0);const protectedPopulation=powered?homes.filter(h=>police.some(p=>footprint(h).some(c=>adjacent(p,c,12)))).reduce((n,o)=>n+o.residents,0):0;const safety=population?Math.round(protectedPopulation/population*100):100;const happiness=Math.max(15,Math.min(100,75+leisure*2-pollution-(powered?0:20)-(s.food>0?0:20)-unemployment*15+(population>=500?(safety/100*12-6):0)+Math.min(8,(s.lastBusPassengers+s.lastTramPassengers)/10)));
 return{population,capacity,generated,demand,powered,workforce,jobs,employed,unfilled,upkeep,foodUse,income,strike,happiness,pollution,safety,staffed,trained:s.trained};
}
export function cycle(s:City){
 s.tick++;const before=statistics(s);const farms=s.objects.filter(o=>o.kind==='farm'&&roadAccess(s,o));
 if(before.powered&&s.tick%3===0)s.food=Math.min(99999,s.food+Math.floor(farms.reduce((n,o)=>n+120*(before.staffed[o.id]||0)/CATALOG.farm.jobs,0)));
 s.food=Math.max(0,s.food-before.foodUse);
 if(before.powered&&s.food>0){for(const o of s.objects.filter(isHouse)){const cap=CATALOG[o.kind].population;if(roadAccess(s,o))o.residents=Math.min(cap,o.residents+Math.max(10,Math.ceil(cap/4)));}}
 const now=statistics(s);const transit=transport(s),need=Math.ceil(now.population*.15);s.lastBusPassengers=now.powered?Math.min(transit.busCapacity,need):0;s.lastTramPassengers=now.powered?Math.min(transit.tramCapacity,Math.max(0,need-s.lastBusPassengers)):0;s.passengers+=s.lastBusPassengers+s.lastTramPassengers;const education=s.objects.filter(o=>['school','training'].includes(o.kind)&&roadAccess(s,o)&&(now.staffed[o.id]||0)>0);
 if(now.powered)s.trained=Math.min(now.workforce,s.trained+education.reduce((n,o)=>n+(o.kind==='school'?15:25),0));else s.trained=Math.min(now.workforce,s.trained);
 s.money=Math.max(0,Math.min(9999999,s.money+now.generated+Math.floor(now.income*(now.strike?.5:1))-now.upkeep-now.demand));s.maxPopulation=Math.max(s.maxPopulation,now.population);
 const rewards:{population:number;points:number}[]=[];for(const value of thresholds)if(s.maxPopulation>=value&&!s.milestones.includes(value)){s.milestones.push(value);s.stars++;s.points+=150;s.money+=200;rewards.push({population:value,points:150});}
 return rewards;
}
export const missions=[
 {name:'Dein erstes Zuhause',task:'Baue ein kleines Haus!',seconds:90,reward:100},
 {name:'Die ersten Nachbarn',task:'Verbinde drei Häuser mit Straßen und baue Windkraft oder Solar!',seconds:150,reward:180},
 {name:'Unser Essen',task:'Baue einen Bauernhof und eine Schule!',seconds:180,reward:250},
 {name:'Ein grünes Viertel',task:'Baue einen Park, einen Spielplatz und fünf Bäume!',seconds:180,reward:300},
 {name:'Gemeinsam unterwegs',task:'Verbinde zwei Bushaltestellen und einen Busbahnhof!',seconds:240,reward:400},
 {name:'Arbeit für alle',task:'Baue eine Fabrik und eine Technologiefirma. Bilde 40 Menschen aus!',seconds:300,reward:500},
 {name:'Unsere kleine Stadt',task:'Erreiche 1.000 Einwohner und baue das Fußballstadion!',seconds:300,reward:650},
 {name:'Ein neuer Stadtteil',task:'Erreiche 2.000 Einwohner und vergrößere die Karte!',seconds:300,reward:800},
 {name:'Hoch hinaus',task:'Erreiche über 5.000 Einwohner und baue ein Hochhaus!',seconds:360,reward:1000},
];
export function missionReady(s:City){const count=(k:Kind)=>s.objects.filter(o=>o.kind===k&&!o.id.startsWith('nature-')).length;switch(s.mission){case 0:return count('house')>0;case 1:return networks(s).some(c=>c.houses.length>=3)&&statistics(s).powered&&statistics(s).generated>0;case 2:return count('farm')>0&&count('school')>0;case 3:return count('park')>0&&count('playground')>0&&count('tree')>=5;case 4:return transport(s).bus.length>0;case 5:return count('industry')>0&&count('tech')>0&&s.trained>=40;case 6:return statistics(s).population>=1000&&count('stadium')>0;case 7:return s.maxPopulation>=2000&&s.size===64;case 8:return s.maxPopulation>=5001&&count('tower')+count('skyscraper')>0;default:return false;}}
export function finishMission(s:City){if(!missionReady(s))return 0;const reward=missions[s.mission].reward*(s.nextDouble?2:1);s.nextDouble=false;s.points+=reward;s.stars++;s.mission++;s.taskElapsed=0;return reward;}
export function nextReward(s:City){const next=thresholds.find(n=>n>s.maxPopulation);if(!next)return`Noch ${5-s.built%5} neue Dinge: 60 Punkte und ein Stern!`;const items=(Object.entries(CATALOG) as [Kind,Definition][]).filter(([,d])=>d.unlock===next).map(([,d])=>d.name);if(next===2000)items.push('Neuer Stadtteil');return`Noch ${Math.max(0,next-statistics(s).population).toLocaleString('de-DE')} Einwohner: ${items.join(', ')} + 150 Punkte!`;}
export function expand(s:City){if(s.size===64)return 'Die Karte ist schon groß.';if(s.maxPopulation<2000)return 'Ab 2.000 Einwohnern frei.';s.size=64;return null;}
export function parseCity(input:unknown):City|null{
 try{const s=typeof input==='string'?JSON.parse(input):structuredClone(input);if(!s||s.version!==3||![48,64].includes(s.size)||!Array.isArray(s.objects)||s.objects.length>6000)return null;
 s.passengers??=0;s.lastBusPassengers??=0;s.lastTramPassengers??=0;if(s.camera)s.camera.angle??=0;const numbers=['money','points','stars','maxPopulation','trained','food','tick','mission','built','bonus','passengers','lastBusPassengers','lastTramPassengers','taskElapsed','lessonSeconds'];for(const k of numbers)if(!Number.isSafeInteger(s[k])||s[k]<0||s[k]>10000000)return null;
 s.passengers??=0;s.lastBusPassengers??=0;s.lastTramPassengers??=0;s.lessonEpoch??=0;if(!Number.isSafeInteger(s.lessonEpoch)||s.lessonEpoch<0)return null;if(s.mission>missions.length||typeof s.taskOfferUsed!=='boolean'||typeof s.nextDouble!=='boolean'||!s.camera||![s.camera.x,s.camera.y,s.camera.zoom].every(Number.isFinite)||s.camera.zoom<.2||s.camera.zoom>2.5||!Number.isFinite(s.camera.angle)||s.camera.angle<0||s.camera.angle>=360||!Array.isArray(s.milestones)||s.milestones.some((n:number)=>!thresholds.includes(n))||new Set(s.milestones).size!==s.milestones.length)return null;
 const ids=new Set(),cells=new Map<string,Kind[]>();for(const o of s.objects){if(!o||!Object.prototype.hasOwnProperty.call(CATALOG,o.kind)||typeof o.id!=='string'||o.id.length>100||ids.has(o.id)||![0,1,2,3].includes(o.rotation)||!Number.isSafeInteger(o.residents)||o.residents<0||o.residents>CATALOG[o.kind as Kind].population||!Number.isSafeInteger(o.born)||o.born<0||!Number.isInteger(o.x)||!Number.isInteger(o.y))return null;if(o.facing!==undefined&&(!Number.isInteger(o.facing)||o.facing<0||o.facing>3))return null;if(o.autoFacing!==undefined&&typeof o.autoFacing!=='boolean')return null;ids.add(o.id);for(const c of footprint(o)){if(c.x<0||c.y<0||c.x>=s.size||c.y>=s.size)return null;const key=`${c.x},${c.y}`,existing=cells.get(key)||[];if(existing.some(k=>!((k==='tramTrack'&&ROAD.includes(o.kind))||(o.kind==='tramTrack'&&ROAD.includes(k)))))return null;existing.push(o.kind);cells.set(key,existing);}}
 return s;
 }catch{return null;}
}
export const iso=(x:number,y:number)=>({x:(x-y)*36,y:(x+y)*18});
export const cell=(x:number,y:number)=>({x:Math.floor((x/36+y/18)/2),y:Math.floor((y/18-x/36)/2)});

export function trafficRoute(cells:Item[],seed:number){if(!cells.length)return[];const map=new Map(cells.map(o=>[`${o.x},${o.y}`,o])),route=[cells[seed%cells.length]];let previous='';for(let n=0;n<Math.min(100,cells.length*5);n++){const p=route[route.length-1],neighbors=[[1,0],[0,1],[-1,0],[0,-1]].map(([dx,dy])=>map.get(`${p.x+dx},${p.y+dy}`)).filter(Boolean) as Item[];if(!neighbors.length)break;const forward=neighbors.filter(o=>`${o.x},${o.y}`!==previous);const options=forward.length?forward:neighbors;seed=(seed*1664525+1013904223)>>>0;previous=`${p.x},${p.y}`;route.push(options[seed%options.length]);}return [...route,...route.slice(0,-1).reverse()];}

export function facingFor(s:City,o:Item){const {w,h}=dimensions(o.kind,o.rotation),scores=[0,0,0,0];for(const r of s.objects.filter(isRoad)){if(r.y===o.y+h&&r.x>=o.x&&r.x<o.x+w)scores[0]++;if(r.x===o.x+w&&r.y>=o.y&&r.y<o.y+h)scores[1]++;if(r.y===o.y-1&&r.x>=o.x&&r.x<o.x+w)scores[2]++;if(r.x===o.x-1&&r.y>=o.y&&r.y<o.y+h)scores[3]++;}const best=Math.max(...scores);return best?scores.indexOf(best):(o.facing??o.rotation);}
export function orientHomes(s:City){for(const o of s.objects.filter(o=>isHouse(o)||['school','police','fire','training','busDepot','tramDepot','trainStation','shop','tech','industry','farm','coal'].includes(o.kind)))if(o.autoFacing!==false)o.facing=facingFor(s,o);}
export function project(x:number,y:number,degrees=0){const a=degrees*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return iso(x*c-y*s,x*s+y*c);}
export function unproject(x:number,y:number,degrees=0){const a=degrees*Math.PI/180,c=Math.cos(a),s=Math.sin(a),rx=(x/36+y/18)/2,ry=(y/18-x/36)/2;return{x:rx*c+ry*s,y:-rx*s+ry*c};}
