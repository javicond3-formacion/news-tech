/* Shared cover mastheads and archive display preferences. The edition HTML stays canonical. */
(()=>{
'use strict';
function start(){
 const dateText=s=>String(s||'').split('·')[0].trim().toLocaleLowerCase('es-ES').replace(/\s+de\s+(?=\d{4}\b)/,' ');
 const style=document.createElement('style');style.textContent=`
 /* Every displayed cover gives the publication date first. */
 .artwork-mast .artwork-date{font:700 clamp(18px,7.15cqw,63px)/1.04 var(--serif,Georgia,serif);letter-spacing:-.04em;margin:0 0 .45cqw;text-wrap:wrap}
 .artwork-mast .artwork-brand{font:700 clamp(12px,3.8cqw,32px)/1.15 var(--serif,Georgia,serif);margin:0 0 1.15cqw}
 .artwork-mast .edition-line{padding:0 0 .65cqw}
 .artwork-mast .artwork-meta{justify-content:flex-end;margin-top:.3cqw}
 .artwork-mast .artwork-meta .web-date-duplicate{display:none}
 .edition .cover{container-type:inline-size}
 .edition .cover-mast{inset:4% 5% auto;display:flex;flex-direction:column;align-items:flex-start;gap:2px;line-height:1.04}
 .edition .cover-date-first{font:bold clamp(11px,7.55cqw,35px)/1.05 Georgia,serif;letter-spacing:-.035em;overflow-wrap:normal}
 .edition .cover-brand-small{font:bold clamp(9px,4.2cqw,20px)/1.1 Georgia,serif}
 .edition .cover-meta{font-size:clamp(7px,2.9cqw,12px);margin-top:2px}
 .archive-view-controls{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;padding:8px 0 20px;border-bottom:1px solid var(--line);margin:0 0 22px}
 .archive-view-controls .view-options{display:flex;flex-wrap:wrap;gap:5px;border:1px solid var(--line);border-radius:8px;padding:3px}
 .archive-view-controls button{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:0;border-radius:5px;cursor:pointer;background:transparent;color:var(--ink);font:600 .85rem/1.3 system-ui,sans-serif;padding:9px 13px}
 .archive-view-controls button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
 .archive-view-controls button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
 .archive-view-controls .view-total{color:var(--muted);font-size:.85rem}
 main[data-archive-view=grid]{max-width:1536px}
 main[data-archive-view=grid] .edition-gallery{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}
 main[data-archive-view=grid] .edition{display:flex;flex-direction:column;align-items:stretch;min-width:0;gap:13px;border:0;padding:0 0 18px}
 main[data-archive-view=grid] .cover{width:100%;max-width:none;box-shadow:0 4px 16px #17253b20}
 main[data-archive-view=grid] .info{display:flex;flex:1;flex-direction:column;min-width:0}
 main[data-archive-view=grid] .info .summary{display:none}
 main[data-archive-view=grid] .info h2{font-size:1.25rem;line-height:1.16;margin:.3em 0 .4em}
 main[data-archive-view=grid] .info .tag{font-size:.66rem;margin:.1em 0 .5em}
 main[data-archive-view=grid] .info .date{font-size:.69rem;line-height:1.25}
 main[data-archive-view=grid] .info .edition-actions{margin-top:auto;display:flex;flex-wrap:wrap;gap:5px;align-items:flex-start}
 main[data-archive-view=grid] .edition-actions .button{margin:0;padding:7px 9px;font-size:.73rem;line-height:1.3}
 main[data-archive-view=grid] .edition-actions .read-edition{flex-basis:100%;text-align:center;justify-content:center}
 main[data-archive-view=grid] .edition-actions [role=status]{flex-basis:100%;font-size:.7rem}
 main[data-archive-view=list] .edition{grid-template-columns:minmax(65px,92px) minmax(0,1fr);gap:20px;align-items:start;padding:14px 0}
 main[data-archive-view=list] .info h2{font-size:clamp(1.05rem,2.2vw,1.7rem);margin:.2em 0}
 main[data-archive-view=list] .info .summary{display:none}
 main[data-archive-view=list] .info .tag{margin:.2em 0}
 main[data-archive-view=list] .edition-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
 main[data-archive-view=list] .edition-actions .button{margin:0;padding:6px 9px;font-size:.78rem}
 main[data-archive-view=list] .cover-mast{gap:1px}
 main[data-archive-view=list] .cover-date-first{font-size:clamp(6px,9cqw,10px)}
 main[data-archive-view=list] .cover-brand-small{font-size:clamp(5px,5cqw,7px)}
 main[data-archive-view=list] .cover-meta{display:none}
 main[data-archive-view=detail] .edition-actions{display:flex;flex-wrap:wrap;gap:8px}
 main[data-archive-view=detail] .edition-actions .button{margin:0;padding:10px 18px}
 @media(min-width:1280px){main[data-archive-view=grid] .edition-gallery{grid-template-columns:repeat(5,minmax(0,1fr))}}
 @media(max-width:950px){main[data-archive-view=grid] .edition-gallery{grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}}
 @media(max-width:620px){main[data-archive-view=grid] .edition-gallery{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}main[data-archive-view=grid] .info h2{font-size:1rem}main[data-archive-view=grid] .edition-actions .button{font-size:.68rem;padding:6px 7px}.archive-view-controls{gap:8px}.archive-view-controls button{padding:8px 10px}.artwork-mast .artwork-date{font-size:7.15cqw}}
 @media(max-width:340px){main[data-archive-view=grid] .edition-gallery{grid-template-columns:1fr}}
 `;document.head.append(style);
 for(const mast of document.querySelectorAll('.artwork-wrap .artwork-mast')){
  const h=mast.querySelector('h1'),raw=mast.querySelector('.artwork-meta span');
  if(!h||!raw||mast.querySelector('.artwork-brand'))continue;
  const brand=document.createElement('p');brand.className='artwork-brand';brand.textContent=h.textContent.trim()||'Research & Tech';
  h.textContent=dateText(raw.textContent);h.classList.add('artwork-date');raw.classList.add('web-date-duplicate');
  mast.prepend(h,brand);
 }
 const cards=[...document.querySelectorAll('main > article.edition')];if(!cards.length)return;
 const main=cards[0].parentElement, title=main.querySelector('h1');
 for(const card of cards){
  const mast=card.querySelector('.cover-mast'),date=dateText(card.querySelector('.info .date')?.textContent);
  if(mast&&date&&!mast.querySelector('.cover-date-first')){
   const meta=mast.querySelector('.cover-meta'),brand=document.createElement('span'),d=document.createElement('span');
   brand.className='cover-brand-small';brand.textContent='Research & Tech';d.className='cover-date-first';d.textContent=date;
   mast.replaceChildren(d,brand);if(meta)mast.append(meta);
  }
  const info=card.querySelector('.info');
  if(info&&!info.querySelector('.edition-actions')){
   const actions=document.createElement('div');actions.className='edition-actions';
   const items=[...info.querySelectorAll(':scope > a.button,:scope > button.button')];for(const el of items){if(el.matches('a'))el.classList.add('read-edition');actions.append(el)}
   info.append(actions);
  }
 }
 const gallery=document.createElement('div');gallery.className='edition-gallery';cards[0].before(gallery);gallery.append(...cards);
 const toolbar=document.createElement('div');toolbar.className='archive-view-controls';
 const options=document.createElement('div');options.className='view-options';options.setAttribute('role','group');options.setAttribute('aria-label','Vista del archivo de revistas');
 const count=document.createElement('span');count.className='view-total';count.textContent=cards.length+' '+(cards.length===1?'edición':'ediciones');
 const modes=[['detail','Detallada'],['grid','Cuadrícula'],['list','Lista']];
 const buttons=[];
 function setView(mode){if(!modes.some(m=>m[0]===mode))mode='grid';main.dataset.archiveView=mode;for(const btn of buttons)btn.setAttribute('aria-pressed',String(btn.dataset.view===mode));try{localStorage.setItem('research-tech-archive-view',mode)}catch{}}
 for(const [mode,label] of modes){const b=document.createElement('button');b.type='button';b.dataset.view=mode;b.textContent=label;b.addEventListener('click',()=>setView(mode));options.append(b);buttons.push(b)}
 toolbar.append(options,count);gallery.before(toolbar);let initial='grid';try{initial=localStorage.getItem('research-tech-archive-view')||'grid'}catch{}setView(initial);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
