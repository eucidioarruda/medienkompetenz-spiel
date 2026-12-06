import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CATALOG,freshCity,parseCity,changeBuildingDesign,undoLayout,footprint,residentialCapacity,serviceCapacity,buildingPower,type Kind,type Item} from '../src/city';
import {renderExistingDesignChooser} from '../src/build-designs';
import {constructionIcon,constructionName} from '../src/art';
function savedCity(kind:Kind='house'){
 const s=freshCity();
 s.objects=[{id:'existing-building',kind,x:10,y:10,rotation:1,facing:2,autoFacing:false,residents:Math.min(40,CATALOG[kind].population),born:3,quality:1,stage:2,capacityScale:2,basePopulation:120,visualVariant:2}];
 s.money=913;s.points=456;s.playedSeconds=1200;s.lessonSeconds=800;s.tick=40;
 return s;
}
test('changing every legacy construction design preserves the entire city except its artwork field',()=>{
 for(const kind of Object.keys(CATALOG) as Kind[])for(let design=0;design<5;design++){
  const s=savedCity(kind),o=s.objects[0],before=structuredClone(s);
  const capacities=[residentialCapacity(o),serviceCapacity(o),buildingPower(o)],cells=footprint(o);
  assert.equal(changeBuildingDesign(s,o.id,design),null);
  assert.equal(s.objects[0],o);assert.equal(o.design??0,design);
  assert.deepEqual([residentialCapacity(o),serviceCapacity(o),buildingPower(o)],capacities);
  assert.deepEqual(footprint(o),cells);
  const expected=structuredClone(before);if(design)expected.objects[0].design=design;
  assert.deepEqual(s,expected,kind);
  const loaded=parseCity(JSON.parse(JSON.stringify(s)));assert.ok(loaded,kind);
  assert.deepEqual(loaded.objects,s.objects,kind);
  for(const key of ['money','points','playedSeconds','lessonSeconds','tick'] as const)assert.equal(loaded[key],before[key]);
 }
});
test('a new design does not restart upgrades, repair ruins, extinguish fire or evict residents',()=>{
 for(const damaged of [false,true]){
  const s=savedCity('house'),o=s.objects[0];o.upgrade={scale:2.5,remaining:7,total:20,repair:damaged};
  if(damaged){o.damage='ruins';o.displaced=40;o.residents=0;}else{s.fireId=o.id;s.fireAge=5;}
  const expected=structuredClone(s);expected.objects[0].design=4;
  assert.equal(changeBuildingDesign(s,o.id,4),null);assert.deepEqual(s,expected);
  assert.deepEqual(parseCity(JSON.parse(JSON.stringify(s)))?.objects,s.objects);
 }
});
test('invalid design and missing building are atomic; switching to original removes the optional field',()=>{
 const s=savedCity(),before=structuredClone(s);
 for(const value of [-1,5,NaN,1.5,'2',null] as any[]){assert.ok(changeBuildingDesign(s,s.objects[0].id,value));assert.deepEqual(s,before);}
 assert.ok(changeBuildingDesign(s,'missing',2));assert.deepEqual(s,before);
 changeBuildingDesign(s,s.objects[0].id,3);changeBuildingDesign(s,s.objects[0].id,0);assert.deepEqual(s,before);
 changeBuildingDesign(s,s.objects[0].id,0);assert.deepEqual(s,before);
});
test('undo restores the previous design while keeping later residents, progress and upgrade time',()=>{
 const s=savedCity(),before=structuredClone(s);changeBuildingDesign(s,s.objects[0].id,4);
 s.objects[0].residents=57;s.objects[0].upgrade={scale:2.5,total:20,remaining:11};s.points+=123;s.playedSeconds+=10;
 undoLayout(s,before);assert.equal(s.objects[0].design,undefined);assert.equal(Object.hasOwn(s.objects[0],'design'),false);
 assert.equal(s.objects[0].residents,57);assert.equal(s.objects[0].upgrade?.remaining,11);assert.equal(s.points,before.points+123);assert.equal(s.playedSeconds,before.playedSeconds+10);
 const styled=structuredClone(s);styled.objects[0].design=2;changeBuildingDesign(s,s.objects[0].id,3);undoLayout(s,styled);assert.equal(s.objects[0].design,2);
});
test('existing building chooser previews and names every model at its current capacity with isolated controls',()=>{
 for(const kind of ['house','supermarket','police','school','university'] as Kind[]){
  const o=savedCity(kind).objects[0];o.design=3;const before=structuredClone(o),html=renderExistingDesignChooser(o);
  assert.equal((html.match(/data-existing-design=/g)||[]).length,5);
  assert.equal((html.match(/aria-pressed="true"/g)||[]).length,1);assert.ok(!html.includes('data-model-design='));
  for(let design=0;design<5;design++){assert.ok(html.includes(constructionIcon(kind,design,2)));assert.ok(html.includes(constructionName(kind,design,2)));}
  assert.match(html,/Kostenlos/);assert.match(html,/automatisch gespeichert/);assert.deepEqual(o,before);
 }
});
