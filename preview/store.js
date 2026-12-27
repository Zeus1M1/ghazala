/* غزالة بيوتي: الحفظ بشيت گوگل. كل تغيير ينحط بطابور، وينرسل بالترتيب، ويعيد المحاولة إذا انقطع النت. */
'use strict';
/* نسخة التجربة (?demo=1): بيانات وهمية، تخزين منفصل، وما توصل للشيت أبداً */
const PREVIEW=/\/preview\//.test(location.pathname);
const DEMO=PREVIEW||/[?&]demo=1/.test(location.search);
{const th=(location.search.match(/[?&]theme=(dark|light)/)||[])[1];if(th)document.documentElement.dataset.theme=th}
const LSP=PREVIEW?'gzpv.':DEMO?'gzdemo.':'gz.';
const LS={cfg:LSP+'cfg',state:LSP+'state',photos:LSP+'photos',ui:LSP+'ui',out:LSP+'outbox'};
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
let CFG=DEMO?{api:'demo',key:'demo'}:lsGet(LS.cfg,null);
let OUT=lsGet(LS.out,[]);
let CN=0,LSF={out:false,st:false};
let REV=0,syncState='',syncErr='',flushing=false,retryT=null,loadedOnce=false;

let DEMO_SEED=null;
async function demoApi(action){
 if(action==='load'){if(PREVIEW)await new Promise(r=>setTimeout(r,2800));const st=lsGet(LS.state,null);if(st&&lsGet(LSP+'seeded',0))return Object.assign({ok:true,photos:{}},st);lsSet(LSP+'seeded',1);if(!DEMO_SEED)DEMO_SEED=await (await fetch('demo.json')).json();return Object.assign({ok:true,rev:0,photos:{}},JSON.parse(JSON.stringify(DEMO_SEED)))}
 if(action==='save')return {ok:true,rev:REV+1};
 if(action==='pdf')return {ok:true,url:'https://example.com/invoice.pdf'};
 if(action==='photo')return {ok:true,big:''};
 if(action==='fbconfig')return {ok:true,cfg:null};
 throw new Error('بنسخة التجربة ما يشتغل هذا.');
}
async function api(action,data){
 if(DEMO)return demoApi(action,data);
 if(!CFG||!CFG.api)throw new Error('noconf');
 let r;
 try{r=await fetch(CFG.api,{method:'POST',body:JSON.stringify(Object.assign({},data||{},{action,key:CFG.key})),redirect:'follow'})}
 catch(e){const er=new Error('offline');er.offline=true;throw er}
 let j;try{j=await r.json()}catch(e){throw new Error('الخادم ما رد صح. تأكد من رابط الـApps Script.')}
 if(!j.ok){throw new Error(j.err==='auth'?'المفتاح غلط. افتح رابط الربط من جديد.':(j.err||'خطأ'))}
 return j;
}

/* ---------- تحويل للسطور ---------- */
const rowP=p=>({k:p.k,ar:p.ar,en:p.en||'',pc:p.pc,stock:p.stock,sec:p.sec,sellDz:p.sellDz==null||p.sellDz===''?null:+p.sellDz,minDz:p.minDz==null||p.minDz===''?null:+p.minDz,alias:p.alias||[],b:p.b||[]});
const rowC=i=>{const c=C[i];return {id:i,ar:c.ar,en:c.en||'',area:c.area||'',z:c.z||'b',ph:c.ph||'',bal:c.bal||0,gone:!!c.gone,own:!!c.own}};
const cleanSH=sh=>{const o=JSON.parse(JSON.stringify(sh));(o.lines||[]).forEach(l=>{delete l.img;delete l.big});delete o.newItems;return o};
const op={
 S:()=>({t:'S',v:S}),
 P:(...ks)=>({t:'P',v:[...new Set(ks)].map(prod).filter(Boolean).map(rowP)}),
 C:(...is)=>({t:'C',v:[...new Set(is)].filter(i=>C[i]).map(rowC)}),
 I:(...xs)=>({t:'I',v:xs}),
 SH:sh=>({t:'SH',v:[cleanSH(sh)]}),
 M:(...ms)=>({t:'M',v:ms}),
 PAY:(...ps)=>({t:'PAY',v:ps}),
 PH:o=>({t:'PH',v:o})
};

