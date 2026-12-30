/* غزالة بيوتي: البيانات والحسابات. كل الملفات تشترك بهالمتغيرات. */
'use strict';
const ICON={
home:'M3 11l9-7 9 7M5 10v10h14V10',
wallet:'M3 7h15a3 3 0 0 1 3 3v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7zM3 7l12-3v3M16 14h2',
stock:'M4 7l8-4 8 4-8 4-8-4zM4 7v10l8 4 8-4V7M12 11v10',
invoice:'M12 5v14M5 12h14',
customers:'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 3.5a4 4 0 010 7.5M22 21c0-3-2-5-4-5.6',
more:'M4 6h16M4 12h16M4 18h16',
import:'M12 3v12M7 10l5 5 5-5M4 21h16',
pay:'M3 7h18v10H3zM3 11h18M7 15h3',
back:'M9 5l7 7-7 7',
share:'M18 8a3 3 0 100-6 3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zM18 22a3 3 0 100-6 3 3 0 000 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4',
doc:'M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h6',
tag:'M3 12V3h9l9 9-9 9zM8 8h.01',
gear:'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4',
info:'M12 22a10 10 0 100-20 10 10 0 000 20zM12 16v-5M12 8h.01',
check:'M5 12l5 5 9-10',
alert:'M12 3l10 18H2zM12 10v4M12 18h.01',
chart:'M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6',
bell:'M6 8a6 6 0 1112 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 004 0',
box:'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10'};
const TABS=[['home','الرئيسية'],['stock','المخزن'],['invoice','فاتورة'],['customers','الزبائن'],['more','المزيد']];

/* ---------- البيانات ---------- */
const S_DEFAULT={secs:['القسم الأول','القسم الثاني','القسم الثالث'],cbmRate:300,cny:7.18,iqd:1410,split:'cbm',markup:30,lowCtn:1,lang:'ar',
 biz:'غزالة بيوتي',bizEn:'Ghazala Beauty',phone:'',dlv:{b:5000,p:6000},
 cats:[{id:'n',n:'طبيعي',f:''},{id:'m',n:'مكياج',f:'y'},{id:'l',n:'سوائل',f:'g'},{id:'k',n:'كوبي',f:'r'}],
 cr:{n:286,m:305,l:306,k:350},com:2,invSeq:0};
let S=JSON.parse(JSON.stringify(S_DEFAULT));
let P=[];      // المواد: {k (الاسم الصيني), ar, en, pc, stock, sec, sellDz, minDz, alias[], b:[دفعات]}
let PH={};     // صور المواد: k -> dataURL
let SH=[];     // الحاويات المحفوظة + المسودة الحالية بالآخر
let C=[];      // الزبائن، رقم الزبون = مكانه بالقائمة
let I=[];      // الفواتير، الأحدث أول
let M=[];      // حركات المخزن
let PAY=[];    // الدفعات
let D=null;    // الفاتورة اللي دا تنكتب

const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f0=n=>Math.round(+n||0).toLocaleString('en-US');
const iqd=n=>`<span class="num">${f0(n)}</span> د.ع`;
const ceil250=n=>Math.ceil(n/250)*250;
const svg=k=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
const prod=k=>P.find(p=>p.k===k);
const HUE=k=>{let h=0;for(const ch of String(k))h=(h*31+ch.charCodeAt(0))%360;return h};
const pic=(k,big)=>PH[k]?`<img class="pic${big?' big':''}" src="${esc(PH[k])}" alt="" loading="lazy">`:`<span class="pic${big?' big':''}" style="--h:${HUE(k)}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21h6V11H9zM10 11V7l4-3v7"/></svg></span>`;
const zh=k=>`<span class="ltr" lang="zh">${esc(k)}</span>`;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

/* ---------- التاريخ ---------- */
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const daysAgo=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const MONTHS=['كانون الثاني','شباط','آذار','نيسان','أيار','حزيران','تموز','آب','أيلول','تشرين الأول','تشرين الثاني','كانون الأول'];
const DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const monthKey=()=>today().slice(0,7);
const monthName=()=>MONTHS[new Date().getMonth()];
const todayLong=()=>{const d=new Date();return DAYS[d.getDay()]+'، '+d.getDate()+' '+MONTHS[d.getMonth()]};

