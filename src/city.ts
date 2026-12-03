export type Definition={name:string;category:string;icon:string;w:number;h:number;cost:number;population:number;unlock:number;power:number;output:number;jobs:number;qualified:number;upkeep:number};
const d=(name:string,category:string,icon:string,w=1,h=1,cost=30,extra:Partial<Definition>={}):Definition=>({name,category,icon,w,h,cost,population:0,unlock:0,power:0,output:0,jobs:0,qualified:0,upkeep:0,...extra});
export const CATALOG={
 house:d('Kleines Haus','Häuser','house',1,1,80,{population:40,power:1}),
 cottage:d('Doppelhaus','Häuser','cottage',2,1,170,{population:100,unlock:100,power:2}),
 townhouse:d('Wohnhaus','Häuser','townhouse',2,2,280,{population:150,unlock:300,power:3}),
 villa:d('Wohnviertel','Häuser','villa',2,2,520,{population:300,unlock:700,power:5}),
 tower:d('Hochhaus','Häuser','tower',2,3,2000,{population:600,unlock:5001,power:10}),
 skyscraper:d('Wohnturm','Häuser','skyscraper',3,3,3800,{population:1200,unlock:5001,power:18}),
 road:d('Asphaltstraße','Straßen','road',1,1,5),avenue:d('Doppelstraße','Straßen','avenue',2,1,16,{unlock:801}),dirt:d('Feldweg','Straßen','dirt',1,1,3),
 tree:d('Baum','Garten','tree',1,1,8),flowers:d('Blumen','Garten','flowers',1,1,6),
 park:d('Park','Garten','park',2,2,95,{upkeep:2}),playground:d('Spielplatz','Garten','playground',2,2,120,{upkeep:3}),
 waterTower:d('Wasserturm','Dienste','waterTower',1,1,120,{upkeep:2}),pond:d('Teich','Garten','pond',2,2,85,{unlock:100}),
 farm:d('Bauernhof','Arbeit','farm',4,4,350,{jobs:20,power:3,upkeep:5}),
 cafe:d('Café','Handel','cafe',1,1,100,{jobs:3,power:1,unlock:100,upkeep:2}),
 butcher:d('Metzgerei','Handel','butcher',1,1,120,{jobs:4,power:1,unlock:100,upkeep:2}),
 bakery:d('Bäckerei','Handel','bakery',1,1,130,{jobs:4,power:1,unlock:100,upkeep:2}),
 supermarket:d('Supermarkt','Handel','supermarket',2,2,350,{jobs:20,power:4,unlock:300,upkeep:6}),
 mall:d('Einkaufszentrum','Handel','mall',4,2,1100,{jobs:55,power:10,unlock:2000,upkeep:18}),
 shop:d('Bekleidung','Handel','shop',2,1,220,{jobs:8,power:2,unlock:200,upkeep:4}),
 industry:d('Fabrik','Arbeit','industry',3,2,600,{jobs:100,power:8,unlock:300,qualified:.2,upkeep:12}),
 tech:d('Technologiefirma','Arbeit','tech',3,2,950,{jobs:150,power:6,unlock:800,qualified:1,upkeep:10}),
 powerLine:d('Stromleitung','Energie','powerLine',1,1,4),
 wind:d('Windkraft','Energie','wind',2,2,240,{output:45,upkeep:4}),
 solar:d('Solarpark','Energie','solar',3,2,420,{output:70,upkeep:3}),
 coal:d('Kohlekraftwerk','Energie','coal',3,3,1800,{output:180,upkeep:18,unlock:300}),
 clinic:d('Gesundheitszentrum','Dienste','clinic',2,2,300,{unlock:100,power:3,upkeep:12,jobs:9}),
 hospital:d('Krankenhaus','Dienste','hospital',3,3,1000,{unlock:1001,power:9,upkeep:30,jobs:90,qualified:.33}),
 gymnasium:d('Gymnasium','Dienste','gymnasium',3,3,650,{unlock:200,power:6,upkeep:25,jobs:40}),
 prison:d('Gefängnis','Dienste','prison',3,2,900,{unlock:500,power:5,upkeep:20,jobs:15}),
 school:d('Grundschule','Dienste','school',3,2,360,{unlock:100,power:4,upkeep:18,jobs:20}),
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
export type Item={id:string;kind:Kind;x:number;y:number;rotation:0|1|2|3;facing?:number;autoFacing?:boolean;residents:number;born:number;legacySize?:{w:number;h:number};quality?:0|1|2;stage?:0|1|2};
export type City={version:3;size:48|64|96;layoutVersion?:5;crimeRate?:number;prisoners?:number;fireId?:string|null;firesHandled?:number;objects:Item[];economySeconds:number;emergencyAidUsed:boolean;money:number;points:number;stars:number;maxPopulation:number;trained:number;food:number;tick:number;milestones:number[];mission:number;built:number;bonus:number;passengers:number;lastBusPassengers:number;lastTramPassengers:number;camera:{x:number;y:number;zoom:number;angle:number};taskElapsed:number;lessonSeconds:number;lessonEpoch:number;taskOfferUsed:boolean;nextDouble:boolean};
export const ROAD:Kind[]=['road','dirt','avenue'];
export const LINE:Kind[]=[...ROAD,'tramTrack','rail','powerLine'];
export function canOverlay(a:Kind,b:Kind){return a!==b&&(a==='powerLine'||b==='powerLine'||(a==='tramTrack'&&ROAD.includes(b))||(b==='tramTrack'&&ROAD.includes(a)));}
export const TRACK:Kind[]=['tramTrack','rail'];
export const thresholds=[100,200,300,500,700,800,801,1000,1001,1500,2000,5001];
export const cropNames=['Mais','Soja','Tomaten'];
export function freshCity():City {const objects:Item[]=[];for(const [x,y] of [[18,21],[19,20],[28,19],[31,22],[18,29],[30,30],[22,32],[32,26]])objects.push({id:`nature-${x}-${y}`,kind:'tree',x,y,rotation:0,residents:0,born:0});for(let x=21;x<=28;x++)objects.push({id:`starter-road-${x}`,kind:'road',x,y:25,rotation:0,residents:0,born:0});return{version:3,layoutVersion:5,crimeRate:0,prisoners:0,fireId:null,firesHandled:0,size:64,objects,economySeconds:0,emergencyAidUsed:false,money:2500,points:0,stars:0,maxPopulation:0,trained:0,food:320,tick:0,milestones:[],mission:0,built:0,bonus:0,passengers:0,lastBusPassengers:0,lastTramPassengers:0,camera:{x:24,y:24,zoom:.76,angle:0},taskElapsed:0,lessonSeconds:0,lessonEpoch:0,taskOfferUsed:false,nextDouble:false};}
export function dimensions(kind:Kind,rotation=0){const def=CATALOG[kind];return{w:rotation%2?def.h:def.w,h:rotation%2?def.w:def.h};}
export function footprint(o:Pick<Item,'kind'|'x'|'y'|'rotation'|'legacySize'>){const {w,h}=itemDimensions(o),cells:{x:number;y:number}[]=[];for(let dx=0;dx<w;dx++)for(let dy=0;dy<h;dy++)cells.push({x:o.x+dx,y:o.y+dy});return cells;}
export function isHouse(o:Item){return CATALOG[o.kind].population>0;}
export function isRoad(o:Item){return ROAD.includes(o.kind);}
export function available(s:City,k:Kind){return s.maxPopulation>=CATALOG[k].unlock;}
export function at(s:City,x:number,y:number){return s.objects.find(o=>!TRACK.includes(o.kind)&&o.kind!=='powerLine'&&footprint(o).some(c=>c.x===x&&c.y===y))||s.objects.find(o=>footprint(o).some(c=>c.x===x&&c.y===y));}
export function placement(s:City,k:Kind,x:number,y:number,r=0,ignore?:string):string|null{
 if(!Number.isInteger(x)||!Number.isInteger(y))return 'Wähle ein Feld.';
 if(!available(s,k))return `Ab ${CATALOG[k].unlock.toLocaleString('de-DE')} Einwohnern frei.`;
 const cells=footprint({kind:k,x,y,rotation:r as 0|1|2|3,legacySize:ignore?s.objects.find(o=>o.id===ignore)?.legacySize:undefined});if(cells.some(c=>c.x<0||c.y<0||c.x>=s.size||c.y>=s.size))return 'Das passt nicht auf die Karte.';
 for(const c of cells)for(const o of s.objects){if(o.id===ignore)continue;if(!footprint(o).some(p=>p.x===c.x&&p.y===c.y))continue;if(canOverlay(k,o.kind))continue;return 'Hier ist schon etwas gebaut.';}
 if(!ignore&&s.money<CATALOG[k].cost)return 'Dafür fehlt Stadtenergie.';return null;
}
export function construct(s:City,k:Kind,x:number,y:number,r=0){const error=placement(s,k,x,y,r);if(error)return{error};s.objects.push({id:crypto.randomUUID(),kind:k,x,y,rotation:r as 0|1|2|3,facing:r,autoFacing:true,residents:0,born:s.tick,quality:0,stage:isResidential(k)?0:2});orientHomes(s);s.money-=CATALOG[k].cost;s.built++;let reward=0;if(s.built%5===0){reward=60;s.points+=reward;s.stars++;}return{reward};}
export function demolish(s:City,id:string){const o=s.objects.find(o=>o.id===id);if(!o)return null;const loss=isHouse(o)?Math.min(s.points,100):Math.min(s.points,10);s.points-=loss;s.objects=s.objects.filter(o=>o.id!==id);if(s.fireId===id)s.fireId=null;orientHomes(s);return{loss,object:o};}
export function relocate(s:City,id:string,x:number,y:number){const o=s.objects.find(o=>o.id===id);if(!o)return 'Kein Gebäude gewählt.';const error=placement(s,o.kind,x,y,o.rotation,id);if(error)return error;o.x=x;o.y=y;orientHomes(s);return null;}
export function adjacent(a:Pick<Item,'kind'|'x'|'y'|'rotation'|'legacySize'>,b:{x:number;y:number},distance=1){return footprint(a).some(c=>Math.abs(c.x-b.x)+Math.abs(c.y-b.y)<=distance);}
export function roadAccess(s:City,o:Item,kinds:Kind[]=ROAD){return s.objects.some(r=>kinds.includes(r.kind)&&footprint(r).some(c=>adjacent(o,c))); }
export type Component={cells:Item[];houses:Item[];route:{x:number;y:number}[]};
export function networks(s:City,kinds:Kind[]=ROAD):Component[]{
 const roads=s.objects.filter(o=>kinds.includes(o.kind)).flatMap(o=>footprint(o).map(c=>({...o,...c,lane:o.rotation%2?c.y-o.y:c.x-o.x}))),map=new Map(roads.map(o=>[`${o.x},${o.y}`,o])),seen=new Set<string>(),result:Component[]=[];
 for(const first of roads){if(seen.has(`${first.x},${first.y}`))continue;const cells:Item[]=[],route:{x:number;y:number}[]=[];
 function walk(p:Item){seen.add(`${p.x},${p.y}`);cells.push(p);for(const [x,y] of [[p.x+1,p.y],[p.x,p.y+1],[p.x-1,p.y],[p.x,p.y-1]]){const next=map.get(`${x},${y}`);if(next&&!seen.has(`${x},${y}`)){route.push(next);walk(next);route.push(p);}}}
 route.push(first);walk(first);result.push({cells,route,houses:s.objects.filter(o=>isHouse(o)&&cells.some(r=>adjacent(o,r)))});
 }return result;
}
export function transport(s:City){const roads=networks(s),trams=networks(s,['tramTrack']),rails=networks(s,['rail']);
 const active=(components:Component[],stop:Kind,depot:Kind)=>components.filter(c=>c.cells.length>=4&&s.objects.filter(o=>o.kind===stop&&c.cells.some(r=>adjacent(o,r))).length>=2&&s.objects.some(o=>o.kind===depot&&c.cells.some(r=>adjacent(o,r))));
 const bus=active(roads,'busStop','busDepot'),tram=active(trams,'tramStop','tramDepot');
 const train=rails.filter(c=>c.cells.some(r=>r.x===0||r.y===0||r.x===s.size-1||r.y===s.size-1)&&s.objects.some(o=>o.kind==='trainStation'&&c.cells.some(r=>adjacent(o,r))));
 return{bus,tram,train,busCapacity:bus.reduce((n,c)=>n+busFleet(s,c)*50,0),tramCapacity:tram.length*100};
}
export function statistics(s:City){
 const population=s.objects.reduce((n,o)=>n+o.residents,0),capacity=s.objects.reduce((n,o)=>n+CATALOG[o.kind].population,0),generated=s.objects.reduce((n,o)=>n+energyOutput(s,o),0),demand=s.objects.reduce((n,o)=>n+CATALOG[o.kind].power,0),powered=generated>0&&(s.money>0||generated>=demand);
 const accessible=s.objects.filter(o=>roadAccess(s,o)),workforce=demography(s).workers,jobs=accessible.reduce((n,o)=>n+jobDemand(s,o),0);
 const skilledJobs=accessible.reduce((n,o)=>n+Math.ceil(jobDemand(s,o)*CATALOG[o.kind].qualified),0),skilled=Math.min(s.trained,skilledJobs,workforce),basicJobs=jobs-skilledJobs;
 const staffed:Record<string,number>={};let remaining=powered?workforce:0,qualifiedRemaining=powered?Math.min(s.trained,workforce):0;for(const o of [...accessible].sort((a,b)=>CATALOG[b.kind].qualified-CATALOG[a.kind].qualified)){const needed=Math.ceil(jobDemand(s,o)*CATALOG[o.kind].qualified),assigned=Math.min(needed,qualifiedRemaining,remaining);staffed[o.id]=assigned;qualifiedRemaining-=assigned;remaining-=assigned;}for(const o of accessible){const basic=jobDemand(s,o)-Math.ceil(jobDemand(s,o)*CATALOG[o.kind].qualified),assigned=Math.min(basic,remaining);staffed[o.id]=(staffed[o.id]||0)+assigned;remaining-=assigned;}const employed=Object.values(staffed).reduce((a,b)=>a+b,0),unfilled=Math.max(0,jobs-employed),upkeep=s.objects.reduce((n,o)=>n+CATALOG[o.kind].upkeep,0);
 const foodUse=Math.ceil(population/40),pollution=s.objects.filter(o=>o.kind==='coal').length*18+s.objects.filter(o=>o.kind==='industry').length*8;
 const leisure=s.objects.filter(o=>['park','tree','playground'].includes(o.kind)).length,unemployment=workforce?1-employed/workforce:0;
 const strike=workforce>=100&&unemployment>.7&&s.tick%8>=5;
 const homes=s.objects.filter(isHouse),police=s.objects.filter(o=>o.kind==='police'&&roadAccess(s,o)&&(staffed[o.id]||0)>0);const protectedPopulation=powered?Math.min(police.length*1000,homes.filter(h=>police.some(p=>footprint(h).some(c=>adjacent(p,c,12)))).reduce((n,o)=>n+o.residents,0)):0;const safety=population?Math.round(protectedPopulation/population*100):100;const healthcare=powered?homes.filter(h=>s.objects.some(p=>['clinic','hospital'].includes(p.kind)&&roadAccess(s,p)&&(staffed[p.id]||0)>0&&footprint(h).some(c=>adjacent(p,c,p.kind==='hospital'?18:9)))).reduce((n,o)=>n+o.residents,0):0;const health=population?Math.round(healthcare/population*100):100;const services=serviceMetrics(s,staffed,powered),educationBonus=services.children?10*(services.primaryEnrolled+services.secondaryEnrolled)/services.children:0,fireBonus=population>=500?Math.min(5,s.objects.filter(o=>o.kind==='fire'&&roadAccess(s,o)&&(staffed[o.id]||0)>0).length*500/population*5):0;const happiness=Math.max(15,Math.min(100,75+educationBonus+fireBonus+leisure*2-pollution-(powered?0:20)-(s.food>0?0:20)-unemployment*15+(population>=500?(safety/100*12-6):0)+(population>=100?health/100*6:0)+Math.min(8,(s.lastBusPassengers+s.lastTramPassengers)/10)));
 return{population,capacity,generated,demand,powered,workforce,jobs,employed,unfilled,upkeep,foodUse,strike,happiness,pollution,safety,health,staffed,trained:s.trained};
}
export function cycle(s:City){
 s.tick++;const before=statistics(s);const farms=s.objects.filter(o=>o.kind==='farm'&&roadAccess(s,o));
 if(before.powered&&s.tick%3===0)s.food=Math.min(99999,s.food+Math.floor(farms.reduce((n,o)=>n+120*(before.staffed[o.id]||0)/CATALOG.farm.jobs,0)));
 s.food=Math.max(0,s.food-before.foodUse);
 if(before.powered&&s.food>0){for(const o of s.objects.filter(isHouse)){const cap=CATALOG[o.kind].population;if(roadAccess(s,o))o.residents=Math.min(cap,o.residents+Math.max(10,Math.ceil(cap/4)));}}
 updateNeighborhoods(s);const now=statistics(s);updateSafety(s,now.employed,now.workforce,now.powered,now.staffed);const transit=transport(s),need=Math.ceil(now.population*.15);s.lastBusPassengers=now.powered?Math.min(transit.busCapacity,need):0;s.lastTramPassengers=now.powered?Math.min(transit.tramCapacity,Math.max(0,need-s.lastBusPassengers)):0;s.passengers+=s.lastBusPassengers+s.lastTramPassengers;const education=s.objects.filter(o=>['school','gymnasium','training'].includes(o.kind)&&roadAccess(s,o)&&(now.staffed[o.id]||0)>0);
 if(now.powered)s.trained=Math.min(now.workforce,s.trained+education.reduce((n,o)=>n+(o.kind==='school'?15:25),0));else s.trained=Math.min(now.workforce,s.trained);
 s.maxPopulation=Math.max(s.maxPopulation,now.population);
 const rewards:{population:number;points:number}[]=[];for(const value of thresholds)if(s.maxPopulation>=value&&!s.milestones.includes(value)){s.milestones.push(value);s.stars++;s.points+=150;s.money+=200;rewards.push({population:value,points:150});}
 return rewards;
}
export const missions=[
 {name:'Energie zuerst',task:'Baue Windkraft mit Abstand zu Häusern oder einen Solarpark!',seconds:90,reward:100,energy:400},
 {name:'Die ersten Nachbarn',task:'Verbinde drei Häuser mit Straßen und baue Windkraft oder Solar!',seconds:150,reward:180,energy:500},
 {name:'Unser Essen',task:'Baue einen Bauernhof und eine Schule!',seconds:180,reward:250,energy:650},
 {name:'Ein grünes Viertel',task:'Baue einen Park, einen Spielplatz und fünf Bäume!',seconds:180,reward:300,energy:800},
 {name:'Gemeinsam unterwegs',task:'Verbinde zwei Bushaltestellen und einen Busbahnhof!',seconds:240,reward:400,energy:1000},
 {name:'Arbeit für alle',task:'Baue eine Fabrik und eine Technologiefirma. Bilde 40 Menschen aus!',seconds:300,reward:500,energy:1200},
 {name:'Unsere kleine Stadt',task:'Erreiche 1.000 Einwohner und baue das Fußballstadion!',seconds:300,reward:650,energy:1600},
 {name:'Ein neuer Stadtteil',task:'Erreiche 2.000 Einwohner und vergrößere die Karte!',seconds:300,reward:800,energy:2000},
 {name:'Hoch hinaus',task:'Erreiche über 5.000 Einwohner und baue ein Hochhaus!',seconds:360,reward:1000,energy:2500},
];
export function missionReady(s:City){const count=(k:Kind)=>s.objects.filter(o=>o.kind===k&&!o.id.startsWith('nature-')).length;switch(s.mission){case 0:return statistics(s).generated>0;case 1:return networks(s).some(c=>c.houses.length>=3)&&statistics(s).powered&&statistics(s).generated>0;case 2:return count('farm')>0&&count('school')>0;case 3:return count('park')>0&&count('playground')>0&&count('tree')>=5;case 4:return transport(s).bus.length>0;case 5:return count('industry')>0&&count('tech')>0&&s.trained>=40;case 6:return statistics(s).population>=1000&&count('stadium')>0;case 7:return s.maxPopulation>=2000&&s.size===96;case 8:return s.maxPopulation>=5001&&count('tower')+count('skyscraper')>0;default:return false;}}
export function finishMission(s:City){if(!missionReady(s))return 0;const reward=missions[s.mission].reward*(s.nextDouble?2:1);s.money=Math.min(9999999,s.money+missions[s.mission].energy);s.nextDouble=false;s.points+=reward;s.stars++;s.mission++;s.taskElapsed=0;return reward;}
export function nextReward(s:City){const next=thresholds.find(n=>n>s.maxPopulation);if(!next)return`Noch ${5-s.built%5} neue Dinge: 60 Punkte und ein Stern!`;const items=(Object.entries(CATALOG) as [Kind,Definition][]).filter(([,d])=>d.unlock===next).map(([,d])=>d.name);if(next===2000)items.push('Neuer Stadtteil');return`Noch ${Math.max(0,next-statistics(s).population).toLocaleString('de-DE')} Einwohner: ${items.join(', ')} + 150 Punkte!`;}
export function expand(s:City){if(s.size===96)return 'Die Karte ist schon groß.';if(s.maxPopulation<2000)return 'Ab 2.000 Einwohnern frei.';s.size=96;return null;}
export function parseCity(input:unknown):City|null{
 try{const s=typeof input==='string'?JSON.parse(input):structuredClone(input);if(s?.objects)for(const o of s.objects){o.quality??=1;o.stage??=2;if(o.kind==='fence')o.kind='waterTower';if(s.layoutVersion!==5&&o.kind==='townhouse')o.legacySize={w:3,h:1};}if(s?.layoutVersion!==5&&Array.isArray(s?.objects))for(const o of s.objects.filter((o:Item)=>o.kind==='townhouse')){const cells=footprint({...o,legacySize:undefined});if(cells.every(c=>!s.objects.some((other:Item)=>other.id!==o.id&&!canOverlay(o.kind,other.kind)&&footprint(other).some(p=>p.x===c.x&&p.y===c.y))))delete o.legacySize;}if(s)s.layoutVersion=5;if(!s||s.version!==3||![48,64,96].includes(s.size)||!Array.isArray(s.objects)||s.objects.length>16000)return null;
 if(s.size===48)s.size=64;s.passengers??=0;s.lastBusPassengers??=0;s.lastTramPassengers??=0;if(s.camera)s.camera.angle??=0;s.economySeconds??=Math.min(10000000,s.tick*20);s.emergencyAidUsed??=false;if(typeof s.emergencyAidUsed!=='boolean')return null;const numbers=['economySeconds','money','points','stars','maxPopulation','trained','food','tick','mission','built','bonus','passengers','lastBusPassengers','lastTramPassengers','taskElapsed','lessonSeconds'];for(const k of numbers)if(!Number.isSafeInteger(s[k])||s[k]<0||s[k]>10000000)return null;
 s.passengers??=0;s.lastBusPassengers??=0;s.lastTramPassengers??=0;s.lessonEpoch??=0;if(!Number.isSafeInteger(s.lessonEpoch)||s.lessonEpoch<0)return null;if(s.mission>missions.length||typeof s.taskOfferUsed!=='boolean'||typeof s.nextDouble!=='boolean'||!s.camera||![s.camera.x,s.camera.y,s.camera.zoom].every(Number.isFinite)||s.camera.zoom<.2||s.camera.zoom>2.5||!Number.isFinite(s.camera.angle)||s.camera.angle<0||s.camera.angle>=360||!Array.isArray(s.milestones)||s.milestones.some((n:number)=>!thresholds.includes(n))||new Set(s.milestones).size!==s.milestones.length)return null;
 s.crimeRate??=0;s.prisoners??=0;s.fireId??=null;s.firesHandled??=0;if(!Number.isFinite(s.crimeRate)||s.crimeRate<0||s.crimeRate>100||![s.prisoners,s.firesHandled].every(n=>Number.isSafeInteger(n)&&n>=0)||!(s.fireId===null||typeof s.fireId==='string'))return null;const ids=new Set(),cells=new Map<string,Kind[]>();for(const o of s.objects){if(!o||!Object.prototype.hasOwnProperty.call(CATALOG,o.kind)||typeof o.id!=='string'||o.id.length>100||ids.has(o.id)||![0,1,2,3].includes(o.rotation)||!Number.isSafeInteger(o.residents)||o.residents<0||o.residents>CATALOG[o.kind as Kind].population||!Number.isSafeInteger(o.born)||o.born<0||!Number.isInteger(o.x)||!Number.isInteger(o.y))return null;if(o.facing!==undefined&&(!Number.isInteger(o.facing)||o.facing<0||o.facing>3))return null;if(o.autoFacing!==undefined&&typeof o.autoFacing!=='boolean')return null;if(o.legacySize&&(o.kind!=='townhouse'||o.legacySize.w!==3||o.legacySize.h!==1))return null;if(o.quality!==undefined&&![0,1,2].includes(o.quality))return null;if(o.stage!==undefined&&![0,1,2].includes(o.stage))return null;ids.add(o.id);for(const c of footprint(o)){if(c.x<0||c.y<0||c.x>=s.size||c.y>=s.size)return null;const key=`${c.x},${c.y}`,existing=cells.get(key)||[];if(existing.some(k=>!canOverlay(k,o.kind)))return null;existing.push(o.kind);cells.set(key,existing);}}
 return s;
 }catch{return null;}
}
export const iso=(x:number,y:number)=>({x:(x-y)*36,y:(x+y)*18});
export const cell=(x:number,y:number)=>({x:Math.floor((x/36+y/18)/2),y:Math.floor((y/18-x/36)/2)});

export function trafficRoute(cells:Item[],seed:number){if(!cells.length)return[];const map=new Map(cells.map(o=>[`${o.x},${o.y}`,o])),route=[cells[seed%cells.length]];
 const neighbors=(p:Item)=>{const all=[[1,0],[0,1],[-1,0],[0,-1]].map(([dx,dy])=>map.get(`${p.x+dx},${p.y+dy}`)).filter(Boolean) as Item[];if(p.kind!=='avenue')return all;const lane=(p as Item&{lane?:number}).lane||0,forward=all.filter(o=>p.rotation%2?o.x-p.x===(lane===0?-1:1):o.y-p.y===(lane===0?1:-1));return forward.length?[...forward,...all.filter(o=>o.kind!=='avenue')]:all;};
 let previous='';for(let n=0;n<Math.min(100,cells.length*5);n++){const p=route[route.length-1],adjacent=neighbors(p);if(!adjacent.length)break;const forward=adjacent.filter(o=>`${o.x},${o.y}`!==previous),options=forward.length?forward:adjacent;seed=(seed*1664525+1013904223)>>>0;previous=`${p.x},${p.y}`;route.push(options[seed%options.length]);}
 if(cells.some(o=>o.kind==='avenue')){const first=route[0],last=route[route.length-1],queue=[last],parents=new Map<string,Item|null>([[`${last.x},${last.y}`,null]]);for(let n=0;n<queue.length;n++){const p=queue[n];if(p.x===first.x&&p.y===first.y)break;for(const next of neighbors(p)){const key=`${next.x},${next.y}`;if(!parents.has(key)){parents.set(key,p);queue.push(next);}}}if(parents.has(`${first.x},${first.y}`)){const closing:Item[]=[];let p:Item|null=first;while(p){closing.unshift(p);p=parents.get(`${p.x},${p.y}`)||null;}return [...route,...closing.slice(1)];}}
 return [...route,...route.slice(0,-1).reverse()];}


export function facingFor(s:City,o:Item){const {w,h}=itemDimensions(o),scores=[0,0,0,0];for(const r of s.objects.filter(isRoad).flatMap(r=>footprint(r))){if(r.y===o.y+h&&r.x>=o.x&&r.x<o.x+w)scores[0]++;if(r.x===o.x+w&&r.y>=o.y&&r.y<o.y+h)scores[1]++;if(r.y===o.y-1&&r.x>=o.x&&r.x<o.x+w)scores[2]++;if(r.x===o.x-1&&r.y>=o.y&&r.y<o.y+h)scores[3]++;}const best=Math.max(...scores);return best?scores.indexOf(best):(o.facing??o.rotation);}
export function orientHomes(s:City){for(const o of s.objects.filter(o=>isHouse(o)||['school','gymnasium','prison','clinic','hospital','police','fire','training','busDepot','tramDepot','trainStation','shop','tech','industry','farm','coal'].includes(o.kind)))if(o.autoFacing!==false)o.facing=facingFor(s,o);}
export function project(x:number,y:number,degrees=0){const a=degrees*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return iso(x*c-y*s,x*s+y*c);}
export function unproject(x:number,y:number,degrees=0){const a=degrees*Math.PI/180,c=Math.cos(a),s=Math.sin(a),rx=(x/36+y/18)/2,ry=(y/18-x/36)/2;return{x:rx*c+ry*s,y:-rx*s+ry*c};}

export type GridPoint={x:number;y:number};
export function traceLine(from:GridPoint,to:GridPoint):GridPoint[]{
 const result=[{...from}];let {x,y}=from;
 if(![x,y,to.x,to.y].every(Number.isInteger)||Math.abs(x-to.x)+Math.abs(y-to.y)>128)return [];
 while(x!==to.x||y!==to.y){if(x!==to.x)x+=Math.sign(to.x-x);else y+=Math.sign(to.y-y);result.push({x,y});}return result;
}
export function planLine(s:City,k:Kind,path:GridPoint[],rotation=0){
 const cells:GridPoint[]=[],covered=new Set<string>();
 for(const c of path){if(covered.has(`${c.x},${c.y}`))continue;
 const area=footprint({kind:k,...c,rotation:rotation as 0|1|2|3});
 if(area.every(p=>s.objects.some(o=>o.kind===k&&footprint(o).some(q=>q.x===p.x&&q.y===p.y))))continue;
 if(area.some(p=>covered.has(`${p.x},${p.y}`)))continue;
 const error=placement(s,k,c.x,c.y,rotation);if(error)return{cells,cost:0,error};cells.push(c);area.forEach(p=>covered.add(`${p.x},${p.y}`));
 }
 const cost=cells.length*CATALOG[k].cost;
 return{cells,cost,error:cost>s.money?'Für die ganze Strecke fehlt Stadtenergie.':null};
}
export function constructLine(s:City,k:Kind,path:GridPoint[],rotation=0){
 const plan=planLine(s,k,path,rotation);if(plan.error)return{error:plan.error,count:0};
 const draft=structuredClone(s);for(const c of plan.cells){const result=construct(draft,k,c.x,c.y,rotation);if(result.error)return{error:result.error,count:0};}
 Object.assign(s,draft);return{count:plan.cells.length,error:null};
}
export function powerSupply(s:City){
 const sources=s.objects.filter(o=>CATALOG[o.kind].output>0),lines=s.objects.filter(o=>o.kind==='powerLine'),liveLines=new Set<string>(),connected=new Set(sources.map(o=>o.id));
 const key=(p:GridPoint)=>`${p.x},${p.y}`,map=new Map(lines.map(o=>[key(o),o])),queue=lines.filter(o=>sources.some(p=>adjacent(p,o)));
 for(let i=0;i<queue.length;i++){const o=queue[i];if(liveLines.has(o.id))continue;liveLines.add(o.id);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const next=map.get(`${o.x+dx},${o.y+dy}`);if(next&&!liveLines.has(next.id))queue.push(next);}}
 for(const o of s.objects)if(o.kind!=='powerLine'&&lines.some(l=>liveLines.has(l.id)&&adjacent(o,l)))connected.add(o.id);
 const litRoads=new Set<string>();for(const c of networks(s))if(c.houses.some(h=>connected.has(h.id)))for(const r of c.cells)litRoads.add(key(r));
 for(const o of s.objects)if(!ROAD.includes(o.kind)&&s.objects.some(r=>ROAD.includes(r.kind)&&footprint(r).some(c=>litRoads.has(key(c))&&adjacent(o,c))))connected.add(o.id);
 return{connected,liveLines,litRoads};
}
export type ServicePoint=GridPoint&{dwell?:number};
export function serviceRoute(s:City,c:Component,depotKind:Kind,stopKind:Kind,targetId?:string):ServicePoint[]{
 const depot=s.objects.find(o=>o.kind===depotKind&&c.cells.some(r=>adjacent(o,r)));if(!depot)return [];
 const nodes=new Map(c.cells.map(o=>[`${o.x},${o.y}`,o]));
 const nearest=(o:Item)=>c.cells.filter(r=>adjacent(o,r)).sort((a,b)=>Math.hypot(a.x-o.x,a.y-o.y)-Math.hypot(b.x-o.x,b.y-o.y))[0];
 const start=nearest(depot);if(!start)return [];
 const shortest=(a:GridPoint,b:GridPoint)=>{const queue=[a],parents=new Map<string,GridPoint|null>([[`${a.x},${a.y}`,null]]);for(let i=0;i<queue.length;i++){const p=queue[i];if(p.x===b.x&&p.y===b.y)break;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const key=`${p.x+dx},${p.y+dy}`,n=nodes.get(key);if(n&&!parents.has(key)){parents.set(key,p);queue.push(n);}}}const result:GridPoint[]=[];let p:GridPoint|null=b;while(p){result.unshift({x:p.x,y:p.y});p=parents.get(`${p.x},${p.y}`)||null;}return result;};
 const {w,h}=dimensions(depot.kind,depot.rotation),bay={x:depot.x+w*.35-.5,y:depot.y+h*.65-.5,dwell:2.8},gate={x:depot.x+w*.68-.5,y:depot.y+h*.35-.5};
 const route:ServicePoint[]=[bay,gate,{x:start.x,y:start.y}];let current:GridPoint=start;
 const stops=s.objects.filter(o=>(targetId?o.id===targetId:o.kind===stopKind)&&c.cells.some(r=>adjacent(o,r)));
 for(const stop of stops){const target=nearest(stop);if(!target)continue;const leg=shortest(current,target);route.push(...leg.slice(1));route[route.length-1].dwell=1.8;current=target;}
 route.push(...shortest(current,start).slice(1),gate,bay);return route;
}
export function routePosition(route:ServicePoint[],seconds:number,speed=.85){
 if(route.length<2)return null;const stages:{a:ServicePoint;b:ServicePoint;duration:number;moving:boolean}[]=[];
 for(let i=0;i<route.length-1;i++){const a=route[i],b=route[i+1];if(a.dwell)stages.push({a,b:a,duration:a.dwell,moving:false});stages.push({a,b,duration:Math.hypot(b.x-a.x,b.y-a.y)/speed,moving:true});}
 const total=stages.reduce((n,a)=>n+a.duration,0);if(!total)return null;let t=((seconds%total)+total)%total;
 for(let i=0;i<stages.length;i++){const a=stages[i];if(t<a.duration){const f=a.duration?t/a.duration:0;const next=stages.slice(i).find(v=>v.moving)||stages.find(v=>v.moving)!;return{x:a.a.x+(a.b.x-a.a.x)*f,y:a.a.y+(a.b.y-a.a.y)*f,dx:next.b.x-next.a.x,dy:next.b.y-next.a.y,stopped:!a.moving};}t-=a.duration;}return null;
}
export function wander(seed:number,time:number,span=1){
 const random=(n:number)=>{const v=Math.sin(n*127.1+seed*311.7)*43758.5453;return v-Math.floor(v);};
 const step=Math.floor(time),f=time-step,smooth=f*f*(3-2*f);return{x:(random(step)*(1-smooth)+random(step+1)*smooth)*span,y:(random(step+97)*(1-smooth)+random(step+98)*smooth)*span};
}
export const shortName=(name:string)=>Array.from(name).slice(0,3).join('');

