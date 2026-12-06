export type CityDayPolicy={cityNightPaused?:boolean;cityCloseAt?:number;serverNow?:number};
/** Uses elapsed time from a server policy; no reopening hour is sent to the player. */
export class CityDayGate{
 private closed=false;private deadline=Infinity;
 constructor(private now:()=>number=()=>performance.now()){}
 update(policy:CityDayPolicy){this.closed=!!policy.cityNightPaused;this.deadline=policy.cityCloseAt&&policy.serverNow!==undefined?this.now()+Math.max(0,policy.cityCloseAt-policy.serverNow):Infinity;}
 blocked(){return this.closed||this.now()>=this.deadline;}
}