/* ---------- الكلفة ---------- */
const SPLIT={value:'حسب القيمة',weight:'حسب الوزن',cbm:'حسب الحجم'};
const qty=l=>Math.round(l.ctn*l.pc*1000)/1000; /* الكارتونة المشتركة بين مادتين تطلع كسور، فالعدد يتقرب */
const tCbm=sh=>sh.lines.reduce((s,l)=>s+l.ctn*l.cbm,0);
const costUsd=(x,sh)=>{const a=(+x.a||0)*(x.per==='cbm'?tCbm(sh):1);return x.cur==='USD'?a:x.cur==='CNY'?a/sh.cny:a/sh.iqd};
const normK=k=>String(k??'').replace(/\s+/g,' ').trim();
const known=cn=>{const n=normK(cn);return P.find(p=>p.k===cn||normK(p.k)===n||(p.alias||[]).some(a=>normK(a)===n))};
/* نفس الاسم الصيني لمواد مختلفة: كل اسم عربي يصير مادة لوحدها، مفتاحها "الصيني | العربي" */
const cnGroup=cn=>{const n=normK(cn);return P.filter(p=>{const k=normK(p.k);return k===n||k.startsWith(n+' | ')})};
const markDup=sh=>{const c={};(sh.lines||[]).forEach(l=>{const n=normK(l.cn);c[n]=(c[n]||0)+1});(sh.lines||[]).forEach(l=>{l.dup=c[normK(l.cn)]>1})};
const ambig=l=>!!l.dup||P.some(p=>normK(p.k).startsWith(normK(l.cn)+' | '));
const dupKey=l=>{const n=normK(l.cn),a=normK(l.ar);if(!a)return n+' | ?';const m=cnGroup(n).find(p=>normK(p.ar)===a);return m?m.k:n+' | '+a};
/* كل سطر بالشيت مادة لوحده، حتى لو نفس الاسم أو نفس المادة بشحنة ثانية */
const cnOf=k=>String(k??'').split(' | ')[0];
const lineKey=(sh,j)=>normK(sh.lines[j].cn)+' | '+normK(sh.id)+'-'+(j+1);
const prevOf=cn=>{const n=normK(cn);return P.filter(p=>normK(cnOf(p.k))===n||(p.alias||[]).some(a=>normK(a)===n))};
const twinTag=p=>{if(!P.some(o=>o!==p&&normK(o.ar)===normK(p.ar)))return '';const b=(p.b||[])[0];return (b&&b.id?b.id+' · ':'')+f0(p.pc)+' بالكارتونة'};
const target=l=>l.to||(ambig(l)?dupKey(l):((known(l.cn)||{}).k||l.cn));
const catBy=id=>S.cats.find(c=>c.id===id);
const rateOf=(sh,l)=>sh.mode==='cat'&&l.cat&&+(sh.cr||{})[l.cat]>0?+sh.cr[l.cat]:(+sh.costs[0].a||0);
const comOf=sh=>sh.mode==='cat'||sh.com!=null?(+sh.com||0):0;