export const isResidential=(k:Kind)=>CATALOG[k].population>0;
export function itemDimensions(o:Pick<Item,'kind'|'rotation'|'legacySize'>){if(o.legacySize)return o.rotation%2?{w:o.legacySize.h,h:o.legacySize.w}:o.legacySize;return dimensions(o.kind,o.rotation);}
export function demography(s:City){const population=s.objects.reduce((n,o)=>n+o.residents,0),children=Math.round(population*.3),primary=Math.round(children/3),secondary=children-primary,adults=population-children;return{population,children,primary,secondary,adults,workers:Math.round(adults*.6),sick:Math.ceil(population*.1)};}
export function rawLoads(s:City){const p=demography(s),loads:Record<string,number>={};for(const [kinds,need,capacity] of [[['school'],p.primary,300],[['gymnasium'],p.secondary,600],[['clinic','hospital'],p.sick,0]] as [Kind[],number,number][]){let left=need;for(const o of s.objects.filter(o=>kinds.includes(o.kind)&&roadAccess(s,o))){const cap=capacity||(o.kind==='clinic'?50:500);loads[o.id]=Math.min(cap,left);left-=loads[o.id];}}return loads;}
export function jobDemand(s:City,o:Item){if(!['school','gymnasium','clinic','hospital'].includes(o.kind))return CATALOG[o.kind].jobs;const load=rawLoads(s)[o.id]||0;if(o.kind==='school'||o.kind==='gymnasium')return 2*Math.ceil(load/30);if(o.kind==='clinic'||o.kind==='hospital')return 3*(Math.ceil(load/50)+Math.ceil(load/25));return CATALOG[o.kind].jobs;}
export function serviceMetrics(s:City,staffed:Record<string,number>={},powered=true){const d=demography(s),loads=rawLoads(s),enrolled:Record<string,number>={},patients:Record<string,number>={},doctors:Record<string,number>={},nurses:Record<string,number>={},teachers:Record<string,number>={},supportStaff:Record<string,number>={};let primary=0,secondary=0,treated=0;
 for(const o of s.objects){const staff=powered?(staffed[o.id]||0):0,load=loads[o.id]||0;if(o.kind==='school'||o.kind==='gymnasium'){teachers[o.id]=Math.min(Math.ceil(load/30),Math.floor(staff/2));supportStaff[o.id]=Math.min(Math.ceil(load/30),staff-teachers[o.id]);enrolled[o.id]=Math.min(load,Math.min(teachers[o.id],supportStaff[o.id])*30);if(o.kind==='school')primary+=enrolled[o.id];else secondary+=enrolled[o.id];}if(o.kind==='clinic'||o.kind==='hospital'){const doctorsNeeded=Math.ceil(load/50),nursesNeeded=Math.ceil(load/25),clinical=Math.min(doctorsNeeded+nursesNeeded,Math.floor(staff/3));doctors[o.id]=Math.min(doctorsNeeded,clinical);nurses[o.id]=Math.min(nursesNeeded,clinical-doctors[o.id]);supportStaff[o.id]=Math.max(0,staff-clinical);const ratio=load?Math.min(1,doctors[o.id]/doctorsNeeded,nurses[o.id]/nursesNeeded,supportStaff[o.id]/(2*(doctorsNeeded+nursesNeeded))):0;patients[o.id]=Math.floor(load*ratio);treated+=patients[o.id];}}
 return{...d,enrolled,patients,doctors,nurses,teachers,supportStaff,primaryEnrolled:primary,secondaryEnrolled:secondary,unservedPrimary:Math.max(0,d.primary-primary),unservedSecondary:Math.max(0,d.secondary-secondary),untreated:Math.max(0,d.sick-treated),treated,schoolSeats:s.objects.filter(o=>o.kind==='school'&&roadAccess(s,o)).length*300,gymnasiumSeats:s.objects.filter(o=>o.kind==='gymnasium'&&roadAccess(s,o)).length*600};
}