/* كل تغيير: يتحفظ بالموبايل فوراً، وينرسل للشيت */
function commit(ops){
 ops=ops.filter(o=>o&&(o.t==='S'||o.t==='PH'?Object.keys(o.v||{}).length:(o.v||[]).length));
 if(!ops.length)return;
 CN++;OUT.push({id:uid(),ops});saveOut();saveLocal();flush();
}
/* 3 و6 طابور التغييرات أهم شي بالموبايل: إذا الذاكرة امتلت، تنشال الصور (ترجع من الشيت)، وبعدها الصور الكبيرة من الطابور.
 الصور اللي ما انحفظت بالموبايل ترجع إذا انستورد نفس الشيت مرة ثانية. */
const LSPHL=LSP+'phlost';
function saveOut(){
 if(lsSet(LS.out,OUT)){LSF.out=false;return}
 try{localStorage.removeItem(LS.photos)}catch(e){}
 if(lsSet(LS.out,OUT)){LSF.out=false;return}
 const lite=keepT=>OUT.map(b=>({id:b.id,ops:b.ops.map(o=>o.t!=='PH'?o:keepT?{t:'PH',v:Object.fromEntries(Object.entries(o.v||{}).map(([k,x])=>[k,typeof x==='string'?{t:x}:{t:(x&&x.t)||''}]))}:null).filter(Boolean)}));
 if(lsSet(LS.out,lite(true))){lsSet(LSPHL,Math.max(1,lsGet(LSPHL,0)));LSF.out=false;return}
 if(lsSet(LS.out,lite(false))){lsSet(LSPHL,2);LSF.out=false;return}
 LSF.out=true;
}
function saveLocal(){
 const st={S,P,C,I,SH:SH.filter(x=>x.saved).map(cleanSH),M,PAY,rev:REV};
 if(lsSet(LS.state,st))LSF.st=false;else{try{localStorage.removeItem(LS.photos)}catch(e){}LSF.st=!lsSet(LS.state,st)}
 const dr=SH.find(x=>!x.saved);let dc=null;if(dr){dc=JSON.parse(JSON.stringify(dr));(dc.lines||[]).forEach(l=>{delete l.big})}
 if(!lsSet(LS.ui,{D,draft:dc})&&dc){(dc.lines||[]).forEach(l=>{delete l.img});lsSet(LS.ui,{D,draft:dc})}
}
function savePhotos(){if(!lsSet(LS.photos,PH))try{localStorage.removeItem(LS.photos)}catch(e){}}
async function flush(){
 if(flushing||!CFG)return;flushing=true;clearTimeout(retryT);
 try{
  while(OUT.length){
   setSync('saving');
   const b=OUT[0];
   /* rid: رقم الطلب. إذا النت انقطع بعد ما وصل الطلب، الإعادة ما تنكتب مرتين بالشيت */
   const j=await api('save',{ops:b.ops,rid:b.id});
   REV=j.rev;OUT.shift();saveOut();
  }
  try{localStorage.removeItem(LSPHL)}catch(e){}
  setSync('ok');
 }catch(e){
  setSync('bad',e.offline?'ماكو إنترنت':e.message);
  retryT=setTimeout(flush,e.offline?15000:60000);
 }finally{flushing=false;saveLocal()}
}
function setSync(s,err){syncState=s;syncErr=err||'';const el=$('sync');if(el)paintSync(el)}
function paintSync(el){el.className='sync'+(syncState==='bad'?' bad':'');
 el.textContent=syncState==='bad'?'ما انحفظ: '+syncErr+(OUT.length?' ('+OUT.length+')':''):syncState==='saving'?'دا يحفظ…':syncState==='loading'?'دا يحدّث…':syncState==='ok'?'محفوظ ✓':''}

