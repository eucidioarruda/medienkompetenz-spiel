import {createRequire} from 'node:module';
import {dirname} from 'node:path';
const require=createRequire(import.meta.url);
const {build}=require(require.resolve('esbuild',{paths:[dirname(require.resolve('vite/package.json'))]}));
await build({entryPoints:['server/api.ts'],bundle:true,format:'esm',platform:'neutral',target:'es2022',outfile:'.data/api.mjs'});