export function energyOutput(s:City,o:Item){if(o.kind!=='wind')return CATALOG[o.kind].output;const homes=s.objects.filter(h=>isHouse(h)&&Math.hypot(h.x-o.x,h.y-o.y)<7).length;return Math.max(9,45-homes*9);}
export function neighborhood(s:City,o:Item){const near=(kinds:Kind[],radius:number)=>s.objects.some(p=>kinds.includes(p.kind)&&Math.hypot(p.x-o.x,p.y-o.y)<=radius),dirty=near(['coal','industry'],8),amenities=[near(['school','gymnasium'],10),near(['police'],12),near(['supermarket','mall'],10),near(['tech'],12),near(['park','playground'],8),s.objects.some(p=>energyOutput(s,p)>0)].filter(Boolean).length;return{dirty,amenities,quality:(dirty?0:amenities>=6?2:amenities>=2?1:0) as 0|1|2};}
export function updateNeighborhoods(s:City){for(const o of s.objects.filter(isHouse)){const n=neighborhood(s,o);if(s.tick-o.born>=2)o.stage=2;else if(s.tick-o.born>=1)o.stage=1;if(n.dirty)o.quality=0;else if(s.tick-o.born>=2)o.quality=n.quality;}}
export function updateSafety(s:City,employed:number,workers:number,powered=true,staffed?:Record<string,number>){const p=demography(s).population,police=s.objects.filter(o=>o.kind==='police'&&powered&&roadAccess(s,o)&&(!staffed||(staffed[o.id]||0)>0)).length,fire=s.objects.filter(o=>o.kind==='fire'&&powered&&roadAccess(s,o)&&(!staffed||(staffed[o.id]||0)>0)).length;s.prisoners=Math.min(p,s.prisoners||0);s.crimeRate=Math.max(0,Math.min(100,(s.crimeRate||0)+(workers>employed?1:-1)));if(police&&p>=500){const arrested=Math.min(Math.ceil(p*(s.crimeRate||0)/1000),police*8);s.prisoners=Math.min(p,(s.prisoners||0)+arrested);s.crimeRate=Math.max(0,s.crimeRate-police*.3);}if(s.objects.some(o=>o.kind==='prison'&&roadAccess(s,o)))s.prisoners=Math.max(0,(s.prisoners||0)-2);if(p<500){s.fireId=null;return;}if(s.fireId&&fire>0){s.fireId=null;s.firesHandled=(s.firesHandled||0)+1;}else if(!s.fireId&&s.tick%9===0){const home=s.objects.filter(isHouse);s.fireId=home[s.tick%home.length]?.id||null;}}
export type CityNeed={key:string;title:string;task:string;kind:Kind;amount:number};
export function cityNeeds(s:City):CityNeed[]{const a=statistics(s),m=serviceMetrics(s,a.staffed,a.powered),result:CityNeed[]=[];const need=(key:string,title:string,task:string,kind:Kind,amount:number)=>result.push({key,title,task,kind,amount});
 if(!a.generated)need('power','Energie zuerst','Baue Windkraft mit sieben Feldern Abstand zu Häusern oder einen Solarpark.','wind',1);
 if(s.objects.some(o=>o.kind==='wind'&&energyOutput(s,o)<45))need('wind','Freier Wind','Häuser bremsen die Windkraft. Versetze die Anlage mindestens sieben Felder vom Wohngebiet.','wind',1);
 if(m.unservedPrimary)need('primary','Grundschulplätze fehlen',`${m.unservedPrimary} Kinder warten auf einen Grundschulplatz. Jede Grundschule bietet 300 Plätze; je 30 Kinder braucht sie eine Lehrkraft.`,'school',m.unservedPrimary);
 if(m.unservedSecondary)need('secondary','Gymnasialplätze fehlen',`${m.unservedSecondary} Kinder brauchen einen Platz im Gymnasium. Ein Gymnasium hat 600 Plätze.`,'gymnasium',m.unservedSecondary);
 if(a.population>0&&s.food<a.foodUse*4)need('food','Mehr Lebensmittel',`${a.foodUse} Lebensmittel werden je Runde gebraucht. Baue einen weiteren Bauernhof und besetze die Stellen.`, 'farm',a.foodUse);
 if(m.untreated)need('health','Gesundheit für alle',`${m.untreated} Erkrankte warten. Gesundheitszentrum: 50; Krankenhaus: 500 Behandlungen pro Spieltag.`,'clinic',m.untreated);
 if(a.workforce>a.jobs)need('jobs','Arbeitsplätze schaffen',`${a.workforce-a.jobs} Arbeitsplätze fehlen. 60 % der Erwachsenen suchen Arbeit. Baue Handel, Betriebe oder Dienste.`,'cafe',a.workforce-a.jobs);
 const police=s.objects.filter(o=>o.kind==='police'&&roadAccess(s,o)).length,fire=s.objects.filter(o=>o.kind==='fire'&&roadAccess(s,o)).length;
 if(a.population>=500&&police*1000<a.population)need('police','Mehr Sicherheit',`Eine Polizeiwache je 1.000 Einwohner. Es fehlen ${Math.ceil(a.population/1000)-police}.`,'police',Math.ceil(a.population/1000)-police);
 if(a.population>=500&&fire*500<a.population)need('fire','Brandschutz erweitern',`Eine Feuerwehr je 500 Einwohner. Es fehlen ${Math.ceil(a.population/500)-fire}.`,'fire',Math.ceil(a.population/500)-fire);
 if((s.prisoners||0)>a.population*.05&&!s.objects.some(o=>o.kind==='prison'))need('prison','Zusätzliche Betreuung',`${s.prisoners} Festnahmen: mehr als 5 % der Einwohner. Baue ein Gefängnis und schaffe Arbeitsplätze.`,'prison',1);
 const t=transport(s);const places=s.objects.filter(o=>CATALOG[o.kind].jobs>0),nearWork=places.filter(o=>s.objects.some(p=>p.kind==='busStop'&&Math.hypot(p.x-o.x,p.y-o.y)<6));if(t.busCapacity&&places.length&&nearWork.length<places.length)need('work-stops','Haltestellen bei der Arbeit',`${places.length-nearWork.length} Betriebe oder Dienste liegen noch weit von einer Bushaltestelle.`, 'busStop',places.length-nearWork.length);if(a.population>=200&&t.busCapacity<Math.ceil(a.population*.15))need('transport','Busse entlasten die Straßen',`Haltestellen nahe Schule und Arbeit verbinden. Pro Haltestelle fahren höchstens drei Busse mit je 50 Plätzen.`,'busStop',1);
 if(s.fireId)need('incident','Die Feuerwehr wird gebraucht','In einem Gebäude brennt es. Eine angeschlossene Feuerwehr hilft; das Haus wird nicht zerstört.','fire',1);return result;
}
export function extendStroke(path:GridPoint[],to:GridPoint){if(!path.length)return[{...to}];const points=traceLine(path[path.length-1],to).slice(1),next=[...path];for(const p of points){const found=next.findIndex(c=>c.x===p.x&&c.y===p.y);if(found>=0)next.splice(found+1);else next.push(p);}return next;}
export function busFleet(s:City,c:Component){const stops=s.objects.filter(o=>o.kind==='busStop'&&c.cells.some(r=>adjacent(o,r))).length,people=c.houses.reduce((n,h)=>n+h.residents,0);return people?Math.min(stops*3,Math.max(1,Math.ceil(people*.15/50))):0;}
export function trafficState(s:City){const p=demography(s).population,t=transport(s),demand=Math.ceil(p*.15),unserved=Math.max(0,demand-t.busCapacity-t.tramCapacity),roadCells=s.objects.filter(isRoad).reduce((n,o)=>n+footprint(o).length,0),avenues=s.objects.filter(o=>o.kind==='avenue').length,capacity=Math.max(1,roadCells*3+avenues*18),cars=p?Math.min(80,Math.max(1,Math.ceil(unserved/12))):0;return{cars,unserved,capacity,congestion:Math.min(100,Math.round(cars*8/capacity*100))};}
export function signalGreen(x:number,y:number,time:number,dx:number,dy:number){const horizontal=Math.abs(dx)>Math.abs(dy),phase=(Math.floor(time)+x*3+y*5)%14;return horizontal?phase<7:phase>=7;}