function calc(sh){
 const cm=1+comOf(sh)/100;
 const goodsUsd=sh.lines.reduce((s,l)=>s+qty(l)*l.p/sh.cny,0);
 if(sh.mode==='cat'){const fr=l=>l.ctn*l.cbm*rateOf(sh,l),other=sh.costs.slice(1).reduce((s,x)=>s+costUsd(x,sh),0),tv=tCbm(sh)||1;
  const extra=sh.lines.reduce((s,l)=>s+fr(l),0)+other;
  const out=sh.lines.map(l=>{const u=fr(l)+other*(l.ctn*l.cbm/tv);return {k:target(l),q:qty(l),g:l.p*cm/sh.cny*sh.iqd,s:qty(l)?u/qty(l)*sh.iqd:0,sh:extra?u/extra:0}});
  return {out,extra,goodsUsd,comUsd:goodsUsd*(cm-1)}}
 const extra=sh.costs.reduce((s,x)=>s+costUsd(x,sh),0);
 const basis=l=>S.split==='value'?qty(l)*l.p:S.split==='weight'?l.ctn*l.kg:l.ctn*l.cbm;
 const tot=sh.lines.reduce((s,l)=>s+basis(l),0)||1;
 const out=sh.lines.map(l=>({k:target(l),q:qty(l),g:l.p*cm/sh.cny*sh.iqd,s:qty(l)?basis(l)/tot*extra/qty(l)*sh.iqd:0,sh:basis(l)/tot}));
 return {out,extra,goodsUsd,comUsd:goodsUsd*(cm-1)};
}
/* كلفة المادة = كلفة الدفعة الأقدم اللي بيها بضاعة */
function cost(k){
 const pp=prod(k);if(pp&&pp.b&&pp.b.length){const b=pp.b.find(x=>x.q>0)||pp.b[pp.b.length-1];return b.cost}
 return {g:0,s:0,t:0};
}
const sellDz=p=>p.sellDz!=null&&p.sellDz!==''?+p.sellDz:ceil250(cost(p.k).t*12*(1+S.markup/100));
const sellOf=p=>sellDz(p)/12;
const dz=(n,en)=>{n=Math.round(+n||0);const neg=n<0;n=Math.abs(n);const d=Math.floor(n/12),r=n%12;const t=en?(d+' dz'+(r?' + '+r+' pcs':'')):((d?f0(d)+' درزن':'')+(d&&r?' و ':'')+(r?(r===2?'قطعتين':r+(r>=3&&r<=10?' قطع':' قطعة')):'')||'0');return (neg?'−':'')+t};
const ZN={b:'بغداد',p:'محافظة'};
const FAMN={'':'بلا لون',y:'أصفر',g:'أخضر',r:'أحمر',o:'برتقالي',b:'أزرق',c:'فيروزي',v:'بنفسجي',p:'وردي',k:'رصاصي'};
const FAMC={'':'',y:'FFE14D',g:'4CC26A',r:'E5484D',o:'FF9F1C',b:'3D8BFD',c:'22C3C3',v:'8E5CD9',p:'F06AB4',k:'9E9E9E'};
function fam(h){if(!h)return '';const r=parseInt(h.slice(0,2),16)/255,g=parseInt(h.slice(2,4),16)/255,b=parseInt(h.slice(4,6),16)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,l=(mx+mn)/2;
 if(d<0.12)return l>0.85?'':'k';let hu=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;hu=(hu*60+360)%360;
 return hu<15||hu>=340?'r':hu<40?'o':hu<70?'y':hu<165?'g':hu<195?'c':hu<255?'b':hu<290?'v':'p'}
const autoCat=h=>{const c=S.cats.find(c=>c.f===fam(h));return c?c.id:''};
const sw=(f,h)=>`<span class="sw${f?'':' none'}" style="${f?'background:#'+(h||FAMC[f]):''}" aria-hidden="true"></span>`;
const catGroups=sh=>S.cats.map(c=>{const L=sh.lines.filter(l=>l.cat===c.id);return {...c,L,cbm:L.reduce((s,l)=>s+l.ctn*l.cbm,0)}});
/* البحث يسامح: أرقام عربية أو فارسية تصير إنكليزية، والهمزات والتاء المربوطة والياء والحركات ما تفرق */
const DIG=v=>String(v==null?'':v).replace(/[\u0660-\u0669]/g,d=>String(d.charCodeAt(0)-0x660)).replace(/[\u06F0-\u06F9]/g,d=>String(d.charCodeAt(0)-0x6F0)).replace(/\u066B/g,'.').replace(/\u066C/g,',');
const fold=v=>DIG(v).toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627').replace(/\u0629/g,'\u0647').replace(/[\u0649\u06CC]/g,'\u064A').replace(/\u0624/g,'\u0648').replace(/\u0626/g,'\u064A').replace(/\u06A9/g,'\u0643').replace(/\s+/g,' ').trim();
const hit=(hay,t)=>{const n=fold(t);if(!n)return true;const h=fold(hay);return h.includes(n)||h.replace(/ /g,'').includes(n.replace(/ /g,''))};
function waNum(ph){let d=DIG(ph).replace(/\D/g,'');if(d.startsWith('00'))d=d.slice(2);
 if(d.startsWith('964')){}else if(d.startsWith('0'))d='964'+d.slice(1);else if(d.length===10&&d[0]==='7')d='964'+d;
 if(d.startsWith('964'))return /^9647\d{9}$/.test(d)?d:'';return d.length>=10&&d.length<=15?d:''}
