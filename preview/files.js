/* غزالة بيوتي: قراءة الإكسل وصوره وملف الشحن، وعمل الفاتورة PDF ومشاركتها. */
'use strict';
/* تطبيق الأندرويد (APK) يحط هذا الجسر. بالآيفون وكروم ما موجود */
const AND=(typeof window!=='undefined'&&window.GhazalaAndroid)||null;
const num=v=>typeof v==='number'?v:(parseFloat(String(v??'').replace(/,/g,''))||0);
const ln=(cn,no,ctn,pc,p,cbm,kg)=>({cn,no,ctn,pc,p,cbm,kg,to:'',ar:'',sec:0});
const loadScript=src=>new Promise((res,rej)=>{if(document.querySelector(`script[src="${src}"]`)&&loadScript.done[src])return res();const t=document.createElement('script');t.src=src;t.onload=()=>{loadScript.done[src]=1;res()};t.onerror=()=>rej(new Error('load '+src));document.head.appendChild(t)});
loadScript.done={};

/* ---------- شيت المورّد ---------- */
function parseRows(rows,file,fills,imgs,merges){
 const hi=rows.findIndex(r=>r.some(c=>String(c).includes('品名')));
 if(hi<0)throw new Error('ما لگيت عمود 品名 (اسم المادة) بالشيت.');
 const H=rows[hi].map(c=>String(c).trim());
 const f=t=>H.findIndex(t);
 const col={cn:f(h=>h.includes('品名')),no:f(h=>/^NO\./i.test(h)||h.includes('货号')||h.includes('رقم النموذج')),ctn:f(h=>h.includes('件数')),pc:f(h=>h.includes('装箱数')),tq:f(h=>h.includes('总数量')),p:f(h=>h.includes('单价')),amt:f(h=>h.includes('总金额')),cbm:f(h=>/^CBM/i.test(h)),tcbm:f(h=>/^T\.?\s*CBM/i.test(h)),kg:f(h=>/^重量/.test(h)),tkg:f(h=>h.includes('总重量'))};
 const need={ctn:'件数 (الكراتين)',p:'单价 (السعر)'};
 const miss=Object.keys(need).filter(k=>col[k]<0).map(k=>need[k]);
 if(col.pc<0&&col.tq<0)miss.push('装箱数 (القطع بالكارتونة)');
 if(miss.length)throw new Error('ناقص بالشيت: '+miss.join('، '));
 const g=(r,k)=>col[k]<0?'':r[col[k]];
 /* 9 عدد الكراتين مدموج على كم سطر (كارتونة بيها أكثر من مادة): الكراتين تتوزع على السطور حسب قطع كل سطر */
 const share={};(merges||[]).forEach(m=>{if(col.ctn<0||m.s.c>col.ctn||m.e.c<col.ctn||m.e.r<=m.s.r)return;const R=[];for(let r=m.s.r;r<=m.e.r;r++)if(r>hi)R.push(r);if(R.length<2)return;
  const N=num((rows[m.s.r]||[])[col.ctn]);if(!(N>0))return;const q=R.map(r=>num(g(rows[r]||[],'tq'))||num(g(rows[r]||[],'pc'))*N);const tq=q.reduce((s,x)=>s+x,0);
  const top=rows[m.s.r]||[];R.forEach((r,j)=>{share[r]={ctn:tq>0?N*q[j]/tq:N/R.length,tq:q[j],cbm:num(g(top,'cbm')),kg:num(g(top,'kg'))}})});
 const lines=[];let totals=null;
 rows.slice(hi+1).forEach((r,j)=>{
  const sm=share[hi+1+j];
  const cn=String(g(r,'cn')??'').replace(/\s+/g,' ').trim().replace(/\.0$/,''),ctn=sm?sm.ctn:num(g(r,'ctn')),p=num(g(r,'p'));
  if(!cn&&!p){if(ctn>0)totals={ctn,amt:num(g(r,'amt')),cbm:num(g(r,'tcbm')),kg:num(g(r,'tkg'))};return}
  if(!ctn)return;
  const pc=sm&&sm.tq?sm.tq/ctn:num(g(r,'pc'))||Math.round(num(g(r,'tq'))/ctn);
  const l=ln(cn||('بدون اسم '+(lines.length+1)),String(g(r,'no')??''),ctn,pc,p,num(g(r,'cbm'))||(sm?sm.cbm:0),num(g(r,'kg'))||(sm?sm.kg:0));
  const ri=hi+1+j;
  l.col=(fills&&fills[ri])||'';l.cat=autoCat(l.col);
  const im=imgs&&imgs[ri];l.img=im?im.t:'';l.big=im?im.b:'';
  lines.push(l);
 });
 if(!lines.length)throw new Error('ما لگيت مواد تحت العناوين.');
 const top=rows.slice(0,hi).map(r=>r.join(' ')).join(' ');
 const cont=(top.match(/[A-Z]{4}\d{7}/)||[])[0];
 const dm=top.match(/(20\d\d)[.\-\/](\d{1,2})[.\-\/](\d{1,2})/);
 const sup=(top.match(/[A-Z][A-Z0-9 .,&()'-]{5,}(?:LTD|CO)\.?/)||[])[0]||(rows.find(r=>r.some(c=>String(c).trim()))||[''])[0];
 return {id:cont||String(file||'شحنة').replace(/\.xlsx?$/i,''),date:dm?`${dm[1]}-${dm[2].padStart(2,'0')}-${dm[3].padStart(2,'0')}`:'',from:String(sup||'').trim().slice(0,40),file:file||'',lines,totals};
}
const loadX=()=>window.XLSX?Promise.resolve():loadScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js').catch(()=>{throw new Error('ما گدرت أحمل قارئ الإكسل. تأكد من الإنترنت.')});
const loadF=()=>window.fflate?Promise.resolve():loadScript('https://cdn.jsdelivr.net/npm/fflate@0.8.2/umd/index.js').catch(()=>{throw new Error('ما گدرت أحمل أداة فتح الملف. تأكد من الإنترنت.')});

/* بعض ملفات الإكسل (من WPS وبرامج صينية، أو بيها صور) رؤوس الـzip بيها ما تتفق؛ نقرا الملفات من مداخلها */
function scanZip(u,skipMedia){
 const sig=(i,a,b)=>u[i]===0x50&&u[i+1]===0x4b&&u[i+2]===a&&u[i+3]===b;
 const next=from=>{for(let i=from;i<u.length-3;i++)if(sig(i,3,4)||sig(i,1,2)||sig(i,7,8))return i;return u.length};
 const r16=i=>u[i]|u[i+1]<<8,r32=i=>(u[i]|u[i+1]<<8|u[i+2]<<16|u[i+3]<<24)>>>0;
 const out={},dec=new TextDecoder();
 for(let i=0;i<u.length-30;){
  if(!sig(i,3,4)){i++;continue}
  const method=r16(i+8),csz=r32(i+18),nl=r16(i+26),el=r16(i+28),name=dec.decode(u.subarray(i+30,i+30+nl)),start=i+30+nl+el;
  if(name.endsWith('/')||(skipMedia&&name.startsWith('xl/media/'))){i=start+1;continue}
  const end=next(start),tries=[];
  if(csz>0&&start+csz<=u.length)tries.push(start+csz);
  tries.push(end,u.length);
  let data=null;
  for(const e of tries){try{const part=u.subarray(start,e);data=method===8?fflate.inflateSync(part):part.slice();break}catch(err){}}
  if(data)out[name]=data;
  i=Math.max(start+1,method===8?start+1:end);
 }
 return out;
}
function repairZip(u){const out=scanZip(u,true);if(!out['xl/workbook.xml'])throw new Error('الملف مو إكسل أو خربان.');return fflate.zipSync(out)}

/* لون كل سطر: لون خلية 品名، وإلا أول لون بالسطر؛ الأبيض = بلا لون */
function rowFills(ws){const R=XLSX.utils.decode_range(ws['!ref']||'A1'),out=[];const fc=x=>{const f=x&&x.s;if(f&&f.patternType==='solid'&&f.fgColor&&f.fgColor.rgb){const v=String(f.fgColor.rgb).slice(-6).toUpperCase();return v==='FFFFFF'?'':v}return ''};
 let nc=-1;for(let r=R.s.r;r<=R.e.r&&nc<0;r++)for(let c=R.s.c;c<=R.e.c;c++){const x=ws[XLSX.utils.encode_cell({r,c})];if(x&&String(x.v).includes('品名')){nc=c;break}}
 for(let r=R.s.r;r<=R.e.r;r++){let h=nc>=0?fc(ws[XLSX.utils.encode_cell({r,c:nc})]):'';for(let c=R.s.c;c<=R.e.c&&!h;c++)h=fc(ws[XLSX.utils.encode_cell({r,c})]);out.push(h)}
 return out}

/* صور المواد داخل الإكسل: صور فوق الخلايا (drawing) أو صور داخل الخلايا مال WPS (DISPIMG). النتيجة: رقم السطر (يبدي من 0) -> مسار الصورة */
function xlsxImagePaths(files){
 const dec=new TextDecoder(),txt=n=>files[n]?dec.decode(files[n]):'';
 const norm=(dir,t)=>{if(t.startsWith('/'))return t.slice(1);const a=(dir+t).split('/'),o=[];a.forEach(x=>{if(x==='..')o.pop();else if(x!=='.')o.push(x)});return o.join('/')};
 const rels=path=>{const d=path.replace(/[^/]+$/,''),f=path.slice(d.length),x=txt(d+'_rels/'+f+'.rels'),m={};
  for(const r of x.matchAll(/<Relationship\b[^>]*>/g)){const id=(r[0].match(/\bId="([^"]+)"/)||[])[1],tg=(r[0].match(/\bTarget="([^"]+)"/)||[])[1];if(id&&tg)m[id]=norm(d,tg)}return m};
 const wb=txt('xl/workbook.xml'),rid=(wb.match(/<(?:\w+:)?sheet\b[^>]*\br:id="([^"]+)"/)||[])[1];
 const sheetPath=(rid&&rels('xl/workbook.xml')[rid])||'xl/worksheets/sheet1.xml';
 const sx=txt(sheetPath),sr=rels(sheetPath),out={};
 const dId=(sx.match(/<(?:\w+:)?drawing\b[^>]*\br:id="([^"]+)"/)||[])[1];
 if(dId&&sr[dId]){const dp=sr[dId],dx=txt(dp),dr=rels(dp);
  for(const a of dx.matchAll(/<(\w+:)?(twoCellAnchor|oneCellAnchor)\b[\s\S]*?<\/\1?\2>/g)){
   const row=(a[0].match(/<(?:\w+:)?from>[\s\S]*?<(?:\w+:)?row>(\d+)<\/(?:\w+:)?row>/)||[])[1],emb=(a[0].match(/r:embed="([^"]+)"/)||[])[1];
   if(row!=null&&emb&&dr[emb]&&out[+row]==null)out[+row]=dr[emb]}}
 const ci=txt('xl/cellimages.xml');
 if(ci){const cr=rels('xl/cellimages.xml'),names={};
  for(const p of ci.matchAll(/<(\w+:)?cellImage\b[\s\S]*?<\/\1?cellImage>/g)){const nm=(p[0].match(/\bname="([^"]+)"/)||[])[1],emb=(p[0].match(/r:embed="([^"]+)"/)||[])[1];if(nm&&emb&&cr[emb])names[nm]=cr[emb]}
  for(const c of sx.matchAll(/<c\b[^>]*\br="[A-Z]+(\d+)"[^>]*>([\s\S]*?)<\/c>/g)){const m=c[2].match(/DISPIMG\((?:&quot;|")([^&"]+)(?:&quot;|")/);if(m&&names[m[1]]){const row=+c[1]-1;if(out[row]==null)out[row]=names[m[1]]}}}
 return out;
}
const MIME={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',webp:'image/webp',bmp:'image/bmp'};
async function thumb(blob,max=180,q=0.72){const bm=await createImageBitmap(blob);const k=Math.min(1,max/Math.max(bm.width,bm.height));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(bm.width*k));c.height=Math.max(1,Math.round(bm.height*k));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(bm,0,0,c.width,c.height);return c.toDataURL('image/jpeg',q)}
/* الصورة الكبيرة: تنحفظ بالشيت بـ4 خلايا كحد أعلى، فلازم تبقى أقل من 175 ألف حرف */
async function bigPic(blob){for(const [m,q] of [[1000,0.75],[900,0.62],[720,0.55],[560,0.5]]){const u=await thumb(blob,m,q);if(u.length<=175000)return u}return ''}
async function xlsxImages(u8,rowStart){
 try{await loadF()}catch(e){return {}}
 let files;try{files=fflate.unzipSync(u8)}catch(e){files=scanZip(u8,false)}
 let paths;try{paths=xlsxImagePaths(files)}catch(e){return {}}
 const res={};
 for(const [row,path] of Object.entries(paths)){const data=files[path],mime=MIME[(path.split('.').pop()||'').toLowerCase()];if(!data||!mime)continue;
  try{const bl=new Blob([data],{type:mime});res[+row-(rowStart||0)]={t:await thumb(bl),b:await bigPic(bl)}}catch(e){}}
 return res;
}
async function readXlsx(file){
 await loadX();const buf=await file.arrayBuffer();let wb,u=new Uint8Array(buf);
 try{wb=XLSX.read(buf,{type:'array',cellStyles:true})}
 catch(e1){await loadF();wb=XLSX.read(repairZip(u),{type:'array',cellStyles:true})}
 const ws=wb.Sheets[wb.SheetNames[0]];
 const R=XLSX.utils.decode_range(ws['!ref']||'A1');
 const rows=XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:'',blankrows:true});
 const imgs=await xlsxImages(u,R.s.r);
 return parseRows(rows,file.name,rowFills(ws),imgs,(ws['!merges']||[]).map(m=>({s:{r:m.s.r-R.s.r,c:m.s.c-R.s.c},e:{r:m.e.r-R.s.r,c:m.e.c-R.s.c}})));
}

/* ---------- ملف الـPDF مال شركة الشحن ---------- */
const PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const loadPdf=()=>window.pdfjsLib?Promise.resolve():loadScript(PDFJS+'pdf.min.js').then(()=>{try{window.pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js'}catch(e){}}).catch(()=>{throw new Error('ما گدرت أحمل قارئ الـPDF. تأكد من الإنترنت.')});
function hexOf(a){if(typeof a[0]==='string')return a[0].replace('#','').toUpperCase();const v=Array.from(a).slice(0,3).map(x=>Math.round(x<=1&&!Number.isInteger(x)?x*255:x));return v.map(x=>Math.max(0,Math.min(255,x)).toString(16).padStart(2,'0')).join('').toUpperCase()}
async function pdfLines(lib,data){
 const doc=await lib.getDocument({data,isEvalSupported:false}).promise,O=lib.OPS,out=[];
 const gl=a=>{const g=a.find(x=>Array.isArray(x));return g?g.map(x=>x&&typeof x==='object'?(x.unicode||''):'').join(''):''};
 const sq=s=>String(s).replace(/\s+/g,'');
 for(let n=1;n<=doc.numPages;n++){const pg=await doc.getPage(n),ol=await pg.getOperatorList(),tc=await pg.getTextContent();
  const runs=[];let col='000000';const st=[];
  for(let i=0;i<ol.fnArray.length;i++){const f=ol.fnArray[i],a=ol.argsArray[i]||[];
   if(f===O.save)st.push(col);else if(f===O.restore)col=st.length?st.pop():col;else if(f===O.setFillRGBColor)col=hexOf(a);
   else if(f===O.showText||f===O.showSpacedText||f===O.nextLineShowText||f===O.nextLineSetSpacingShowText){const t=sq(gl(a));if(t)runs.push({t,c:col})}}
  let ptr=0;
  const items=tc.items.filter(it=>it.str&&it.str.trim()).map(it=>{const o=it.str,map=[];let ss='';for(let i=0;i<o.length;i++)if(!/\s/.test(o[i])){ss+=o[i];map.push(i)}
   let pcs=[{a:0,b:o.length,c:'000000'}];
   if(/\d/.test(ss))for(let j=ptr;j<Math.min(runs.length,ptr+60);j++){if(!ss.startsWith(runs[j].t))continue;let acc='',k=j;const Q=[];
    while(k<runs.length&&acc.length<ss.length&&ss.startsWith(acc+runs[k].t)){Q.push({from:acc.length,to:acc.length+runs[k].t.length,c:runs[k].c});acc+=runs[k].t;k++}
    if(acc===ss){pcs=Q.map(q=>({a:map[q.from],b:map[q.to-1]+1,c:q.c}));ptr=k;break}}
   return {s:o,x:it.transform[4],y:it.transform[5],w:it.width||0,pcs}});
  const L=[];items.forEach(it=>{let l=L.find(l=>Math.abs(l.y-it.y)<3);if(!l){l={y:it.y,it:[]};L.push(l)}l.it.push(it)});
  L.sort((a,b)=>b.y-a.y).forEach(l=>{l.it.sort((a,b)=>a.x-b.x);let t='',end=null;const segs=[];
   l.it.forEach(it=>{if(end!=null&&it.x-end>1.5)t+=' ';it.pcs.forEach(q=>segs.push({a:t.length+q.a,b:t.length+q.b,c:q.c}));t+=it.s;end=it.x+it.w});out.push({t,segs})})}
 return out}
const catOfCol=c=>{const f=fam(c);return f===''||f==='k'?'n':(S.cats.find(x=>x.f===f)||{}).id||null};
function parseShip(lines){
 const isN=t=>/^\d[\d.,]*$/.test(t)&&!/^20\d\d[.\-\/]\d/.test(t),dec=s=>parseFloat(s.replace(',','.')),thou=s=>/^\d{1,3}([.,]\d{3})+$/.test(s)?+s.replace(/[.,]/g,''):dec(s);
 const out={id:'',date:'',ctn:0,price:{},cbm:{},tcbm:0,ship:0,yen:[],found:0};const dl=[];
 lines.forEach(L=>{const tk=[...L.t.matchAll(/[A-Z]{4}\d{7}|20\d\d[.\-\/]\d{1,2}[.\-\/]\d{1,2}|CARTONS?|[$¥￥]|\d[\d.,]*\d|\d/g)].map(m=>({t:m[0],c:(L.segs.find(s=>m.index>=s.a&&m.index<s.b)||{c:'000000'}).c}));
  tk.forEach((x,i)=>{if(/^[A-Z]{4}\d{7}$/.test(x.t)&&!out.id)out.id=x.t;else if(/^20\d\d[.\-\/]\d/.test(x.t)&&!out.date)out.date=x.t.replace(/[.\/]/g,'-');else if(/^CARTONS?$/.test(x.t)&&i&&isN(tk[i-1].t))out.ctn=+tk[i-1].t});
  const cur=tk.findIndex(x=>/^[$¥￥]$/.test(x.t)),ns=tk.filter(x=>isN(x.t));
  if(cur>=0){const after=tk.slice(cur+1).filter(x=>isN(x.t));if(tk[cur].t==='$')dl.push(after);else after.forEach(x=>out.yen.push(thou(x.t)));return}
  const v=ns.filter(x=>/^\d+\.\d{3}$/.test(x.t));if(!v.length||v.length!==ns.length)return;
  if(v.length===1){if(!out.tcbm)out.tcbm=dec(v[0].t);return}
  const vals=v.map(x=>dec(x.t)),sum=vals.reduce((a,b)=>a+b,0);let ti=-1;
  vals.forEach((x,i)=>{if(Math.abs(x-(sum-x))<0.002&&(ti<0||fam(v[i].c)==='k'||fam(v[i].c)===''))ti=i});
  v.forEach((x,i)=>{if(i===ti){out.tcbm=vals[i];return}const k=catOfCol(x.c);if(k&&out.cbm[k]==null)out.cbm[k]=vals[i]})});
 const singles=[];dl.forEach(ns=>{if(ns.length>=2)ns.forEach(x=>{const k=catOfCol(x.c);if(k&&out.price[k]==null)out.price[k]=thou(x.t)});else if(ns.length===1)singles.push(ns[0])});
 const vol=k=>out.cbm[k]!=null?out.cbm[k]:(Object.keys(out.cbm).length?0:out.tcbm);
 const sumP=()=>Object.keys(out.price).reduce((s,k)=>s+vol(k)*out.price[k],0);
 const near=(a,b)=>a&&b&&Math.abs(a-b)<=Math.max(2,b*0.002);
 if(Object.keys(out.price).length){const s=sumP();const t=singles.map(x=>[thou(x.t),dec(x.t)]).flat().sort((a,b)=>Math.abs(a-s)-Math.abs(b-s))[0];if(t!=null)out.ship=t}
 else if(singles.length){let best=null;
  singles.forEach((p,i)=>singles.forEach((t,j)=>{if(i===j)return;const k=catOfCol(p.c)||'n',pv=thou(p.t);const vv=out.cbm[k]!=null?out.cbm[k]:out.tcbm;[thou(t.t),dec(t.t)].forEach(tv=>{const d=Math.abs(vv*pv-tv);if(!best||d<best.d)best={d,k,pv,tv}})}));
  if(best){out.price[best.k]=best.pv;out.ship=best.tv}else{const k=catOfCol(singles[0].c)||'n';out.price[k]=thou(singles[0].t)}}
 if(!Object.keys(out.cbm).length&&Object.keys(out.price).length===1&&out.tcbm)out.cbm[Object.keys(out.price)[0]]=out.tcbm;
 out.sum=sumP();out.ok=near(out.sum,out.ship);
 for(let i=0;i<out.yen.length&&out.goods==null;i++)for(let j=i+1;j<out.yen.length;j++){const r=out.yen[j]/out.yen[i];if(out.yen[i]>0&&r>=0.005&&r<=0.1){out.goods=out.yen[i];out.comY=out.yen[j];out.comPct=Math.round(r*1000)/10;break}}
 out.found=Object.keys(out.price).length+Object.keys(out.cbm).length+(out.ship?1:0)+(out.goods?1:0);
 return out}
function applyShip(sh,x,file){sh.pdf={file:file||'',id:x.id,date:x.date,ctn:x.ctn,ok:x.ok,sum:x.sum,ship:x.ship,goods:x.goods,comY:x.comY,comPct:x.comPct,price:{...x.price},cbm:{...x.cbm},tcbm:x.tcbm};
 sh.co=sh.co||{};sh.cr=sh.cr||{};Object.entries(x.price).forEach(([k,v])=>sh.cr[k]=v);Object.entries(x.cbm).forEach(([k,v])=>sh.co[k]=v);if(x.tcbm)sh.co.cbm=x.tcbm;if(x.ship)sh.co.ship=Math.round(x.ship);if(x.comPct!=null)sh.com=x.comPct;sh.mode='cat'}
async function readShipPdf(file){await loadPdf();const data=new Uint8Array(await file.arrayBuffer());const lines=await pdfLines(window.pdfjsLib,data);if(!lines.length)return {empty:true};return parseShip(lines)}

/* ---------- PDF: صورة بصفحة وحدة ---------- */
/* PDF من صور JPEG، كل صورة صفحة */
function jpegPdf(pages){
 if(!Array.isArray(pages))pages=[{jpg:arguments[0],w:arguments[1],h:arguments[2]}];
 const enc=new TextEncoder(),parts=[],offs=[];let len=0;const n=pages.length;
 const add=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};
 const obj=(id,body)=>{offs[id]=len;add(id+' 0 obj\n');body();add('\nendobj\n')};
 add('%PDF-1.4\n');
 obj(1,()=>add('<< /Type /Catalog /Pages 2 0 R >>'));
 obj(2,()=>add(`<< /Type /Pages /Kids [${pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')}] /Count ${n} >>`));
 pages.forEach((pg,i)=>{const P=3+i*3,pw=595,ph=Math.max(200,Math.round(pg.h*595/pg.w)),cs=`q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
  obj(P,()=>add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 ${P+1} 0 R >> >> /Contents ${P+2} 0 R >>`));
  obj(P+1,()=>{add(`<< /Type /XObject /Subtype /Image /Width ${pg.w} /Height ${pg.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${pg.jpg.length} >>\nstream\n`);add(pg.jpg);add('\nendstream')});
  obj(P+2,()=>add(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`))});
 const total=3+n*3,xref=len;add(`xref\n0 ${total}\n0000000000 65535 f \n`+offs.slice(1,total).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join(''));
 add(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
 const out=new Uint8Array(len);let q=0;parts.forEach(b=>{out.set(b,q);q+=b.length});return out;
}
const dataUrlBytes=u=>{const b=atob(u.split(',')[1]);const a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a};
const bytesB64=u=>{let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
const cvPage=cv=>({jpg:dataUrlBytes(cv.toDataURL('image/jpeg',0.9)),w:cv.width,h:cv.height});
function canvasPdf(cv){return jpegPdf([cvPage(cv)])}

/* ---------- رسم الفاتورة (الرسم بالمتصفح نفسه حتى الحروف العربية تطلع مضبوطة) ---------- */
async function invoiceCanvas(x){
 const c=C[x.cu]||{ar:'',en:''},ar=(x.lang||'ar')==='ar',en=!ar,cu=x.cur||'IQD';
 try{await document.fonts.load('600 26px "IBM Plex Sans Arabic"');await document.fonts.load('400 22px "IBM Plex Sans Arabic"')}catch(e){}
 const T=ar?{t:'فاتورة',d:'التاريخ',to:'الزبون',it:'المادة',q:'العدد',p:'سعر الدرزن',a:'المبلغ',sub:'المجموع',disc:'الخصم',dl:'التوصيل',ctn:'كارتونة',net:'الصافي',paid:'الواصل',rest:'الباقي',prev:'الحساب السابق',all:'مجموع الحساب',pcs:'قطعة',cr:'له',rt:'مرتجع',after:'الصافي بعد المرتجع'}
  :{t:'Invoice',d:'Date',to:'Customer',it:'Item',q:'Qty',p:'Price / dz',a:'Amount',sub:'Subtotal',disc:'Discount',dl:'Delivery',ctn:'ctn',net:'Total',paid:'Paid now',rest:'Left to pay',prev:'Earlier balance',all:'Total balance',pcs:'pcs',cr:'credit',rt:'Returned',after:'Total after returns'};
 const bare=n=>money(n,cu,en,x.rate).replace(/ (د\.ع|IQD)$/,'');
 const W=1000,PADX=48,F='"IBM Plex Sans Arabic",Tahoma,sans-serif';
 const sub=x.lines.reduce((s,l)=>s+l.q*l.pr,0),dlv=dlTot(x.dl),net=sub-(+x.disc||0)+dlv,paid=+x.paid||0,rv=retVal(x),rest=Math.max(0,net-rv-paid),prev=x.prev!=null?+x.prev:0,all=prev+net-rv-paid;
 /* الأعمدة بالترتيب المنطقي: المادة، العدد، السعر، المبلغ. العربي من اليمين */
 const colsW=[430,170,160,144],X=[];{let p=PADX;colsW.forEach(w=>{X.push(p);p+=w})}
 const cx=(i,align)=>{const l=X[i],r=X[i]+colsW[i];return ar?(align==='s'?W-l:W-r):(align==='s'?l:r)};
 const meas=document.createElement('canvas').getContext('2d');
 const wrap=(t,font,w)=>{meas.font=font;const words=String(t).split(/\s+/),out=[];let cur='';words.forEach(wd=>{const tr=cur?cur+' '+wd:wd;if(meas.measureText(tr).width>w&&cur){out.push(cur);cur=wd}else cur=tr});if(cur)out.push(cur);return out.length?out:['']};
 /* كل سطر: رقمه، صورة المادة، اسمها */
 const NUMW=40,PICW=76,IMGS={};
 await Promise.all(x.lines.map(l=>PH[l.k]&&!IMGS[l.k]?new Promise(res=>{const im=new Image();im.onload=()=>{IMGS[l.k]=im;res()};im.onerror=()=>res();im.src=PH[l.k];setTimeout(res,3000)}):null));
 const rows=x.lines.map(l=>{const p=prod(l.k)||{ar:l.k,en:''};const nm=ar?p.ar:(p.en||p.ar);const L=wrap(nm,'500 24px '+F,colsW[0]-16-NUMW-PICW-12);return {l,L,h:Math.max(L.length*32+12,PICW)+24}});
 const tot=[[T.sub,money(sub,cu,en,x.rate)]];if(+x.disc)tot.push([T.disc,money(x.disc,cu,en,x.rate)]);if(x.dl&&dlv)tot.push([T.dl+'  ('+x.dl.ctn+' '+T.ctn+' × '+bare(x.dl.rate)+')',money(dlv,cu,en,x.rate)]);
 /* المرتجع: كل مادة رجعت بسطر، وبعدها الصافي بعد المرتجع */
 function rvRows(){if(!rv)return;x.lines.filter(l=>rtQ(l)).forEach(l=>{const p=prod(l.k)||{ar:l.k,en:''};let nm=String(ar?p.ar:(p.en||p.ar));if(nm.length>26)nm=nm.slice(0,25)+'…';tot.push([T.rt+': '+nm+' ('+f0(rtQ(l))+' '+T.pcs+')','− '+money((l.rt||[]).reduce((s,r)=>s+(+r.v||0),0),cu,en,x.rate)])});tot.push([T.after,money(net-rv,cu,en,x.rate),1])}
 /* نقد: بس مبلغ الطلب. دين: الواصل والباقي والحساب */
 if(invCash(x)){if(tot.length===1)tot.length=0;tot.push([tot.length?(ar?'المجموع الكلي':'Total'):(ar?'المجموع':'Total'),money(net,cu,en,x.rate),1]);rvRows()}
 else{tot.push([T.net,money(net,cu,en,x.rate),1]);rvRows();tot.push([T.paid,money(paid,cu,en,x.rate)],[T.rest,money(rest,cu,en,x.rate)],[T.prev,money(prev,cu,en,x.rate)],[T.all,money(Math.abs(all),cu,en,x.rate)+(all<0?' '+T.cr:''),1])}
 const info=!!(c.area||c.ph),xtra=info?40:0;
 /* كليشة آخر الفاتورة: التنبيه بمربع، وبعده الشكر */
 const FT=invFoot(ar),FW=W-2*PADX-48,noteL=wrap(FT.note,'400 21px '+F,FW),thxL=wrap(FT.thx,'500 22px '+F,FW);
 const footH=40+noteL.length*32+36+22+thxL.length*34+10,SOCH=SOC.length?190:0;
 const H=xtra+230+60+rows.reduce((s,r)=>s+r.h,0)+30+tot.length*44+80+footH+SOCH;
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
 g.fillStyle='#fff';g.fillRect(0,0,W,H);g.direction=ar?'rtl':'ltr';g.textBaseline='alphabetic';
 const txt=(t,xx,y,font,color,align)=>{g.font=font+' '+F;g.fillStyle=color||'#22161b';g.textAlign=align;g.fillText(String(t),xx,y)};
 const S0=ar?W-PADX:PADX,E0=ar?PADX:W-PADX,sA=ar?'right':'left',eA=ar?'left':'right';
 txt(ar?S.biz:S.bizEn,S0,80,'700 40px','#8e1c3f',sA);
 if(S.phone){g.direction='ltr';txt(S.phone,ar?W-PADX:PADX,124,'400 24px','#7c5f6a',ar?'right':'left');g.direction=ar?'rtl':'ltr'}
 txt(T.t+' '+x.n,E0,80,'700 30px','#22161b',eA);txt(T.d+': '+x.d,E0,124,'400 24px','#7c5f6a',eA);
 g.fillStyle='#8e1c3f';g.fillRect(PADX,150,W-2*PADX,4);
 txt(T.to+': '+(ar?c.ar:(c.en||c.ar)),S0,204,'600 28px','#22161b',sA);
 if(c.area)txt((ar?'العنوان: ':'Address: ')+c.area,S0,244,'400 22px','#7c5f6a',sA);
 if(c.ph){const lb=ar?'الهاتف: ':'Phone: ';if(c.area){g.direction='ltr';txt(ar?c.ph+' :'+lb.replace(': ',''):lb+c.ph,E0,244,'400 22px','#7c5f6a',eA);g.direction=ar?'rtl':'ltr'}else txt(lb+'\u2066'+c.ph+'\u2069',S0,244,'400 22px','#7c5f6a',sA)}
 let y=262+xtra;
 [T.it,T.q,T.p,T.a].forEach((h,i)=>txt(h,cx(i,i?'e':'s'),y,'600 22px','#7c5f6a',i?eA:sA));
 y+=18;g.fillStyle='#f0dbe2';g.fillRect(PADX,y,W-2*PADX,2);
 rows.forEach((r,ri)=>{const s0=cx(0,'s'),off=d=>ar?s0-d:s0+d;
  txt(String(ri+1),s0,y+44,'600 24px','#7c5f6a',sA);
  {const px=ar?off(NUMW)-PICW:off(NUMW),py=y+12,im=IMGS[r.l.k];g.fillStyle='#f5e8ec';g.fillRect(px,py,PICW,PICW);
   if(im&&im.width){const sc=Math.max(PICW/im.width,PICW/im.height),sw=PICW/sc,sh=PICW/sc;try{g.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,px,py,PICW,PICW)}catch(e){}}}
  let yy=y+44;r.L.forEach(t=>{txt(t,off(NUMW+PICW+12),yy,'500 24px','#22161b',sA);yy+=32});
  txt(f0(r.l.q)+' '+T.pcs,cx(1,'e'),y+44,'500 24px','#22161b',eA);txt(dz(r.l.q,en),cx(1,'e'),y+74,'400 19px','#7c5f6a',eA);
  txt(bare(r.l.pr*12),cx(2,'e'),y+44,'500 24px','#22161b',eA);txt(bare(r.l.q*r.l.pr),cx(3,'e'),y+44,'600 24px','#22161b',eA);
  y+=r.h;g.fillStyle='#f0dbe2';g.fillRect(PADX,y,W-2*PADX,2)});
 y+=30;
 tot.forEach(([a,b,bold])=>{y+=44;txt(a,S0,y,(bold?'700 28px':'400 24px'),bold?'#22161b':'#4a3a40',sA);txt(b,E0,y,(bold?'700 28px':'500 24px'),'#22161b',eA)});
 y+=56;{const bh=noteL.length*32+28;g.fillStyle='#fbf3f5';g.fillRect(PADX,y,W-2*PADX,bh);g.fillStyle='#8e1c3f';g.fillRect(ar?W-PADX-5:PADX,y,5,bh);
  let yy=y+38;noteL.forEach(t=>{txt(t,ar?W-PADX-24:PADX+24,yy,'400 21px','#4a3a40',sA);yy+=32});y+=bh}
 y+=48;thxL.forEach(t=>{txt(t,W/2,y,'500 22px','#8e1c3f','center');y+=34});
 /* حسابات المحل بالسوشيال: أيقونة، والحساب، واسم التطبيق */
 if(SOC.length){y+=14;g.fillStyle='#f0dbe2';g.fillRect(PADX+60,y,W-2*PADX-120,2);
  const cw=(W-2*PADX)/SOC.length,IS=48,y0=y+32;
  SOC.forEach((s,i)=>{const cx0=ar?W-PADX-cw*(i+.5):PADX+cw*(i+.5);socIcon(g,s.k,cx0-IS/2,y0,IS);
   const lat=/^[\x20-\x7e]+$/.test(s.h);g.direction=lat?'ltr':'rtl';txt(s.h,cx0,y0+IS+38,'600 24px','#22161b','center');
   g.direction=ar?'rtl':'ltr';txt(ar?s.ar:s.en,cx0,y0+IS+70,'400 20px','#7c5f6a','center')})}
 return cv;
}
/* حسابات غزالة بيوتي: تطلع آخر كل فاتورة */
const SOC=[{k:'ig',ar:'إنستغرام',en:'Instagram',h:'@ghazalabeauty9'},{k:'tg',ar:'تيليغرام',en:'Telegram',h:'@ghazalcoz'},{k:'fb',ar:'فيسبوك',en:'Facebook',h:'غزالة بيوتي'}];
/* شكل أيقونة تيليغرام وفيسبوك (مربع 24×24) */
const SOCP={tg:'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z',
 fb:'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z'};
function socIcon(g,k,x,y,s){const rr=(a,b,w,h,r)=>{g.beginPath();g.moveTo(a+r,b);g.arcTo(a+w,b,a+w,b+h,r);g.arcTo(a+w,b+h,a,b+h,r);g.arcTo(a,b+h,a,b,r);g.arcTo(a,b,a+w,b,r);g.closePath()};
 g.save();
 if(k==='ig'){const gr=g.createLinearGradient(x,y+s,x+s,y);gr.addColorStop(0,'#f9a43c');gr.addColorStop(.5,'#e1306c');gr.addColorStop(1,'#833ab4');g.fillStyle=gr;rr(x,y,s,s,s*.26);g.fill();
  g.strokeStyle='#fff';g.lineWidth=s*.075;rr(x+s*.2,y+s*.2,s*.6,s*.6,s*.17);g.stroke();g.beginPath();g.arc(x+s/2,y+s/2,s*.145,0,7);g.stroke();
  g.fillStyle='#fff';g.beginPath();g.arc(x+s*.68,y+s*.32,s*.042,0,7);g.fill()}
 else{const P=SOCP[k];g.translate(x,y);g.scale(s/24,s/24);g.fillStyle=k==='tg'?'#229ed9':'#0866ff';g.fill(new Path2D(P),'evenodd')}
 g.restore()}
/* فاتورة نقد: انواصل مبلغها كله */
const invCash=x=>(+x.paid||0)>=(+x.tot||0)-0.5;
function invFoot(ar){return ar?{note:'تنبيه: نرجو فحص البضاعة والتأكد من مطابقتها للطلب بحضور المندوب حصراً، لضمان حقكم. حق الاسترجاع يسقط بمجرد مغادرة المندوب، والسهو والخطأ مرجوع للطرفين.',thx:'شكراً لثقتكم واختياركم '+S.biz+'، نتشرف بخدمتكم دائماً، ونتمنى لكم رزقاً مباركاً وتجارة موفقة إن شاء الله.'}
 :{note:'Please check the goods against your order in the presence of our delivery agent only. Returns are not accepted once the agent has left. Errors and omissions excepted on both sides.',thx:'Thank you for trusting '+(S.bizEn||S.biz)+'. It is always our pleasure to serve you, and we wish you blessed and successful business.'}}
async function invoicePdf(x){const cv=await invoiceCanvas(x);return canvasPdf(cv)}
/* صورة الفاتورة JPEG، تنرسل ويا الرسالة بالمشاركة */
async function invoiceJpg(x){const cv=await invoiceCanvas(x);return dataUrlBytes(cv.toDataURL('image/jpeg',0.92))}

/* التقرير PDF: نقرا النصوص من الشاشة ونرسمها بنفسنا، صفحات A4 */
function reportRows(el){const rows=[],T=n=>{if(!n)return '';const out=[],w=document.createTreeWalker(n,4);let t;while((t=w.nextNode()))out.push(t.nodeValue);return out.join(' ').replace(/\s+/g,' ').trim()};
 const walk=n=>{for(const c of n.children){const cl=c.classList;
  if(c.tagName==='H2'){rows.push({h:T(c)});continue}
  if(cl.contains('kpi')){rows.push({a:T(c.querySelector('span')),b:T(c.querySelector('b')),s:T(c.querySelector('small')),bold:1});continue}
  if(cl.contains('legend')){for(const r of c.children){const k=r.children;if(k.length>=2)rows.push({a:T(k[0]),b:T(k[k.length-1])})}continue}
  if(cl.contains('it')){const nm=c.querySelector('.nm b')||c.querySelector('.nm'),sm=c.querySelector('.nm small'),rt=c.querySelector('.rt'),rb=rt&&rt.querySelector('b'),rs=rt&&rt.querySelector('small');rows.push({a:T(nm)||T(c),s:T(sm),b:rb?T(rb):rt?T(rt):'',bs:rb&&rs?T(rs):''});continue}
  if(cl.contains('note')||c.tagName==='P'){const t=T(c);if(t)rows.push({n:t});continue}
  if(cl.contains('seg')||cl.contains('chips')||c.tagName==='BUTTON')continue;
  walk(c)}};
 walk(el);return rows}
async function reportPdf(el,title,sub){
 try{await document.fonts.load('600 26px "IBM Plex Sans Arabic"')}catch(e){}
 const W=1000,H=1414,PAD=56,F='"IBM Plex Sans Arabic",Tahoma,sans-serif',rows=reportRows(el),pages=[];
 let cv,g,y;
 const page=()=>{if(cv)pages.push(cvPage(cv));cv=document.createElement('canvas');cv.width=W;cv.height=H;g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,H);g.direction='rtl';y=PAD};
 const txt=(t,x,yy,font,color,align)=>{g.font=font+' '+F;g.fillStyle=color;g.textAlign=align;g.fillText(String(t),x,yy)};
 const fit=(t,font,w)=>{g.font=font+' '+F;t=String(t);if(g.measureText(t).width<=w)return t;while(t.length>1&&g.measureText(t+'…').width>w)t=t.slice(0,-1);return t+'…'};
 page();
 txt(title,W-PAD,y+40,'700 38px','#8e1c3f','right');txt(sub,PAD,y+40,'400 22px','#7c5f6a','left');y+=64;g.fillStyle='#8e1c3f';g.fillRect(PAD,y,W-2*PAD,4);y+=20;
 for(const r of rows){const need=r.h?80:(r.s||r.bs)?66:r.n?44:46;if(y+need>H-PAD)page();
  if(r.h){y+=50;txt(r.h,W-PAD,y,'700 28px','#22161b','right');y+=14;g.fillStyle='#f0dbe2';g.fillRect(PAD,y,W-2*PAD,2);y+=6;continue}
  if(r.n){y+=34;txt(fit(r.n,'400 20px',W-2*PAD),W-PAD,y,'400 20px','#7c5f6a','right');continue}
  y+=36;const bw=Math.min(380,g.measureText(r.b||'').width+10);
  txt('\u200F'+fit(r.b||'','600 24px',380),PAD,y,(r.bold?'700':'600')+' 24px','#22161b','left');
  txt(fit(r.a,(r.bold?'600':'500')+' 24px',W-2*PAD-400),W-PAD,y,(r.bold?'600':'500')+' 24px','#22161b','right');
  if(r.s||r.bs){y+=28;if(r.s)txt(fit(r.s,'400 19px',W-2*PAD-400),W-PAD,y,'400 19px','#7c5f6a','right');if(r.bs)txt('\u200F'+fit(r.bs,'400 19px',380),PAD,y,'400 19px','#7c5f6a','left')}
  y+=10;g.fillStyle='#f5e8ec';g.fillRect(PAD,y,W-2*PAD,1)}
 pages.push(cvPage(cv));
 return jpegPdf(pages);
}

/* مشاركة ملف بقائمة المشاركة مال الأندرويد، أو تنزيله */
async function shareFile(bytes,name,mime,text){
 if(AND){try{AND.shareFile(bytesB64(bytes),name,mime,text||'');return 'shared'}catch(e){}}
 const file=new File([bytes],name,{type:mime});
 if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:name,text:text||''});return 'shared'}catch(e){if(e&&e.name==='AbortError')return 'cancel';if(e&&e.name==='NotAllowedError')return 'tap'}}
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);return 'download';
}
