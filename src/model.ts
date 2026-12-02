export const SIZE=24;
export const COLORS=['#e9b65c','#ec8877','#75b8be','#a597cf','#91b66e','#df77b0','#62a8e8','#c9cdd5'];
const entry=(name:string,category:string,icon:string,unlock=0)=>({name,category,icon,unlock,width:1,height:1,cost:0});
export const catalog={
 house:entry('Kleines Haus','Häuser','⌂'),cottage:entry('Giebelhaus','Häuser','🏡',1),townhouse:entry('Stadthaus','Häuser','🏘',2),farmhouse:entry('Bauernhaus','Häuser','🏠',3),barn:entry('Scheune','Häuser','▥',3),stable:entry('Stall','Häuser','♞',3),villa:entry('Großes Haus','Häuser','🏰',4),
 tree:entry('Baum','Garten','🌳'),flowers:entry('Blumen','Garten','🌷'),bush:entry('Busch','Garten','🌿',1),grass:entry('Wiese','Garten','☘',1),vegetables:entry('Gemüsebeet','Garten','🥕',1),bench:entry('Bank','Garten','🪑',2),pond:entry('Teich','Garten','💧',4),
 road:entry('Weg','Straßen','▦'),asphalt:entry('Asphalt','Straßen','🛣',2),sidewalk:entry('Gehweg','Straßen','▤',2),crossing:entry('Kreuzung','Straßen','✚',2),parking:entry('Parkplatz','Straßen','🅿',4),
 fence:entry('Holzzaun','Zäune','▥',2),gate:entry('Tor','Zäune','⊓',3),decorativeFence:entry('Blumenzaun','Zäune','❀',4),
 chicken:entry('Huhn','Tiere','🐔',3),horse:entry('Pferd','Tiere','🐴',3),dog:entry('Hund','Tiere','🐕',4),cat:entry('Katze','Tiere','🐈',4),mouse:entry('Maus','Tiere','🐁',4),
 car:entry('Auto','Fahrzeuge','🚗',4),bicycle:entry('Fahrrad','Fahrzeuge','🚲',4),tractor:entry('Traktor','Fahrzeuge','🚜',4),
};
export type Kind=keyof typeof catalog;
export type Item={id:string;kind:Kind;x:number;y:number;color:string};
export type State={version:2;objects:Item[];points:number;completed:number;stars:number;rewardHistory:number[];creativeBuilt:number;creativeCompleted:number;demolitionLoss:number};
export const HOUSE_KINDS:Kind[]=['house','cottage','townhouse','farmhouse','villa'];
export const ROAD_KINDS:Kind[]=['road','asphalt','sidewalk','crossing'];
export const PLANT_KINDS:Kind[]=['tree','flowers','bush','grass','vegetables'];
export const ANIMAL_KINDS:Kind[]=['chicken','horse','dog','cat','mouse'];
export const missions=[
 {name:'Mein erstes Haus',task:'Baue ein Haus!',reward:100,unlock:'Giebelhaus, Büsche, Wiese und Gemüsebeet'},
 {name:'Mein Garten',task:'Pflanze drei Pflanzen in deinem Dorf!',reward:150,unlock:'Stadthaus, Straßen, Bank und Holzzaun'},
 {name:'Meine Straße',task:'Verbinde zwei Häuser mit einer Straße!',reward:200,unlock:'Bauernhaus, Scheune, Stall, Huhn, Pferd und Tor'},
 {name:'Mein Bauernhof',task:'Baue einen Stall. Setze zwei Tiere in seine Nähe!',reward:250,unlock:'Großes Haus, Teich, Blumenzaun, alle Tiere und Fahrzeuge'},
 {name:'Mein Dorf',task:'Baue drei Häuser, fünf Pflanzen, zwei Zäune und eine Bank!',reward:300,unlock:'Alles ist frei! Gestalte dein Dorf weiter.'},
];
export function initialState():State{const objects:Item[]=[];for(const [x,y] of [[5,5],[6,4],[17,5],[18,7],[5,15],[6,17],[17,17],[16,18]])objects.push({id:`tree-${x}-${y}`,kind:'tree',x,y,color:COLORS[4]});for(let x=8;x<14;x++)objects.push({id:`road-${x}`,kind:'road',x,y:12,color:COLORS[0]});return{version:2,objects,points:0,completed:0,stars:0,rewardHistory:[],creativeBuilt:0,creativeCompleted:0,demolitionLoss:0};}
export function validCell(s:Pick<State,'objects'>,x:number,y:number,except?:string){return Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<SIZE&&y<SIZE&&!s.objects.some(o=>o.id!==except&&o.x===x&&o.y===y);}
export function unlocked(s:State,k:Kind){return s.completed>=catalog[k].unlock;}
export function addItem(s:State,o:Item):boolean{if(!Object.prototype.hasOwnProperty.call(catalog,o.kind)||!unlocked(s,o.kind)||!validCell(s,o.x,o.y)||s.objects.some(i=>i.id===o.id))return false;s.objects.push(o);if(s.completed===5){s.creativeBuilt++;if(s.creativeBuilt%4===0){s.creativeCompleted++;s.points+=75;s.stars++;}}return true;}
export function connectedHouses(s:State):boolean{const roads=s.objects.filter(o=>ROAD_KINDS.includes(o.kind)),houses=s.objects.filter(o=>HOUSE_KINDS.includes(o.kind));const roadMap=new Set(roads.map(o=>`${o.x},${o.y}`)),visited=new Set<string>();for(const r of roads){const first=`${r.x},${r.y}`;if(visited.has(first))continue;const queue=[r],touching=new Set<string>();visited.add(first);for(let i=0;i<queue.length;i++){const p=queue[i];for(const h of houses)if(Math.abs(h.x-p.x)+Math.abs(h.y-p.y)===1)touching.add(h.id);for(const [x,y] of [[p.x+1,p.y],[p.x-1,p.y],[p.x,p.y+1],[p.x,p.y-1]]){const key=`${x},${y}`;if(roadMap.has(key)&&!visited.has(key)){visited.add(key);queue.push({x,y} as Item);}}}if(touching.size>=2)return true;}return false;}
export function counts(s:State){return{houses:s.objects.filter(o=>HOUSE_KINDS.includes(o.kind)).length,plants:s.objects.filter(o=>PLANT_KINDS.includes(o.kind)&&!o.id.startsWith('tree-')).length,fences:s.objects.filter(o=>['fence','gate','decorativeFence'].includes(o.kind)).length,benches:s.objects.filter(o=>o.kind==='bench').length};}
export function farmAnimals(s:State){return Math.max(0,...s.objects.filter(o=>o.kind==='stable').map(b=>s.objects.filter(o=>ANIMAL_KINDS.includes(o.kind)&&Math.abs(o.x-b.x)+Math.abs(o.y-b.y)<=4).length));}
export function missionReady(s:State){const c=counts(s);switch(s.completed){case 0:return c.houses>=1;case 1:return c.plants>=3;case 2:return connectedHouses(s);case 3:return s.objects.some(o=>o.kind==='stable')&&farmAnimals(s)>=2;case 4:return c.houses>=3&&c.plants>=5&&c.fences>=2&&c.benches>=1;default:return false;}}
export function missionProgress(s:State){const c=counts(s);switch(s.completed){case 0:return `${Math.min(c.houses,1)} / 1 Haus`;case 1:return `${Math.min(c.plants,3)} / 3 Pflanzen · Startbäume zählen nicht`;case 2:return `${Math.min(c.houses,2)} / 2 Häuser · ${connectedHouses(s)?'verbunden':'Wege müssen beide Häuser seitlich berühren'}`;case 3:return `Stall: ${s.objects.some(o=>o.kind==='stable')?'✓':'0 / 1'} · ${Math.min(farmAnimals(s),2)} / 2 Tiere (höchstens 4 Felder entfernt)`;case 4:return `${Math.min(c.houses,3)}/3 Häuser · ${Math.min(c.plants,5)}/5 Pflanzen · ${Math.min(c.fences,2)}/2 Zäune · ${Math.min(c.benches,1)}/1 Bank`;default:return 'Alle fünf Aufgaben geschafft. Dein Dorf darf weiterwachsen!';}}
export function awardMission(s:State,multiplier=1):boolean{if(!missionReady(s))return false;const reward=missions[s.completed].reward*(multiplier===2?2:1);s.points+=reward;s.rewardHistory.push(reward);s.completed++;s.stars=s.completed;return true;}
export function parseSave(raw:string|null):State|null{try{let s=JSON.parse(raw||'null');if(!s||!Array.isArray(s.objects)||s.objects.length>SIZE*SIZE)return null;if(s.version===1){if(typeof s.missionAwarded!=='boolean'||s.points!==(s.missionAwarded?100:0))return null;s={version:2,objects:s.objects,points:s.points,completed:s.missionAwarded?1:0,stars:s.missionAwarded?1:0,rewardHistory:s.missionAwarded?[100]:[]};}s.creativeBuilt??=0;s.creativeCompleted??=0;s.demolitionLoss??=0;if(!Number.isSafeInteger(s.demolitionLoss)||s.demolitionLoss<0)return null;if(!Number.isSafeInteger(s.creativeBuilt)||s.creativeBuilt<0||!Number.isSafeInteger(s.creativeCompleted)||s.creativeCompleted!==Math.floor(s.creativeBuilt/4)||(s.creativeBuilt>0&&s.completed!==5))return null;if(s.version!==2||!Number.isInteger(s.completed)||s.completed<0||s.completed>5||s.stars!==s.completed+s.creativeCompleted||!Array.isArray(s.rewardHistory)||s.rewardHistory.length!==s.completed||s.rewardHistory.some((r:number,i:number)=>r!==missions[i].reward&&r!==missions[i].reward*2)||s.points<0||s.points!==s.rewardHistory.reduce((a:number,b:number)=>a+b,0)+s.creativeCompleted*75-s.demolitionLoss)return null;const seen=new Set<string>(),ids=new Set<string>();for(const o of s.objects){if(!o||!Object.prototype.hasOwnProperty.call(catalog,o.kind)||typeof o.id!=='string'||ids.has(o.id)||!COLORS.includes(o.color)||!validCell({objects:[]},o.x,o.y))return null;const key=`${o.x},${o.y}`;if(seen.has(key))return null;seen.add(key);ids.add(o.id);}return s;}catch{return null;}}
export const clone=(s:State):State=>JSON.parse(JSON.stringify(s));
export function iso(x:number,y:number){return{x:(x-y)*36,y:(x+y)*18};}
export function cell(x:number,y:number){return{x:Math.floor((x/36+y/18)/2),y:Math.floor((y/18-x/36)/2)};}
// A closed walk through the first road component; every step uses a shared edge.
export function roadWalk(s:State):{x:number;y:number}[]{
 const roads=s.objects.filter(o=>ROAD_KINDS.includes(o.kind));if(!roads.length)return[];
 const map=new Map(roads.map(o=>[`${o.x},${o.y}`,{x:o.x,y:o.y}])),seen=new Set<string>(),route:{x:number;y:number}[]=[];
 function visit(p:{x:number;y:number}){seen.add(`${p.x},${p.y}`);for(const [x,y] of [[p.x+1,p.y],[p.x,p.y+1],[p.x-1,p.y],[p.x,p.y-1]]){const key=`${x},${y}`,next=map.get(key);if(next&&!seen.has(key)){route.push(next);visit(next);route.push(p);}}}
 const start={x:roads[0].x,y:roads[0].y};route.push(start);visit(start);return route;
}