const waShow=d=>d.startsWith('964')?'+964 '+d.slice(3,6)+' '+d.slice(6,9)+' '+d.slice(9):'+'+d;
const minOf=p=>p.minDz!=null&&p.minDz!==''?(+p.minDz)*12:p.pc*S.lowCtn;
const low=p=>p.stock<minOf(p);
const ctnTxt=p=>{if(!p.pc)return '';const c=Math.floor(p.stock/p.pc),r=p.stock%p.pc;return c+' كارتونة'+(r?' و '+f0(r)+' قطعة':'')};
/* 7 الدولار بسعر صرف الفاتورة نفسها، مو بالسعر الحالي */
const money=(n,cur,en,r)=>cur==='USD'?'$'+(n/(+r>0?+r:S.iqd)).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}):f0(n)+(en?' IQD':' د.ع');
const dlTot=dl=>dl?(+dl.ctn||0)*(+dl.rate||0):0;
/* الإرجاع الجزئي: كل سطر بالفاتورة بيه rt = [{id,d,q,v,p:[{id,q,c}]}]
   q القطع اللي رجعت، v قيمتها (بحصتها من الخصم)، p الدفعات اللي رجعتلها وكلفتها */
const rtQ=l=>(l.rt||[]).reduce((s,r)=>s+(+r.q||0),0);
const netQ=l=>(+l.q||0)-rtQ(l);
const netCost=l=>(+l.q||0)*(+l.c||0)-(l.rt||[]).reduce((s,r)=>s+(r.p||[]).reduce((a,y)=>a+(+y.q||0)*(+y.c||0),0),0);
const retVal=x=>(x.lines||[]).reduce((s,l)=>s+(l.rt||[]).reduce((a,r)=>a+(+r.v||0),0),0);
const retSub=x=>(x.lines||[]).reduce((s,l)=>s+rtQ(l)*(+l.pr||0),0);
/* الخصم اللي بقى على القطع اللي ما رجعت */
const effDisc=x=>(+x.disc||0)-(retSub(x)-retVal(x));
/* نسبة اللي يندفع من كل دينار مواد بعد الخصم */
const discF=x=>{const sub=(x.lines||[]).reduce((s,l)=>s+(+l.q||0)*(+l.pr||0),0);return sub>0?Math.max(0,sub-(+x.disc||0))/sub:1};
/* الدفعات اللي بعدها طالعة بالسطر (الأصل ناقص اللي رجع) */
function partsLeft(l){const base=(l.parts&&l.parts.length?l.parts:[{id:'',q:+l.q||0,c:+l.c||0}]).map(y=>({id:y.id,q:+y.q||0,c:+y.c||0}));
 (l.rt||[]).forEach(r=>(r.p||[]).forEach(y=>{let left=+y.q||0;for(let i=base.length-1;i>=0&&left>0;i--){const b=base[i];if(b.id!==y.id||b.q<=0)continue;const t=Math.min(b.q,left);b.q-=t;left-=t}}));
 return base.filter(y=>y.q>0)}
