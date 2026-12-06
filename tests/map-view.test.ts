import {test} from 'node:test';import assert from 'node:assert/strict';
import {installMapView} from '../src/map-view';import {dragIntent} from '../src/controls';
class Element extends EventTarget{hidden=false;focused=false;attrs=new Map<string,string>();setAttribute(name:string,value:string){this.attrs.set(name,value);}focus(){this.focused=true;}}
test('Ansicht opens on click, updates its accessible state and closes on map drag or Escape',()=>{
 const button=new Element(),panel=new Element(),board=new Element(),app=new Element();
 installMapView(button as any,panel as any,board as any,app as any);
 assert.equal(panel.hidden,true);assert.equal(button.attrs.get('aria-expanded'),'false');
 button.dispatchEvent(new Event('click'));assert.equal(panel.hidden,false);assert.equal(button.attrs.get('aria-expanded'),'true');
 board.dispatchEvent(new Event('pointerdown'));assert.equal(panel.hidden,true);
 button.dispatchEvent(new Event('click'));const escape=new Event('keydown');Object.defineProperty(escape,'key',{value:'Escape'});app.dispatchEvent(escape);
 assert.equal(panel.hidden,true);assert.equal(button.focused,true);
 button.dispatchEvent(new Event('click'));button.dispatchEvent(new Event('click'));assert.equal(panel.hidden,true);
});
test('visible Karte control enables immediate mouse and finger dragging independently of the selected building',()=>{
 assert.equal(dragIntent('pan',0,false,false,true),'pan');assert.equal(dragIntent('pan',20,false,false,false),'pan');assert.equal(dragIntent('pan',600,false,false,true),'pan');
});
