import {CATALOG,type Kind} from './city';
export type BuildGroup={id:string;name:string;symbol:string;kinds:Kind[]};
export const GROUPS:Record<string,BuildGroup[]>={
 'Häuser':[{id:'all',name:'Alle Wohnbauten',symbol:'🏘',kinds:['house','cottage','townhouse','villa','tower','skyscraper']},{id:'small',name:'Häuser',symbol:'🏡',kinds:['house']},{id:'apartments',name:'Apartments',symbol:'🏘',kinds:['cottage','townhouse','villa']},{id:'towers',name:'Wohntürme',symbol:'🏙',kinds:['tower','skyscraper']}],
 'Dienste':[{id:'health',name:'Gesundheit',symbol:'✚',kinds:['clinic','hospital']},{id:'education',name:'Bildung',symbol:'📚',kinds:['kita','school','montessori','gymnasium','training','library','university','hochschule']},{id:'safety',name:'Sicherheit',symbol:'👮',kinds:['police','fire','prison']},{id:'waste',name:'Müll & Pfand',symbol:'♻',kinds:['bottleBank','wasteDepot','recycling']},{id:'civic',name:'Gemeinschaft',symbol:'🏛',kinds:['townHall','stadium']}],
 'Garten':[{id:'trees',name:'Bäume',symbol:'🌳',kinds:['tree','oak','pine','birch']},{id:'parks',name:'Parks & Spielen',symbol:'🛝',kinds:['park','flowerPark','playground','flowers','pond']}],
 'Straßen':[{id:'roads',name:'Straßen & Wege',symbol:'🛣',kinds:['road','avenue','dirt']},{id:'bridges',name:'Brücken',symbol:'🌉',kinds:['bridge','archBridge','suspensionBridge']}],
 'Verkehr':[{id:'bus',name:'Bus',symbol:'🚌',kinds:['busStop','busDepot']},{id:'tram',name:'Straßenbahn',symbol:'🚋',kinds:['tramTrack','tramStop','tramDepot']},{id:'train',name:'Bahn',symbol:'🚆',kinds:['rail','bridge','trainStation','hbf']},{id:'bikes',name:'Fahrrad',symbol:'🚲',kinds:['bikeHub']},{id:'water',name:'Boote & Fähren',symbol:'⛴',kinds:['harbor','smallBoat','catamaran','ferry']},{id:'shipping',name:'Fracht & Recycling',symbol:'🚢',kinds:['cargoBoat','wasteBoat']}],
 'Energie':[{id:'electric',name:'Strom',symbol:'ϟ',kinds:['wind','windPark','solar','coal','energyCenter','powerLine']}],
 'Arbeit':[{id:'farms',name:'Landwirtschaft',symbol:'🌾',kinds:['farm']},{id:'factories',name:'Industrie',symbol:'🏭',kinds:['industry','carFactory','chemicalFactory']},{id:'technology',name:'Forschung & Technik',symbol:'🔬',kinds:['tech','research']}],
 'Handel':[{id:'local',name:'Im Viertel',symbol:'🥐',kinds:['cafe','butcher','bakery','market','shop']},{id:'large',name:'Einkaufen',symbol:'🛒',kinds:['supermarket','mall']}]
};
export const HIDDEN_BUILD_KINDS:Kind[]=['waterTower','reservoir','waterPipe'];
export function categoryKinds(category:string){return (GROUPS[category]||[]).flatMap(group=>group.kinds);}
export function groupFor(kind:Kind){for(const [category,groups] of Object.entries(GROUPS)){const group=groups.find(g=>g.kinds.includes(kind));if(group)return{category,group:group.id};}return{category:CATALOG[kind].category,group:''};}
