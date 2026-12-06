import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
for(const entry of ['city-day-gate','map-view','transit-routes','route-sampler','city-analysis','render-cache','terrain','terrain-edit','art','build-menu','build-designs','visual-kit/constructions'])test('game and administration startup can initialize '+entry+' before city rules',()=>{const result=spawnSync(process.execPath,['--import','tsx','--input-type=module','-e',`await import('./src/${entry}.ts'); await import('./src/city.ts'); console.log('ready');`],{encoding:'utf8',timeout:15000});assert.equal(result.status,0,result.stderr);assert.match(result.stdout,/ready/);});
