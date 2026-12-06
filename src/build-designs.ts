import {CATALOG,buildingScale,type Item,type Kind} from './city';
import {constructionDesigns,constructionIcon,constructionName} from './art';
const escape=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const thumbnailCache=new Map<string,string>();
/** SVG as an image keeps hundreds of internal shapes out of the menu's DOM. */
export function constructionThumbnail(kind:Kind,design=0){
 const key=kind+':'+design;let url=thumbnailCache.get(key);
 if(!url){url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(constructionIcon(kind,design)!);if(thumbnailCache.size>=80)thumbnailCache.delete(thumbnailCache.keys().next().value!);thumbnailCache.set(key,url);}
 return url;
}
export function renderDesignChooser(kind:Kind,selected=0,unlocked=true){
 const designs=constructionDesigns(kind);
 return `<section class="design-chooser" aria-labelledby="design-title"><div class="design-heading"><strong id="design-title">${escape(CATALOG[kind].name)} · Bauform wählen</strong><small>Gleiche Kosten, Plätze und Grundstücksgröße</small></div><div class="design-options" role="group" aria-label="Bauformen für ${escape(CATALOG[kind].name)}">${designs.map(d=>`<button class="design-card" data-model-design="${d.id}" aria-pressed="${selected===d.id}" ${unlocked?'':'disabled'}><span class="design-art"><img src="${constructionThumbnail(kind,d.id)}" alt="" decoding="async"></span><span>${escape(d.name)}</span></button>`).join('')}</div></section>`;
}

/** Saved buildings preview their existing capacity tier, with a separate control group. */
export function renderExistingDesignChooser(o:Item){
 const scale=buildingScale(o);
 return `<section class="design-chooser existing-design-chooser" aria-labelledby="existing-design-title"><div class="design-heading"><strong id="existing-design-title">Aussehen ändern</strong><small>Kostenlos · Kapazität und Fortschritt bleiben erhalten</small></div><div class="design-options" role="group" aria-label="Bauform dieses Bauwerks ändern">${constructionDesigns(o.kind).map(d=>`<button type="button" class="design-card" data-existing-design="${d.id}" aria-pressed="${(o.design??0)===d.id}"><span class="design-art">${constructionIcon(o.kind,d.id,scale)}</span><span>${escape(constructionName(o.kind,d.id,scale))}</span></button>`).join('')}</div><p>Tippe auf ein Modell. Die Änderung wird automatisch gespeichert.</p></section>`;
}