/* ---------- تحميل ---------- */
function applyData(d){
 S=Object.assign(JSON.parse(JSON.stringify(S_DEFAULT)),d.S||{});
 S.dlv=Object.assign({},S_DEFAULT.dlv,(d.S||{}).dlv);S.cr=Object.assign({},S_DEFAULT.cr,(d.S||{}).cr);
 if(!Array.isArray(S.cats)||!S.cats.length)S.cats=JSON.parse(JSON.stringify(S_DEFAULT.cats));
 if(!Array.isArray(S.secs)||S.secs.length!==3)S.secs=S_DEFAULT.secs.slice();
 P=(d.P||[]).map(p=>Object.assign({sec:0,stock:0,pc:1,alias:[],b:[]},p));
 C=[];(d.C||[]).forEach(c=>{C[c.id!=null?c.id:C.length]=Object.assign({ar:'',en:'',area:'',z:'b',ph:'',bal:0},c)});
 for(let i=0;i<C.length;i++)if(!C[i])C[i]={ar:'—',en:'',area:'',z:'b',ph:'',bal:0,gone:true};
 I=(d.I||[]).map(x=>Object.assign({lines:[],disc:0,paid:0,tot:0},x)).sort((a,b)=>(b.d+b.n).localeCompare(a.d+a.n));
 const draft=SH.find(x=>!x.saved);
 SH=(d.SH||[]).map(x=>Object.assign(x,{saved:true})).sort((a,b)=>String(a.date).localeCompare(String(b.date)));
 {const g=S.gone||{};P=P.filter(p=>!(g.p||[]).includes(p.k));SH=SH.filter(x=>!(g.sh||[]).includes(x.id))}
 if(draft)SH.push(draft);
 M=(d.M||[]).slice().sort((a,b)=>String(b.d).localeCompare(String(a.d))||String(b.id).localeCompare(String(a.id)));
 PAY=d.PAY||[];
 if(d.rev!=null)REV=d.rev;
}
function loadLocal(){
 const st=lsGet(LS.state,null);if(st)applyData(st);
 PH=lsGet(LS.photos,{})||{};
 const ui=lsGet(LS.ui,{});if(ui&&ui.draft){SH.push(ui.draft)}if(ui&&ui.D)D=ui.D;
 return !!st;
}
async function loadRemote(){
 if(!CFG)return false;
 if(OUT.length){await flush();if(OUT.length)return false}
 setSync('loading');
 /* 1 إذا انحفظ شي وهو دا يحدّث، التحديث ممكن يكون أقدم من الحفظ، فما ينطبق */
 const c0=CN,have={};Object.keys(PH).forEach(k=>{if(typeof PH[k]==='string')have[k]=PH[k].length});
 try{const d=await api('load',{have});
  if(OUT.length||CN!==c0){setSync(OUT.length?syncState:'ok');return false}
  /* 6 الصورة اللي عندك نفسها: الخادم يرجع 1 بدالها */
  const ph0=PH;applyData(d);PH={};Object.entries(d.photos||{}).forEach(([k,v])=>{if(v===1)v=ph0[k];if(typeof v==='string'&&v.startsWith('data:image')&&!((S.gone||{}).p||[]).includes(k))PH[k]=v});savePhotos();saveLocal();loadedOnce=true;setSync('ok');return true}
 catch(e){setSync('bad',e.offline?'ماكو إنترنت':e.message);return false}
}
function setCfg(api,key){if(DEMO)return;CFG={api:String(api).trim(),key:String(key).trim()};lsSet(LS.cfg,CFG)}
/* رابط الربط: يقبل الرابط حتى لو الواتساب أو المتصفح رمّز علامة = أو شال الحشو من آخره */
function parseConnect(text){
 let t=String(text||'');try{t=decodeURIComponent(t)}catch(e){}
 const m=t.match(/(?:connect|[?&]c)=([A-Za-z0-9_\-+\/]+)/);if(!m)return null;
 let b=m[1].replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';
 try{const o=JSON.parse(decodeURIComponent(escape(atob(b))));if(o&&o.api&&o.key)return o}catch(e){}
 return false;
}
function readConnectHash(){
 if(DEMO)return null;
 const o=parseConnect(location.href);if(o===null)return null;
 history.replaceState(null,'',location.pathname+'#home');
 if(!o)return false;setCfg(o.api,o.key);return true;
}
