import {readFile,writeFile,readdir} from 'node:fs/promises';
const assets=await readdir(new URL('../dist/assets/',import.meta.url));
const js=await readFile(new URL('../dist/assets/'+assets.find(n=>n.endsWith('.js')),import.meta.url),'utf8');
const css=await readFile(new URL('../dist/assets/'+assets.find(n=>n.endsWith('.css')),import.meta.url),'utf8');
let html=await readFile(new URL('../dist/index.html',import.meta.url),'utf8');
html=html.replace(/<script[^>]+src="[^"]+"[^>]*><\/script>/,'').replace(/<link[^>]+rel="stylesheet"[^>]*>/,'');
html=html.replace('</head>',()=>`<style>${css}</style></head>`).replace('</body>',()=>`<script type="module">${js.replace(/<\/script/gi,'<\\/script')}</script></body>`);
await writeFile(new URL('../Baue-dein-Dorf.html',import.meta.url),html);
console.log('Standalone game written: Baue-dein-Dorf.html');
