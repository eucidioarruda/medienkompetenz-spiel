import {DatabaseSync} from 'node:sqlite';
import {readFileSync,mkdirSync} from 'node:fs';
export function openDB(path){if(path!==':memory:')mkdirSync('.data',{recursive:true});const db=new DatabaseSync(path);db.exec('PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;');const exists=db.prepare("SELECT name FROM sqlite_master WHERE name='players'").get();if(!exists)db.exec(readFileSync(new URL('../drizzle/0000_city.sql',import.meta.url),'utf8').replaceAll('--> statement-breakpoint',''));
 if(!db.prepare('PRAGMA table_info(lesson_config)').all().some(column=>column.name==='ended'))db.exec(readFileSync(new URL('../drizzle/0001_lesson_pause.sql',import.meta.url),'utf8').replaceAll('--> statement-breakpoint',''));
 db.exec(readFileSync(new URL('../drizzle/0002_fox_pause.sql',import.meta.url),'utf8'));
 function prepare(sql,args=[]){return{bind(...values){return prepare(sql,values);},async first(){return db.prepare(sql).get(...args)||null;},async all(){return{results:db.prepare(sql).all(...args)};},async run(){const result=db.prepare(sql).run(...args);return{meta:{changes:Number(result.changes)}};}};}
 return{prepare,async batch(queries){db.exec('BEGIN');try{const results=[];for(const q of queries)results.push(await q.all());db.exec('COMMIT');return results;}catch(e){db.exec('ROLLBACK');throw e;}},close:()=>db.close()};}
