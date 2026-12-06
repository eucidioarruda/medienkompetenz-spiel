// @ts-nocheck
// Architecture catalog copied from Meine Mathe-Stadt. CC BY 4.0, adapted for this independent renderer.
export const KIT_VERSION='1.0.0';
const groups=[
 ['HOU','Häuser',['Klassisches Haus','Fachwerkhaus','Modernes Haus','Reihenhaus','Gartenhaus'],6,8,2,'Personen'],
 ['APT','Wohngebäude',['Kleines Mehrfamilienhaus','Altbau','Modernes Wohnhaus','Balkonhaus','Wohnanlage'],8,8,4,'Wohnungen'],
 ['SCH','Schulen',['Klassische Schule','Moderne Schule','Modulare Schule','Montessori-Schule','Schulcampus'],9,9,1,'Schulplätze'],
 ['KITA','Kitas',['Land-Kita','Stadt-Kita','Moderne Kita','Modulare Kita','Natur-Kita'],8,8,1,'Kitaplätze'],
 ['MED','Gesundheit',['Arztpraxis','Klinik','Medizinzentrum','Krankenhaus','Klinikverbund'],8,9,2,'Plätze'],
 ['BRG','Brücken',['Holzbrücke','Steinbrücke','Stahlbrücke','Betonbrücke','Eisenbahnbrücke'],18,4,0,'m'],
 ['MKT','Handel',['Tante-Emma-Laden','Supermarkt','Markthalle','Moderner Markt','Einkaufszentrum'],9,8,1,'Produkte'],
 ['BAK','Bäckereien',['Klassische Bäckerei','Handwerksbäckerei','Moderne Bäckerei','Bäckerei & Café','Stadtteilbäckerei'],6,6,2,'Brötchen'],
 ['WAT','Wasser',['Wasserturm','Wasserbehälter','Pumpwerk','Kläranlage','Wasserwerk'],7,7,1,'l'],
 ['REC','Recycling',['Sammelstelle','Pfandstation','Recyclinghof','Kompostanlage','Sortierzentrum'],8,7,1,'kg'],
 ['TRN','Verkehr',['Bushaltestelle','Busterminal','Bahnhof','Fahrradstation','Betriebshof'],10,7,1,'Plätze'],
 ['PRK','Freizeit',['Blumengarten','Spielplatz','Stadtplatz','Sportpark','Uferpark'],8,6,0,'m²'],
 ['FAR','Landwirtschaft',['Bauernhof','Stall','Gewächshaus','Obstgarten','Feld'],9,9,1,'Produkte'],
 ['ENG','Energie',['Solaranlage','Windpark','Wasserkraft','Umspannwerk','Energiezentrum'],8,8,1,'Energieeinheiten / Runde'],
 ['CIV','Stadtdienste',['Rathaus','Feuerwehr','Bibliothek','Post','Bürgerzentrum'],8,8,2,'Plätze'],
 ['ST','Wege',['Wohnstraße','Allee','Kopfsteinpflaster','Radweg','Fußweg'],8,3,0,'m'],
 ['VEH','Fahrzeuge',['Stadtauto','Stadtbus','Müllfahrzeug','Krankenwagen','Fahrrad'],3,1.5,0,'Plätze'],
 ['VEG','Pflanzen',['Laubbaum','Tanne','Blütenbaum','Hecke','Blumenbeet'],2,2,0,'Pflanzen'],
 ['FUR','Stadtmöbel',['Bank','Laterne','Mülleimer','Springbrunnen','Fahrradständer'],2,2,0,'Stück'],
 ['RIV','Flussufer',['Naturufer','Steinufer','Kleiner Kai','Ufergarten','Grüner Damm'],6,3,0,'m']
];
export const FAMILIES=groups.map(([id,name])=>({id,name,complement:groups.findIndex(g=>g[0]===id)>=15}));
export const CATALOG=Object.fromEntries(groups.flatMap(([familyId,familyName,names,width,length,floors,unit],gi)=>names.map((name,i)=>{
 const modelId=familyId+'-'+String(i+1).padStart(2,'0');
 return [modelId,{modelId,familyId,familyName,name,variant:i+1,spriteKitVersion:KIT_VERSION,style:'Mitteleuropäische isometrische Illustration',description:name+' mit eigenem Baukörper, Dach, Zugängen und Landschaft',function:familyName,width,length,floors,unit,footprint:{width,length},anchor:'ground-origin',orientation:0,scale:'1 m = 12 px; Isometrie 2:1',layers:['Schatten','Fundament','Fassade','Geschosse','Öffnungen','Dach','Ausstattung','Grün'],modules:['Geschoss','Raum','Fenster','Tür','Dachziegel'],allowed:{width:[2,24],length:[2,24],floors:[1,8],rooms:[1,24]},states:['preview','building','ready','error'],animations:['water','people','traffic'],depth:'x + y + footprint',collision:'metric-footprint',source:'Original programmatic illustrated kit',license:'CC BY 4.0',thumbnail:'/assets/'+modelId+'.webp',file:'/assets/'+modelId+'.png',kit:'/src/art.js',complement:gi>=15}];
})));
export const MODELS=Object.values(CATALOG);
export function spec(modelId,params={}){
 const def=CATALOG[modelId];if(!def)throw Error('Unbekannter Bauplan');
 const p={width:def.width,length:def.length,floorCount:def.floors||1,floorHeight:3,roomCount:4,seatsPerRoom:6,segments:6,segmentLength:3,fill:90,tankCapacity:120,rows:4,columns:7,units:def.complement?1:6,...params};
 for(const k of ['width','length','floorCount','floorHeight','roomCount','seatsPerRoom','segments','segmentLength','tankCapacity','rows','columns','units'])if(!Number.isFinite(p[k])||p[k]<=0||p[k]>1000000)throw Error('Ungültiger Bauparameter');
 if(!['floorCount','roomCount','seatsPerRoom','rows','columns','units'].every(k=>Number.isInteger(p[k])))throw Error('Anzahlen müssen ganzzahlig sein');
 if(p.cells&&(!Array.isArray(p.cells)||p.cells.length>576||p.cells.some(c=>!Number.isInteger(c.x)||!Number.isInteger(c.y)||c.x<0||c.y<0||c.x>24||c.y>24)))throw Error('Ungültiger Zellplan');
 if(p.width>64||p.length>64||p.floorCount>8||p.floorHeight>5||p.roomCount>24||p.rows>20||p.columns>20||p.units>1000000)throw Error('Bauparameter ist zu groß');
 if(params.shape&&['Quadrat','Kreis','Sechseck','Achteck'].includes(params.shape)){p.width=6;p.length=6;}
 if(def.familyId==='ENG'&&def.variant===1)p.length=Math.max(p.length,Math.ceil(Math.min(24,p.units)/3)*2.1+1);
 if(def.familyId==='TRN'&&def.variant===2){p.busCount=params.busCount||3;p.units=p.busCount*(params.seatsPerBus||15);p.length=Math.max(p.length,p.busCount*2.1+2);}
 if(def.familyId==='APT'&&p.units>24)throw Error('Zu viele Wohnungen pro Geschoss');
 if(def.familyId==='BRG'){p.width=18;p.length=4;p.segments=Math.max(0,Math.min(12,Math.floor(params.segments??6)));}
 if(['SCH','KITA','MED'].includes(def.familyId)){const cols=Math.ceil(Math.sqrt(p.roomCount));p.width=Math.max(p.width,cols*3+2);p.length=Math.max(p.length,Math.ceil(p.roomCount/cols)*3+3);}
 if(def.familyId==='FAR'&&def.variant>=3){p.width=Math.max(4,p.columns+2);p.length=Math.max(4,p.rows+2);}
 p.area=p.width*p.length;p.perimeter=2*(p.width+p.length);p.height=p.floorCount*p.floorHeight;
 p.capacity=['SCH','KITA','MED'].includes(def.familyId)?p.roomCount*p.seatsPerRoom:def.familyId==='APT'?p.floorCount*p.units:def.familyId==='HOU'?p.floorCount*2:def.familyId==='WAT'?p.tankCapacity:def.familyId==='BRG'?p.segments*p.segmentLength:def.familyId==='PRK'?p.area:def.familyId==='FAR'?p.rows*p.columns:p.quantity??p.units;
 return {assetFamilyId:def.familyId,assetModelId:modelId,spriteKitVersion:KIT_VERSION,renderParams:p,capacity:p.capacity,unit:def.unit,rooms:makeRooms(def,p),doors:[{x:Math.floor(p.width/2),y:p.length-1}],windows:Array.from({length:p.floorCount},(_,floor)=>({floor,count:Math.max(2,Math.floor(p.width/2))})),materials:{roof:params.roof||'Tonziegel',wall:params.wall||'Putz und Naturstein'}};
}
export function makeRooms(def,p){
 if(['SCH','KITA','MED','APT'].includes(def.familyId)){const n=def.familyId==='APT'?p.units*p.floorCount:p.roomCount,cols=Math.ceil(Math.sqrt(def.familyId==='APT'?p.units:n));return Array.from({length:n},(_,i)=>({id:i,kind:def.familyId==='APT'?'Wohnung':def.familyId==='MED'?'Zimmer':'Raum',floor:def.familyId==='APT'?Math.floor(i/p.units):0,x:(i%cols)*3+1,y:Math.floor((i%(def.familyId==='APT'?p.units:n))/cols)*3+1,width:3,length:3,places:p.seatsPerRoom}));}
 if(def.familyId==='HOU')return[{kind:'Schlafen',area:8},{kind:'Schlafen',area:8},{kind:'Wohnen',area:12},{kind:'Küche',area:6},{kind:'Bad',area:4},{kind:'Flur',area:10}];
 return[];
}