/* ياخذ q قطعة من آخر الدفعات اللي طلع منها السطر */
function retParts(l,q){const L=partsLeft(l),out=[];let left=q;for(let i=L.length-1;i>=0&&left>0;i--){const t=Math.min(L[i].q,left);if(t>0){out.push({id:L[i].id,q:t,c:L[i].c});left-=t}}return out}
/* كل مرة إرجاع (ممكن بيها أكثر من مادة) ويا قيمتها */
function retEvents(x){const by={},o=[];(x.lines||[]).forEach(l=>(l.rt||[]).forEach(r=>{let e=by[r.id];if(!e){e=by[r.id]={id:r.id,d:r.d,v:0,q:0,items:[]};o.push(e)}e.v+=+r.v||0;e.q+=+r.q||0;e.items.push({k:l.k,q:+r.q||0,v:+r.v||0})}));return o}
const invGoods=x=>x.lines.reduce((s,l)=>s+l.q*l.pr,0)-(+x.disc||0)-retVal(x);
const liveI=()=>I.filter(x=>!x.void);
/* تعديل فاتورة محفوظة: القديمة تنلغي وبأول سطر منها رقم الجديدة (ed)، والجديدة بأول سطر منها رقم القديمة (rep). بالأسطر حتى يوصلن للشيت ويا الفاتورة */
const edTo=x=>(((x&&x.lines)||[])[0]||{}).ed||'';
const edFrom=x=>(((x&&x.lines)||[])[0]||{}).rep||'';
const edOld=()=>D&&D.editOf?I.find(v=>v.n===D.editOf&&!v.void)||null:null;
/* الموجود للتعديل = الموجود بالمخزن + اللي راح يرجع من الفاتورة القديمة لما تنحفظ */
function edAvail(p,bid){const o=edOld();let n=0;if(o&&p){const b0=((p.b||[])[0]||{}).id;o.lines.forEach(l=>{if(l.k!==p.k)return;partsLeft(l).forEach(y=>{const to=(p.b||[]).some(b=>b.id===y.id)?y.id:b0;if(!bid||to===bid)n+=y.q})})}return availOf(p,bid)+n}
/* ياخذ من نفس الدفعات اللي طلعت منها الفاتورة القديمة أول، حتى الكلفة والربح يبقون نفسهم، والباقي من الأقدم */
function takePref(p,q,bid,pref){if(bid||!pref||!pref.length)return take(p,q,bid);const parts=[];let left=q;
 for(const y of pref){if(left<=0)break;const b=(p.b||[]).find(b=>b.id===y.id);if(!b)continue;const t=Math.min(y.q,b.q,left);if(t>0){b.q-=t;y.q-=t;left-=t;p.stock-=t;parts.push({id:b.id,q:t,c:b.cost.t})}}
 if(left>0)take(p,left,'').forEach(z=>{const e=parts.find(u=>u.id===z.id&&u.c===z.c);if(e)e.q+=z.q;else parts.push(z)});return parts}
/* 8 أجرة التوصيل تندفع، ما تصير دين. بالفواتير الجديدة (dp) الواصل بيه أجرة التوصيل، فالواصل للمحل = الواصل − التوصيل */
const shopPaid=x=>x.dp?Math.max(0,(+x.paid||0)-dlTot(x.dl)):Math.max(0,Math.min(+x.paid||0,(+x.tot||0)-dlTot(x.dl)));
/* العدد ويا الكلمة بالعربي: مادة وحدة، مادتين، 3 مواد، 11 مادة */
const W_={m:['مادة','مادة وحدة','مادتين','مواد'],c:['زبون','زبون واحد','زبونين','زبائن'],i:['فاتورة','فاتورة وحدة','فاتورتين','فواتير'],k:['كارتونة','كارتونة وحدة','كارتونتين','كراتين'],n:['ملاحظة','ملاحظة وحدة','ملاحظتين','ملاحظات'],g:['تغيير','تغيير واحد','تغييرين','تغييرات']};
const nW=(n,w)=>{n=Math.round(+n||0);const t=W_[w];return n===0?'ولا '+t[0]:n===1?t[1]:n===2?t[2]:n>=3&&n<=10?n+' '+t[3]:f0(n)+' '+t[0]};
const nextNo=()=>'INV-'+String((+S.invSeq||0)+1).padStart(4,'0');
const newInv=()=>({cu:C.findIndex(c=>!c.gone),lines:[],disc:0,paid:0,cur:'IQD',dl:{z:'',ctn:null,rate:null}});

/* ---------- الدفعات: كل شحنة دفعة منفصلة بكلفتها ---------- */
const liveB=p=>(p.b||[]).filter(b=>b.q>0);
const stockVal=p=>p.b&&p.b.length?p.b.reduce((s,b)=>s+Math.max(0,b.q)*b.cost.t,0):0;
const availOf=(p,bid)=>bid?((p.b||[]).find(b=>b.id===bid)||{q:0}).q:p.stock;
function take(p,q,bid){const parts=[];let left=q;for(const b of (p.b||[]).filter(b=>!bid||b.id===bid)){if(left<=0)break;const t=Math.min(b.q,left);if(t>0){b.q-=t;left-=t;parts.push({id:b.id,q:t,c:b.cost.t})}}
 if(left>0)parts.push({id:'',q:left,c:cost(p.k).t});p.stock-=q;return parts}
