(()=>{'use strict';
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const q=document.querySelector('#catalogue-filter'),type=document.querySelector('#type-filter'),count=document.querySelector('#catalogue-count');
function filter(){let n=0;document.querySelectorAll('.chapter-group').forEach(group=>{let visible=0;group.querySelectorAll('.article-link').forEach(a=>{let match=(!q||normalize(a.dataset.search).includes(normalize(q.value)))&&(!type||type.value==='all'||type.value===a.dataset.kind);a.hidden=!match;if(match){visible++;n++}});group.hidden=!visible});if(count)count.textContent=n+' '+(n===1?'pieza':'piezas');const empty=document.querySelector('#no-results');if(empty)empty.hidden=!!n}
q?.addEventListener('input',filter);type?.addEventListener('change',filter);
const side=document.querySelector('#sidebar'),menu=document.querySelector('#menu-toggle');
menu?.addEventListener('click',()=>{let open=side.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));if(open)side.querySelector('input')?.focus()});
const search=document.querySelector('#side-search');
search?.addEventListener('input',()=>{document.querySelectorAll('.side-group').forEach(g=>{let n=0;g.querySelectorAll('a').forEach(a=>{let match=normalize(a.textContent).includes(normalize(search.value));a.hidden=!match;if(match)n++});g.hidden=!n;if(search.value&&n)g.open=true})});
document.querySelectorAll('[data-print]').forEach(b=>b.addEventListener('click',()=>{window.print()}));
})();

