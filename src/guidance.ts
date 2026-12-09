import {type CityNeed,type City,cityNeeds,guideStep} from './city';
/** Advisory state lives only in the open client; it never changes the saved city. */
export class CityAdviser{
 private seen=new Map<string,number>();private quietUntil=new Map<string,number>();private current='';private chosenAt=-Infinity;
 choose(s:City){const guide=guideStep(s);if(guide)return guide;const now=s.economySeconds,needs=cityNeeds(s),keys=new Set(needs.map(n=>n.key));for(const key of this.seen.keys())if(!keys.has(key)){this.seen.delete(key);this.quietUntil.set(key,now+90);}for(const n of needs)if(!this.seen.has(n.key))this.seen.set(n.key,now);const ready=needs.filter(n=>['incident','repair','power','connection'].includes(n.key)||(now-(this.seen.get(n.key)||0)>=30&&now>=(this.quietUntil.get(n.key)||0)));const index=ready.findIndex(n=>n.key===this.current),chosen=ready.find(n=>n.key==='incident')||(index>=0&&now-this.chosenAt<90?ready[index]:ready[(index+1)%Math.max(1,ready.length)])||null;if(chosen?.key!==this.current)this.chosenAt=now;this.current=chosen?.key||'';return chosen;
 }
}