/* يرجع القطع لدفعاتها (إلغاء فاتورة) */
function giveBack(p,parts){(parts||[]).forEach(x=>{let b=(p.b||[]).find(b=>b.id===x.id);if(!b)b=(p.b||[])[0];if(b)b.q+=x.q;p.stock+=x.q})}
/* إضافة قطع بالجرد: على أحدث دفعة */
function addStock(p,q){const b=(p.b||[])[(p.b||[]).length-1];if(b)b.q+=q;else{p.b=[{id:'جرد',d:today(),q,cost:{g:0,s:0,t:0}}]}p.stock+=q}
function itemNew(sh,r,k){let q=0,g=0,s=0;sh.lines.forEach((l,j)=>{if(target(l)!==k)return;const n=qty(l);q+=n;g+=r.out[j].g*n;s+=r.out[j].s*n});return q?{q,g:g/q,s:s/q,t:(g+s)/q}:null}

/* ---------- فحص الشيت ---------- */
function checks(sh,ci){
 const L=sh.lines,T=sh.totals,ok=[],warn=[];
 const sc=L.reduce((s,l)=>s+l.ctn,0),sa=L.reduce((s,l)=>s+qty(l)*l.p,0),sv=tCbm(sh);
 const same=(a,b)=>Math.abs(a-b)<0.01*Math.max(1,b);
 const eq=(a,b)=>same(a,b)?'=':'≠';
 if(T){ok.push([same(sc,T.ctn),`عدد الكراتين ${sc} ${eq(sc,T.ctn)} سطر المجموع ${T.ctn}`]);
 if(T.amt)ok.push([same(sa,T.amt),`مبلغ البضاعة ${f0(sa)} ${eq(sa,T.amt)} سطر المجموع ${f0(T.amt)}`]);
 if(T.cbm)ok.push([same(sv,T.cbm),`الحجم ${sv.toFixed(3)} متر مكعب ${eq(sv,T.cbm)} سطر المجموع ${T.cbm}`]);
 if(ok.some(x=>!x[0]))warn.push({t:'المجاميع ما تطابق سطر المجموع بالشيت. يمكن ناقص سطر أو اكو رقم غلط، شيّك عليه قبل الحفظ.'});}
 else ok.push([false,'ما لگيت سطر المجموع، فما گدرت أطابق المجاميع.']);
 if(SH.some((x,j)=>j!==ci&&x.saved&&x.id===sh.id))warn.push({t:`الحاوية ${sh.id} انحفظت قبل. إذا تحفظها مرة ثانية البضاعة تنحسب مرتين.`});
 if(L.some(l=>!l.cbm))warn.push({t:'بعض المواد ما بيها حجم كارتونة، فما تاخذ حصة من الشحن.'});
 const nImg=L.filter(l=>l.img).length;ok.push([nImg>0,nImg?`صور المواد: ${nImg} من ${L.length}`:'ما لگيت صور بالإكسل. المواد تنحفظ بدون صور.']);
 const avg=sv/(sc||1);
 L.forEach((l,i)=>{if(l.cbm>avg*3&&l.cbm>0.3){const p=known(l.cn);warn.push({i,t:`كارتونة ${p?p.ar:l.cn} حجمها ${l.cbm} متر مكعب، والكراتين الثانية حوالي ${avg.toFixed(2)}. إذا الرقم صحيح خلّيه، وإذا غلط صحّحه هنا، لأن المادة راح تتحمل حصة أكبر من الشحن.`})}});
 if(sh.mode==='cat'){const G=catGroups(sh).filter(g=>g.L.length),un=L.filter(l=>!l.cat);
   ok.push([!un.length,'ألوان الشحن: '+(G.map(g=>g.n+' '+g.L.length).join('، ')||'—')+(un.length?'، وبلا نوع '+un.length:'')]);
   if(un.length)warn.push({t:`${un.length===1?'سطر واحد لونه':un.length+' سطور لونها'} مو من ألوان شركة الشحن (${[...new Set(un.map(l=>FAMN[fam(l.col)]))].join('، ')}): ${un.map(l=>{const p=known(l.cn);return p?p.ar:l.cn}).join('، ')}. اختار نوع شحنها بالخطوة 5.`})}
 L.forEach(l=>{if(/^[\d.]+$/.test(l.cn)&&!known(l.cn))warn.push({t:`المادة ${l.cn} ما عدها اسم بالشيت.${l.img?' صورتها تبين شنو هي.':''}`})});
 return {ok,warn};
}

