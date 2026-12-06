export const lessonDurations=[10,15,20,30,40,45,60,90,120];
export type LessonConfig={minutes:number;paused:boolean;ended:boolean;limitAction:'pause'|'end';taskTimers:boolean;epoch:number;cityNightPaused?:boolean;cityCloseAt?:number;serverNow?:number};
export const defaultLesson:LessonConfig={minutes:20,paused:false,ended:false,limitAction:'pause',taskTimers:true,epoch:0};
export type LessonBlock='night-pause'|'teacher-pause'|'teacher-end'|'time-pause'|'time-end'|null;
export function lessonBlock(config:LessonConfig,seconds:number):LessonBlock{
 if(config.cityNightPaused)return 'night-pause';
 if(config.ended)return 'teacher-end';
 if(config.paused)return 'teacher-pause';
 if(seconds>=config.minutes*60)return config.limitAction==='end'?'time-end':'time-pause';
 return null;
}
