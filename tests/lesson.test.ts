import {test} from 'node:test';
import assert from 'node:assert/strict';
import {defaultLesson,lessonBlock} from '../src/lesson';
test('lesson pauses at the configured deadline by default and can instead end',()=>{
 assert.equal(lessonBlock(defaultLesson,1199),null);
 assert.equal(lessonBlock(defaultLesson,1200),'time-pause');
 assert.equal(lessonBlock({...defaultLesson,limitAction:'end'},1200),'time-end');
 assert.equal(lessonBlock({...defaultLesson,minutes:60},1200),null);
 assert.equal(lessonBlock({...defaultLesson,minutes:60},3600),'time-pause');
});
test('teacher pause holds even an expired timer; resuming preserves the remaining time',()=>{
 assert.equal(lessonBlock({...defaultLesson,paused:true},90),'teacher-pause');
 assert.equal(lessonBlock({...defaultLesson,paused:true},1200),'teacher-pause');
 assert.equal(lessonBlock(defaultLesson,90),null);
 assert.equal(lessonBlock({...defaultLesson,ended:true},90),'teacher-end');
});
