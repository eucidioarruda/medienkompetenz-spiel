import http from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {openDB} from './local-db.mjs';
const {api}=await import('../.data/api.mjs');
const env={DB:openDB(process.env.CITY_DB_PATH||'.data/cities.sqlite')};if(existsSync('.env'))for(const line of readFileSync('.env','utf8').split('\n')){const i=line.indexOf('=');if(i>0)env[line.slice(0,i)]=line.slice(i+1);}
http.createServer(async(req,res)=>{try{const parts=[];let size=0;for await(const p of req){size+=p.length;if(size>1000000){res.writeHead(413);res.end();return;}parts.push(p);}const url='http://'+req.headers.host+req.url;const request=new Request(url,{method:req.method,headers:req.headers,body:['GET','HEAD'].includes(req.method)?undefined:Buffer.concat(parts)});const reply=await api(request,env);res.writeHead(reply.status,Object.fromEntries(reply.headers));res.end(Buffer.from(await reply.arrayBuffer()));}catch{res.writeHead(500);res.end('Serverfehler');}}).listen(8788,'127.0.0.1',()=>console.log('City storage: http://127.0.0.1:8788'));
