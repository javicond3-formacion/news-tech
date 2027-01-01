/* Research & Tech — self-contained EPUB 3 generator. No external dependencies. */
(function(root){
'use strict';
const enc=new TextEncoder(), X='http://www.w3.org/1999/xhtml', esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const clean=s=>String(s??'').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'');
const txt=s=>esc(clean(s));
const cls=(n,c)=>String(n?.a?.class||'').split(/\s+/).includes(c);
const textOf=n=>typeof n==='string'?n:(n?.c||[]).map(textOf).join('');
const CSS=`html{font-family:serif;line-height:1.55}body{margin:0 4%;padding:0}h1,h2,h3{font-family:serif;line-height:1.2;font-weight:bold;break-after:avoid;page-break-after:avoid}h1{font-size:1.85em;margin:.55em 0 .4em}h2{font-size:1.23em;margin:1.2em 0 .45em}h3{font-size:1.1em;margin:.8em 0 .45em}p{margin:.65em 0;orphans:2;widows:2}a{text-decoration:underline;color:inherit;overflow-wrap:break-word}img{max-width:100%;height:auto;display:block;margin:.5em auto}figure{display:block;margin:1.2em 0;padding:.6em 0;border-top:1px solid;border-bottom:1px solid}figure h2{margin:.25em 0 .6em}figcaption{font-size:.86em;margin:.45em 0;font-style:italic}table{border-collapse:collapse;width:100%;table-layout:fixed;margin:.5em 0;font-size:.88em}td,th{border-bottom:1px solid;padding:.4em .25em;text-align:left;overflow-wrap:break-word;vertical-align:top}th{font-weight:bold}tr{break-inside:avoid;page-break-inside:avoid}.kicker{font-family:sans-serif;font-size:.78em;font-weight:bold;letter-spacing:.065em;text-transform:uppercase;border-top:2px solid;padding-top:.7em}.kicker span{margin-right:.5em}.type-label{font-weight:bold}.stand{font-size:1.12em;font-style:italic;margin:.6em 0}.byline{font-size:.84em;border-bottom:1px solid;padding:.25em 0 .8em;margin:0 0 1.1em}.original{font-style:italic}.opening{font-size:1.075em;margin:.8em 0 1.2em}.flow{display:block}.flow section{margin:1em 0}.takeaway{border-left:3px solid;margin:1.2em 0;padding:0 0 0 .8em}.takeaway>strong{font-variant:small-caps}.source{font-size:.83em;border-top:1px solid;padding-top:.6em;margin-top:1.6em}.diagram{margin:.5em 0}.node{border:1px solid;border-radius:.2em;text-align:center;padding:.5em .4em;break-inside:avoid;page-break-inside:avoid}.node small{display:block}.arrow{display:block;text-align:center;font-weight:bold;margin:.2em}.split-labels span,.chip-key span{display:block;margin:.25em 0}.chip-board{margin:.5em 0}.chip-board span{display:inline-block;border:1px solid;padding:.18em;margin:.1em}ol{padding-left:1.2em}li{margin:.6em 0}nav ol ol{font-size:.96em}.chapter-label{font-weight:bold;display:block;margin:.65em 0}.cover-page{margin:0;padding:0;text-align:center}.cover-page img{margin:0 auto;width:100%;height:auto;max-height:100vh;object-fit:contain}.edition-title{text-align:center;margin:2.4em 0 .5em}.edition-brand{text-align:center;font-family:serif;font-size:1.15em;font-weight:bold;margin:.35em 0 .7em}.edition-meta{text-align:center;font-family:sans-serif;font-size:.85em;letter-spacing:.08em;text-transform:uppercase}.edition-headline{font-size:1.42em;text-align:center}`;
const allowed=new Set('article header section div p h1 h2 h3 h4 h5 h6 span strong b em i small blockquote ul ol li dl dt dd figure figcaption table caption thead tbody tfoot tr th td a br hr img sup sub code pre'.split(' '));
const blocked=new Set('script style iframe object embed form button input select nav footer svg'.split(' '));
function render(n,book){
 if(typeof n==='string')return txt(n);if(!n||!n.t)return'';
 if(blocked.has(n.t))return'';
 if(cls(n,'page-navigation')||cls(n,'bar-track')||cls(n,'axis')||cls(n,'split-wrap'))return'';
 let ch=(n.c||[]).map(x=>render(x,book)).join('');
 if(cls(n,'bar-grid')){
  let rows=(n.c||[]).filter(x=>cls(x,'bar-row')).map(x=>{let cells=(x.c||[]).filter(e=>e&&typeof e==='object'&&!cls(e,'bar-track'));return '<tr><td>'+txt(textOf(cells[0]))+'</td><td>'+txt(textOf(cells[cells.length-1]))+'</td></tr>'}).join('');
  if(rows)return '<table><tbody>'+rows+'</tbody></table>';
 }
 if(cls(n,'arrow'))return '<span class="arrow">↓</span>';
 if(n.t==='img'){
  if(!n.asset)throw Error('Imagen sin recurso EPUB: '+(n.a?.src||''));
  return '<img src="'+txt(n.asset)+'" alt="'+txt(n.a?.alt||'Ilustración del artículo')+'"/>';
 }
 if(!allowed.has(n.t))return ch;
 let a='';
 if(n.a?.class)a+=' class="'+txt(n.a.class)+'"';
 if(n.a?.id)a+=' id="'+txt(n.a.id)+'"';
 if(n.t==='a'&&n.a?.href){
  let h=n.a.href;try{const u=new URL(h, n.base||book.base);
   const canonical=u.href.split('#')[0];h=book.links.get(canonical)||(u.protocol==='https:'||u.protocol==='http:'||u.protocol==='mailto:'?u.href:'');
   if(book.links.has(canonical)&&u.hash)h+=u.hash;
  }catch{h=''}if(h)a+=' href="'+txt(h)+'"';
 }
 for(const k of ['colspan','rowspan','scope','lang'])if(n.a?.[k])a+=' '+k+'="'+txt(n.a[k])+'"';
 return ['br','hr'].includes(n.t)?'<'+n.t+a+'/>':'<'+n.t+a+'>'+ch+'</'+n.t+'>';
}
function xhtml(title,body,extra=''){return '<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="'+X+'" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="es" lang="es"><head><meta charset="utf-8"/><title>'+txt(title)+'</title><link rel="stylesheet" type="text/css" href="style.css"/></head><body'+extra+'>'+body+'</body></html>'}
let crcTable=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let i=0;i<8;i++)c=c&1?0xedb88320^(c>>>1):c>>>1;crcTable[n]=c>>>0}
function crc32(bytes){let c=0xffffffff;for(let b of bytes)c=crcTable[(c^b)&255]^(c>>>8);return(c^0xffffffff)>>>0}
function zip(entries){
 let parts=[],central=[],offset=0,centralSize=0;
 const num=(n,s)=>{let a=new Uint8Array(s),v=new DataView(a.buffer);s===2?v.setUint16(0,n,true):v.setUint32(0,n,true);return a};
 const cat=(arrays)=>{const a=new Uint8Array(arrays.reduce((s,b)=>s+b.length,0));let o=0;for(let b of arrays){a.set(b,o);o+=b.length}return a};
 for(let [name,raw] of entries){let f=enc.encode(name),data=typeof raw==='string'?enc.encode(raw):new Uint8Array(raw),sz=data.length,crc=crc32(data);
  const local=cat([num(0x04034b50,4),num(20,2),num(0x800,2),num(0,2),num(0,2),num(0x21,2),num(crc,4),num(sz,4),num(sz,4),num(f.length,2),num(0,2),f]);
  const cd=cat([num(0x02014b50,4),num(20,2),num(20,2),num(0x800,2),num(0,2),num(0,2),num(0x21,2),num(crc,4),num(sz,4),num(sz,4),num(f.length,2),num(0,2),num(0,2),num(0,2),num(0,2),num(0,4),num(offset,4),f]);
  parts.push(local,data);central.push(cd);offset+=local.length+sz;centralSize+=cd.length;
 }
 return cat([...parts,...central,num(0x06054b50,4),num(0,2),num(0,2),num(entries.length,2),num(entries.length,2),num(centralSize,4),num(offset,4),num(0,2)]);
}
function packageBook(book){
 if(!book.articles?.length||!book.cover?.length)throw Error('Edición sin contenido o portada');
 const title='Research & Tech · '+book.week+' · '+book.headline,id='urn:research-tech:'+book.week, entries=[['mimetype','application/epub+zip'],['META-INF/container.xml','<?xml version="1.0" encoding="utf-8"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>']];
 const manifest=[],spine=[],toAdd=(path,data,mid,media,prop='',read=false)=>{entries.push(['OEBPS/'+path,data]);manifest.push('<item id="'+mid+'" href="'+txt(path)+'" media-type="'+media+'"'+(prop?' properties="'+prop+'"':'')+'/>');if(read)spine.push('<itemref idref="'+mid+'"/>')};
 toAdd('style.css',CSS,'css','text/css');toAdd('images/cover.jpg',book.cover,'cover-image','image/jpeg','cover-image');
 toAdd('cover.xhtml',xhtml('Portada','<section epub:type="cover"><img src="images/cover.jpg" alt="'+txt(title)+'"/></section>',' class="cover-page"'),'cover','application/xhtml+xml','',true);
 toAdd('edition.xhtml',xhtml(title,'<section epub:type="titlepage"><h1 class="edition-title">'+txt(book.date?book.date.toLocaleLowerCase('es-ES'):book.week)+'</h1><p class="edition-brand">Research &amp; Tech</p><p class="edition-meta">'+txt(book.week)+'</p><h2 class="edition-headline">'+txt(book.headline)+'</h2><p>'+txt(book.summary)+'</p><p>'+book.articles.filter(a=>a.kind==='paper').length+' papers · '+book.articles.filter(a=>a.kind==='noticia').length+' noticias</p><p><a href="'+txt(book.base)+'">Edición web</a></p></section>'),'edition','application/xhtml+xml','',true);
 book.links=new Map();book.articles.forEach((a,i)=>{a.path='article-'+String(i+1).padStart(2,'0')+'.xhtml';book.links.set(a.url,a.path)});book.links.set(book.base.split('#')[0],'edition.xhtml');
 let groups=[];for(let a of book.articles){let last=groups[groups.length-1];if(!last||last.label!==a.group){last={label:a.group||'Artículos',items:[]};groups.push(last)}last.items.push(a)}
 const nav='<nav epub:type="toc" id="toc"><h1>Índice</h1><ol>'+groups.map(g=>'<li><span class="chapter-label">'+txt(g.label)+'</span><ol>'+g.items.map(a=>'<li><a href="'+a.path+'">'+(a.kind==='paper'?'Paper · ':'Noticia · ')+txt(a.title)+'</a></li>').join('')+'</ol></li>').join('')+'</ol></nav><nav epub:type="landmarks" hidden="hidden"><h2>Secciones</h2><ol><li><a epub:type="cover" href="cover.xhtml">Portada</a></li><li><a epub:type="toc" href="nav.xhtml">Índice</a></li><li><a epub:type="bodymatter" href="'+book.articles[0].path+'">Inicio de los artículos</a></li></ol></nav>';
 toAdd('nav.xhtml',xhtml('Índice',nav),'nav','application/xhtml+xml','nav',true);
 book.articles.forEach((a,i)=>toAdd(a.path,xhtml(a.title,render(a.tree,book)),'a'+(i+1),'application/xhtml+xml','',true));
 for(let i=0;i<book.images.length;i++){let im=book.images[i];toAdd(im.path,im.bytes,'image'+i,im.media||'image/png')}
 let ncx='<?xml version="1.0" encoding="utf-8"?><ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="'+txt(id)+'"/><meta name="dtb:depth" content="1"/></head><docTitle><text>'+txt(title)+'</text></docTitle><navMap>'+[{title:'Portada',path:'cover.xhtml'},{title:'Índice',path:'nav.xhtml'},...book.articles].map((a,i)=>'<navPoint id="np'+(i+1)+'" playOrder="'+(i+1)+'"><navLabel><text>'+txt(a.title)+'</text></navLabel><content src="'+a.path+'"/></navPoint>').join('')+'</navMap></ncx>';
 toAdd('toc.ncx',ncx,'ncx','application/x-dtbncx+xml');
 const modified=new Date().toISOString().replace(/\.\d{3}Z$/,'Z');
 entries.push(['OEBPS/content.opf','<?xml version="1.0" encoding="utf-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid" xml:lang="es"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="bookid">'+txt(id)+'</dc:identifier><dc:title>'+txt(title)+'</dc:title><dc:language>es</dc:language><dc:creator>Research &amp; Tech</dc:creator><dc:description>'+txt(book.summary)+'</dc:description><meta property="dcterms:modified">'+modified+'</meta><meta name="cover" content="cover-image"/></metadata><manifest>'+manifest.join('')+'</manifest><spine toc="ncx">'+spine.join('')+'</spine></package>']);
 return zip(entries);
}
if(typeof module!=='undefined'&&module.exports){module.exports={packageBook,render,CSS};return}
if(typeof document==='undefined')return;
const getText=(d,s)=>d.querySelector(s)?.textContent.trim()||'';
async function fetchDoc(url){let r=await fetch(url,{credentials:'same-origin'});if(!r.ok)throw Error('No se pudo leer '+url.pathname);return new DOMParser().parseFromString(await r.text(),'text/html')}
async function loadImage(blob){const url=URL.createObjectURL(blob);try{const image=new Image();image.src=url;await image.decode();return image}finally{URL.revokeObjectURL(url)}}
const canvasBlob=(canvas,type,q)=>new Promise((res,rej)=>canvas.toBlob(b=>b?res(b):rej(Error('No se pudo convertir una imagen')),type,q));
async function fetchImage(url){if(url.origin!==location.origin)throw Error('Imagen fuera de la edición: '+url.pathname);let r=await fetch(url,{credentials:'same-origin'});if(!r.ok)throw Error('No se pudo cargar '+url.pathname);return r.blob()}
async function convertImage(blob){
 let im=await loadImage(blob),w=Math.min(1800,Math.max(1000,im.naturalWidth)),h=Math.max(1,Math.round(w*im.naturalHeight/im.naturalWidth));
 if(h>2400){w=Math.round(w*2400/h);h=2400}const c=document.createElement('canvas');c.width=w;c.height=h;let ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.drawImage(im,0,0,w,h);return new Uint8Array(await(await canvasBlob(c,'image/png')).arrayBuffer())
}
function wrap(ctx,text,width){let lines=[],line='';for(let word of text.split(/\s+/)){let test=line?line+' '+word:word;if(line&&ctx.measureText(test).width>width){lines.push(line);line=word}else line=test}if(line)lines.push(line);return lines}
async function composeCover(blob,book){const im=await loadImage(blob),c=document.createElement('canvas');c.width=1200;c.height=1800;let ctx=c.getContext('2d'),s=Math.max(c.width/im.naturalWidth,c.height/im.naturalHeight);ctx.drawImage(im,(c.width-im.naturalWidth*s)/2,(c.height-im.naturalHeight*s)/2,im.naturalWidth*s,im.naturalHeight*s);
 let g=ctx.createLinearGradient(0,0,0,500);g.addColorStop(0,'rgba(9,16,23,.95)');g.addColorStop(1,'rgba(9,16,23,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1200,500);
 ctx.fillStyle='#fff';
 const date=book.date?book.date.toLocaleLowerCase('es-ES'):book.week;
 let dateSize=110;ctx.font='bold '+dateSize+'px Georgia, serif';
 while(ctx.measureText(date).width>1050&&dateSize>36){dateSize-=2;ctx.font='bold '+dateSize+'px Georgia, serif'}
 ctx.fillText(date,74,155,1050);
 ctx.font='bold 58px Georgia, serif';ctx.fillText('Research & Tech',74,228,840);
 ctx.font='bold 29px sans-serif';ctx.textAlign='right';ctx.fillText(book.week,1124,226);ctx.textAlign='left';
 let headlineSize=68,headlines=[];do{ctx.font='bold '+headlineSize+'px Georgia, serif';headlines=wrap(ctx,book.headline,1050);if(headlines.length<=3)break;headlineSize-=4}while(headlineSize>=40);
 ctx.font='34px sans-serif';const summaryLines=wrap(ctx,book.summary,1048),bodyH=summaryLines.length*47,headH=headlines.length*(headlineSize+10),top=Math.max(660,1800-95-bodyH-headH-54);
 g=ctx.createLinearGradient(0,top-135,0,top+40);g.addColorStop(0,'rgba(9,16,23,0)');g.addColorStop(1,'rgba(9,16,23,.97)');ctx.fillStyle=g;ctx.fillRect(0,top-135,1200,175);ctx.fillStyle='rgba(9,16,23,.97)';ctx.fillRect(0,top+40,1200,1800-top-40);
 ctx.fillStyle='#fff';ctx.font='bold '+headlineSize+'px Georgia, serif';ctx.fillRect(74,top+3,75,5);let y=top+60;headlines.forEach((line,i)=>ctx.fillText(line,74,y+i*(headlineSize+10),1050));y+=headH+12;ctx.font='34px sans-serif';summaryLines.forEach((line,i)=>ctx.fillText(line,74,y+i*47,1048));return new Uint8Array(await(await canvasBlob(c,'image/jpeg',.91)).arrayBuffer())
}
async function generate(url,progress=()=>{}){
 let indexURL=new URL(url,location.href);if(indexURL.origin!==location.origin)throw Error('Edición fuera del sitio');indexURL.hash='';
 const week=indexURL.pathname.match(/20\d{2}-W\d{2}/)?.[0];if(!week)throw Error('No se ha identificado la semana');
 const index=await fetchDoc(indexURL),links=[...index.querySelectorAll('#catalogue a.article-link[href]')];if(!links.length)throw Error('El índice no contiene artículos');
 const book={week,base:indexURL.href,headline:getText(index,'.artwork-coverline h2')||getText(index,'.cover h1')||week,summary:getText(index,'.artwork-coverline p')||getText(index,'.cover .lead'),date:getText(index,'.artwork-meta span')||week,articles:[],images:[]};
 const cover=index.querySelector('.artwork-wrap img')||index.querySelector('.cover img');if(!cover)throw Error('No se encontró la portada');
 progress('Preparando portada…');book.cover=await composeCover(await fetchImage(new URL(cover.getAttribute('src'),indexURL)),book);
 const cache=new Map();
 async function addImage(key,blob){if(cache.has(key))return cache.get(key);let path='images/figure-'+String(book.images.length+1).padStart(3,'0')+'.png',bytes=await convertImage(blob);book.images.push({path,bytes,media:'image/png'});cache.set(key,path);return path}
 async function tree(node,base){
  if(node.nodeType===3)return node.nodeValue;if(node.nodeType!==1)return null;
  let t=node.localName.toLowerCase(),a={};for(const k of ['class','id','href','src','alt','colspan','rowspan','scope','lang'])if(node.hasAttribute(k))a[k]=node.getAttribute(k);
  if(t==='svg'){let svg=node.cloneNode(true);svg.setAttribute('xmlns','http://www.w3.org/2000/svg');const code=new XMLSerializer().serializeToString(svg),asset=await addImage('inline:'+code,new Blob([code],{type:'image/svg+xml'}));return {t:'img',a:{alt:node.getAttribute('aria-label')||node.querySelector('title')?.textContent||'Diagrama esquemático'},asset,base}}
  if(blocked.has(t))return null;
  if(t==='img'){let u=new URL(a.src,base),asset=cache.get(u.href)||await addImage(u.href,await fetchImage(u));return{t,a,asset,base}}
  let c=[];for(const child of node.childNodes){const v=await tree(child,base);if(v!==null)c.push(v)}return{t,a,c,base}
 }
 for(let i=0;i<links.length;i++){const link=links[i],articleURL=new URL(link.getAttribute('href'),indexURL);if(articleURL.origin!==location.origin)throw Error('Artículo externo inesperado');articleURL.hash='';progress('Artículo '+(i+1)+' / '+links.length+'…');let doc=await fetchDoc(articleURL);let body=doc.querySelector('article.article')||doc.querySelector('main article');if(!body)throw Error('Falta el artículo '+articleURL.pathname);
  book.articles.push({title:getText(link,'.article-title')||getText(body,'.article-heading')||getText(body,'h1'),kind:link.dataset.kind|| (body.classList.contains('news')?'noticia':'paper'),group:getText(link.closest('.chapter-group')||index,'h3'),url:articleURL.href,tree:await tree(body,articleURL.href)})
 }
 progress('Empaquetando EPUB…');return{blob:new Blob([packageBook(book)],{type:'application/epub+zip'}),filename:'Research_Tech_'+week+'.epub',articles:book.articles.length}
}
root.ResearchTechEPUB={generate};
function install(){
 for(const pdf of document.querySelectorAll('button[data-download-issue-pdf]')){if(pdf.parentNode.querySelector('[data-download-issue-epub]'))continue;const b=document.createElement('button');b.type='button';b.className=pdf.className;b.dataset.downloadIssueEpub='';b.dataset.issue=pdf.dataset.issue||'index.html';b.textContent='Descargar EPUB';b.style.marginTop=pdf.classList.contains('button')?'8px':'';(pdf.nextElementSibling?.matches('[data-download-issue-pdf-print]')?pdf.nextElementSibling:pdf).after(b)}
 document.addEventListener('click',async e=>{const b=e.target.closest('[data-download-issue-epub]');if(!b||b.disabled)return;e.preventDefault();b.disabled=true;b.setAttribute('aria-busy','true');const label=b.textContent;b.textContent='Preparando EPUB…';const status=document.createElement('span');status.setAttribute('role','status');status.style.cssText='display:block;font:0.78rem/1.4 system-ui,sans-serif;margin-top:3px;color:inherit';b.after(status);
  try{const r=await generate(new URL(b.dataset.issue,location.href),s=>status.textContent=s),u=URL.createObjectURL(r.blob),a=document.createElement('a');a.href=u;a.download=r.filename;a.style.display='none';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),120000);status.textContent='EPUB completo: '+r.articles+' artículos.';setTimeout(()=>status.remove(),6500)}
  catch(error){console.error(error);status.textContent='No se pudo descargar el EPUB. '+error.message}
  finally{b.disabled=false;b.removeAttribute('aria-busy');b.textContent=label}
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})(typeof globalThis!=='undefined'?globalThis:this);