export function junctions(c:Component){const map=new Map(c.cells.map(p=>[`${p.x},${p.y}`,p]));return c.cells.filter(r=>[[1,0],[-1,0],[0,1],[0,-1]].filter(([x,y])=>{const n=map.get(`${r.x+x},${r.y+y}`);return n&&!(r.kind==='avenue'&&n.kind==='avenue'&&n.id===r.id);}).length>=3);}

export function needLocations(s:City,need:CityNeed){const point=(o:Item)=>{const d=itemDimensions(o);return{x:o.x+d.w/2-.5,y:o.y+d.h/2-.5};};if(need.key==='incident'){const o=s.objects.find(o=>o.id===s.fireId);return o?[point(o)]:[];}if(need.key==='wind')return s.objects.filter(o=>o.kind==='wind'&&energyOutput(s,o)<45).map(point);if(need.key==='prison')return s.objects.filter(o=>o.kind==='police').map(point);if(need.key==='work-stops')return s.objects.filter(o=>CATALOG[o.kind].jobs>0&&!s.objects.some(p=>p.kind==='busStop'&&Math.hypot(p.x-o.x,p.y-o.y)<6)).map(point);const providers=s.objects.filter(o=>o.kind===need.kind);const homes=s.objects.filter(o=>isHouse(o)&&o.residents>0);homes.sort((a,b)=>{const distance=(o:Item)=>providers.length?Math.min(...providers.map(p=>Math.hypot(p.x-o.x,p.y-o.y))):0;return distance(b)-distance(a);});if(homes.length)return homes.map(point).slice(0,8);return[{x:need.kind==='wind'?35:24,y:need.kind==='wind'?15:24}];}