export function availableColors(s:State){return COLORS.slice(0,5+Math.min(s.creativeCompleted,3));}
export function creativePromise(s:State){const extra=[' + Rosa',' + Himmelblau',' + Silber'][s.creativeCompleted]||'';return `Noch ${4-s.creativeBuilt%4} neue Dinge bauen: +75 Punkte + 1 Stern${extra}!`;}

export function removeItem(s:State,id:string):{removed:Item;loss:number}|null{const o=s.objects.find(o=>o.id===id);if(!o)return null;const loss=HOUSE_KINDS.includes(o.kind)?Math.min(100,s.points):0;s.points-=loss;s.demolitionLoss+=loss;s.objects=s.objects.filter(o=>o.id!==id);return{removed:o,loss};}
export function undoWithProgress(current:State,previous:State):State{const restored=clone(previous);restored.completed=current.completed;restored.stars=current.stars;restored.rewardHistory=[...current.rewardHistory];restored.creativeBuilt=current.creativeBuilt;restored.creativeCompleted=current.creativeCompleted;restored.points=restored.rewardHistory.reduce((a,b)=>a+b,0)+restored.creativeCompleted*75-restored.demolitionLoss;return restored;}

export const TASK_SECONDS=[90,120,180,180,240,180];
export type TaskClock={phase:number;elapsed:number;limit:number};
export function taskClock(phase:number):TaskClock{return{phase,elapsed:0,limit:TASK_SECONDS[Math.min(5,Math.max(0,phase))]};}
export function tickTask(clock:TaskClock,paused=false):boolean{if(paused)return false;clock.elapsed=Math.min(clock.limit,clock.elapsed+1);return clock.elapsed>=clock.limit;}