/* ---------- المبيع والربح: حساب واحد لكل التقارير ---------- */
/* كل سطر فاتورة: المبيع = العدد × سعر البيع، والكلفة = العدد × كلفة الدفعة اللي طلع منها */
function soldBy(IV){const by={};(IV||[]).forEach(x=>(x.lines||[]).forEach(l=>{const o=by[l.k]||(by[l.k]={k:l.k,q:0,amt:0,c:0});const n=netQ(l);o.q+=n;o.amt+=n*(+l.pr||0);o.c+=netCost(l)}));return by}

/* ---------- فحص تلقائي: الأرقام لازم تطلع نفسها بكل مكان ---------- */
/* يرجع قائمة مشاكل بالكلام. فارغة يعني كلشي متطابق. */
function audit(){
 const bad=[],near=(a,b,t)=>Math.abs((+a||0)-(+b||0))<=(t==null?1:t),nm=k=>(prod(k)||{ar:k}).ar;
 P.forEach(p=>{
  if((+p.stock||0)<0)bad.push(`${p.ar}: المخزن بالسالب (${f0(p.stock)} قطعة).`);
  if(p.b&&p.b.length){const sb=p.b.reduce((s,b)=>s+(+b.q||0),0);if(!near(sb,p.stock,0))bad.push(`${p.ar}: المخزن ${f0(p.stock)} قطعة، بس مجموع دفعاته ${f0(sb)}.`)}
  if(!(p.sec>=0&&p.sec<S.secs.length))bad.push(`${p.ar}: ما إلها قسم، فما تطلع بتقارير الأقسام.`);
 });
 const IV=liveI();
 IV.forEach(x=>{
  const t=(x.lines||[]).reduce((s,l)=>s+l.q*l.pr,0)-(+x.disc||0)+dlTot(x.dl);
  if(!near(t,x.tot))bad.push(`فاتورة ${x.n}: مجموعها ${f0(x.tot)}، بس موادها تطلع ${f0(t)}.`);
  (x.lines||[]).forEach(l=>{if(rtQ(l)>(+l.q||0))bad.push(`فاتورة ${x.n}: ${nm(l.k)} راجع منها ${f0(rtQ(l))} قطعة، أكثر من اللي انباع ${f0(l.q)}.`);if(l.parts&&l.parts.length){const q=l.parts.reduce((s,y)=>s+(+y.q||0),0);if(!near(q,l.q,0))bad.push(`فاتورة ${x.n}: ${nm(l.k)} مكتوب ${f0(l.q)} قطعة، بس طالع من الدفعات ${f0(q)}.`)}});
 });
 /* الربح من الفواتير وحدة وحدة، لازم يساوي ربح المواد ويساوي مجموع الأقسام */
 const byInv=IV.reduce((s,x)=>s+(x.lines||[]).reduce((a,l)=>a+netQ(l)*l.pr-netCost(l),0),0);
 const K=soldBy(IV),byItem=Object.values(K).reduce((s,o)=>s+o.amt-o.c,0);
 const bySec=S.secs.reduce((s,_,i)=>s+P.filter(p=>p.sec===i).reduce((a,p)=>a+(K[p.k]?K[p.k].amt-K[p.k].c:0),0),0);
 if(!near(byInv,byItem))bad.push(`الربح من الفواتير ${f0(byInv)}، بس من المواد ${f0(byItem)}.`);
 if(!near(byItem,bySec)){const gone=Object.keys(K).filter(k=>!prod(k));bad.push(gone.length?`ربح ${f0(byItem-bySec)} د.ع من ${nW(gone.length,'m')} انحذفت، فيطلع بتقرير الأرباح بس مو بالمخزن وكل مادة.`:`ربح الأقسام ${f0(bySec)}، بس الربح كله ${f0(byItem)}.`)}
 return bad;
}
