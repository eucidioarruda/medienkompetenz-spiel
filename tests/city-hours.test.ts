import {test} from 'node:test';import assert from 'node:assert/strict';
import {cityPlayHours} from '../server/play-hours';import {CityDayGate} from '../src/city-day-gate';import {defaultLesson,lessonBlock} from '../src/lesson';
const policy=(time:string)=>cityPlayHours(Date.parse(time));
test('city stops exactly at 19:00 Berlin and opens after the closed period in winter and summer',()=>{
 for(const [lastOpen,closed,lastClosed,reopened,closeAt]of [
  ['2026-12-06T17:59:59.999Z','2026-12-06T18:00:00Z','2026-12-07T03:59:59.999Z','2026-12-07T04:00:00Z','2026-12-06T18:00:00Z'],
  ['2026-06-06T16:59:59.999Z','2026-06-06T17:00:00Z','2026-06-07T02:59:59.999Z','2026-06-07T03:00:00Z','2026-06-06T17:00:00Z']]){
  assert.equal(policy(lastOpen).cityNightPaused,false);assert.equal(policy(lastOpen).cityCloseAt,Date.parse(closeAt));
  assert.equal(policy(closed).cityNightPaused,true);assert.equal(policy(lastClosed).cityNightPaused,true);assert.equal(policy(reopened).cityNightPaused,false);
 }
});
test('Berlin daylight-saving changes do not reopen the game during the closed night',()=>{
 for(const time of ['2026-03-29T00:59:59Z','2026-03-29T01:00:00Z','2026-03-29T02:59:59Z','2026-10-25T00:59:59Z','2026-10-25T01:00:00Z','2026-10-25T03:59:59Z'])assert.equal(policy(time).cityNightPaused,true,time);
 assert.equal(policy('2026-03-29T03:00:00Z').cityNightPaused,false);assert.equal(policy('2026-10-25T04:00:00Z').cityNightPaused,false);
});
test('an open tab reaches its server deadline without another network response or a wall-clock dependency',()=>{
 let elapsed=100;const gate=new CityDayGate(()=>elapsed);gate.update({cityNightPaused:false,serverNow:100000,cityCloseAt:102000});
 assert.equal(gate.blocked(),false);elapsed=2099;assert.equal(gate.blocked(),false);elapsed=2100;assert.equal(gate.blocked(),true);
 gate.update({cityNightPaused:true,serverNow:200000,cityCloseAt:0});elapsed+=100000;assert.equal(gate.blocked(),true);
 gate.update({cityNightPaused:false,serverNow:300000,cityCloseAt:400000});assert.equal(gate.blocked(),false);
});
test('night pause has no continue option and releasing it never clears teacher or lesson limits',()=>{
 assert.equal(lessonBlock({...defaultLesson,cityNightPaused:true},60),'night-pause');
 assert.equal(lessonBlock({...defaultLesson,cityNightPaused:true},5000),'night-pause');
 assert.equal(lessonBlock({...defaultLesson,cityNightPaused:false,paused:true},60),'teacher-pause');
 assert.equal(lessonBlock({...defaultLesson,cityNightPaused:false,ended:true},60),'teacher-end');
 assert.equal(lessonBlock({...defaultLesson,cityNightPaused:false},1200),'time-pause');
 assert.deepEqual(Object.keys(policy('2026-12-06T18:00:00Z')).sort(),['cityCloseAt','cityNightPaused','serverNow']);
});
