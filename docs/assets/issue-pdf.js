/*
MIT License

Copyright (c) 2018 Andrew Dillon

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
/* Research & Tech — PDF generator. Standard font width data derived from @pdf-lib/standard-fonts (MIT). */
(()=>{'use strict';
const CP={"32":32,"33":33,"34":34,"35":35,"36":36,"37":37,"38":38,"39":39,"40":40,"41":41,"42":42,"43":43,"44":44,"45":45,"46":46,"47":47,"48":48,"49":49,"50":50,"51":51,"52":52,"53":53,"54":54,"55":55,"56":56,"57":57,"58":58,"59":59,"60":60,"61":61,"62":62,"63":63,"64":64,"65":65,"66":66,"67":67,"68":68,"69":69,"70":70,"71":71,"72":72,"73":73,"74":74,"75":75,"76":76,"77":77,"78":78,"79":79,"80":80,"81":81,"82":82,"83":83,"84":84,"85":85,"86":86,"87":87,"88":88,"89":89,"90":90,"91":91,"92":92,"93":93,"94":94,"95":95,"96":96,"97":97,"98":98,"99":99,"100":100,"101":101,"102":102,"103":103,"104":104,"105":105,"106":106,"107":107,"108":108,"109":109,"110":110,"111":111,"112":112,"113":113,"114":114,"115":115,"116":116,"117":117,"118":118,"119":119,"120":120,"121":121,"122":122,"123":123,"124":124,"125":125,"126":126,"160":160,"161":161,"162":162,"163":163,"164":164,"165":165,"166":166,"167":167,"168":168,"169":169,"170":170,"171":171,"172":172,"173":173,"174":174,"175":175,"176":176,"177":177,"178":178,"179":179,"180":180,"181":181,"182":182,"183":183,"184":184,"185":185,"186":186,"187":187,"188":188,"189":189,"190":190,"191":191,"192":192,"193":193,"194":194,"195":195,"196":196,"197":197,"198":198,"199":199,"200":200,"201":201,"202":202,"203":203,"204":204,"205":205,"206":206,"207":207,"208":208,"209":209,"210":210,"211":211,"212":212,"213":213,"214":214,"215":215,"216":216,"217":217,"218":218,"219":219,"220":220,"221":221,"222":222,"223":223,"224":224,"225":225,"226":226,"227":227,"228":228,"229":229,"230":230,"231":231,"232":232,"233":233,"234":234,"235":235,"236":236,"237":237,"238":238,"239":239,"240":240,"241":241,"242":242,"243":243,"244":244,"245":245,"246":246,"247":247,"248":248,"249":249,"250":250,"251":251,"252":252,"253":253,"254":254,"255":255,"338":140,"339":156,"352":138,"353":154,"376":159,"381":142,"382":158,"402":131,"8211":150,"8212":151,"8216":145,"8217":146,"8218":130,"8220":147,"8221":148,"8222":132,"8224":134,"8225":135,"8226":149,"8230":133,"8240":137,"8249":139,"8250":155,"8364":128,"8482":153}, WIDTHS={"R":[500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,500,556,500,222,556,333,1000,556,556,500,1000,667,333,1000,500,611,500,500,222,222,333,333,350,556,1000,500,1000,500,333,944,500,500,500,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],"B":[500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,500,556,500,278,556,500,1000,556,556,500,1000,667,333,1000,500,611,500,500,278,278,500,500,350,556,1000,500,1000,556,333,944,500,500,556,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,333,333,333,611,556,278,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556],"T":[500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,250,333,555,500,500,1000,833,278,333,333,500,570,250,333,250,278,500,500,500,500,500,500,500,500,500,500,333,333,570,570,570,500,930,722,667,722,722,667,611,778,778,389,500,778,667,944,722,778,611,778,722,556,667,722,722,1000,722,722,667,333,278,333,581,500,333,500,556,444,556,444,333,500,556,278,333,556,278,833,556,500,556,556,444,389,333,556,500,722,500,500,444,394,220,394,520,500,500,500,333,500,500,1000,500,500,500,1000,556,333,1000,500,667,500,500,333,333,500,500,350,500,1000,500,1000,389,333,722,500,444,500,250,333,500,500,500,500,220,500,333,747,300,500,570,333,747,333,400,570,300,300,333,556,540,250,333,300,330,500,750,750,750,500,722,722,722,722,722,722,1000,722,667,667,667,667,389,389,389,389,722,722,778,778,778,778,778,570,778,722,722,722,722,722,611,556,500,500,500,500,500,500,722,444,444,444,444,444,278,278,278,278,500,556,500,500,500,500,500,570,500,556,556,556,556,500,556,500],"I":[500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,500,250,333,420,500,500,833,778,214,333,333,500,675,250,333,250,278,500,500,500,500,500,500,500,500,500,500,333,333,675,675,675,500,920,611,611,667,722,611,611,722,722,333,444,667,556,833,667,722,611,722,611,500,556,722,611,833,611,556,556,389,278,389,422,500,333,500,500,444,500,444,278,500,500,278,278,444,278,722,500,500,500,500,389,389,278,500,444,667,444,444,389,400,275,400,541,500,500,500,333,500,556,889,500,500,500,1000,500,333,944,500,556,500,500,333,333,556,556,350,500,889,500,980,389,333,667,500,389,444,250,389,500,500,500,500,275,500,333,760,276,500,675,333,760,333,400,675,300,300,333,500,523,250,333,300,310,500,750,750,750,500,611,611,611,611,611,611,889,667,611,611,611,611,333,333,333,333,722,667,722,722,722,722,722,675,722,722,722,722,722,556,611,500,500,500,500,500,500,500,667,444,444,444,444,444,278,278,278,278,500,500,500,500,500,500,500,675,500,500,500,500,500,444,500,444]};
const W=595.28,H=841.89;
const DEF={ink:'#17253b',paper:'#f5f3ef',muted:'#596473',line:'#cdd4df',accent:'#315db3',tint:'#e9effb',mid:'#94abd7'};
const FONTS={R:'Helvetica',B:'Helvetica-Bold',T:'Times-Bold',I:'Times-Italic',O:'Helvetica-Oblique',BO:'Helvetica-BoldOblique'};WIDTHS.O=WIDTHS.R;WIDTHS.BO=WIDTHS.B;
const themes={
 models:['#315DB3','#E9EFFB','#94abd7'],systems:['#B64F3E','#F9E8E3','#d9a39b'],
 perception:['#7854A7','#F1E9F9','#b9a6d1'],infrastructure:['#007E93','#E0F1F4','#7abcc7']
};
const enc=new TextEncoder(), ascii=s=>enc.encode(s);
const n=v=>String(Math.round(v*1000)/1000);
function norm(s){return String(s??'').replace(/\s+/g,' ').trim().normalize('NFC').replace(/[\u2010\u2011]/g,'-').replace(/\u2212/g,'−').replace(/−/g,'-').replace(/\u03bc/g,'µ').replace(/θ/g,'theta').replace(/Σ/g,'Sigma').replace(/→/g,'->').replace(/←/g,'<-').replace(/≤/g,'<=').replace(/≥/g,'>=');}
function rawCodes(s){let out=[];for(let ch of s){const c=ch.codePointAt(0);if(CP[c]!==undefined){out.push(CP[c]);continue}let d=ch.normalize('NFKD').replace(/\p{M}/gu,'');for(let z of d)out.push(CP[z.codePointAt(0)]??63)}return out}
/* Private inline style markers are never written to the PDF. They survive wrapping
   so the English gloss keeps real italic glyphs and font metrics. */
const IT_START='\uE100',IT_END='\uE101';
function richRuns(s){let italic=false,buf='',out=[];function flush(){if(buf)out.push({text:buf,italic});buf=''}for(const ch of s){if(ch===IT_START){flush();italic=true}else if(ch===IT_END){flush();italic=false}else buf+=ch}flush();return out}
function face(f,italic){return italic?(f==='R'?'O':f==='B'?'BO':f==='T'?'I':f):f}
function encodeRuns(runs){return runs.map(r=>r.italic?IT_START+r.text+IT_END:r.text).join('')}
function rawHex(s){return rawCodes(s).map(c=>c.toString(16).padStart(2,'0')).join('')}
function hex(s){return rawHex(richRuns(norm(s)).map(r=>r.text).join(''))}
function rawWidth(s,f,sz){return rawCodes(s).reduce((a,c)=>a+WIDTHS[f][c],0)*sz/1000}
function width(s,f,sz){let value=norm(s);return value.includes(IT_START)?richRuns(value).reduce((a,r)=>a+rawWidth(r.text,face(f,r.italic),sz),0):rawWidth(value,f,sz)}
function wordSafe(s){return norm(s).replace(/\uE100([^\uE101]*)\uE101/g,(_,t)=>t.split(' ').map(w=>w?IT_START+w+IT_END:'').join(' '))}
function breakWord(word,f,sz,w){
 let out=[],part=[],len=0;
 for(const r of richRuns(word))for(const ch of r.text){const a=rawWidth(ch,face(f,r.italic),sz);if(part.length&&len+a>w){out.push(encodeRuns(part));part=[];len=0}const tail=part[part.length-1];if(tail&&tail.italic===r.italic)tail.text+=ch;else part.push({text:ch,italic:r.italic});len+=a}
 if(part.length)out.push(encodeRuns(part));return out;
}
function color(c){let a=c.replace('#','');if(a.length===3)a=a.replace(/(.)/g,'$1$1');return [0,2,4].map(i=>n(parseInt(a.slice(i,i+2),16)/255)).join(' ')}
function lines(s,f,sz,w){
 const tokens=wordSafe(s).split(' '),out=[];let line='';
 for(let word of tokens){
  if(width(word,f,sz)>w){if(line){out.push(line);line=''}let chunks=breakWord(word,f,sz,w);line=chunks.pop()||'';out.push(...chunks);continue}
  let next=line?line+' '+word:word;if(line&&width(next,f,sz)>w){out.push(line);line=word}else line=next;
 }
 if(line)out.push(line);return out;
}
function ph(s,f,sz,w,ld=sz*1.25){return lines(s,f,sz,w).length*ld}
class Page {
 constructor(){this.ops=[];this.links=[]}
 rect(x,y,w,h,fill,stroke=null,sw=.6,alpha=false){if(w<=0||h<=0)return;this.ops.push('q '+(alpha?'/GS82 gs ':'')+(fill?color(fill)+' rg ':'')+(stroke?color(stroke)+' RG '+n(sw)+' w ':'')+[x,H-y-h,w,h].map(n).join(' ')+' re '+(fill&&stroke?'B':fill?'f':'S')+' Q')}
 line(x,y,x2,y2,c=DEF.line,sw=.7){this.ops.push('q '+color(c)+' RG '+n(sw)+' w '+[x,H-y].map(n).join(' ')+' m '+[x2,H-y2].map(n).join(' ')+' l S Q')}
 text(s,x,y,f='R',sz=11,c=DEF.ink,align='left'){let value=norm(s);if(!value)return;let tw=width(value,f,sz);if(align==='right')x-=tw;else if(align==='center')x-=tw/2;
  for(const r of richRuns(value)){const font=face(f,r.italic);this.ops.push('BT /'+font+' '+n(sz)+' Tf '+color(c)+' rg 1 0 0 1 '+n(x)+' '+n(H-y-sz*.84)+' Tm <'+rawHex(r.text)+'> Tj ET');x+=rawWidth(r.text,font,sz)}
 }
 para(s,x,y,w,f='R',sz=11,ld=sz*1.25,c=DEF.ink,align='left'){for(let l of lines(s,f,sz,w)){this.text(l,align==='center'?x+w/2:align==='right'?x+w:x,y,f,sz,c,align);y+=ld;}return y}
 image(name,x,y,w,h){this.ops.push('q '+[w,0,0,h,x,H-y-h].map(n).join(' ')+' cm /'+name+' Do Q')}
 link(x,y,w,h,target){this.links.push({x,y,w,h,target})}
 append(p){this.ops.push(...p.ops);this.links.push(...p.links)}
}
class PDF {
 constructor(){this.objects=[null];this.pages=[];this.images={}}
 alloc(){this.objects.push(null);return this.objects.length-1}
 set(i,s){this.objects[i]=typeof s==='string'?[ascii(s)]:s}
 obj(s){let i=this.alloc();this.set(i,s);return i}
 stream(data,dict=''){const b=typeof data==='string'?ascii(data):data;return this.obj([ascii('<< /Length '+b.length+' '+dict+' >>\nstream\n'),b,ascii('\nendstream')])}
 jpeg(name,bytes,w,h){this.images[name]=this.stream(bytes,'/Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode')}
 add(page){this.pages.push(page)}
 save(title){
  const catalog=this.alloc(), pagesRoot=this.alloc(), pageIds=this.pages.map(()=>this.alloc());
  const fontIds={};for(let k in FONTS){fontIds[k]=this.obj('<< /Type /Font /Subtype /Type1 /BaseFont /'+FONTS[k]+' /Encoding /WinAnsiEncoding >>')}
  const gs=this.obj('<< /Type /ExtGState /ca 0.82 /CA 0.82 >>');
  const resources='<< /Font << '+Object.entries(fontIds).map(([k,i])=>'/'+k+' '+i+' 0 R').join(' ')+' >> /ExtGState << /GS82 '+gs+' 0 R >> /XObject << '+Object.entries(this.images).map(([k,i])=>'/'+k+' '+i+' 0 R').join(' ')+' >> >>';
  for(let i=0;i<this.pages.length;i++){
   let p=this.pages[i], s=this.stream(p.ops.join('\n')), annotations=[];
   for(let a of p.links){
    const R=[a.x,H-a.y-a.h,a.x+a.w,H-a.y].map(n).join(' ');let action;
    if(typeof a.target==='number'&&pageIds[a.target])action='/Dest ['+pageIds[a.target]+' 0 R /Fit]';
    else if(typeof a.target==='string'&&/^https?:\/\//i.test(a.target))action='/A << /S /URI /URI <'+Array.from(ascii(a.target)).map(v=>v.toString(16).padStart(2,'0')).join('')+'> >>';
    else continue;
    annotations.push(this.obj('<< /Type /Annot /Subtype /Link /Rect ['+R+'] /Border [0 0 0] '+action+' >>'));
   }
   this.set(pageIds[i],'<< /Type /Page /Parent '+pagesRoot+' 0 R /MediaBox [0 0 '+n(W)+' '+n(H)+'] /Resources '+resources+' /Contents '+s+' 0 R'+(annotations.length?' /Annots ['+annotations.map(j=>j+' 0 R').join(' ')+']':'')+' >>');
  }
  this.set(pagesRoot,'<< /Type /Pages /Count '+pageIds.length+' /Kids ['+pageIds.map(i=>i+' 0 R').join(' ')+'] >>');
  this.set(catalog,'<< /Type /Catalog /Pages '+pagesRoot+' 0 R /PageMode /UseNone >>');
  let meta=this.obj('<< /Title <'+hex(title)+'> /Author <'+hex('Research & Tech')+'> /Creator <'+hex('Research & Tech — edición web')+'> >>');
  let parts=[ascii('%PDF-1.4\n'),new Uint8Array([37,226,227,207,211,10])], pos=parts.reduce((a,b)=>a+b.length,0),offsets=[0];
  const push=b=>{if(typeof b==='string')b=ascii(b);parts.push(b);pos+=b.length};
  for(let i=1;i<this.objects.length;i++){offsets.push(pos);push(i+' 0 obj\n');for(let b of this.objects[i])push(b);push('\nendobj\n')}
  let start=pos;push('xref\n0 '+this.objects.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+this.objects.length+' /Root '+catalog+' 0 R /Info '+meta+' 0 R >>\nstartxref\n'+start+'\n%%EOF\n');
  return new Blob(parts,{type:'application/pdf'});
 }
}
const q=(e,s)=>e?.querySelector(s), qa=(e,s)=>Array.from(e?.querySelectorAll(s)||[]);
function txt(e){
 if(!e)return '';
 if(!q(e,'em.tech-term'))return norm(e.textContent);
 const clone=e.cloneNode(true);
 for(const term of qa(clone,'em.tech-term'))term.textContent=IT_START+norm(term.textContent)+IT_END;
 return norm(clone.textContent);
}
function parseArticle(doc,url,link){
 const a=q(doc,'article.article')||q(doc,'main article');if(!a)throw Error('No se encontró el artículo '+url);
 const title=txt(q(a,'.article-heading,h1'));if(!title)throw Error('Artículo sin título: '+url);
 const k=qa(a,'.kicker span');
 let figs=qa(a,'figure.visual,figure'), sections=qa(a,'.flow section');
 let blocks=sections.map(e=>({heading:txt(q(e,'h2,h3')),text:qa(e,'p,li').map(txt).join(' ')}));
 if(!blocks.length)blocks=qa(a,'section').map(e=>({heading:txt(q(e,'h2,h3')),text:qa(e,'p,li').map(txt).join(' ')}));
 const source=q(a,'.source');
 return {title,kind:txt(k[0])||txt(q(link,'.type-label'))||'Artículo',group:txt(k[1])||txt(q(link.closest('.chapter-group'),'h2,h3'))||'Artículos',
  depth:txt(k[2]),dek:txt(q(a,'.stand')),original:txt(q(a,'.byline .original')),byline:txt(q(a,'.byline span:not(.original)')),
  lead:txt(q(a,'.opening')),figs,blocks,brief:a.classList.contains('brief'),
  noteTitle:txt(q(a,'.takeaway strong')),note:txt(q(a,'.takeaway p')),sources:qa(source,'a[href]').map(e=>({label:txt(e),url:new URL(e.getAttribute('href'),url).href})),
  sourceText:qa(source,'p').map(txt),url,theme:a.dataset.theme||link.dataset.theme||'models'};
}
async function documentAt(url){let r=await fetch(url,{cache:'no-cache',credentials:'same-origin'});if(!r.ok)throw Error('No se pudo cargar '+new URL(url).pathname+' ('+r.status+')');return new DOMParser().parseFromString(await r.text(),'text/html')}
function theme(a){let [accent,tint,mid]=themes[a.theme]||[DEF.accent,DEF.tint,DEF.mid];return {...DEF,accent,tint,mid,...a.palette}}
function colorVars(style){let out={};for(let m of style.matchAll(/--([\w-]+)\s*:\s*(#[0-9a-f]{6}|#[0-9a-f]{3})\b/gi))out[m[1]]=m[2];return out}
async function issueColors(index,url){let palette={...DEF},byTheme={};let style=qa(index,'style').map(e=>e.textContent).join('\n');for(let link of qa(index,'link[rel="stylesheet"][href]')){try{let u=new URL(link.getAttribute('href'),url);if(u.origin!==location.origin)continue;let r=await fetch(u,{credentials:'same-origin'});if(r.ok)style+='\n'+await r.text()}catch{/* default colours remain */}}
 let base=colorVars(style.match(/:root\s*\{([^}]*)\}/)?.[1]||'');for(let k of ['paper','ink','muted','line'])if(base[k])palette[k]=base[k];if(base.teal)palette.accent=base.teal;if(base.soft)palette.tint=base.soft;for(let key of ['cover-top','cover-bottom','cover-accent'])if(base[key])palette[key]=base[key];
 for(let m of style.matchAll(/\[data-theme=["']([^"']+)["']\]\s*\{([^}]*)\}/g)){let v=colorVars(m[2]);byTheme[m[1]]={...palette,accent:v.section||v.teal||palette.accent,tint:v.tint||v.soft||palette.tint,mid:v['theme-mid']||palette.mid}}
 return {palette,byTheme};}
/* Publication date is the cover's masthead; brand is the secondary line. */
function coverMast(p,data,x,w,large){
 const palette=data.palette||DEF, date=data.date?data.date.toLocaleLowerCase('es-ES'):data.issue;
 const dateSize=Math.min(46,Math.floor(46*w/Math.max(w,width(date,'T',46))));
 p.text(date,x,large?19:18,'T',dateSize,palette.ink);
 const brandY=(large?19:18)+dateSize+9, detail=large?13:10;
 p.text(data.brand,x,brandY,'T',large?23:20,palette.ink);
 p.text(data.issue,x+w,brandY+6,'B',detail,palette.accent,'right');
 const ruleY=large?113:103;
 p.line(x,ruleY,x+w,ruleY,palette.ink,.65);
 const strap=data.strap||'REVISTA SEMANAL DE INVESTIGACIÓN Y TECNOLOGÍA';
 const countW=width(data.count,'B',detail)+12;
 p.para(strap,x,ruleY+8,w-countW,'B',detail,detail*1.12,palette.ink);
 p.text(data.count,x+w,ruleY+8,'B',detail,palette.ink,'right');
}

/* Both PDF formats share the same content, image pipeline and PDF writer.
   Their typography/pagination are intentionally independent. */
function createPrintLayout(){
 const M=40,CW=W-2*M,BOTTOM=795;
function header(p,a,x,y,w,s=1,compact=false){
 const t=theme(a);let kind=[a.kind.toUpperCase(),a.group.toUpperCase()].filter(Boolean).join(' / ');
 y=p.para(kind,x,y,w,'B',8.4*s,10.5*s,t.accent)+5*s;
 let size=(compact?25:35)*s;
 while(ph(a.title,'T',size,w,size*1.03)>size*2.15 && size>(compact?21:28)*s)size-=.75;
 y=p.para(a.title,x,y,w,'T',size,size*1.045,t.ink)+5*s;
 if(a.dek)y=p.para(a.dek,x,y,w,'I',(compact?12:14)*s,(compact?14:16.5)*s,t.muted)+5*s;
 if(a.original)y=p.para(a.original,x,y,w,'I',8.8*s,10.7*s,t.muted)+1.5*s;
 if(a.byline)y=p.para(a.byline,x,y,w,'R',8.5*s,10.5*s,t.muted)+4*s;
 p.line(x,y,w+x,y,t.line,.65);return y+7*s;
}
function body(p,blocks,x,y,w,s=1,compact=false){
 for(let b of blocks){if(b.heading)y=p.para(b.heading,x,y,w,'T',(compact?13:15)*s,(compact?15:17)*s)+2.5*s;
  if(b.text)y=p.para(b.text,x,y,w,'R',(compact?10.3:11.2)*s,(compact?13.1:14.5)*s)+8*s}
 return y;
}
function columns(p,blocks,x,y,w,s=1){
 if(blocks.length<2)return body(p,blocks,x,y,w,s);
 let gap=22,ww=(w-gap)/2;let pick=1,delta=Infinity;
 for(let i=1;i<blocks.length;i++){let b1=new Page(),b2=new Page();let d=Math.abs(body(b1,blocks.slice(0,i),0,0,ww,s)-body(b2,blocks.slice(i),0,0,ww,s));if(d<delta){pick=i;delta=d}}
 let a=body(p,blocks.slice(0,pick),x,y,ww,s),b=body(p,blocks.slice(pick),x+ww+gap,y,ww,s);p.line(x+ww+gap/2,y,x+ww+gap/2,Math.max(a,b)-7,DEF.line,.5);return Math.max(a,b);
}
function note(p,a,x,y,w,s=1){
 if(!a.note)return y;const t=theme(a),sz=10*s,ld=12.4*s,ttl=8.6*s;let pad=9*s;
 let hh=2*pad+ttl*1.3+ph(a.note,'R',sz,w-2*pad,ld)+3*s;
 p.rect(x,y,w,hh,t.tint);p.rect(x,y,3,hh,t.accent);let yy=p.para(a.noteTitle.toUpperCase(),x+pad,y+pad,w-2*pad,'B',ttl,ttl*1.3,t.accent)+3*s;
 p.para(a.note,x+pad,yy,w-2*pad,'R',sz,ld,t.ink);return y+hh+7*s;
}
function sources(p,a,x,y,w,s=1,compact=false){
 let t=theme(a),sz=8*s,ld=10*s;
 for(let text of a.sourceText){if(text)y=p.para(text,x,y,w,'R',sz,ld,t.muted)+2*s}
 let xx=x,yy=y;for(let [i,l] of a.sources.entries()){
  let label=i===0?'Fuente original':l.label, wid=width(label,'B',sz);
  if(xx+wid>x+w){xx=x;yy+=ld+2}
  p.text(label,xx,yy,'B',sz,t.accent);p.link(xx,yy,wid,ld,l.url);xx+=wid+12*s;
 }
 if(a.sources.length)yy+=ld;
 return yy+4*s;
}
function arrow(p,x1,y1,x2,y2,c){
 p.line(x1,y1,x2,y2,c,1.3);let an=Math.atan2(y2-y1,x2-x1);p.line(x2,y2,x2-5*Math.cos(an-.6),y2-5*Math.sin(an-.6),c,1.2);p.line(x2,y2,x2-5*Math.cos(an+.6),y2-5*Math.sin(an+.6),c,1.2)
}
function figureInner(p,f,a,x,y,w,s=1){
 const t=theme(a),small=w<275, title=txt(q(f,'h2,h3'));let fs=(small?12.4:15.5)*s, sub=9.1*s;
 if(title)y=p.para(title,x,y,w,'T',fs,fs*1.14,t.ink)+9*s;
 const embedded=a.figureImages?.get(f);
 if(embedded){
  let iw=w,ih=iw*embedded.h/embedded.w;
  if(ih>235*s){ih=235*s;iw=ih*embedded.w/embedded.h}
  p.image(embedded.name,x+(w-iw)/2,y,iw,ih);y+=ih+8*s;
 }else if(q(f,'.bar-grid')){
  let rows=qa(f,'.bar-row');for(let [i,r] of rows.entries()){
   let label=txt(r.firstElementChild),val=txt(q(r,'strong')),pct=parseFloat(q(r,'.bar-fill')?.style.getPropertyValue('--w'))||0;
   let barH=12*s;
   if(small){let lw=w-width(val,'B',sub)-8;let labelY=y;y=p.para(label,x,y,lw,'B',sub,sub*1.25,t.ink);p.text(val,x+w,labelY,'B',sub,t.accent,'right');y+=3*s;p.rect(x,y,w,barH,t.tint);p.rect(x,y,w*Math.max(0,Math.min(pct,100))/100,barH,i?t.mid:t.accent);y+=barH+9*s}
   else{let labelW=w*.32,bw=w*.52,xx=x+labelW;let yy=y;p.para(label,x,yy,labelW-6,'B',10*s,12*s,t.ink);p.rect(xx,yy,bw,17*s,t.tint);p.rect(xx,yy,bw*Math.max(0,Math.min(pct,100))/100,17*s,i?t.mid:t.accent);p.text(val,x+w,yy+1,'B',10.2*s,t.accent,'right');y+=26*s}
  }
  let axis=qa(f,'.axis span');if(axis.length){let ax=small?x:x+w*.32,aw=small?w:w*.52;axis.forEach((v,i)=>p.text(txt(v),ax+aw*i/Math.max(1,axis.length-1),y,'R',7.4*s,t.muted,i===0?'left':i===axis.length-1?'right':'center'));y+=12*s}
 }else if(q(f,'table')){
  let rows=qa(f,'tr').map(r=>qa(r,'th,td').map(txt));let cols=Math.max(...rows.map(r=>r.length)),cw=w/cols;
  for(let [i,r] of rows.entries()){let h=Math.max(16*s,...r.map(v=>ph(v,i===0?'B':'R',sub,cw-8*s,sub*1.25)+9*s));p.rect(x,y,w,h,i===0?t.tint:i%2?'#ffffff':t.paper,null);r.forEach((v,j)=>p.para(v,x+j*cw+4*s,y+4.5*s,cw-8*s,i===0?'B':'R',sub,sub*1.25,t.ink,j?'center':'left'));p.line(x,y+h,x+w,y+h,t.line,.45);y+=h}y+=7*s;
 }else if(q(f,'.diagram')){
  let nodes=qa(f,'.node'),gap=16*s;if(small||nodes.length>4){
   for(let [i,node] of nodes.entries()){let a1=txt(q(node,'strong')),a2=txt(q(node,'small'));let hh=ph(a1,'B',10*s,w-14*s,12*s)+ph(a2,'R',8.6*s,w-14*s,10.5*s)+12*s;
    p.rect(x,y,w,hh,t.tint,t.mid,.7);let yy=p.para(a1,x+7*s,y+6*s,w-14*s,'B',10*s,12*s,t.ink,'center');p.para(a2,x+7*s,yy,w-14*s,'R',8.6*s,10.5*s,t.muted,'center');y+=hh;if(i<nodes.length-1){arrow(p,x+w/2,y+2*s,x+w/2,y+gap-2*s,t.accent);y+=gap}}
  }else{
   let nw=(w-gap*(nodes.length-1))/nodes.length, heights=nodes.map(node=>ph(txt(q(node,'strong')),'B',11*s,nw-12*s,13*s)+ph(txt(q(node,'small')),'R',9*s,nw-12*s,11*s)+16*s),hh=Math.max(41*s,...heights);
   nodes.forEach((node,i)=>{let xx=x+i*(nw+gap);p.rect(xx,y,nw,hh,t.tint,t.mid,.7);let yy=p.para(txt(q(node,'strong')),xx+6*s,y+8*s,nw-12*s,'B',11*s,13*s,t.ink,'center');p.para(txt(q(node,'small')),xx+6*s,yy,nw-12*s,'R',9*s,11*s,t.muted,'center');if(i<nodes.length-1)arrow(p,xx+nw+2*s,y+hh/2,xx+nw+gap-2*s,y+hh/2,t.accent)});y+=hh;
  }y+=8*s;
 }else if(q(f,'.chip-board')){
  let cells=qa(f,'.core'),cols=Math.min(5,cells.length),g=5*s,cw=(w-(cols-1)*g)/cols,hh=Math.min(28*s,cw*.83);
  cells.forEach((c,i)=>{let xx=x+(i%cols)*(cw+g),yy=y+Math.floor(i/cols)*(hh+g),ultra=c.classList.contains('ultra');p.rect(xx,yy,cw,hh,ultra?t.accent:t.tint,t.mid,.45);p.text(txt(c),xx+cw/2,yy+(hh-11*s)/2,'B',11*s,ultra?'#ffffff':t.ink,'center')});y+=Math.ceil(cells.length/cols)*(hh+g);
  y=p.para(qa(f,'.chip-key span').map(txt).join(' · '),x,y+3*s,w,'B',sub,sub*1.3,t.muted)+5*s;
 }else if(q(f,'.split-wrap')){
  let parts=qa(f,'.split-part'),vals=parts.map(e=>parseFloat(e.style.flex)||parseFloat(txt(e))||1),total=vals.reduce((a,b)=>a+b,0);let xx=x;
  parts.forEach((e,i)=>{let bw=w*vals[i]/total;p.rect(xx,y,bw,28*s,i?t.mid:t.accent);p.text(txt(e),xx+bw/2,y+7*s,'B',13*s,i?t.ink:'#ffffff','center');xx+=bw});y+=35*s;
  for(let e of qa(f,'.split-labels span'))y=p.para(txt(e),x,y,w,'B',sub,sub*1.25,t.ink)+2*s;
 }else{
  // Preserve all visible labels for an unrecognised figure rather than omit it.
  let cloned=f.cloneNode(true);for(let e of qa(cloned,'h2,h3,figcaption'))e.remove();
  y=p.para(txt(cloned),x,y,w,'R',sub,sub*1.35,t.ink)+6*s;
 }
 let cap=txt(q(f,'figcaption'));if(cap)y=p.para(cap,x,y,w,'R',8*s,10.3*s,t.muted)+1*s;
 return y;
}
function figure(p,f,a,x,y,w,s=1){let pad=9*s, inner=new Page();let end=figureInner(inner,f,a,x+pad,y+pad,w-2*pad,s)+pad;
 p.rect(x,y,w,end-y,'#ffffff',theme(a).line,.75);p.append(inner);return end+9*s;
}
function illustratedArticle(p,a,y,s){
 let t=theme(a);y=header(p,a,M,y,CW,s,true);
 if(a.lead)y=p.para(a.lead,M,y,CW,'I',12.6*s,15.1*s,t.ink)+7*s;
 let methods=a.figs.filter(f=>a.figureImages.has(f)),other=a.figs.filter(f=>!a.figureImages.has(f));
 for(let f of methods)y=figure(p,f,a,M,y,CW,s);
 if(a.blocks.length)y=body(p,a.blocks.slice(0,1),M,y,CW,s,true);
 let gap=17,left=Math.round(CW*.56),right=CW-left-gap, start=y;
 let l=body(p,a.blocks.slice(1),M,start,left,s,true),r=start;
 for(let f of other)r=figure(p,f,a,M+left+gap,r,right,s);
 y=Math.max(l,r);
 y=note(p,a,M,y,CW,s);return sources(p,a,M,y,CW,s,false);
}
function article(p,a,y,s=1,compact=false){
 if(a.figureImages?.size)return illustratedArticle(p,a,y,s);
 y=header(p,a,M,y,CW,s,compact);let t=theme(a);
 if(compact){
  const gap=17, left=303, right=CW-left-gap, start=y;
  let l=start;if(a.lead)l=p.para(a.lead,M,l,left,'I',12*s,14.4*s,t.ink)+5*s;
  l=body(p,a.blocks,M,l,left,s,true);let r=start;for(let f of a.figs)r=figure(p,f,a,M+left+gap,r,right,s);
  y=Math.max(l,r);
 }else{
  if(a.lead)y=p.para(a.lead,M,y,CW,'I',15*s,18.3*s,t.ink)+9*s;
  for(let f of a.figs)y=figure(p,f,a,M,y,CW,s);
  y=columns(p,a.blocks,M,y,CW,s);
 }
 y=note(p,a,M,y,CW,s);return sources(p,a,M,y,CW,s,compact);
}
function mast(p,issue,number,palette=DEF){
 p.rect(0,0,W,H,palette.paper);p.text('Research & Tech',M,24,'T',14,palette.ink);p.text(issue,M+CW,27,'B',8.2,palette.muted,'right');p.line(M,47,M+CW,47,palette.line);p.line(M,807,M+CW,807,palette.line);p.text('RESEARCH & TECH / '+issue,M,816,'B',8,palette.accent);p.text(String(number).padStart(2,'0'),M+CW,815,'B',10,palette.ink,'right');
}
function coverPage(data,pdf,coverImage){
 const p=new Page();p.rect(0,0,W,H,DEF.paper);if(coverImage)p.image('Cover',0,0,W,H);else p.rect(0,0,W,H,'#192e50');
 const w=CW, palette=data.palette||DEF; p.rect(0,0,W,136,palette['cover-top']||'#f5f3ef',null,.6,true);
 coverMast(p,data,M,w,false);
 let headline=data.headline||data.issue, summary=data.summary, hs=26, sh=ph(summary,'R',10.4,w,13.2), hh=ph(headline,'T',hs,w,hs*1.12);
 let y=H-24-sh-hh-20;p.rect(0,y-16,W,H-y+16,palette['cover-bottom']||'#101e35',null,.6,true);
 p.link(M,24,w,100,1);
 p.text('EN ESTA EDICIÓN',M,y,'B',8.5,palette['cover-accent']||'#b4d2ff');y+=14;y=p.para(headline,M,y,w,'T',hs,hs*1.12,'#ffffff')+5;
 p.para(summary,M,y,w,'R',10.4,13.2,'#ffffff');return p;
}
function tocPages(articles,issue,articleStarts,tocCount){
 let pages=[],p=null,y=0,last='';
 function start(){p=new Page();mast(p,issue,pages.length+2,articles[0]?.basePalette||DEF);p.text('En esta edición',M,64,'T',31);p.text(articles.length+' artículos · Papers y noticias',M,105,'R',11,DEF.muted);p.para('Textos editoriales basados en la selección semanal; no implican verificación independiente de los originales.',M,120,CW,'R',8.2,10.5,DEF.muted);y=140;pages.push(p);last=''}
 start();
 for(let [i,a] of articles.entries()){
  let label=a.kind.toUpperCase(),t=theme(a),head=a.group!==last, rowH=Math.max(21,ph(a.title,'R',11.5,CW-108,14.2)+10);
  if(y+rowH+(head?26:0)>BOTTOM){start();head=true}
  if(head){p.text(a.group.toUpperCase(),M,y,'B',10,t.accent);p.line(M,y+16,M+CW,y+16,t.line,.65);y+=22;last=a.group}
  p.text(label,M,y+3,'B',8.6,t.accent);p.para(a.title,M+62,y+2,CW-108,'R',11.5,14.2,t.ink);let target=articleStarts[i]+1+tocCount;
  p.text(String(target+1).padStart(2,'0'),M+CW,y+3,'B',10,t.accent,'right');p.link(M,y,CW,rowH,target);y+=rowH;
 }
 return pages;
}
function longArticle(a,issue,basePage){
 // Draw all sections across as many pages as necessary, never clip or silently drop text.
 let pages=[],p,y;
 function next(first=false){p=new Page();mast(p,issue,basePage+pages.length+1,a.basePalette||DEF);pages.push(p);y=61;if(first)y=header(p,a,M,y,CW,.94,false);}
 next(true);
 function paragraph(text,f,size,ld,color,indent=0){for(let ln of lines(text,f,size,CW-indent)){if(y+ld>BOTTOM)next();p.text(ln,M+indent,y,f,size,color);y+=ld}y+=7}
 if(a.lead)paragraph(a.lead,'I',13,17,DEF.ink);
 for(let f of a.figs){let tmp=new Page(),end=figure(tmp,f,a,M,y,CW,.9);if(end>BOTTOM){next();tmp=new Page();end=figure(tmp,f,a,M,y,CW,.9)}if(end>BOTTOM){paragraph(txt(f),'R',10.4,13,DEF.ink)}else{p.append(tmp);y=end}}
 for(let block of a.blocks){if(y+44>BOTTOM)next();paragraph(block.heading,'T',14,17,DEF.ink);paragraph(block.text,'R',11.1,14.5,DEF.ink)}
 let tmp=new Page(),end=note(tmp,a,M,y,CW,.9);if(end>BOTTOM){next();tmp=new Page();end=note(tmp,a,M,y,CW,.9)}if(end>BOTTOM){paragraph(a.noteTitle+' · '+a.note,'R',10.4,13,DEF.ink)}else{p.append(tmp);y=end}
 tmp=new Page();end=sources(tmp,a,M,y,CW,.9);if(end>BOTTOM){next();tmp=new Page();end=sources(tmp,a,M,y,CW,.9)}p.append(tmp);
 return pages;
}
function makeArticlePages(articles,issue,tocCount){
 let pages=[],starts=[],i=0;
 while(i<articles.length){
  let a=articles[i], p=new Page();mast(p,issue,pages.length+tocCount+2,a.basePalette||DEF);let y=61, count=1, success=false;
  if(a.brief&&articles[i+1]?.brief&&!a.figureImages?.size&&!articles[i+1]?.figureImages?.size){for(let s of [1,.96,.94,.92,.9,.89]){let tmp=new Page(),end=article(tmp,a,y,s,true);let start2=end+15;tmp.line(M,start2-7,M+CW,start2-7,DEF.muted,.9);let end2=article(tmp,articles[i+1],start2,s,true);if(end2<=BOTTOM){p.append(tmp);count=2;success=true;break}}}
  if(!success){for(let s of [1,.97,.94,.91,.9]){let tmp=new Page(),end=article(tmp,a,y,s,false);if(end<=BOTTOM){p.append(tmp);success=true;break}}}
  let start=pages.length;for(let j=0;j<count;j++)starts.push(start);
  if(success)pages.push(p);else pages.push(...longArticle(a,issue,pages.length+tocCount+1));i+=count;
 }
 return {pages,starts};
}

 return {makeArticlePages,tocPages,coverPage};
}
function createOnlineLayout(){
 const M=28,CW=W-2*M,BOTTOM=794;
/* Mobile-friendly A4: generous type, one column, and pagination rather than scaling tiny text. */
const TYPE={min:13,body:16,bodyCompact:14.5,lead:17,head:19};
function header(p,a,x,y,w,compact=false){
 const t=theme(a),kind=[a.kind.toUpperCase(),a.group.toUpperCase()].filter(Boolean).join(' / ');
 y=p.para(kind,x,y,w,'B',13,16,t.accent)+6;
 const size=compact?29:33;
 y=p.para(a.title,x,y,w,'T',size,size*1.08,t.ink)+7;
 if(a.dek)y=p.para(a.dek,x,y,w,'I',compact?16:17,21,t.muted)+6;
 if(a.original)y=p.para(a.original,x,y,w,'I',13,16,t.muted)+2;
 if(a.byline)y=p.para(a.byline,x,y,w,'R',13,16,t.muted)+5;
 p.line(x,y,x+w,y,t.line,.75);return y+10;
}
function body(p,blocks,x,y,w,compact=false){
 const sz=compact?TYPE.bodyCompact:TYPE.body,ld=compact?18:20.8;
 for(let b of blocks){if(b.heading)y=p.para(b.heading,x,y,w,'T',compact?17.5:19,compact?20:23)+3;
  if(b.text)y=p.para(b.text,x,y,w,'R',sz,ld)+8}
 return y;
}
function note(p,a,x,y,w,compact=false){
 if(!a.note)return y;const t=theme(a),sz=compact?13.5:14.5,ld=compact?17:18.5,ttl=13,pad=9;
 const hh=2*pad+ph((a.noteTitle||'Límites de la evidencia').toUpperCase(),'B',ttl,w-2*pad,16)+ph(a.note,'R',sz,w-2*pad,ld)+4;
 p.rect(x,y,w,hh,t.tint);p.rect(x,y,3,hh,t.accent);
 let yy=p.para((a.noteTitle||'Límites de la evidencia').toUpperCase(),x+pad,y+pad,w-2*pad,'B',ttl,16,t.accent)+4;
 p.para(a.note,x+pad,yy,w-2*pad,'R',sz,ld,t.ink);return y+hh+8;
}
function sources(p,a,x,y,w){
 let t=theme(a),sz=13,ld=16;
 for(let v of a.sourceText){if(v)y=p.para(v,x,y,w,'R',sz,ld,t.muted)+3}
 // Wrap every link safely; long text must not overlap a neighboring link.
 let xx=x,yy=y;
 for(let [i,l] of a.sources.entries()){
  let label=i===0?'Fuente original':l.label, wid=width(label,'B',sz);
  if(wid>w){
   if(xx>x){xx=x;yy+=ld+2}
   for(let line of lines(label,'B',sz,w)){let ww=width(line,'B',sz);p.text(line,x,yy,'B',sz,t.accent);p.link(x,yy,ww,ld,l.url);yy+=ld}
   continue
  }
  if(xx+wid>x+w){xx=x;yy+=ld+2}
  p.text(label,xx,yy,'B',sz,t.accent);p.link(xx,yy,wid,ld,l.url);xx+=wid+13;
 }
 if(xx>x)yy+=ld;
 return yy+4;
}
function arrow(p,x1,y1,x2,y2,c){
 p.line(x1,y1,x2,y2,c,1.3);let an=Math.atan2(y2-y1,x2-x1);p.line(x2,y2,x2-5*Math.cos(an-.6),y2-5*Math.sin(an-.6),c,1.2);p.line(x2,y2,x2-5*Math.cos(an+.6),y2-5*Math.sin(an+.6),c,1.2)
}
function figureInner(p,f,a,x,y,w,compact=false){
 const t=theme(a),title=txt(q(f,'h2,h3')),fs=compact?17:18.5,sub=13,ld=16;
 if(title)y=p.para(title,x,y,w,'T',fs,fs*1.17,t.ink)+7;
 const embedded=a.figureImages?.get(f);
 if(embedded){
  let iw=w,ih=iw*embedded.h/embedded.w,cap=compact?235:285;
  if(ih>cap){ih=cap;iw=ih*embedded.w/embedded.h}
  p.image(embedded.name,x+(w-iw)/2,y,iw,ih);y+=ih+7;
 }else if(q(f,'.bar-grid')){
  let rows=qa(f,'.bar-row');for(let [i,r] of rows.entries()){
   let label=txt(r.firstElementChild),val=txt(q(r,'strong')),pct=parseFloat(q(r,'.bar-fill')?.style.getPropertyValue('--w'))||0;
   let labelW=w*.38, valW=Math.max(width(val,'B',13)+9,w*.12),bw=w-labelW-valW-8,xx=x+labelW;
   if(bw<60){let ww=w-width(val,'B',13)-12,yy=y;y=p.para(label,x,y,ww,'B',13,16,t.ink);p.text(val,x+w,yy,'B',13,t.accent,'right');p.rect(x,y+3,w,13,t.tint);p.rect(x,y+3,w*Math.max(0,Math.min(pct,100))/100,13,i?t.mid:t.accent);y+=22}
   else{let hh=Math.max(22,ph(label,'B',13,labelW-7,16)+6);p.para(label,x,y+2,labelW-7,'B',13,16,t.ink);p.rect(xx,y+4,bw,14,t.tint);p.rect(xx,y+4,bw*Math.max(0,Math.min(pct,100))/100,14,i?t.mid:t.accent);p.text(val,x+w,y+2,'B',13,t.accent,'right');y+=hh+3}
  }
  let axis=qa(f,'.axis span');if(axis.length){let vw=w*.12,aw=w*.62-vw-8,ax=x+w*.38;axis.forEach((v,i)=>p.text(txt(v),ax+aw*i/Math.max(1,axis.length-1),y,'R',13,t.muted,i===0?'left':i===axis.length-1?'right':'center'));y+=18}
 }else if(q(f,'table')){
  let rows=qa(f,'tr').map(r=>qa(r,'th,td').map(txt));let cols=Math.max(1,...rows.map(r=>r.length)),cw=w/cols;
  for(let [i,r] of rows.entries()){let h=Math.max(25,...r.map(v=>ph(v,i===0?'B':'R',sub,cw-10,ld)+10));p.rect(x,y,w,h,i===0?t.tint:i%2?'#ffffff':t.paper,null);r.forEach((v,j)=>p.para(v,x+j*cw+5,y+5,cw-10,i===0?'B':'R',sub,ld,t.ink,j?'center':'left'));p.line(x,y+h,x+w,y+h,t.line,.5);y+=h}y+=6;
 }else if(q(f,'.diagram')){
  let nodes=qa(f,'.node'),gap=16;
  if(nodes.length>4){
   for(let [i,node] of nodes.entries()){let a1=txt(q(node,'strong')),a2=txt(q(node,'small'));let hh=ph(a1,'B',14,w-14,17)+ph(a2,'R',13,w-14,16)+12;
    p.rect(x,y,w,hh,t.tint,t.mid,.7);let yy=p.para(a1,x+7,y+6,w-14,'B',14,17,t.ink,'center');p.para(a2,x+7,yy,w-14,'R',13,16,t.muted,'center');y+=hh;if(i<nodes.length-1){arrow(p,x+w/2,y+2,x+w/2,y+gap-2,t.accent);y+=gap}}
  }else if(nodes.length){
   let nw=(w-gap*(nodes.length-1))/nodes.length, heights=nodes.map(node=>ph(txt(q(node,'strong')),'B',14,nw-14,17)+ph(txt(q(node,'small')),'R',13,nw-14,16)+14),hh=Math.max(50,...heights);
   nodes.forEach((node,i)=>{let xx=x+i*(nw+gap);p.rect(xx,y,nw,hh,t.tint,t.mid,.7);let yy=p.para(txt(q(node,'strong')),xx+7,y+7,nw-14,'B',14,17,t.ink,'center');p.para(txt(q(node,'small')),xx+7,yy,nw-14,'R',13,16,t.muted,'center');if(i<nodes.length-1)arrow(p,xx+nw+2,y+hh/2,xx+nw+gap-2,y+hh/2,t.accent)});y+=hh;
  }y+=8;
 }else if(q(f,'.chip-board')){
  let cells=qa(f,'.core'),cols=Math.max(1,Math.min(5,cells.length)),g=6,cw=(w-(cols-1)*g)/cols,hh=Math.max(30,Math.min(38,cw*.83));
  cells.forEach((c,i)=>{let xx=x+(i%cols)*(cw+g),yy=y+Math.floor(i/cols)*(hh+g),ultra=c.classList.contains('ultra');p.rect(xx,yy,cw,hh,ultra?t.accent:t.tint,t.mid,.45);p.text(txt(c),xx+cw/2,yy+(hh-13)/2,'B',13,ultra?'#ffffff':t.ink,'center')});y+=Math.ceil(cells.length/cols)*(hh+g);
  y=p.para(qa(f,'.chip-key span').map(txt).join(' · '),x,y+3,w,'B',sub,ld,t.muted)+5;
 }else if(q(f,'.split-wrap')){
  let parts=qa(f,'.split-part'),vals=parts.map(e=>parseFloat(e.style.flex)||parseFloat(txt(e))||1),total=vals.reduce((a,b)=>a+b,0);let xx=x;
  parts.forEach((e,i)=>{let bw=w*vals[i]/total;p.rect(xx,y,bw,31,i?t.mid:t.accent);if(width(txt(e),'B',14)+5<=bw)p.text(txt(e),xx+bw/2,y+8,'B',14,i?t.ink:'#ffffff','center');xx+=bw});y+=38;
  for(let e of qa(f,'.split-labels span'))y=p.para(txt(e),x,y,w,'B',sub,ld,t.ink)+2;
 }else{
  let cloned=f.cloneNode(true);for(let e of qa(cloned,'h2,h3,figcaption'))e.remove();
  y=p.para(txt(cloned),x,y,w,'R',sub,17,t.ink)+5;
 }
 let cap=txt(q(f,'figcaption'));if(cap)y=p.para(cap,x,y,w,'R',13,16,t.muted)+1;
 return y;
}
function figure(p,f,a,x,y,w,compact=false){let pad=9,inner=new Page(),end=figureInner(inner,f,a,x+pad,y+pad,w-2*pad,compact)+pad;
 p.rect(x,y,w,end-y,'#ffffff',theme(a).line,.75);p.append(inner);return end+9;
}
function mast(p,issue,number,palette=DEF){
 p.rect(0,0,W,H,palette.paper);p.text('Research & Tech',M,20,'T',16,palette.ink);p.text(issue,M+CW,22,'B',13,palette.muted,'right');p.line(M,47,M+CW,47,palette.line);p.line(M,807,M+CW,807,palette.line);p.text('RESEARCH & TECH / '+issue,M,815,'B',13,palette.accent);p.text(String(number).padStart(2,'0'),M+CW,815,'B',13,palette.ink,'right');
}
function coverPage(data,pdf,coverImage){
 const p=new Page();p.rect(0,0,W,H,DEF.paper);if(coverImage)p.image('Cover',0,0,W,H);else p.rect(0,0,W,H,'#192e50');
 const w=CW,palette=data.palette||DEF;
 p.rect(0,0,W,151,palette['cover-top']||'#f5f3ef',null,.6,true);
 coverMast(p,data,M,w,true);
 let headline=data.headline||data.issue,summary=data.summary,hs=30,sh=ph(summary,'R',15,w,19),hh=ph(headline,'T',hs,w,hs*1.12);
 let y=H-24-sh-hh-27;p.rect(0,y-18,W,H-y+18,palette['cover-bottom']||'#101e35',null,.6,true);
 p.link(M,18,w,115,1);p.text('EN ESTA EDICIÓN',M,y,'B',13,palette['cover-accent']||'#b4d2ff');y+=21;y=p.para(headline,M,y,w,'T',hs,hs*1.12,'#ffffff')+6;
 p.para(summary,M,y,w,'R',15,19,'#ffffff');return p;
}
function tocPages(articles,issue,articleStarts,tocCount){
 let pages=[],p=null,y=0,last='';
 function start(){p=new Page();mast(p,issue,pages.length+2,articles[0]?.basePalette||DEF);p.text('En esta edición',M,62,'T',32);p.text(articles.length+' artículos · Papers y noticias',M,105,'R',15,DEF.muted);y=p.para('Textos editoriales basados en la selección semanal; no implican verificación independiente de los originales.',M,128,CW,'R',13,16,DEF.muted)+13;pages.push(p);last=''}
 start();
 for(let [i,a] of articles.entries()){
  let label=a.kind.toUpperCase(),t=theme(a),head=a.group!==last, rowH=Math.max(29,ph(a.title,'R',15,CW-120,18.5)+10),headH=ph(a.group.toUpperCase(),'B',13,CW,16)+10;
  if(y+rowH+(head?headH:0)>BOTTOM){start();head=true}
  if(head){y=p.para(a.group.toUpperCase(),M,y,CW,'B',13,16,t.accent)+3;p.line(M,y,M+CW,y,t.line,.65);y+=7;last=a.group}
  p.text(label,M,y+3,'B',13,t.accent);p.para(a.title,M+83,y+2,CW-120,'R',15,18.5,t.ink);let target=articleStarts[i]+1+tocCount;
  p.text(String(target+1).padStart(2,'0'),M+CW,y+3,'B',13,t.accent,'right');p.link(M,y,CW,rowH,target);y+=rowH;
 }
 return pages;
}
function layoutArticle(a,issue,basePage,compact=false,firstLimit=BOTTOM){
 const pages=[];let p,y,firstEnd=0;const limit=()=>pages.length===1?firstLimit:BOTTOM;const t=theme(a),sz=compact?TYPE.bodyCompact:TYPE.body,ld=compact?18:20.8,leadSz=compact?15:17,leadLd=compact?19:22;
 function next(first=false){if(pages.length===1)firstEnd=y;p=new Page();mast(p,issue,basePage+pages.length+1,a.basePalette||DEF);pages.push(p);y=61;if(first)y=header(p,a,M,y,CW,compact);}
 next(true);
 function paragraph(text,f,size,lineHeight,color=t.ink,after=7){
  for(let ln of lines(text,f,size,CW)){if(y+lineHeight>limit())next();p.text(ln,M,y,f,size,color);y+=lineHeight}y+=after;
 }
 function block(b){
  if(!b.heading&&!b.text)return;
  let hs=compact?17.5:19,hl=compact?21:23,need=ph(b.heading,'T',hs,CW,hl)+(b.heading?4:0)+Math.min(ph(b.text,'R',sz,CW,ld),2*ld);
  if(y+need>limit())next();
  if(b.heading)paragraph(b.heading,'T',hs,hl,t.ink,4);
  if(b.text)paragraph(b.text,'R',sz,ld,t.ink,8);
 }
 function atomic(draw,fallback){
  let tmp=new Page(),end=draw(tmp,y);
  if(end>limit()){next();tmp=new Page();end=draw(tmp,y)}
  if(end>limit()){fallback();return}
  p.append(tmp);y=end;
 }
 function drawFigure(f){
  atomic((q,yy)=>figure(q,f,a,M,yy,CW,compact),()=>paragraph(txt(f),'R',13,16,t.ink));
 }
 if(a.lead)paragraph(a.lead,'I',leadSz,leadLd,t.ink,10);
 // Method illustrations remain adjacent to the opening explanation. Results
 // charts come after the text so the reader needn't navigate between columns.
 let methods=a.figs.filter(f=>a.figureImages?.has(f)),other=a.figs.filter(f=>!a.figureImages?.has(f));
 if(methods.length){for(let f of methods)drawFigure(f);for(let b of a.blocks)block(b);for(let f of other)drawFigure(f)}
 else{for(let f of other)drawFigure(f);for(let b of a.blocks)block(b)}
 if(a.note)atomic((q,yy)=>note(q,a,M,yy,CW,compact),()=>{paragraph(a.noteTitle,'B',13,16,t.accent);paragraph(a.note,'R',14,18,t.ink)});
 if(a.sourceText.length||a.sources.length){
  // Keep the source block together where possible, but never drop citations.
  atomic((q,yy)=>sources(q,a,M,yy,CW),()=>{for(const v of a.sourceText)paragraph(v,'R',13,16,t.muted);for(const l of a.sources){if(y+19>limit())next();const label=l.label||'Fuente';let first=y;paragraph(label,'B',13,16,t.accent,2);p.link(M,first,CW,Math.min(18,y-first),l.url)}});
 }
 return {pages,end:y,firstEnd,compact};
}
function makeArticlePages(articles,issue,tocCount){
 let pages=[],starts=[];
 for(let a of articles){
  const first=pages.length;let result=layoutArticle(a,issue,pages.length+tocCount+1,false);
  // Dense papers can use two full A4 pages. Only if the generous type would
  // need more, retry with 14.5-point body: the reference type stays >=13.
  if(result.pages.length>2||result.pages.length===2&&result.end<410){
   let dense=layoutArticle(a,issue,pages.length+tocCount+1,true);
   if(dense.pages.length<result.pages.length||result.pages.length>2&&dense.pages.length===result.pages.length)result=dense;
  }
  // Avoid a nearly empty continuation when content can be distributed more evenly.
  if(result.pages.length===2&&result.end<490){
   const initial=result;
   for(let cutoff of [700,650,600,550]){
    let balanced=layoutArticle(a,issue,pages.length+tocCount+1,initial.compact,cutoff);
    if(balanced.pages.length===2&&Math.abs(balanced.firstEnd-balanced.end)<Math.abs(result.firstEnd-result.end)&&balanced.end>result.end)result=balanced;
   }
  }
  starts.push(first);pages.push(...result.pages);
 }
 return {pages,starts};
}


 return {makeArticlePages,tocPages,coverPage};
}
const pdfLayouts={print:createPrintLayout(),online:createOnlineLayout()};
async function loadFigure(url){
 if(url.origin!==location.origin)throw Error('Figura externa no permitida.');
 let r=await fetch(url,{credentials:'same-origin'});if(!r.ok)throw Error('No se pudo cargar una figura de metodología ('+r.status+').');
 let blob=await r.blob();let bmp;try{bmp=await createImageBitmap(blob)}catch{bmp=await new Promise((ok,no)=>{let img=new Image(),u=URL.createObjectURL(blob);img.onload=()=>{URL.revokeObjectURL(u);ok(img)};img.onerror=()=>{URL.revokeObjectURL(u);no(Error('No se pudo abrir una figura de metodología.'))};img.src=u})}
 const iw=bmp.naturalWidth||bmp.width,ih=bmp.naturalHeight||bmp.height;if(!iw||!ih)throw Error('Figura de metodología sin dimensiones.');
 const cn=document.createElement('canvas'),pw=1600,hh=Math.round(pw*ih/iw);cn.width=pw;cn.height=hh;let ctx=cn.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,pw,hh);ctx.drawImage(bmp,0,0,pw,hh);bmp.close?.();
 const jpeg=await new Promise(resolve=>cn.toBlob(resolve,'image/jpeg',.95));if(!jpeg)throw Error('No se pudo convertir una figura de metodología.');return {bytes:new Uint8Array(await jpeg.arrayBuffer()),w:pw,h:hh};
}
async function loadCover(url){
 if(!url)return null;let r=await fetch(url,{credentials:'same-origin'});if(!r.ok)throw Error('No se pudo cargar la portada.');
 const blob=await r.blob();let bmp;try{bmp=await createImageBitmap(blob)}catch{bmp=await new Promise((ok,no)=>{let img=new Image(),u=URL.createObjectURL(blob);img.onload=()=>{URL.revokeObjectURL(u);ok(img)};img.onerror=()=>{URL.revokeObjectURL(u);no(Error('No se pudo abrir la portada.'))};img.src=u})}
 let cn=document.createElement('canvas'),pw=1240,hh=Math.round(pw*H/W);cn.width=pw;cn.height=hh;let ctx=cn.getContext('2d');let ratio=Math.max(pw/bmp.width,hh/bmp.height),dw=bmp.width*ratio,dh=bmp.height*ratio;ctx.fillStyle='#ffffff';ctx.fillRect(0,0,pw,hh);ctx.drawImage(bmp,(pw-dw)/2,(hh-dh)/2,dw,dh);bmp.close?.();
 const jpeg=await new Promise(resolve=>cn.toBlob(resolve,'image/jpeg',.91));if(!jpeg)throw Error('No se pudo preparar la portada.');return {bytes:new Uint8Array(await jpeg.arrayBuffer()),w:pw,h:hh};
}
async function generate(url,progress=()=>{},mode='online'){
 const {makeArticlePages,tocPages,coverPage}=pdfLayouts[mode]||pdfLayouts.online;
 let issueURL=new URL(url,location.href);if(issueURL.origin!==location.origin)throw Error('Edición no válida.');
 let index=await documentAt(issueURL), links=qa(index,'a.article-link[href]'),seen=new Set();links=links.filter(a=>{let u=new URL(a.getAttribute('href'),issueURL).href;if(seen.has(u))return false;seen.add(u);return true});
 if(!links.length)throw Error('La edición no contiene artículos.');
 let day=issueURL.pathname.match(/\d{4}-W\d{2}/)?.[0]||txt(q(index,'.issue-date')).replace(/\s*·\s*/,'-')||'edicion';
 let cover=q(index,'.artwork-wrap,.cover'),meta=qa(cover,'.artwork-meta span'),title=txt(q(cover,'.artwork-mast h1'))||'Research & Tech';
 const count=links.length;
 progress('Cargando '+count+' artículos…');
 let articles=await Promise.all(links.map(async a=>{let u=new URL(a.getAttribute('href'),issueURL);if(u.origin!==location.origin)throw Error('Enlace externo inesperado: '+u.href);return parseArticle(await documentAt(u),u.href,a)}));
 const {palette,byTheme}=await issueColors(index,issueURL);for(let a of articles){a.basePalette=palette;a.palette=byTheme[a.theme]||{...palette,accent:themes[a.theme]?.[0]||palette.accent,tint:themes[a.theme]?.[1]||palette.tint,mid:themes[a.theme]?.[2]||palette.mid}}
 const image=q(cover,'img[src]'),coverImage=image?await loadCover(new URL(image.getAttribute('src'),issueURL)):null;
 let data={palette,brand:title,strap:txt(q(cover,'.edition-line span')),issue:day.replace('-',' / '),date:txt(meta[0]),count:txt(meta[1])||count+' ARTÍCULOS',headline:txt(q(cover,'.artwork-coverline h2')),summary:txt(q(cover,'.artwork-coverline p'))};
 progress('Maquetando el PDF…');await new Promise(r=>setTimeout(r,0));
 let pdf=new PDF();if(coverImage)pdf.jpeg('Cover',coverImage.bytes,coverImage.w,coverImage.h);
 let seq=0,images=new Map();for(let a of articles){a.figureImages=new Map();for(let f of a.figs){let el=q(f,'img[src]');if(!el)continue;let u=new URL(el.getAttribute('src'),a.url);let data=images.get(u.href);if(!data){data=await loadFigure(u);data.name='Figure'+(++seq);pdf.jpeg(data.name,data.bytes,data.w,data.h);images.set(u.href,data)}a.figureImages.set(f,data)}}

 let tc=1, ap=makeArticlePages(articles,day,tc),tocs=tocPages(articles,day,ap.starts,tc);
 if(tocs.length!==tc){tc=tocs.length;ap=makeArticlePages(articles,day,tc);tocs=tocPages(articles,day,ap.starts,tc)}
 pdf.add(coverPage(data,pdf,coverImage));tocs.forEach(p=>pdf.add(p));ap.pages.forEach(p=>pdf.add(p));
 return {blob:pdf.save('Research & Tech · '+day),filename:'Research_Tech_'+day+'_'+(mode==='print'?'print':'online')+'.pdf',articles:count};
}
function install(){
 for(const online of document.querySelectorAll('button[data-download-issue-pdf]')){
  online.textContent='PDF online';online.title='PDF completo con letra grande para leer en pantalla';
  if(online.nextElementSibling?.matches('[data-download-issue-pdf-print]'))continue;
  const print=online.cloneNode(false);print.removeAttribute('data-download-issue-pdf');print.setAttribute('data-download-issue-pdf-print','');print.textContent='PDF print';print.title='PDF completo A4 con diseño compacto para imprimir';online.after(print);
 }
 document.addEventListener('click',async e=>{let btn=e.target.closest('[data-download-issue-pdf],[data-download-issue-pdf-print]');if(!btn||btn.disabled)return;
  e.preventDefault();let label=btn.textContent.trim(),status=document.createElement('span');status.className='pdf-download-status';status.setAttribute('role','status');status.style.cssText='display:block;font:0.78rem/1.3 system-ui,sans-serif;color:inherit;margin-top:3px';btn.after(status);
  btn.disabled=true;btn.setAttribute('aria-busy','true');btn.textContent='Preparando PDF…';
  let previousStatus=btn.parentNode.querySelectorAll('.pdf-download-status');if(previousStatus.length>1)previousStatus.forEach(s=>{if(s!==status)s.remove()});
  try{const u=new URL(btn.dataset.issue||'index.html',location.href);let result=await generate(u.href,s=>status.textContent=s,btn.hasAttribute('data-download-issue-pdf-print')?'print':'online');let url=URL.createObjectURL(result.blob),a=document.createElement('a');a.href=url;a.download=result.filename;a.style.display='none';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),120000);status.textContent='PDF completo: '+result.articles+' artículos.';setTimeout(()=>status.remove(),6500)}
  catch(err){console.error(err);status.textContent='No se pudo descargar el PDF. '+err.message}
  finally{btn.disabled=false;btn.removeAttribute('aria-busy');btn.textContent=label}
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();


/* Continuous issue reader: the independently published HTML articles remain canonical. */
(()=>{
'use strict';
if(typeof document.querySelector!=='function')return;
const catalogue=document.querySelector('#catalogue');
if(!catalogue||document.getElementById('lectura'))return;
const links=[...catalogue.querySelectorAll('a.article-link[href]')];
if(!links.length)return;
const style=document.createElement('style');
style.textContent=`
.issue-reader{margin:64px auto 0;max-width:980px;min-width:0}
.issue-reader>.reader-heading{border-bottom:2px solid var(--ink);padding-bottom:14px;margin:0 0 28px}
.reader-piece{min-width:0;scroll-margin-top:100px;margin:0 0 56px}
.reader-piece+.reader-piece{padding-top:36px;border-top:1px solid var(--line)}
.reader-piece .article{max-width:none;width:100%;margin:0;min-width:0}
.reader-piece .article img{max-width:100%}
.reader-piece .article figure{max-width:100%}
.reader-tools{display:flex;gap:14px;flex-wrap:wrap;justify-content:space-between;margin-top:18px;font:13px/1.5 system-ui,sans-serif;color:var(--muted)}
.reader-tools a,.reader-placeholder a{text-decoration:underline;text-underline-offset:3px}
.reader-placeholder{padding:18px 0;color:var(--muted);font:14px/1.5 system-ui,sans-serif}
@media(max-width:600px){.issue-reader{margin-top:42px}.reader-piece{scroll-margin-top:120px;margin-bottom:32px}.reader-piece+.reader-piece{padding-top:22px}}
@media print{.issue-reader{margin:0;max-width:none}.reader-heading,.reader-tools,.reader-placeholder{display:none!important}.reader-piece,.reader-piece+.reader-piece{border:0;padding:0;margin:0;break-before:page}.reader-piece .article{break-before:auto}}
`;
document.head.appendChild(style);
const reader=document.createElement('section');
reader.id='lectura';reader.className='issue-reader';reader.setAttribute('aria-label','Lectura continua de la edición');
const title=document.createElement('h2');title.className='reader-heading';title.textContent='Revista completa';reader.append(title);
catalogue.after(reader);
const entries=[],byUrl=new Map();
for(const link of links){
 const url=new URL(link.getAttribute('href'),location.href);
 if(url.origin!==location.origin||!/^https?:$/.test(url.protocol))continue;
 url.hash='';
 const slug=url.pathname.split('/').filter(Boolean).pop().replace(/\.html$/i,'');
 const piece=document.createElement('div');piece.className='reader-piece';piece.id='lectura-'+slug;
 if(document.getElementById(piece.id))piece.id+='-'+(entries.length+1);
 const fallback=document.createElement('a');fallback.href=url.href;
 fallback.textContent=link.querySelector('.article-title')?.textContent.trim()||link.textContent.trim();
 const placeholder=document.createElement('p');placeholder.className='reader-placeholder';placeholder.append('Cargando: ',fallback);
 piece.append(placeholder);reader.append(piece);
 const item={url,piece,placeholder,fallback};entries.push(item);byUrl.set(url.href,item);
}
function jump(piece){
 history.pushState(null,'','#'+encodeURIComponent(piece.id));piece.scrollIntoView({block:'start'});
}
document.addEventListener('click',e=>{
 if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const a=e.target.closest('a[href]');if(!a||!a.closest('#catalogue,.cover-actions,.feature'))return;
 if(a.target&&a.target!=='_self')return;
 const url=new URL(a.href,location.href);url.hash='';
 const item=byUrl.get(url.href);if(!item)return;
 e.preventDefault();jump(a.closest('.cover-actions')?reader:item.piece);
});
const start=document.querySelector('.cover-actions a.solid');
if(start)start.textContent='Leer revista completa';
function rebase(article,url){
 article.querySelectorAll('script,iframe,object,embed,base,link,meta').forEach(el=>el.remove());
 for(const node of [article,...article.querySelectorAll('*')]){
  for(const attr of [...node.attributes]){
   if(/^on/i.test(attr.name))node.removeAttribute(attr.name);
   else if(['href','src','poster','xlink:href'].includes(attr.name)){
    const value=attr.value;if(!value||value.startsWith('#'))continue;
    try{const absolute=new URL(value,url);if(['http:','https:','mailto:','data:','tel:'].includes(absolute.protocol))node.setAttribute(attr.name,absolute.href);else node.removeAttribute(attr.name)}catch{node.removeAttribute(attr.name)}
   }else if(attr.name==='srcset'){node.removeAttribute('srcset')}
  }
 }
}
async function loadEntry(item){
 try{
  const response=await fetch(item.url.href,{credentials:'same-origin'});
  if(!response.ok)throw Error('HTTP '+response.status);
  const doc=new DOMParser().parseFromString(await response.text(),'text/html');
  const source=doc.querySelector('article.article')||doc.querySelector('main article');
  if(!source)throw Error('Artículo no encontrado');
  rebase(source,item.url.href);
  source.querySelectorAll('.page-navigation').forEach(el=>el.remove());
  const article=document.importNode(source,true);
  item.placeholder.replaceWith(article);
  const tools=document.createElement('div');tools.className='reader-tools';
  const index=document.createElement('a');index.href='#catalogue';index.textContent='Volver al índice';
  const permalink=document.createElement('a');permalink.href=item.url.href;permalink.textContent='Abrir artículo individual';
  tools.append(index,permalink);item.piece.append(tools);
 }catch(err){
  item.placeholder.replaceChildren('No se pudo cargar en la lectura continua. ',item.fallback);
  console.warn('Research & Tech: ',item.url.href,err);
 }
}
let next=0;
async function worker(){while(next<entries.length){const item=entries[next++];await loadEntry(item)}}
Promise.all(Array.from({length:Math.min(4,entries.length)},worker)).then(()=>{
 if(location.hash.startsWith('#lectura-')){
  try{document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({block:'start'})}catch{}
 }
});
})();

/* Load the shared EPUB exporter and the web cover/archive view. Version both URLs with the parent script to avoid stale cached downloads. */
(()=>{if(typeof document==='undefined'||!document.currentScript?.src)return;const parent=new URL(document.currentScript.src);for(const file of ['issue-epub.js','issue-web.js']){const s=document.createElement('script'),u=new URL(file,parent);u.searchParams.set('v',parent.searchParams.get('v')||'20270101-r5');s.src=u.href;s.defer=true;document.head.appendChild(s)}})();

