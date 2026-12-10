import {passengerBoatCapacity,type BoatRoute} from './city';
import {RouteSampler} from './route-sampler';

/** Animation state only: never stored in a city's save. */
export function boatJourney(boat:BoatRoute,seconds:number,slot=0,sampler=new RouteSampler()){
 const speed=(.8+Math.min(4,boat.scale)*.06)*(1+(boat.activity||0)*.15);
 const position=sampler.position(boat.route,seconds+slot*7.7,speed);if(!position)return null;
 const length=Math.hypot(position.dx,position.dy)||1,lane=position.stopped?0:.18;
 const dock=position.stopped?boat.docks.find(d=>Math.hypot(d.water.x-position.x,d.water.y-position.y)<.05):undefined;
 return {...position,x:position.x-position.dy/length*lane,y:position.y+position.dx/length*lane,dock,capacity:boat.portIds.length>1?passengerBoatCapacity(boat.kind,boat.scale):0};
}
