/** City-only schedule, evaluated on the server in the school's time zone. */
const berlinClock=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
export const CITY_PAUSE_MESSAGE='Das Stadtspiel pausiert für heute. Dein Spielstand bleibt erhalten.';
export function cityPlayHours(now=Date.now()){
 const parts=Object.fromEntries(berlinClock.formatToParts(new Date(now)).map(p=>[p.type,p.value])),hour=Number(parts.hour),minute=Number(parts.minute),second=Number(parts.second);
 const cityNightPaused=hour>=19||hour<5;
 // DST changes occur inside the closed period; the daytime closing interval is continuous.
 const remaining=((19-hour)*3600-minute*60-second)*1000-((now%1000+1000)%1000);
 return{cityNightPaused,cityCloseAt:cityNightPaused?0:now+remaining,serverNow:now};
}
