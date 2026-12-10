import {CATALOG,statistics,buildingScale,jobDemand,type City,type Kind} from './city';
export const ECONOMY_PULSE_SECONDS=5;
export const BUSINESS_REVENUE:Partial<Record<Kind,number>>={farm:10,cafe:6,butcher:8,bakery:8,shop:16,supermarket:35,mall:90,industry:110,tech:200,research:240,market:22,recycling:30,carFactory:150,chemicalFactory:175,harbor:25};
export function incomeAgeFactor(s:City){const seconds=Math.max(s.playedSeconds||0,s.economySeconds||0);return Math.pow(.98,Math.max(0,Math.floor((seconds-1200)/600)));}
export function economyLedger(s:City,a=statistics(s)){
 const seconds=s.economySeconds||0,support=seconds<300?15:seconds<600?10:seconds<1200?5:0;
 const happinessFactor=.85+a.happiness*.0035;
 const incomeFactor=incomeAgeFactor(s);
 const residentialTaxes=Math.floor(s.objects.reduce((n,o)=>n+o.residents*([.04,.055,.075][o.quality||0])*((s.taxRate??7)/7),0)*happinessFactor);
 const byBusiness:Record<string,number>={};for(const o of s.objects){const max=BUSINESS_REVENUE[o.kind]||0;if(!max)continue;const filled=a.staffed[o.id]||0;byBusiness[o.id]=a.operational.has(o.id)?Math.floor(max*buildingScale(o)*Math.min(1,filled/Math.max(1,jobDemand(s,o)))*(.85+a.happiness*.003)*(a.strike?.5:1)):0;}
 const publicWorkers=s.objects.filter(o=>CATALOG[o.kind].category==='Dienste').reduce((n,o)=>n+(a.staffed[o.id]||0),0),publicPayroll=Math.ceil(publicWorkers*.6);
 const businessRevenue=Object.values(byBusiness).reduce((a,b)=>a+b,0),generation=Math.floor(a.generated/4),operatingCosts=Math.ceil((a.upkeep+a.demand)/4)+publicPayroll,grossInflow=residentialTaxes+businessRevenue+generation+support,inflow=Math.floor(grossInflow*incomeFactor),ageReduction=grossInflow-inflow;
 return{incomeFactor,ageReduction,grossInflow,residentialTaxes,businessRevenue,byBusiness,generation,support,publicPayroll,operatingCosts,inflow,net:inflow-operatingCosts,happinessFactor,pulseSeconds:ECONOMY_PULSE_SECONDS};
}
export function advanceEconomy(s:City){s.economySeconds=(s.economySeconds||0)+1;if(s.economySeconds%ECONOMY_PULSE_SECONDS)return null;const ledger=economyLedger(s);let aid=0;if(!s.emergencyAidUsed&&s.money<300&&ledger.net<40){aid=800;s.emergencyAidUsed=true;}s.money=Math.max(0,Math.min(9999999,s.money+ledger.net+aid));return{...ledger,aid};}
