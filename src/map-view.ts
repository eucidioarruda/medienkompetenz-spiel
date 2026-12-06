/** Bind the bottom Ansicht panel independently from construction-category buttons. */
export function installMapView(button:HTMLElement,panel:HTMLElement,board:HTMLElement,keyboardTarget:HTMLElement){
 const show=(open:boolean)=>{panel.hidden=!open;button.setAttribute('aria-expanded',String(open));};
 button.addEventListener('click',()=>show(panel.hidden));
 board.addEventListener('pointerdown',()=>show(false));
 keyboardTarget.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden){show(false);button.focus();}});
 show(false);return show;
}
