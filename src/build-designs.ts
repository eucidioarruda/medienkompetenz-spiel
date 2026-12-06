import {CATALOG,type Kind} from './city';
import {constructionDesigns,constructionIcon} from './art';
const escape=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
export function renderDesignChooser(kind:Kind,selected=0,unlocked=true){
 const designs=constructionDesigns(kind);
 return `<section class="design-chooser" aria-labelledby="design-title"><div class="design-heading"><strong id="design-title">${escape(CATALOG[kind].name)} · Bauform wählen</strong><small>Gleiche Kosten, Plätze und Grundstücksgröße</small></div><div class="design-options" role="group" aria-label="Bauformen für ${escape(CATALOG[kind].name)}">${designs.map(d=>`<button class="design-card" data-model-design="${d.id}" aria-pressed="${selected===d.id}" ${unlocked?'':'disabled'}><span class="design-art">${constructionIcon(kind,d.id)}</span><span>${escape(d.name)}</span></button>`).join('')}</div></section>`;
}
