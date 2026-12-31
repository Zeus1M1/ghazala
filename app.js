/* غزالة بيوتي: الشاشات والأزرار. */
'use strict';
let justSaved=false,payc=-1,refc=-1,cq='',BIG={},ZOOM=null,FILE=null,ci=-1,from='stock',sel='',selInv='',view='home',q='',step=1,sheet='',fsec=-1,addc=false,retInv=false,ec=-1,dc=-1,rp='stock',per='m',ipr='a',isec=-1,W=null,pendSheet='',busy='',adj={k:'',dir:-1,q:'',why:'تالف'},PDFC={},IMGC={};
let invPick=true,iq='',stc=-1,invBack='history';
const DR=()=>SH[ci];
let UNDO=null,PV_WAIT=PREVIEW,goBack=false;
function okFx(t){try{navigator.vibrate&&navigator.vibrate(18)}catch(_){}const d=document.createElement('div');d.className='okfx';d.setAttribute('aria-hidden','true');d.innerHTML=`<div><svg viewBox="0 0 96 96"><circle cx="48" cy="48" r="44"/><path d="M29 49 l13 13 l25 -27"/></svg>${t?`<b>${esc(t)}</b>`:''}</div>`;$('phone').appendChild(d);setTimeout(()=>d.remove(),950)}
function undoToast(t,undo,later){if(UNDO)UNDO.fin();const e=$('toast');clearTimeout(toast.t);
 const hide=()=>{e.classList.remove('on');setTimeout(()=>{if(!UNDO)e.classList.remove('undo')},250)};
 const u={fin(){if(UNDO!==u)return;UNDO=null;clearTimeout(u.t);if(later)later();hide()},back(){if(UNDO!==u)return;UNDO=null;clearTimeout(u.t);undo();hide()}};
 e.innerHTML=`<span>${esc(t)}</span><button class="ub" data-act="undo">تراجع</button><i class="ubar"></i>`;e.classList.add('undo','on');u.t=setTimeout(()=>u.fin(),5000);UNDO=u}
/* اللي يتشاف كثير ما يتحرك كل مرة: الرقم يعد بس أول مرة أو لما يتغير */
const CUSEEN={};
function countUp(root){if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 root.querySelectorAll('.kpi b,.legend b').forEach((el,ix)=>{if(el.children.length)return;const t=el.textContent;if(/\d-\d/.test(t))return;const m=t.match(/\d[\d,]*/);if(!m)return;const n=+m[0].replace(/,/g,'');if(!(n>=10)||(n>=1000&&!m[0].includes(',')))return;
  const pre=t.slice(0,m.index),post=t.slice(m.index+m[0].length),key=view+'|'+ix+'|'+pre+'|'+post,was=CUSEEN[key];CUSEEN[key]=n;if(was===n)return;const t0=performance.now();
  const st=now=>{if(!el.isConnected)return;const k=Math.max(0,Math.min(1,(now-t0)/450)),e=1-Math.pow(1-k,3);el.textContent=pre+Math.round(n*e).toLocaleString('en-US')+post;if(k<1)requestAnimationFrame(st)};el.textContent=pre+'0'+post;requestAnimationFrame(st)})}
function placeInd(){const nv=$('nav'),a=nv.querySelector('a.on'),ind=nv.querySelector('.ind');if(!ind)return;if(!a||a.classList.contains('fab')||!nv.offsetParent){ind.style.opacity=0;return}const w=Math.round(a.offsetWidth*.45);ind.style.opacity=1;ind.style.width=w+'px';ind.style.transform=`translateX(${a.offsetLeft+(a.offsetWidth-w)/2}px)`}
function toast(t){if(UNDO)UNDO.fin();const e=$('toast');e.classList.remove('undo');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),3600)}
const newDraft=()=>({id:'',date:'',saved:false,mode:'cat',cr:{...S.cr},com:S.com,co:{},cny:S.cny,iqd:S.iqd,file:'',from:'',costs:[{n:'سعر المتر المكعب لحد بغداد',a:S.cbmRate,cur:'USD',per:'cbm'}],lines:[],totals:null});
function ensureDraft(){if(SH[ci]&&SH[ci].saved&&!justSaved)ci=-1;if(ci<0||!SH[ci]){const j=SH.findIndex(x=>!x.saved);if(j>=0)ci=j;else{SH.push(newDraft());ci=SH.length-1}}}
/* 4 تنبيه النقص بالكلام، مو بس باللون */
const lowLeft=p=>p.stock<=0?'خلصت':'باقي '+dz(p.stock)+' بس';
const lowTag=p=>p.stock<=0?'خلصت، اطلب بعد':'قربت تخلص، اطلب بعد';
const itemRow=(p,right,act)=>`<${act?`button class="it" data-act="${act}" data-k="${esc(p.k)}"`:'div class="it"'}>${pic(p.k)}<div class="nm" style="flex:1"><b>${esc(p.ar)}</b><small>${zh(cnOf(p.k))}${twinTag(p)?' · '+esc(twinTag(p)):''}</small></div><div class="rt">${right}</div></${act?'button':'div'}>`;
const emptyBox=(t,s,btn)=>`<div class="card empty"><b>${t}</b><span class="mut">${s}</span>${btn||''}</div>`;

/* ---------- الشاشات: كل وحدة ترجع [العنوان، تحته، رجوع، المحتوى] ---------- */
function connect(){
 return ['ربط التطبيق','بشيت گوگل','',`<div class="card stack"><p style="margin:0">التطبيق يحفظ كل شي بشيت گوگل بحسابك. افتح <b>رابط الربط</b> اللي يطلع من الـApps Script على هالموبايل، والتطبيق يرتبط لوحده.</p>
 ${(navigator.standalone||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches))&&/iPhone|iPad|iPod/.test(navigator.userAgent)?'<p class="note" style="margin:0;color:var(--warn)">بالآيفون، التطبيق اللي بالشاشة الرئيسية ما يشوف ربط سفاري. انسخ رابط الربط كله والصقه بالخانة الأولى هنا.</p>':''}
 <p class="note" style="margin:0">أو الصق رابط الربط كله هنا، أو الرابط والمفتاح:</p>
 <label>رابط الربط كله، أو رابط الـApps Script<input id="cf-api" dir="ltr" value="${esc(CFG?CFG.api:'')}" placeholder="https://…" autocomplete="off"></label>
 <label>المفتاح (إذا لصقت رابط الربط، اتركه فارغ)<input id="cf-key" dir="ltr" value="${esc(CFG?CFG.key:'')}" autocomplete="off"></label>
 <button class="btn p full" data-act="cf-save">ربط</button></div>`];
}
/* 2 لحد ما توصل البيانات أول مرة: مربعات رمادية بمكانها، مو صفحة فارغة */
const waiting=()=>PV_WAIT||(!!CFG&&!loadedOnce&&!P.length&&!C.length&&!I.length&&syncState!=='bad');
const skRow=()=>`<div class="skrow"><i class="sk" style="width:44px;height:44px;border-radius:12px;flex:none"></i><div style="flex:1;display:grid;gap:8px"><i class="sk" style="width:55%;height:14px"></i><i class="sk" style="width:35%;height:11px"></i></div><i class="sk" style="width:56px;height:14px"></i></div>`;
const skList=()=>`<div aria-busy="true" aria-label="دا أجيب البيانات من الشيت"><i class="sk" style="height:46px;border-radius:14px"></i><div class="list" style="margin-top:14px">${skRow().repeat(5)}</div></div>`;
const WAITV=['stock','customers','reports','invoice','products'];
function home(){
 if(waiting()||(CFG&&!loadedOnce&&!P.length&&!C.length&&!I.length&&syncState==='bad')){
  if(syncState==='bad')return [esc(S.biz),'','',`<div class="card empty"><b>ما گدرت أجيب البيانات من الشيت</b><span class="mut">${esc(syncErr)}</span><button class="btn p full" style="margin-top:12px" data-act="reload">جرّب مرة ثانية</button></div>`];
  const kp=`<div class="card kpi"><i class="sk" style="width:60%;height:13px"></i><i class="sk" style="width:80%;height:20px;margin-top:10px"></i><i class="sk" style="width:45%;height:11px;margin-top:8px"></i></div>`;
  const rw=`<div class="skrow"><i class="sk" style="width:44px;height:44px;border-radius:12px;flex:none"></i><div style="flex:1;display:grid;gap:8px"><i class="sk" style="width:55%;height:14px"></i><i class="sk" style="width:35%;height:11px"></i></div><i class="sk" style="width:56px;height:14px"></i></div>`;
  return [esc(S.biz),'دا يحمّل…','',`<div aria-busy="true" aria-label="دا أجيب البيانات من الشيت"><div class="k2">${kp+kp+kp+kp}</div><i class="sk" style="height:48px;border-radius:14px;margin-top:10px"></i><div class="list" style="margin-top:18px">${rw+rw+rw}</div></div>`];
 }
 const val=P.reduce((s,p)=>s+stockVal(p),0),owe=C.reduce((s,c)=>s+(c.gone?0:Math.max(0,c.bal)),0);
 const mon=liveI().filter(x=>x.d.startsWith(monthKey())),lows=P.filter(low),dr=SH.find(x=>!x.saved&&x.lines.length);
 const intro=!P.length?emptyBox('أهلاً بغزالة بيوتي','ابدي باستيراد شيت الحاوية من الصين، والمخزن يتعبى لوحده.',`<button class="btn p full" style="margin-top:12px" data-go="import">${svg('import')}استيراد شيت</button>`):'';
 return [esc(S.biz),todayLong(),'',`${DEMO&&!PREVIEW?'<div class="banner">هاي نسخة تجربة ببيانات وهمية. ما توصل للشيت.</div>':''}${!CFG?`<div class="banner">التطبيق مو مربوط بالشيت. <a href="#connect">اربطه</a></div>`:''}${apkBar()}${LSF.out||LSF.st?'<div class="banner" style="border-color:var(--warn)">ذاكرة التطبيق بهالموبايل امتلت، فالتغييرات الجديدة ما تنحفظ بالموبايل نفسه. خلّي الإنترنت شغال لحد ما يطلع فوك محفوظ ✓، ولا تسكّر التطبيق قبلها.</div>':''}${syncState==='bad'&&OUT.length?`<div class="banner" style="border-color:var(--warn)">${nW(OUT.length,'g')} ما وصلت للشيت بعد. محفوظة بالموبايل، والتطبيق يعيد المحاولة لوحده. السبب: ${esc(syncErr)}</div>`:''}${auditBar()}${intro}
 <div class="k2" style="${intro?'margin-top:10px':''}">
  <div class="card kpi hot"><span>قيمة البضاعة بالمخزن</span><b>${iqd(val)}</b><small>بالكلفة النهائية</small></div>
  <div class="card kpi"><span>ديون الزبائن</span><b>${iqd(owe)}</b><small>على ${nW(C.filter(c=>!c.gone&&c.bal>0).length,'c')}</small></div>
  <div class="card kpi"><span>مبيعات ${monthName()}</span><b>${iqd(mon.reduce((s,x)=>s+invGoods(x),0))}</b><small>${nW(mon.length,'i')}</small></div>
  <div class="card kpi ${lows.length?'warn':''}"><span>قربت تخلص</span><b>${nW(lows.length,'m')}</b><small>حسب حد كل مادة</small></div>
 </div>
 <button class="btn full" style="margin-top:10px" data-go="reports">${svg('chart')}التقارير</button>
 <div class="quick${EXPON?' q4':''}"><button data-go="invoice">${svg('doc')}فاتورة جديدة</button><button data-go="import">${svg('import')}استيراد شيت</button><button data-go="customers">${svg('pay')}استلام دفعة</button>${EXPON?`<button data-go="exp">${svg('wallet')}مصاريف ودخل</button>`:''}</div>
 ${dr?`<button class="card it" style="margin-top:10px;border:1px solid var(--line)" data-go="import"><div class="nm"><b>شيت <span class="ltr">${esc(dr.id)}</span> بعده ما انحفظ</b><small>${nW(dr.lines.length,'m')}</small></div><span class="tag">كمّل</span></button>`:''}
 ${lows.length?`<h2>قربت تخلص</h2><div class="list">${lows.map(p=>itemRow(p,`<span class="tag w">${lowLeft(p)}</span><small class="mut">الحد ${dz(minOf(p))}</small>`,'item')).join('')}</div>`:''}
 ${I.length?`<h2>آخر الفواتير</h2><div class="list">${I.slice(0,4).map(invRow).join('')}</div>`:''}`];
}
/* اللي يختاره كثير يطلع أول: آخر 5 زبائن انكتبتلهم فواتير، وبعدهم الكل بترتيب الحروف */
function custOpts(sel){const live=C.map((c,i)=>[c,i]).filter(([c])=>!c.gone),o=([c,i])=>`<option value="${i}"${i===sel?' selected':''}>${esc(c.ar)}</option>`;
 if(live.length<7)return live.map(o).join('');
 const rec=[];for(const x of I){if(rec.length>=5)break;const c=C[x.cu];if(c&&!c.gone&&!rec.includes(x.cu))rec.push(x.cu)}
 const rest=live.filter(([,i])=>!rec.includes(i)).sort((a,b)=>String(a[0].ar).localeCompare(String(b[0].ar),'ar'));
 return rec.length?`<optgroup label="آخر الزبائن">${rec.map(i=>o([C[i],i])).join('')}</optgroup><optgroup label="كل الزبائن">${rest.map(o).join('')}</optgroup>`:rest.map(o).join('')}
function invRow(x){const rv=retVal(x),due=x.tot-x.paid-rv,c=C[x.cu]||{ar:'—'};return `<button class="it" data-act="openinv" data-n="${esc(x.n)}"><div class="nm"><b>${esc(c.ar)}</b><small><span class="ltr">${esc(x.n)}</span> · ${x.d}${x.dl?' · توصيل '+f0(dlTot(x.dl)):''}${rv&&!x.void?' · مرتجع '+f0(rv):''}</small></div><div class="rt"><b class="num">${f0(x.tot)}</b>${x.void?(edTo(x)?'<span class="tag">معدّلة</span>':'<span class="tag">ملغية</span>'):due>0?`<span class="tag w">باقي ${f0(due)}</span>`:'<span class="tag ok">مدفوعة</span>'}</div></button>`}

function stock(){
 const t=String(q||'').trim().toLowerCase();
 const L=P.filter(p=>!t||hit(p.k+' '+(p.en||'')+' '+p.ar+' '+(p.alias||[]).join(' '),t));
 const row1=p=>itemRow(p,`<b>${f0(p.stock)} قطعة</b>${low(p)?`<span class="tag w">${lowTag(p)}</span>`:`<small class="mut">${dz(p.stock)}</small>`}`,'item');
 const row=p=>{const B=liveB(p);return B.length>1?B.map((b,j)=>itemRow(p,`<b>${f0(b.q)} قطعة</b><small class="mut">دفعة <span class="ltr">${esc(b.id)}</span> · كلفة ${f0(b.cost.t)}</small>${j===0&&low(p)?`<span class="tag w">${lowTag(p)}</span>`:''}`,'item')).join(''):row1(p)};
 const list=A=>`<div class="list">${A.map(row).join('')||'<div class="it mut">ماكو مواد هنا.</div>'}</div>`;
 if(!P.length)return ['المخزن','','',emptyBox('المخزن فارغ','المواد تنضاف من استيراد شيت الحاوية.',`<button class="btn p full" style="margin-top:12px" data-go="import">${svg('import')}استيراد شيت</button>`)];
 const secs=fsec<0?[0,1,2]:[fsec];
 return ['المخزن',`${f0(P.reduce((s,p)=>s+p.stock,0))} قطعة بالمخزن`,'',`
 <div class="search"><input id="q" type="search" placeholder="دوّر بالاسم العربي أو الصيني" value="${esc(q)}" aria-label="بحث بالمخزن"></div>
 <div class="chips" role="group" aria-label="الأقسام"><button data-act="fsec" data-v="-1" class="${fsec===-1?'on':''}">الكل</button><button data-act="fsec" data-v="-2" class="${fsec===-2?'on':''}">قربت تخلص · ${P.filter(low).length}</button>${S.secs.map((n,i)=>`<button data-act="fsec" data-v="${i}" class="${fsec===i?'on':''}">${esc(n)} · ${P.filter(p=>p.sec===i).length}</button>`).join('')}</div>
 ${fsec===-2?list(L.filter(low)):secs.map(i=>{const A=L.filter(p=>p.sec===i);return (fsec<0?`<h2>${esc(S.secs[i])}<span class="mut" style="font-weight:500"> · ${f0(A.reduce((s,p)=>s+p.stock,0))} قطعة</span></h2>`:'')+list(A)}).join('')}
 ${M.length?`<h2>آخر الحركات</h2><div class="list">${M.slice(0,6).map(x=>{const p=x.k&&prod(x.k);return `<div class="it"><div class="nm"><b>${esc(x.why)}</b><small>${x.d}${p?' · '+esc(p.ar):''}</small></div><b class="rt ltr" style="color:${x.q>0?'var(--ok)':'var(--warn)'}">${x.q>0?'+':''}${f0(x.q)}</b></div>`}).join('')}</div>`:''}
 <div style="margin-top:12px"><button class="btn full" data-go="adjust">تسجيل تالف أو ناقص أو زايد</button></div>`];
}

function item(){
 const p=prod(sel);if(!p)return ['المادة','',from,'<div class="card mut">المادة مو موجودة.</div>'];
 const k=cost(p.k),s=sellOf(p),m=s-k.t;
 return [esc(p.ar),zh(cnOf(p.k))+(twinTag(p)?' · '+esc(twinTag(p)):''),from,`<div class="card"><div class="row" style="gap:14px">${PH[p.k]?`<button class="zbtn" data-act="zoom" data-k="${esc(p.k)}" aria-label="تكبير الصورة">${pic(p.k,1)}</button>`:pic(p.k,1)}<div class="nm" style="flex:1"><b>${f0(p.stock)} قطعة</b><small>${dz(p.stock)} · ${ctnTxt(p)}</small><small>${f0(p.pc)} قطعة بالكارتونة</small></div>${low(p)?`<span class="tag w">${lowTag(p)}</span>`:'<span class="tag ok">موجود</span>'}</div>${low(p)?`<p class="note lowmsg" role="note">${lowLeft(p)}، والحد اللي تنبهك تحته ${dz(minOf(p))}. وقت تطلب من الصين.</p>`:''}
  <label class="btn sm" style="margin-top:12px;color:var(--ink)">${PH[p.k]?'تغيير الصورة':'إضافة صورة'}<input type="file" id="pimg" accept="image/*" style="display:none"></label></div>
 <h2>سعر الجملة</h2><div class="card"><label>سعر الدرزن، 12 قطعة (دينار)<input id="sell-price" type="number" inputmode="numeric" step="250" min="0" data-f="sell.${esc(p.k)}" value="${sellDz(p)}"></label>
  <div class="k2" style="margin-top:12px"><div class="kpi"><span>كلفة الدرزن</span><b>${iqd(k.t*12)}</b></div><div class="kpi ${m<0?'warn':'hot'}"><span>ربح الدرزن</span><b>${iqd(m*12)}</b><small>${s?Math.round(m/s*100):0}% من سعر البيع</small></div></div>
  <p class="note" style="margin:8px 0 0">${p.sellDz!=null&&p.sellDz!==''?'هذا سعرك. ':'مقترح على ربح '+S.markup+'%، مقرّب لأقرب 250. '}الفاتورة تگدر تغيره لزبون معين.</p></div>
 <h2>معلومات المادة</h2><div class="card stack">
  <div class="k2"><label>الاسم بالعربي<input id="ar-name" data-f="pname.${esc(p.k)}" value="${esc(p.ar)}"></label><label>القسم<select id="p-sec" data-f="psec.${esc(p.k)}">${S.secs.map((n,i)=>`<option value="${i}"${p.sec===i?' selected':''}>${esc(n)}</option>`).join('')}</select></label></div>
  <label>الاسم بالإنكليزي (للفاتورة الإنكليزية)<input id="en-name" dir="ltr" data-f="pen.${esc(p.k)}" value="${esc(p.en||'')}"></label>
  <label>نبهني تحت (درزن)<input id="p-min" type="number" inputmode="numeric" min="0" data-f="pmin.${esc(p.k)}" value="${p.minDz??''}" placeholder="${f0(p.pc*S.lowCtn/12)} درزن، الحد العام"></label>
  <p class="note" style="margin:-4px 0 0">${p.minDz!=null&&p.minDz!==''?`حد خاص لهالمادة. امسحه حتى يرجع للحد العام (${f0(p.pc*S.lowCtn/12)} درزن).`:`فارغ يعني الحد العام: ${f0(p.pc*S.lowCtn/12)} درزن.`}</p>
  <p class="note" style="margin:0">الاسم الصيني ${zh(cnOf(p.k))}. كل سطر بالشيت مادة لوحده بكلفته، فالشحنة الجاية تنضاف كمادة جديدة.</p></div>
 ${(p.b||[]).length?`<h2>الدفعات</h2><div class="list">${p.b.map((b,j)=>[b,j]).reverse().map(([b,j])=>`<div class="it"><div class="nm"><b class="ltr">${esc(b.id)}</b><small>${b.d||''} · باقي ${f0(b.q)} قطعة${b.q?' · '+dz(b.q):''}</small></div><div class="rt"><input type="number" inputmode="decimal" min="0" step="any" style="width:104px;min-height:40px;text-align:center" id="bc-${j}" data-f="bcost.${j}.${esc(p.k)}" value="${Math.round(b.cost.t*100)/100}" aria-label="كلفة القطعة بالدينار، دفعة ${esc(b.id)}"><small class="mut">كلفة القطعة${b.cost.m?' (معدّلة)':''}</small></div></div>`).join('')}</div><p class="note" style="margin:6px 2px 0">كل شحنة دفعة منفصلة بكلفتها. الفاتورة تبيع من الأقدم أول، أو من الدفعة اللي يختارها. تگدر تغيّر كلفة القطعة لأي دفعة من المربع جنبها.</p>`:''}
 <h2>كلفة القطعة${liveB(p).length>1?' · الدفعة الأقدم':''}</h2><div class="card">
  ${s>0?`<div class="bar"><i style="width:${Math.min(100,k.g/s*100)}%;background:#8e1c3f"></i><i style="width:${Math.min(100,k.s/s*100)}%;background:#f0bf63"></i><i style="width:${Math.max(m,0)/s*100}%;background:#64d4a0"></i></div>`:''}
  <div class="legend"><span><span><i style="background:#8e1c3f"></i>سعر المادة من الصين ويا العمولة</span><b class="num">${f0(k.g)}</b></span><span><span><i style="background:#f0bf63"></i>الشحن</span><b class="num">${f0(k.s)}</b></span><span><span>الكلفة النهائية</span><b>${iqd(k.t)}</b></span><span><span><i style="background:#64d4a0"></i>الربح</span><b class="num">${f0(m)}</b></span></div></div>`];
}

function invoice(){
 if(!D)D=newInv();
 if(!P.length)return ['فاتورة جديدة','','',emptyBox('ماكو مواد بعد','استورد شيت حاوية أول حتى تبيع منها.',`<button class="btn p full" style="margin-top:12px" data-go="import">استيراد شيت</button>`)];
 if(invPick||!D.lines.length)return invPicker();
 if(D.cu<0||!C[D.cu]||C[D.cu].gone){const f=C.findIndex(c=>!c.gone);D.cu=f}
 if(D.cu<0)return ['فاتورة جديدة','','invoice',emptyBox('ماكو زبائن بعد','ضيف أول زبون حتى تسويله فاتورة.',`<button class="btn p full" style="margin-top:12px" data-act="newcust" data-v="inv">+ زبون جديد</button>`)];
 const c=C[D.cu],L=D.lines.filter(l=>prod(l.k));
 const sub=L.reduce((s,l)=>s+l.q*lineP(l),0),dl=dDl(),dlv=dlTot(dl),disc=Math.min(+D.disc||0,sub),net=sub-disc+dlv;
 const eo=D.editOf;
 return [eo?'تعديل فاتورة':'فاتورة جديدة',`<span class="ltr">${eo?esc(eo):nextNo()}</span>`,'invoice',`${eo?`<div class="banner">هاي نسخة من الفاتورة <span class="ltr">${esc(eo)}</span>. عدّلها واحفظها. لما تنحفظ، القديمة تصير «معدّلة» وبضاعتها وحسابها ينتقلون للجديدة. إذا ما حفظتها، القديمة تبقى مثل ما هي.</div><button class="btn full" style="margin-bottom:12px" data-act="editcancel">إلغاء التعديل</button>`:''}
 <div class="row sp" style="margin-bottom:4px"><span style="font-size:14px;font-weight:600;color:var(--mut)">الزبون</span><button class="btn" style="min-height:36px;padding:0 12px;font-size:14px" data-act="newcust" data-v="inv">+ زبون جديد</button></div><label><select id="inv-cu" aria-label="الزبون" data-f="d.cu">${custOpts(D.cu)}</select></label>
 ${c.bal>0?`<p class="note" style="margin:6px 2px 0">عليه حساب سابق ${iqd(c.bal)}</p>`:c.bal<0?`<p class="note" style="margin:6px 2px 0">إله رصيد ${iqd(-c.bal)}</p>`:''}
 <h2>المواد</h2><div class="stack">${D.lines.map((l,i)=>{const p=prod(l.k)||P[0],pr=lineP(l),own=l.prDz!=null&&l.prDz!=='';return `<div class="card">
  <div class="lnrow"><select id="ln-k${i}" data-f="ln.k.${i}" aria-label="المادة">${P.map((x,j)=>`<option value="${j}"${x.k===p.k?' selected':''}>${esc(x.ar)}</option>`).join('')}</select><button class="btn" data-act="rm" data-i="${i}" aria-label="حذف المادة">×</button></div>
  ${liveB(p).length>1?`<label style="margin-top:8px">من يا دفعة<select id="ln-b${i}" data-f="ln.b.${i}"><option value="">الأقدم أول (تلقائي)</option>${liveB(p).map(b=>`<option value="${esc(b.id)}"${l.b===b.id?' selected':''}>${esc(b.id)} · ${f0(b.q)} قطعة · كلفة ${f0(b.cost.t)}</option>`).join('')}</select></label>`:''}
  <div class="row sp" style="margin-top:8px"><div class="stepper ltr"><button data-act="qty" data-i="${i}" data-v="-12" aria-label="نقص درزن">−</button><input id="ln-q${i}" type="number" inputmode="numeric" data-f="ln.q.${i}" value="${l.q}" aria-label="عدد القطع"><button data-act="qty" data-i="${i}" data-v="12" aria-label="زيد درزن">+</button></div>
  <b class="lamt">${iqd(l.q*pr)}</b></div>
  <p class="note" style="margin:6px 0 0">= ${dz(l.q)} · <span style="${edAvail(p,l.b)<l.q?'color:var(--warn);font-weight:600':''}">باقي ${dz(edAvail(p,l.b))}${l.b?' بهالدفعة':''}</span></p>
  <label style="margin-top:8px">سعر الدرزن بهالفاتورة (دينار)<input id="ln-p${i}" type="number" inputmode="numeric" step="250" min="0" data-f="ln.p.${i}" value="${Math.round(pr*12)}"></label>
  <p class="note" style="margin:2px 0 0">${own?`سعر خاص لهالفاتورة. السعر العادي ${f0(sellDz(p))}. <button class="btn sm" data-act="lnreset" data-i="${i}">رجّع العادي</button>`:'السعر العادي من صفحة المادة. تگدر تغيره لهالفاتورة بس.'}</p></div>`}).join('')}</div>
 <button class="btn full" style="margin-top:10px" data-act="pickmore">+ إضافة مواد</button>
 <h2>التوصيل</h2><div class="card stack">
  <div class="seg s3" role="group" aria-label="التوصيل"><button data-act="dlz" data-v="" class="${dl?'':'on'}">بدون</button><button data-act="dlz" data-v="b" class="${dl&&dl.z==='b'?'on':''}">بغداد</button><button data-act="dlz" data-v="p" class="${dl&&dl.z==='p'?'on':''}">محافظات</button></div>
  ${dl?`<div class="k2"><label>عدد الكراتين<input id="dl-ctn" type="number" inputmode="numeric" min="1" data-f="dl.ctn" value="${dl.ctn}"></label><label>سعر الكارتونة (دينار)<input id="dl-rate" type="number" inputmode="numeric" step="500" min="0" data-f="dl.rate" value="${dl.rate}"></label></div>
  <div class="row sp"><span class="mut">أجرة التوصيل</span><b>${iqd(dlv)}</b></div>
  <p class="note" style="margin:0">${D.dl.ctn==null?'عدد الكراتين مقترح من عدد القطع. ':''}${D.dl.rate==null?'السعر من الإعدادات. ':'سعر خاص لهالفاتورة. '}تگدر تغيرهن.</p>`:'<p class="note" style="margin:0">الزبون ياخذ البضاعة بنفسه.</p>'}</div>
 <h2>الدفع</h2><div class="card stack">
  <div class="seg" role="group" aria-label="طريقة الدفع"><button data-act="payk" data-v="" class="${D.debt?'':'on'}" aria-pressed="${!D.debt}">نقد</button><button data-act="payk" data-v="1" class="${D.debt?'on':''}" aria-pressed="${!!D.debt}">دين</button></div>
  ${D.debt?`<label>الواصل هسه (دينار)<input id="inv-paid" type="number" inputmode="numeric" step="5000" min="0" data-f="d.paid" value="${D.paid}"></label>
  ${D.editOf&&D.paidWas!=null?`<p class="note" style="margin:0">الواصل ويا الفاتورة القديمة ${iqd(D.paidWas)}، نقلته هنا.</p>`:''}<p class="note" style="margin:0">الباقي ${iqd(Math.max(0,net-dlv-(+D.paid||0)))} ينضاف على حساب الزبون.${dlv?' أجرة التوصيل تندفع، ما تنحسب دين.':''}</p>`:'<p class="note" style="margin:0">الزبون دفع المبلغ كله. إذا بقى عليه شي، اختار دين.</p>'}
  <label>خصم (دينار)<input id="inv-disc" type="number" inputmode="numeric" step="5000" data-f="d.disc" value="${D.disc}"></label>${(+D.disc||0)>sub?`<p class="note" style="margin:0;color:var(--warn)">الخصم أكبر من مجموع المواد، فينحسب ${iqd(sub)} بس.</p>`:''}</div>
 <div class="dock"><div class="row sp"><span class="mut">المجموع</span><b>${iqd(net)}</b></div><button class="btn p full" data-go="preview" ${L.some(l=>l.q>0)?'':'disabled'}>معاينة الفاتورة</button></div>`];
}
function invPicker(){
 const held=S.held||[],t=iq.trim().toLowerCase();
 const list=P.filter(p=>!t||hit([p.ar,p.en,p.k,...(p.alias||[])].join(' '),t));
 const inD=k=>D.lines.find(l=>l.k===k),LL=D.lines.filter(l=>prod(l.k)&&l.q>0);
 const sub=LL.reduce((s,l)=>s+l.q*lineP(l),0);
 return ['فاتورة جديدة',`<span class="ltr">${nextNo()}</span>`,'',`
 ${held.length?`<button class="btn full heldbtn" data-act="heldlist"><span>فواتير معلقة</span><span class="tag">${held.length}</span></button>`:''}
 <input id="iq" type="search" class="search" placeholder="ابحث عن مادة" value="${esc(iq)}" autocomplete="off" aria-label="ابحث عن مادة">
 <div class="pgrid">${list.map(p=>{const l=inD(p.k),av=p.stock,ek=esc(p.k);
  return `<div class="pcard${l?' on':''}${av<=0?' out':''}"><button class="pmain" data-act="padd" data-k="${ek}" ${av<=0&&!l?'disabled':''} aria-label="${l?'زيد درزن من':'إضافة'} ${esc(p.ar)}">${pic(p.k)}<b>${esc(p.ar)}</b>${twinTag(p)?`<small>${esc(twinTag(p))}</small>`:''}<small${av<=0||low(p)?' class="lw"':''}>${av<=0?'خلصت':low(p)?'باقي '+dz(av)+' بس':'باقي '+dz(av)}</small><small>${f0(sellDz(p))} للدرزن</small></button>${l?`<div class="stepper ltr pst"><button data-act="pq" data-k="${ek}" data-v="-12" aria-label="نقص درزن">−</button><span dir="rtl">${dz(l.q)}</span><button data-act="pq" data-k="${ek}" data-v="12" aria-label="زيد درزن">+</button></div>`:''}</div>`}).join('')}</div>
 ${list.length?'':'<div class="card mut">ماكو مادة بهالاسم.</div>'}
 <div class="dock"><div class="row sp"><span class="mut">${LL.length?nW(LL.length,'m'):'اضغط على المواد اللي يريدها الزبون'}</span><b>${iqd(sub)}</b></div><button class="btn p full" data-act="invnext" ${LL.length?'':'disabled'}>التالي: الزبون والتفاصيل</button></div>`];
}
const heldTot=h=>h.lines.reduce((s,l)=>{const p=prod(l.k);return s+l.q*(l.prDz!=null&&l.prDz!==''?(+l.prDz)/12:(p?sellOf(p):0))},0);
function holdDraft(){const LL=D.lines.filter(l=>prod(l.k)&&l.q>0);if(!LL.length)return null;
 const h={id:D.heldId||uid(),at:today(),cu:D.cu,lines:LL.map(l=>({k:l.k,q:l.q,b:l.b||'',prDz:l.prDz??null})),disc:+D.disc||0,paid:+D.paid||0,debt:!!D.debt,dl:D.dl||{z:'',ctn:null,rate:null},cur:D.cur||'IQD'};
 S.held=[h,...(S.held||[]).filter(x=>x.id!==h.id)];commit([op.S()]);return h}
function stmt(){
 const c=C[stc];if(!c)return ['كشف حساب','','customers','<div class="card mut">ارجع للزبائن.</div>'];
 const ev=[];
 I.filter(x=>x.cu===stc).slice().reverse().forEach(x=>{ev.push({d:x.d,t:'فاتورة '+x.n+(x.void?(edTo(x)?' (معدّلة)':' (ملغية)'):''),amt:+x.tot||0,n:x.n});if(+x.paid)ev.push({d:x.d,t:'واصل ويا فاتورة '+x.n,amt:-(+x.paid),n:x.n});
  retEvents(x).forEach(r=>ev.push({d:r.d,t:'مرتجع من فاتورة '+x.n+' ('+f0(r.q)+' قطعة)',amt:-r.v,n:x.n}));
  if(x.void){const ed=edTo(x),mv=M.find(m=>m.why===(ed?'تعديل فاتورة ':'إلغاء فاتورة ')+x.n);ev.push({d:(mv&&mv.d)||x.d,t:ed?'تعديل فاتورة '+x.n+'، صارت '+ed:'إلغاء فاتورة '+x.n+(x.vc&&shopPaid(x)>0?'، والواصل بقى رصيد':''),amt:-((+x.tot||0)-(+x.paid||0)+(x.vc?shopPaid(x):0)-retVal(x)),n:x.n})}});
 PAY.filter(p=>p.cu===stc).forEach(p=>{const nv=payVoid(p);ev.push({d:p.d,t:nv?'دفعة ملغية · '+nv:(+p.amt<0?(p.note||'رجّعت للزبون'):'دفعة'+(p.note?' · '+p.note:'')),amt:-(+p.amt||0),pay:nv?'':p.id,gone:!!nv})});
 ev.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
 const open=(+c.bal||0)-ev.reduce((s,e)=>s+e.amt,0);if(Math.abs(open)>=1)ev.unshift({d:'',t:'حساب سابق قبل التطبيق',amt:open});
 let run=0;const rows=ev.map(e=>{run+=e.amt;const inner=`<div class="nm" style="flex:1"><b>${esc(e.t)}</b><small>${e.d||'—'}</small></div><div class="rt"><b class="num" style="color:${e.amt>0?'var(--warn)':'var(--ok)'}">${f0(Math.abs(e.amt))}</b><small class="mut">الرصيد ${run>0?f0(run)+' عليه':run<0?f0(-run)+' إله':'0'}</small></div>`;
  if(e.gone)return `<div class="it" style="opacity:.6"><div class="nm" style="flex:1"><b>${esc(e.t)}</b><small>${e.d||'—'}</small></div><div class="rt"><b class="num mut">0</b><small class="mut">ما أثرت على الحساب</small></div></div>`;
  if(e.pay)return `<div class="it">${inner.replace('<div class="rt">',`<button class="btn sm" style="color:var(--warn);margin-inline-end:8px" data-act="payvoidask" data-id="${esc(e.pay)}" aria-label="إلغاء الدفعة">إلغاء</button><div class="rt">`)}</div>`;
  return e.n?`<button class="it" data-act="openinv" data-n="${esc(e.n)}">${inner}</button>`:`<div class="it">${inner}</div>`}).reverse().join('');
 const liveN=new Set(I.filter(x=>x.cu===stc&&!x.void).map(x=>x.n)),invT=I.filter(x=>liveN.has(x.n)).reduce((s,x)=>s+(+x.tot||0)-retVal(x),0),payT=I.filter(x=>liveN.has(x.n)).reduce((s,x)=>s+(+x.paid||0),0)+PAY.filter(p=>p.cu===stc).reduce((s,p)=>s+(+p.amt||0),0);
 return ['كشف حساب',esc(c.ar),'customers',`<div id="stbody">
 <div class="k2"><div class="card kpi ${c.bal>0?'warn':''}"><span>الحساب هسه</span><b>${c.bal>0?iqd(c.bal):c.bal<0?iqd(-c.bal):'0 د.ع'}</b><small>${c.bal>0?'عليه':c.bal<0?'إله':'ما عليه شي'}</small></div><div class="card kpi"><span>الفواتير والواصل</span><b>${iqd(invT)}</b><small>واصل ${f0(payT)}</small></div></div>
 <h2>الحركات</h2>${rows?`<div class="list">${rows}</div><p class="note" style="margin:6px 2px 0">الأحدث فوك. الأحمر عليه، والأخضر واصل منه. الدفعة اللي انضافت بالغلط تگدر تلغيها من زر إلغاء يمها.</p>`:'<div class="card mut">ماكو حركات بعد.</div>'}</div>
 <button class="btn full" style="margin-top:12px" data-act="stshare" ${busy?'disabled':''}>${svg('share')}مشاركة كشف الحساب PDF</button>`];
}
/* ---------- المصاريف ---------- */
const EXPON=true;
const EXP_T0=['إيجار','رواتب','كهرباء ومولدة','نقل وتوصيل','أكل وشرب','أخرى'];
const expT=()=>Array.isArray(S.expT)&&S.expT.length?S.expT:EXP_T0;
/* المصروف ينحفظ بجدول الدفعات برقم زبون -1، ونوعه أول الملاحظة. المحذوف مبلغه صفر */
const EXSEP=' · ',EXDEL='[محذوف] ';
const isExRow=p=>+p.cu===-1,isInRow=p=>+p.cu===-2;
/* دخل إضافي: نفس الجدول برقم زبون -2، والملاحظة كلها له */
const incL=()=>PAY.filter(p=>isInRow(p)&&(+p.amt||0)>0).map(p=>({id:p.id,d:p.d,note:String(p.note||''),amt:+p.amt}));
const expL=()=>PAY.filter(p=>isExRow(p)&&(+p.amt||0)>0).map(p=>{const n=String(p.note||''),i=n.indexOf(EXSEP);return {id:p.id,d:p.d,t:i<0?n:n.slice(0,i),note:i<0?'':n.slice(i+EXSEP.length),amt:+p.amt}});
let EX={k:'',t:'',amt:'',d:'',note:''},rper='d',roff=0;
function exRead(){[['amt','ex-amt'],['d','ex-d'],['note','ex-note']].forEach(([k,id])=>{const el=$(id);if(el)EX[k]=el.value})}
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const dShort=d=>d.getDate()+' '+MONTHS[d.getMonth()];
function perRange(kind,off){const d=new Date();d.setHours(12,0,0,0);
 if(kind==='d'){d.setDate(d.getDate()+off);const k=ymd(d);return {a:k,b:k,label:(off===0?'اليوم · ':off===-1?'البارحة · ':'')+DAYS[d.getDay()]+' '+dShort(d)}}
 if(kind==='w'){d.setDate(d.getDate()-(d.getDay()+1)%7+off*7);const e=new Date(d);e.setDate(e.getDate()+6);return {a:ymd(d),b:ymd(e),label:(off===0?'هالأسبوع · ':'')+dShort(d)+' لـ '+dShort(e)}}
 d.setDate(1);d.setMonth(d.getMonth()+off);const e=new Date(d.getFullYear(),d.getMonth()+1,0,12);return {a:ymd(d),b:ymd(e),label:MONTHS[d.getMonth()]+' '+d.getFullYear()}}
function exp(){
 const T=expT(),inc=EX.k==='i';if(!EX.d)EX.d=today();if(!EX.t||!T.includes(EX.t))EX.t=T[0];
 const byD=A=>A.slice().sort((a,b)=>a.d<b.d?1:a.d>b.d?-1:0),EXL=expL(),INL=incL(),mk=monthKey(),sum=A=>A.reduce((s,e)=>s+(+e.amt||0),0),mon=A=>A.filter(e=>e.d.startsWith(mk));
 const L=byD([...EXL.map(e=>Object.assign({i:0},e)),...INL.map(e=>Object.assign({i:1},e))]);
 return ['المصاريف والدخل','','more',`<div class="seg" role="group" aria-label="مصروف لو دخل" style="margin-bottom:10px"><button data-act="exk" data-v="" class="${inc?'':'on'}" aria-pressed="${!inc}">مصروف</button><button data-act="exk" data-v="i" class="${inc?'on':''}" aria-pressed="${inc}">دخل</button></div>
 <div class="card stack"><b>${inc?'دخل جديد':'مصروف جديد'}</b>
  ${inc?'<p class="note" style="margin:0">فلوس دخلت مو من المبيعات، مثل بيع كراتين فارغة أو مبلغ رجع من شركة الشحن.</p>':`<div class="chips" style="flex-wrap:wrap;overflow:visible" role="group" aria-label="نوع المصروف">${T.map(t=>`<button data-act="ext" data-v="${esc(t)}" class="${EX.t===t?'on':''}" aria-pressed="${EX.t===t}">${esc(t)}</button>`).join('')}</div>`}
  <div class="k2"><label>المبلغ (دينار)<input id="ex-amt" type="number" inputmode="numeric" step="1000" min="0" data-f="ex.amt" value="${esc(EX.amt)}"></label><label>التاريخ<input id="ex-d" type="date" data-f="ex.d" value="${esc(EX.d)}"></label></div>
  <label>${inc?'ملاحظة: منين إجت؟':'ملاحظة (اختياري)'}<input id="ex-note" data-f="ex.note" value="${esc(EX.note)}" placeholder="${inc?'مثلاً: بيع كراتين فارغة':'مثلاً: إيجار شهر 12'}"></label>
  <button class="btn p full" data-act="exsave">${inc?'حفظ الدخل':'حفظ المصروف'}</button>
  ${inc?'':'<p class="note" style="margin:0">الأنواع تغيّرها من <a href="#rates">الإعدادات</a>.</p>'}</div>
 <div class="k2" style="margin-top:12px"><div class="card kpi warn"><span>مصاريف ${monthName()}</span><b>${iqd(sum(mon(EXL)))}</b><small>${mon(EXL).length} مصروف</small></div><div class="card kpi"><span>دخل إضافي ${monthName()}</span><b>${iqd(sum(mon(INL)))}</b><small>${mon(INL).length} مرة</small></div></div>
 <h2>آخر الحركات</h2><div class="list">${L.slice(0,50).map(e=>`<div class="it"><div class="nm" style="flex:1"><b>${e.i?'دخل'+(e.note?' · '+esc(e.note):''):esc(e.t)}</b><small>${e.d}${!e.i&&e.note?' · '+esc(e.note):''}</small></div><b class="num rt" style="color:var(${e.i?'--ok':'--warn'})">${e.i?'+ ':''}${f0(e.amt)}</b><button class="btn sm" style="margin-inline-start:8px" data-act="exdel" data-id="${esc(e.id)}" aria-label="حذف">حذف</button></div>`).join('')||'<div class="it mut">ماكو حركات بعد.</div>'}</div>`];
}
function sumReport(row,pRow){
 const R0=perRange(rper,roff),inR=d=>d>=R0.a&&d<=R0.b,IV=liveI().filter(x=>inR(x.d));
 const byK=soldBy(IV);
 const K=Object.values(byK),amt=K.reduce((s,o)=>s+o.amt,0),cogs=K.reduce((s,o)=>s+o.c,0),disc=IV.reduce((s,x)=>s+effDisc(x),0),goods=amt-disc,dlv=IV.reduce((s,x)=>s+dlTot(x.dl),0);
 /* التوصيل ما ينحسب: شركة التوصيل تاخذ أجرتها ويوصل الصافي */
 const net0=x=>x.tot-dlTot(x.dl),cash=IV.reduce((s,x)=>s+shopPaid(x),0)+I.filter(x=>x.void&&x.vc&&inR(x.d)).reduce((s,x)=>s+shopPaid(x),0),credit=IV.reduce((s,x)=>s+Math.max(0,(x.dp?x.tot-(+x.paid||0):net0(x)-(+x.paid||0))-retVal(x)),0);
 const pays=PAY.filter(p=>p.cu>=0&&inR(p.d)).reduce((s,p)=>s+(+p.amt||0),0);
 const EXs=expL().filter(e=>inR(e.d)),exT=EXs.reduce((s,e)=>s+(+e.amt||0),0),byT={};EXs.forEach(e=>{byT[e.t]=(byT[e.t]||0)+(+e.amt||0)});
 const INs=incL().filter(e=>inR(e.d)),inT=INs.reduce((s,e)=>s+e.amt,0);
 const gross=goods-cogs,net=gross+inT-exT,hand=cash+pays+inT-exT,top=K.slice().sort((a,b)=>b.amt-a.amt).slice(0,5);
 const nz=v=>v<0?'<span style="color:var(--warn)">− '+iqd(-v)+'</span>':iqd(v);
 return `<div class="seg s3" role="group" aria-label="الفترة" style="margin:6px 0 8px"><button data-act="rper" data-v="d" class="${rper==='d'?'on':''}">يومي</button><button data-act="rper" data-v="w" class="${rper==='w'?'on':''}">أسبوعي</button><button data-act="rper" data-v="m" class="${rper==='m'?'on':''}">شهري</button></div>
 <div class="row sp" style="margin-bottom:10px"><button class="btn sm" data-act="rnav" data-v="-1" aria-label="الفترة السابقة">‹ قبل</button><b>${esc(R0.label)}</b><button class="btn sm" data-act="rnav" data-v="1" ${roff>=0?'disabled':''} aria-label="الفترة اللي بعدها">بعد ›</button></div>
 <div class="k2"><div class="card kpi ${net<0?'warn':'hot'}"><span>صافي الربح</span><b>${nz(net)}</b><small>بعد الكلفة والمصاريف والدخل الإضافي</small></div><div class="card kpi"><span>المبيعات</span><b>${iqd(goods)}</b><small>${nW(IV.length,'i')}</small></div></div>
 <h2>الربح</h2><div class="card"><div class="legend">${row('المبيعات',iqd(amt))}${disc?row('الخصومات','− '+iqd(disc)):''}${row('كلفة البضاعة المباعة','− '+iqd(cogs))}${row('ربح البيع',nz(gross))}${inT?row('دخل إضافي','+ '+iqd(inT)):''}${row('المصاريف','− '+iqd(exT))}${row('<b>صافي الربح</b>',nz(net))}</div>${dlv?`<p class="note" style="margin:8px 0 0">أجور التوصيل مو محسوبة بالتقارير، لأن شركة التوصيل تاخذها.</p>`:''}</div>
 <h2>الفلوس</h2><div class="card"><div class="legend">${row('واصل نقد من الفواتير',iqd(cash))}${row('دفعات من الزبائن',iqd(pays))}${inT?row('دخل إضافي',iqd(inT)):''}${row('المصاريف','− '+iqd(exT))}${row('<b>الصافي بالإيد</b>',nz(hand))}${row('دين جديد على الزبائن',iqd(credit))}</div></div>
 ${INs.length?`<h2>الدخل الإضافي</h2><div class="list">${INs.map(e=>`<div class="it"><div class="nm"><b>${esc(e.note||'دخل')}</b><small>${e.d}</small></div><b class="rt num" style="color:var(--ok)">${f0(e.amt)}</b></div>`).join('')}</div>`:''}
 <h2>المصاريف حسب النوع</h2>${EXs.length?`<div class="card"><div class="legend">${Object.entries(byT).sort((a,b)=>b[1]-a[1]).map(([t,v])=>row(esc(t),iqd(v))).join('')}</div></div>`:'<div class="card mut">ماكو مصاريف بهالفترة.</div>'}
 <h2>الأكثر مبيعاً</h2><div class="list">${top.map(o=>pRow(o.k,`<b>${dz(o.q)}</b><small class="mut">${f0(o.amt)} د.ع</small>`)).join('')||'<div class="it mut">ماكو مبيعات بهالفترة.</div>'}</div>`;
}
/* الدفعة الملغية: مبلغها يصير صفر، ومكتوب بملاحظتها [ملغية] ويا المبلغ القديم، حتى تبقى بالسجل */
const PVOID='[ملغية] ';
const payVoid=p=>String(p.note||'').startsWith(PVOID)?String(p.note).slice(PVOID.length):'';
function voidPay(id){const p=PAY.find(x=>x.id===id);if(!p||payVoid(p))return;const c=C[p.cu],a=+p.amt||0;
 p.note=PVOID+f0(a)+' د.ع'+(p.note?' · '+p.note:'');p.amt=0;if(c)c.bal+=a;
 commit([op.C(p.cu),op.PAY(p)]);sheet='';draw();toast(a<0?'انلغى الإرجاع ورجع '+f0(-a)+' د.ع رصيد لـ '+(c?c.ar:'')+'.':'انلغت الدفعة ورجع '+f0(a)+' د.ع على حساب '+(c?c.ar:'')+'.')}
const lineP=l=>{const p=prod(l.k);return l.prDz!=null&&l.prDz!==''?(+l.prDz)/12:(p?sellOf(p):0)};
const sugCtn=()=>Math.max(1,Math.ceil(D.lines.filter(l=>prod(l.k)).reduce((s,l)=>s+l.q/(prod(l.k).pc||1),0)-1e-9));
const dDl=()=>{const d=D.dl||{};if(!d.z)return null;return {z:d.z,ctn:d.ctn??sugCtn(),rate:d.rate??S.dlv[d.z]}};

/* الفاتورة على الشاشة (للمعاينة وللفاتورة المحفوظة) */
function invHtml(x){
 const c=C[x.cu]||{ar:'',en:''},ar=(x.lang||'ar')==='ar',cu=x.cur||'IQD',en=!ar;
 const sub=x.lines.reduce((s,l)=>s+l.q*l.pr,0),dlv=dlTot(x.dl),net=sub-(+x.disc||0)+dlv,paid=+x.paid||0,rv=retVal(x),rest=Math.max(0,net-rv-paid),prev=+x.prev||0,all=prev+net-rv-paid;
 const T=ar?{t:'فاتورة',d:'التاريخ',to:'الزبون',it:'المادة',q:'العدد',p:'سعر الدرزن',a:'المبلغ',sub:'المجموع',disc:'الخصم',dl:'التوصيل',ctn:'كارتونة',net:'الصافي',paid:'الواصل',rest:'الباقي',prev:'الحساب السابق',all:'مجموع الحساب',rt:'المرتجع',after:'الصافي بعد المرتجع',rti:'المواد اللي رجعت'}:{t:'Invoice',d:'Date',to:'Customer',it:'Item',q:'Qty',p:'Price / dz',a:'Amount',sub:'Subtotal',disc:'Discount',dl:'Delivery',ctn:'ctn',net:'Total',paid:'Paid now',rest:'Left to pay',prev:'Earlier balance',all:'Total balance',rt:'Returned',after:'Total after returns',rti:'Returned items'};
 const bare=n=>money(n,cu,en,x.rate).replace(/ (د\.ع|IQD)$/,'');
 return `<div class="inv" dir="${ar?'rtl':'ltr'}" lang="${ar?'ar':'en'}">
  <div class="hd"><div><h3>${esc(ar?S.biz:S.bizEn)}</h3>${S.phone?`<div class="ltr">${esc(S.phone)}</div>`:''}</div><div style="text-align:end"><b>${T.t} <span class="ltr">${esc(x.n)}</span></b><div>${T.d}: ${x.d}</div>${edFrom(x)?`<div>${ar?'بدل فاتورة':'Replaces'} <span class="ltr">${esc(edFrom(x))}</span></div>`:''}</div></div>
  <div style="margin-bottom:8px">${T.to}: <b>${esc(ar?c.ar:(c.en||c.ar))}</b>${c.area||c.ph?`<div style="color:#7c5f6a;font-size:13px;margin-top:2px">${c.area?`${ar?'العنوان':'Address'}: ${esc(c.area)}`:''}${c.area&&c.ph?' · ':''}${c.ph?`${ar?'الهاتف':'Phone'}: <span class="ltr">${esc(c.ph)}</span>`:''}</div>`:''}</div>
  <table><thead><tr><th>${T.it}</th><th class="n">${T.q}</th><th class="n">${T.p}</th><th class="n">${T.a}</th></tr></thead><tbody>
  ${x.lines.map((l,i)=>{const p=prod(l.k)||{ar:l.k};return `<tr><td><div style="display:flex;align-items:center;gap:8px"><b style="min-width:1.4em;color:#7c5f6a">${i+1}</b>${PH[l.k]?`<img src="${esc(PH[l.k])}" alt="" style="width:40px;height:40px;object-fit:cover;border-radius:8px;flex:none">`:''}<span>${esc(ar?p.ar:(p.en||p.ar))}</span></div></td><td class="n">${f0(l.q)} ${ar?'قطعة':'pcs'}<small>${dz(l.q,en)}</small>${rtQ(l)?`<small style="color:#b3261e">${ar?'رجع':'ret.'} ${f0(rtQ(l))}</small>`:''}</td><td class="n">${bare(l.pr*12)}</td><td class="n">${bare(l.q*l.pr)}</td></tr>`}).join('')}
  </tbody></table>
  ${rv?`<div style="margin-top:12px"><b style="color:#8e1c3f">${T.rti}</b><table style="margin-top:4px"><tbody>${x.lines.filter(l=>rtQ(l)).map(l=>{const p=prod(l.k)||{ar:l.k};return `<tr><td>${esc(ar?p.ar:(p.en||p.ar))}</td><td class="n">${f0(rtQ(l))} ${ar?'قطعة':'pcs'}<small>${dz(rtQ(l),en)}</small></td><td class="n">− ${bare((l.rt||[]).reduce((s,r)=>s+(+r.v||0),0))}</td></tr>`}).join('')}</tbody></table></div>`:''}
  ${invCash(x)?`<div class="tot">${+x.disc||(x.dl&&dlv)?`<span>${T.sub}</span><span>${money(sub,cu,en,x.rate)}</span>${+x.disc?`<span>${T.disc}</span><span>${money(x.disc,cu,en,x.rate)}</span>`:''}${x.dl&&dlv?`<span>${T.dl}<small style="display:block;color:#7c5f6a">${x.dl.ctn} ${T.ctn} × ${bare(x.dl.rate)}</small></span><span>${money(dlv,cu,en,x.rate)}</span>`:''}<b>${ar?'المجموع الكلي':'Total'}</b>`:`<b>${ar?'المجموع':'Total'}</b>`}<b>${money(net,cu,en,x.rate)}</b>${rv?`<span>${T.rt}</span><span>− ${money(rv,cu,en,x.rate)}</span><b>${T.after}</b><b>${money(net-rv,cu,en,x.rate)}</b>`:''}</div>`
  :`<div class="tot"><span>${T.sub}</span><span>${money(sub,cu,en,x.rate)}</span>${+x.disc?`<span>${T.disc}</span><span>${money(x.disc,cu,en,x.rate)}</span>`:''}${x.dl&&dlv?`<span>${T.dl}<small style="display:block;color:#7c5f6a">${x.dl.ctn} ${T.ctn} × ${bare(x.dl.rate)}</small></span><span>${money(dlv,cu,en,x.rate)}</span>`:''}<b>${T.net}</b><b>${money(net,cu,en,x.rate)}</b>${rv?`<span>${T.rt}</span><span>− ${money(rv,cu,en,x.rate)}</span><b>${T.after}</b><b>${money(net-rv,cu,en,x.rate)}</b>`:''}<span>${T.paid}</span><span>${money(paid,cu,en,x.rate)}</span><span>${T.rest}</span><span>${money(rest,cu,en,x.rate)}</span><span>${T.prev}</span><span>${money(prev,cu,en,x.rate)}</span><b>${T.all}</b><b>${money(Math.abs(all),cu,en,x.rate)}${all<0?(ar?' له':' credit'):''}</b></div>`}
 <div style="margin-top:12px;padding:8px 10px;background:#fbf3f5;border-inline-start:3px solid #8e1c3f;border-radius:6px;font-size:12.5px;color:#4a3a40">${esc(invFoot(ar).note)}</div><div style="margin-top:8px;text-align:center;color:#8e1c3f;font-size:13px;font-weight:500">${esc(invFoot(ar).thx)}</div>
 </div>`;
}
function draftInv(eo=edOld()){const L=D.lines.filter(l=>prod(l.k)&&l.q>0).map(l=>({k:l.k,q:l.q,pr:lineP(l)}));const dl=dDl();
 /* 10 الخصم ما يعدي مجموع المواد */
 const sub=L.reduce((s,l)=>s+l.q*l.pr,0),disc=Math.min(Math.max(0,+D.disc||0),sub),tot=sub-disc+dlTot(dl);
 /* نقد: الواصل هو المجموع كله. دين: الواصل اللي يكتبه، ويا أجرة التوصيل لأنها تندفع وما تصير دين (8) */
 if(eo&&L[0])L[0].rep=eo.n;
 return {n:nextNo(),d:eo&&D.editD?D.editD:today(),cu:D.cu,lines:L,disc,paid:D.debt?Math.max(0,+D.paid||0)+dlTot(dl):Math.max(0,tot),dl,cur:D.cur,rate:eo&&+D.rate>0?+D.rate:S.iqd,dp:true,lang:S.lang,prev:C[D.cu].bal-(eo&&!eo.void&&eo.cu===D.cu?eo.tot-eo.paid-retVal(eo):0),tot}}
function preview(){
 if(!D||D.cu<0||!C[D.cu])return ['معاينة الفاتورة','','invoice','<div class="card mut">ارجع للفاتورة.</div>'];
 const x=draftInv(),c=C[D.cu],wn=waNum(c.ph),ar=S.lang==='ar';
 return ['معاينة الفاتورة',esc(c.ar),'invoice',`
 <div class="k2" style="margin-bottom:12px"><div class="seg" role="group" aria-label="لغة الفاتورة"><button data-act="lang" data-v="ar" class="${ar?'on':''}">عربي</button><button data-act="lang" data-v="en" class="${ar?'':'on'}">English</button></div><div class="seg" role="group" aria-label="العملة"><button data-act="cur" data-v="IQD" class="${D.cur==='IQD'?'on':''}">دينار</button><button data-act="cur" data-v="USD" class="${D.cur==='USD'?'on':''}">دولار</button></div></div>
 ${invHtml(x)}
 <div class="dock"><button class="btn wa full" data-act="saveinv" data-v="wa" ${busy||!wn?'disabled':''}>${svg('share')}حفظ وإرسال للزبون</button><div class="k2"><button class="btn" data-act="saveinv" data-v="share" ${busy?'disabled':''}>حفظ ومشاركة PDF</button><button class="btn" data-go="invoice">تعديل</button></div>${D.editOf?'':`<button class="btn full" data-act="hold" ${busy?'disabled':''}>${D.heldId?'تبقى معلقة':'حفظ كفاتورة معلقة'}</button>`}${wn?`<p class="note" style="margin:0;text-align:center">ينفتح الواتساب على <span class="ltr">${waShow(wn)}</span></p>`:'<p class="note" style="margin:0;text-align:center;color:var(--warn)">ما محفوظ رقم واتساب لهالزبون. ضيفه من الزبائن ← تعديل، أو استعمل مشاركة PDF.</p>'}</div>`];
}
function invview(){
 const x=I.find(v=>v.n===selInv);if(!x)return ['الفاتورة','','history','<div class="card mut">الفاتورة مو موجودة.</div>'];
 const c=C[x.cu]||{ar:'—'},wn=waNum(c.ph);
 return ['فاتورة '+esc(x.n),esc(c.ar)+(x.void?(edTo(x)?' · معدّلة':' · ملغية'):''),invBack,`${x.void&&edTo(x)?`<div class="banner">هالفاتورة انعدلت، والصحيحة هي الفاتورة <span class="ltr">${esc(edTo(x))}</span>. بضاعتها وحسابها انتقلوا للجديدة.</div><button class="btn full" style="margin-bottom:12px" data-act="openinv" data-n="${esc(edTo(x))}">افتح الفاتورة الجديدة</button>`:''}${edFrom(x)&&!x.void?`<div class="banner">هالفاتورة بدل الفاتورة <span class="ltr">${esc(edFrom(x))}</span> اللي انعدلت.</div>`:''}${x.void&&edTo(x)?'':x.void?'<div class="banner">هالفاتورة ملغية. رجعت بضاعتها للمخزن وانشال مبلغها من حساب الزبون'+(x.vc&&shopPaid(x)>0?'، والواصل '+f0(shopPaid(x))+' د.ع بقى رصيد إله':'')+'.</div>':retVal(x)?`<div class="banner">رجع من هالفاتورة ${f0(x.lines.reduce((s,l)=>s+rtQ(l),0))} قطعة بقيمة ${f0(retVal(x))} د.ع. القطع رجعت للمخزن، وقيمتها انشالت من حساب الزبون.</div>`:''}${invHtml(x)}
 ${PREVIEW?`<button class="btn full" style="margin-top:12px" data-act="invimg" data-n="${esc(x.n)}">شوف صورة الفاتورة</button>`:''}
 ${x.void?'':`<div class="dock"><button class="btn wa full" data-act="sendwa" data-n="${esc(x.n)}" ${wn?'':'disabled'}>${svg('share')}إرسال للزبون بالواتساب</button><div class="k2"><button class="btn" data-act="sharepdf" data-n="${esc(x.n)}">مشاركة PDF</button><button class="btn" style="color:var(--warn)" data-act="retask" data-n="${esc(x.n)}">إرجاع أو إلغاء</button></div><button class="btn full" data-act="editinv" data-n="${esc(x.n)}">تعديل الفاتورة</button></div>`}`];
}

function customers(){
 const all=C.map((c,i)=>[c,i]).filter(([c])=>!c.gone),t=cq.trim().toLowerCase();
 const live=t?all.filter(([c])=>{const w=waNum(c.ph);return hit(c.ar+' '+(c.en||'')+' '+(c.area||'')+' '+(c.ph||'')+(w?' '+w+(w.startsWith('964')?' 0'+w.slice(3):''):''),t)}):all;
 const card=([c,i])=>{
  if(ec===i)return `<div class="card stack" style="border-color:var(--rouge)"><b>تعديل الزبون</b>
  <label>اسم الزبون أو المحل<input id="ce-name" value="${esc(c.ar)}" autocomplete="off"></label>
  <label>الاسم بالإنكليزي (اختياري)<input id="ce-en" dir="ltr" value="${esc(c.en&&c.en!==c.ar?c.en:'')}" autocomplete="off"></label>
  <div class="k2"><label>العنوان<input id="ce-area" value="${esc(c.area)}" placeholder="المنطقة وأقرب نقطة دالة" autocomplete="off"></label><label>رقم الهاتف<input id="ce-ph" type="tel" dir="ltr" inputmode="tel" value="${esc(c.ph)}" autocomplete="off" aria-describedby="ce-ph-h"><small id="ce-ph-h" class="phh" aria-live="polite"></small></label></div>
  <label>التوصيل<select id="ce-z"><option value="b"${c.z==='p'?'':' selected'}>بغداد</option><option value="p"${c.z==='p'?' selected':''}>محافظة</option></select></label>
  <p class="note" style="margin:0">الدين ما يتعدل من هنا، يتغير بالفواتير والدفعات.</p>
  <div class="k2"><button class="btn" data-act="ce-cancel">إلغاء</button><button class="btn p" data-act="ce-save" data-i="${i}">حفظ التعديل</button></div>
  <button class="btn full" style="color:var(--warn);border-color:transparent;background:none" data-act="cdel" data-i="${i}">حذف الزبون</button></div>`;
  return `<div class="card">
  <div class="row sp"><div class="nm"><b>${esc(c.ar)}</b><small>${esc(c.area||'—')} · ${ZN[c.z||'b']}${c.ph?` · <span class="ltr">${esc(c.ph)}</span>`:''}</small></div><div class="rt">${c.bal>0?`<b class="num" style="color:var(--warn)">${f0(c.bal)}</b><small class="mut">عليه</small>`:c.bal<0?`<b class="num" style="color:var(--ok)">${f0(-c.bal)}</b><small class="mut">إله</small>`:'<span class="tag ok">ما عليه شي</span>'}</div></div>
  ${refc===i?`<div class="stack" style="margin-top:10px"><div class="row"><input id="ref${i}" type="number" inputmode="numeric" step="1000" min="0" value="${Math.max(0,-c.bal)}" aria-label="المبلغ اللي رجعته لـ ${esc(c.ar)}"><button class="btn p" data-act="refund" data-i="${i}">حفظ</button><button class="btn" data-act="refcancel" aria-label="إلغاء">×</button></div><p class="note" style="margin:0">المبلغ اللي رجعته للزبون نقد. ينشال من رصيده ومن الفلوس بالإيد بالتقارير.</p></div>`:''}
  ${payc===i?`<div class="row" style="margin-top:10px"><input id="pay${i}" type="number" inputmode="numeric" step="5000" min="0" placeholder="مبلغ الدفعة (دينار)" aria-label="دفعة من ${esc(c.ar)}"><button class="btn p" data-act="pay" data-i="${i}">حفظ</button><button class="btn" data-act="paycancel" aria-label="إلغاء">×</button></div>`:''}
  ${dc===i?`<div class="stack" style="margin-top:10px;padding:10px;border-radius:12px;background:var(--soft)"><span>متأكد تحذف ${esc(c.ar)}؟ فواتيره القديمة تبقى بالسجل.</span><div class="k2"><button class="btn" data-act="cdel-no">لا</button><button class="btn" style="background:var(--warn);color:#fff;border-color:transparent" data-act="cdel-yes" data-i="${i}">إي، احذف</button></div></div>`:''}
  ${payc===i||dc===i||refc===i?'':`<div class="acts"><button class="btn" data-act="payopen" data-i="${i}">${svg('pay')}دفعة</button><button class="btn" data-act="newinv" data-i="${i}">${svg('doc')}فاتورة</button><button class="btn" data-act="stmt" data-i="${i}">${svg('chart')}كشف</button><button class="btn" data-act="cedit" data-i="${i}">تعديل</button></div>${c.bal<0?`<button class="btn full" style="margin-top:8px" data-act="refopen" data-i="${i}">رجّعت رصيده إله</button>`:''}`}</div>`};
 return ['الزبائن',`${nW(all.length,'c')} · الديون ${f0(C.reduce((s,c)=>s+(c.gone?0:Math.max(0,c.bal)),0))} د.ع`,'',`${addc?`<div class="card stack" style="margin-bottom:10px;border-color:var(--rouge)"><b>زبون جديد</b>
  <label>اسم الزبون أو المحل<input id="nc-name" autocomplete="off"></label>
  <div class="k2"><label>العنوان<input id="nc-area" placeholder="المنطقة وأقرب نقطة دالة" autocomplete="off"></label><label>رقم الهاتف<input id="nc-ph" type="tel" dir="ltr" inputmode="tel" autocomplete="off" aria-describedby="nc-ph-h"><small id="nc-ph-h" class="phh" aria-live="polite"></small></label></div>
  <p class="note" style="margin:0">اكتب الرقم مثل 0770 123 4567. التطبيق يحوله لرقم واتساب لوحده.</p>
  <label>التوصيل<select id="nc-z"><option value="b" selected>بغداد</option><option value="p">محافظة</option></select></label>
  <label>دين سابق عليه (دينار)<input id="nc-bal" type="number" inputmode="numeric" step="5000" value="0"></label>
  <div class="k2"><button class="btn" data-act="nc-cancel">إلغاء</button><button class="btn p" data-act="nc-save">حفظ الزبون</button></div></div>`:`<button class="btn p full" style="margin-bottom:10px" data-act="newcust">+ زبون جديد</button>`}${all.length>5?`<div class="search"><input id="cq" type="search" placeholder="دوّر باسم الزبون أو المنطقة أو الرقم" value="${esc(cq)}" aria-label="بحث بالزبائن"></div>`:''}<div class="stack">${live.map(card).join('')||`<div class="card mut">${t?'ماكو زبون بهالاسم.':'ماكو زبائن بعد. اضغط زبون جديد.'}</div>`}</div>`];
}

function more(){
 const L=[['reports','chart','التقارير',EXPON?'يومي وأسبوعي وشهري، المبيعات والمصاريف والأرباح':'المخزن حسب القسم، المبيعات، الأرباح، الديون'],...(EXPON?[['exp','wallet','المصاريف والدخل','المصاريف حسب أنواعها، ودخل من غير المبيعات']]:[]),['import','import','استيراد شحنة','شيت الصين وملف أسعار الشحن'],['products','tag','المواد والأسعار','الكلفة النهائية وسعر البيع والربح'],['history','doc','الفواتير السابقة','كل الفواتير، وإرسالها مرة ثانية أو إلغاؤها'],['adjust','box','تالف أو ناقص أو زايد','تصحيح عدد المخزن'],['rates','gear','الإعدادات','الشحن والصرف والتوصيل والإشعارات والربط']];
 return ['المزيد','','',`<div class="list">${L.map(x=>`<button class="it" data-go="${x[0]}"><div class="row" style="gap:12px"><span style="color:var(--rouge)">${svg(x[1])}</span><div class="nm"><b>${x[2]}</b><small>${x[3]}</small></div></div><span class="mut">‹</span></button>`).join('')}</div>`];
}

function imp(){
 const _d=DR();if(_d)markDup(_d);
 ensureDraft();
 const sh=DR(),r=calc(sh),N=5;
 const dots=`<div class="steps" style="grid-template-columns:repeat(${N},1fr)">${[1,2,3,4,5].map(n=>`<i class="${n<=step?'on':''}"></i>`).join('')}</div>`;
 const nav=(b,n,lab)=>`<div class="dock"><div class="k2"><button class="btn" data-act="step" data-v="${b}">رجوع</button><button class="btn p" ${n?`data-act="step" data-v="${n}"`:'data-act="saveShip"'} ${busy?'disabled':''}>${lab||'التالي'}</button></div></div>`;
 const saved=SH.filter(x=>x.saved).slice().reverse();
 const savedList=saved.length?`<h2>الحاويات المحفوظة</h2><div class="list">${saved.map(x=>`<div class="it"><div class="nm"><b class="ltr">${esc(x.id)}</b><small>${x.date||''} · ${nW(x.lines.length,'m')} · ${tCbm(x).toFixed(2)} متر مكعب</small></div><div class="rt" style="display:flex;align-items:center;gap:8px"><span class="mut">${f0(x.lines.reduce((s,l)=>s+qty(l),0))} قطعة</span><button class="btn sm" data-act="shipdelask" data-id="${esc(x.id)}" aria-label="حذف الحاوية ${esc(x.id)}">حذف</button></div></div>`).join('')}</div>`:'';
 let h='';
 if(sh.saved) h=`<div class="card"><b>الحاوية <span class="ltr">${esc(sh.id)}</span> صارت بالمخزن.</b><p class="mut" style="margin:6px 0 0">انضافت ${nW(sh.lines.length,'m')} و${f0(sh.lines.reduce((s,l)=>s+qty(l),0))} قطعة، كل سطر بالشيت صار مادة لوحده بكلفته.</p></div><div class="k2" style="margin-top:12px"><button class="btn" data-go="stock">شوف المخزن</button><button class="btn p" data-act="newship">استيراد شيت جديد</button></div>${savedList}`;
 else if(!sh.lines.length||step===1) h=`${dots}<p class="step">الخطوة 1 من ${N} · الشيت</p><div class="card">${sh.lines.length?`<div class="file"><i>XLSX</i><div class="nm"><b class="ltr fname">${esc(sh.file)}</b><small>${nW(sh.lines.length,'m')}${sh.totals?'، '+nW(sh.totals.ctn,'k'):''} · صور ${sh.lines.filter(l=>l.img).length} من ${sh.lines.length}</small></div></div>
  ${sh.from?`<div class="legend" style="margin-top:12px"><span><span>المورّد</span><b class="ltr" style="overflow-wrap:anywhere;text-align:end">${esc(sh.from)}</b></span></div>`:''}
  <div class="k2" style="margin-top:10px"><label>رقم الحاوية<input id="sh-id" dir="ltr" data-f="shid.x" value="${esc(sh.id)}"></label><label>تاريخ التسليم<input id="sh-date" type="date" data-f="shdate.x" value="${esc(sh.date)}"></label></div>
  <p class="note" style="margin:6px 0 0">انقرن من راس الشيت. صحّحهن إذا غلط.</p>
  <label class="btn full" style="margin-top:10px">${svg('import')}اختيار ملف ثاني<input type="file" id="xfile" accept=".xlsx,.xls" style="display:none"></label>`
  :`<p style="margin:0 0 12px">اختار ملف الإكسل اللي دزه المورّد. يگدر يجي من الواتساب أو التنزيلات أو گوگل درايف.</p><label class="btn p full" style="color:var(--onr)">${svg('import')}اختيار ملف إكسل<input type="file" id="xfile" accept=".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel" style="display:none"></label><p class="note" style="margin:10px 0 0">أو من الواتساب نفسه: اضغط مشاركة على الملف واختار غزالة بيوتي.</p>`}</div>
  ${busy?`<p class="note" style="margin:10px 2px">${esc(busy)}</p>`:''}
  ${sh.lines.length?'<div class="dock"><div class="k2"><button class="btn" data-act="dropdraft">إلغاء الشيت</button><button class="btn p" data-act="step" data-v="2">التالي</button></div></div>':savedList}`;
 else if(step===2){const map=[['品名','اسم المادة بالصيني، بيه نربط المادة'],['件数','عدد الكراتين'],['装箱数','قطع بالكارتونة'],['总数量','مجموع القطع'],['单价','سعر القطعة باليوان (RMB)'],['总金额','للتأكد من الحساب'],['CBM','حجم الكارتونة'],['T.CBM','للتأكد'],['图片','صورة المادة']];
  h=`${dots}<p class="step">الخطوة 2 من ${N} · المواد</p><div class="list">${sh.lines.map(l=>{const p=String(l.ar||'').trim()?{ar:l.ar}:null;return `<div class="it">${l.img?`<button class="zbtn" data-act="zoomline" data-i="${sh.lines.indexOf(l)}" aria-label="تكبير الصورة"><img class="pic" src="${esc(l.img)}" alt=""></button>`:pic(l.cn)}<div class="nm" style="flex:1"><b>${esc(p?p.ar:l.cn)}</b><small>${p?zh(l.cn)+' · ':''}${nW(l.ctn,'k')} × ${f0(l.pc)} = ${f0(qty(l))} قطعة</small></div></div>`}).join('')}</div>
  ${nav(1,3)}`}
 else if(step===3){const c=checks(sh,ci);
  h=`${dots}<p class="step">الخطوة 3 من ${N} · فحص الشيت</p><div class="list">${c.ok.map(x=>`<div class="it"><span class="nm">${esc(x[1])}</span><span style="color:${x[0]?'var(--ok)':'var(--warn)'}">${svg(x[0]?'check':'alert')}</span></div>`).join('')}</div>
  ${c.warn.length?`<h2>أشياء تحتاج انتباه</h2><div class="stack">${c.warn.map(w=>`<div class="card" style="border-color:var(--warn)"><div class="row" style="align-items:flex-start"><span style="color:var(--warn);flex:none">${svg('alert')}</span><span>${esc(w.t)}</span></div>${w.i!=null?`<label style="margin-top:8px">حجم الكارتونة الصحيح (متر مكعب)<input id="fix-cbm${w.i}" type="number" inputmode="decimal" step="0.001" data-f="cbm.${w.i}" value="${sh.lines[w.i].cbm}"></label>`:''}</div>`).join('')}</div>`:''}${nav(2,4)}`}
 else if(step===4){const cm=sh.mode==='cat',G=catGroups(sh),co=sh.co||(sh.co={}),mk=(a,b)=>b===''||b==null?'':`<span style="color:${Math.abs(a-b)<0.0015+0.002*b?'var(--ok)':'var(--warn)'}">${Math.abs(a-b)<0.0015+0.002*b?'✓':'≠'}</span>`;
  const shipBy=g=>g.cbm*(+sh.cr[g.id]||0),goodsY=sh.lines.reduce((s,l)=>s+qty(l)*l.p,0);
  const pd=sh.pdf,pr=(a,b)=>`<span><span>${a}</span><b>${b}</b></span>`;
  h=`${dots}<p class="step">الخطوة 4 من ${N} · سعر الشحن والصرف</p>
  <div class="card stack" style="margin-bottom:12px"><b>ملف أسعار شركة الشحن (PDF)</b>
  ${pd?`<div class="legend">${pr('الملف',`<span class="ltr" style="overflow-wrap:anywhere">${esc(pd.file)}</span>`)}${pd.id?pr('الحاوية',`<span class="ltr">${esc(pd.id)}</span>`):''}${pd.ctn?pr('الكراتين',pd.ctn):''}
   ${S.cats.filter(c=>pd.price[c.id]!=null||pd.cbm[c.id]!=null).map(c=>pr(`${sw(c.f)} ${esc(c.n)}`,`$${pd.price[c.id]??'?'} · ${pd.cbm[c.id]!=null?pd.cbm[c.id].toFixed(3):'?'} م³`)).join('')}
   ${pd.ship?pr('مبلغ الشحن',`$${f0(pd.ship)} <span style="color:${pd.ok?'var(--ok)':'var(--warn)'}">${pd.ok?'✓':'≠ '+f0(pd.sum)}</span>`):''}${pd.goods?(()=>{const m=Math.abs(goodsY-pd.goods)<1;return pr('مبلغ البضاعة',`${f0(pd.goods)} يوان <span style="color:${m?'var(--ok)':'var(--warn)'}">${m?'✓ مثل الشيت':'≠ الشيت '+f0(goodsY)}</span>`)})():''}${pd.comY?pr('العمولة',`${f0(pd.comY)} يوان = ${pd.comPct}%`):''}</div>
   ${pd.id&&sh.id&&pd.id!==sh.id?`<p class="note" style="margin:0;color:var(--warn)">الملف لحاوية <span class="ltr">${esc(pd.id)}</span> والشيت لحاوية <span class="ltr">${esc(sh.id)}</span>. تأكد إنه الملف الصحيح.</p>`:''}
   <p class="note" style="margin:0">انحطت الأرقام تحت. راجعها، وصلّح أي رقم غلط.</p>`:'<p class="note" style="margin:0">التطبيق يقرا سعر المتر المكعب لكل لون، وحجم كل لون، ومبلغ الشحن والعمولة، ويحطهن تحت حتى تراجعهن. إذا الملف صورة، تنكتب الأرقام بالإيد.</p>'}
  <label class="btn full">${svg('import')}${pd?'رفع ملف ثاني':'رفع ملف أسعار الشحن'}<input type="file" id="pfile" accept=".pdf,application/pdf" style="display:none"></label></div>
  <div class="seg" role="group" aria-label="طريقة سعر الشحن" style="margin-bottom:10px"><button data-act="smode" data-v="cat" class="${cm?'on':''}">حسب اللون</button><button data-act="smode" data-v="single" class="${cm?'':'on'}">سعر واحد</button></div>
  <div class="card stack">${cm?`<b>سعر المتر المكعب لكل لون (دولار)</b><div class="list">${G.map(g=>`<div class="it">${sw(g.f)}<div class="nm" style="flex:1"><b>${esc(g.n)}<span class="mut" style="font-weight:500"> · ${FAMN[g.f]}</span></b><small>${g.L.length?nW(g.L.length,'m')+' · '+g.cbm.toFixed(3)+' م³':'ما بيه مواد بهالحاوية'}${g.L.length?' · $'+f0(shipBy(g)):''}${g.L.length&&!(+sh.cr[g.id]>0)?' · <span style="color:var(--warn)">بلا سعر</span>':''}</small></div><input class="crin" id="cr-${g.id}" type="number" inputmode="decimal" min="0" data-f="cr.${g.id}" value="${sh.cr[g.id]??''}" aria-label="سعر المتر المكعب لـ ${esc(g.n)}"></div>`).join('')}</div>
  <p class="note" style="margin:-4px 0 0">= ${f0(r.extra)} دولار شحن هالحاوية، كل مادة حسب لونها وحجم كراتينها.</p>`
  :`<label>سعر المتر المكعب لحد بغداد (دولار)<input id="cost0" type="number" inputmode="decimal" data-f="cost.0" value="${sh.costs[0].a}"></label>
  <p class="note" style="margin:-4px 0 0">× ${tCbm(sh).toFixed(3)} متر مكعب = ${f0(r.extra)} دولار شحن هالحاوية</p>`}
  <label>عمولة شركة الشحن (% من مبلغ البضاعة)<input id="sh-com" type="number" inputmode="decimal" step="0.1" min="0" data-f="com.x" value="${sh.com??0}"></label>
  <p class="note" style="margin:-4px 0 0">= ${f0(goodsY*comOf(sh)/100)} يوان على ${f0(goodsY)} يوان بضاعة. تنضاف على كلفة كل قطعة.</p>
  <div class="k2"><label>كم يوان (RMB) بالدولار<input id="sh-cny" type="number" inputmode="decimal" step="0.01" data-f="sh.cny" value="${sh.cny}"></label><label>كم دينار بالدولار<input id="sh-iqd" type="number" inputmode="numeric" step="5" data-f="sh.iqd" value="${sh.iqd}"></label></div></div>
  ${cm?`<h2>مطابقة ويا ملف شركة الشحن</h2><div class="card stack"><p class="note" style="margin:0">أرقام ملفهم تنكتب هنا لوحدها من الـPDF، أو اكتبها بإيدك. اختياري.</p>
  <div class="mt"><span class="mut">اللون</span><span class="mut">بالشيت</span><span class="mut">بملفهم</span><span></span>
  ${G.filter(g=>g.L.length||co[g.id]!=null&&co[g.id]!=='').map(g=>`<span>${sw(g.f)} ${esc(g.n)}</span><span class="num">${g.cbm.toFixed(3)}</span><input id="co-${g.id}" type="number" inputmode="decimal" step="0.001" data-f="co.${g.id}" value="${co[g.id]??''}" aria-label="حجم ${esc(g.n)} بملف الشركة"><span>${mk(g.cbm,co[g.id]===''||co[g.id]==null?'':+co[g.id])}</span>`).join('')}
  <span>المجموع م³</span><span class="num">${tCbm(sh).toFixed(3)}</span><input id="co-cbm" type="number" inputmode="decimal" step="0.001" data-f="co.cbm" value="${co.cbm??''}" aria-label="الحجم الكلي بملف الشركة"><span>${mk(tCbm(sh),co.cbm===''||co.cbm==null?'':+co.cbm)}</span>
  <span>الشحن $</span><span class="num">${f0(r.extra)}</span><input id="co-ship" type="number" inputmode="decimal" data-f="co.ship" value="${co.ship??''}" aria-label="مبلغ الشحن بملف الشركة"><span>${co.ship===''||co.ship==null?'':Math.abs(r.extra-co.ship)<=1?'<span style="color:var(--ok)">✓</span>':'<span style="color:var(--warn)">≠</span>'}</span></div></div>`:''}
  ${nav(3,5)}`}
 else h=`${dots}<p class="step">الخطوة 5 من ${N} · الأسماء والحفظ</p><div class="stack">${sh.lines.map((l,i)=>{const o=r.out[i],grp=[...new Set(prevOf(l.cn).map(g=>g.ar))],im=l.img?`<button class="zbtn" data-act="zoomline" data-i="${i}" aria-label="تكبير الصورة"><img class="pic" src="${esc(l.img)}" alt=""></button>`:pic(l.cn);return `<div class="card">
  <div class="row" style="gap:10px">${im}<b class="ltr" lang="zh" style="flex:1">${esc(l.cn)}</b>${l.no?`<span class="mut ltr" style="font-size:13px">${esc(String(l.no).split('\n')[0])}</span>`:''}</div>
  <label style="margin-top:8px">القسم<select id="lsec${i}" data-f="lsec.${i}">${S.secs.map((n,j)=>`<option value="${j}"${l.sec===j?' selected':''}>${esc(n)}</option>`).join('')}</select></label><label style="margin-top:8px">الاسم بالعربي<input id="nar${i}" data-f="nar.${i}" value="${esc(l.ar||'')}" ${grp.length?`list="dlg${i}"`:''} placeholder="${/^[\d.]+$/.test(l.cn)?'الاسم مو موجود بالشيت، شوف الصورة':'اكتب الاسم'}"></label>${grp.length?`<datalist id="dlg${i}">${grp.map(g=>`<option value="${esc(g)}">`).join('')}</datalist>`:''}
  ${sh.mode==='cat'?`<label style="margin-top:8px"><span class="row" style="gap:6px">نوع الشحن<span class="mut" style="font-weight:500">· ${l.col?'لون السطر':'السطر بلا لون'}</span>${l.col?sw(fam(l.col),l.col):''}</span><select id="lcat${i}" data-f="lcat.${i}">${l.cat?'':'<option value="" selected>اختار</option>'}${S.cats.map(c=>`<option value="${c.id}"${l.cat===c.id?' selected':''}>${esc(c.n)} · $${sh.cr[c.id]||'?'} للمتر</option>`).join('')}</select></label>`:''}
  <div class="legend"><span><span>${nW(l.ctn,'k')} × ${f0(l.pc)} = ${f0(qty(l))} قطعة</span><span>${l.p} يوان</span></span><span><span>سعر المادة + حصة الشحن</span><span class="ltr">${f0(o.g)} + ${f0(o.s)}</span></span><span><b>الكلفة النهائية للقطعة</b><b>${iqd(o.g+o.s)}</b></span><span><span>كلفة الدرزن</span><span>${iqd((o.g+o.s)*12)}</span></span></div></div>`}).join('')}</div>
  <p class="note" style="margin:10px 2px">كل سطر ينحفظ مادة لوحده بكلفته، حتى لو نفس الاسم. سعر البيع تكتبه من صفحة كل مادة.</p>${nav(4,0,'حفظ بالمخزن')}`;
 return ['استيراد شحنة',sh.saved||sh.lines.length?`<span class="ltr">${esc(sh.id)}</span>${sh.date?' · '+sh.date:''}`:'شيت جديد','more',h];
}

function products(){
 if(!P.length)return ['المواد والأسعار','','more',emptyBox('ماكو مواد بعد','المواد تنضاف من استيراد شيت الحاوية، أو بإيدك.')+'<button class="btn p full" style="margin-top:12px" data-go="newprod">+ مادة جديدة بدون شيت</button>'];
 return ['المواد والأسعار',`نسبة الربح المقترحة ${S.markup}%`,'more',`<button class="btn full" style="margin-bottom:12px" data-go="newprod">+ مادة جديدة بدون شيت</button><div class="list">${P.map(p=>{const t=cost(p.k).t,s=sellOf(p);return itemRow(p,`<b class="num">${f0(s*12)}</b><small class="mut">الكلفة ${f0(t*12)} · ${s?Math.round((s-t)/s*100):0}%</small>`,'item')}).join('')}</div><p class="note" style="margin:10px 2px">الأسعار بالدينار للدرزن (12 قطعة). اضغط على المادة حتى تغير اسمها وسعرها.</p>`];
}
let NP={},NPI=null;
function newprod(){
 const v=k=>esc(NP[k]??'');
 return ['مادة جديدة','بدون شيت','products',`<div class="card stack">
  <div class="row" style="gap:14px">${NPI?`<img class="pic" src="${esc(NPI.t)}" alt="" style="width:72px;height:72px">`:'<span class="pic" style="display:block;width:72px;height:72px;border-radius:14px;background:var(--soft)"></span>'}<label class="btn sm" style="color:var(--ink)">${NPI?'تغيير الصورة':'إضافة صورة'}<input type="file" id="npimg" accept="image/*" style="display:none"></label></div>
  <label>الاسم بالعربي<input id="np-ar" value="${v('ar')}" placeholder="مثلاً: حمره مات سائلة" autocomplete="off"></label>
  <div class="k2"><label>القسم<select id="np-sec">${S.secs.map((n,i)=>`<option value="${i}"${(+NP.sec||0)===i?' selected':''}>${esc(n)}</option>`).join('')}</select></label><label>قطع بالكارتونة<input id="np-pc" type="number" inputmode="numeric" min="1" value="${v('pc')}" placeholder="مثلاً 144"></label></div>
  <div class="k2"><label>العدد (قطعة)<input id="np-q" type="number" inputmode="numeric" min="0" value="${v('q')}" placeholder="0"></label><label>كلفة القطعة (دينار)<input id="np-cost" type="number" inputmode="numeric" min="0" value="${v('cost')}" placeholder="0"></label></div>
  <label>سعر الدرزن للبيع (اختياري)<input id="np-sell" type="number" inputmode="numeric" step="250" min="0" value="${v('sell')}" placeholder="إذا تتركه فارغ ينحسب على ربح ${S.markup}%"></label>
  <p class="note" style="margin:0">العدد كله بالقطع. الكلفة اللي تكتبها هي كلفة القطعة الوحدة ويا الشحن.</p></div>
 <div class="dock"><button class="btn p full" data-act="npsave">حفظ المادة</button></div>`];
}
const npRead=()=>{['ar','sec','pc','q','cost','sell'].forEach(k=>{const el=$('np-'+k);if(el)NP[k]=el.value})};
function saveNewProd(){
 npRead();const ar=String(NP.ar||'').trim(),pc=Math.round(+NP.pc||0),q=Math.round(+NP.q||0),c=+NP.cost||0;
 if(!ar){toast('اكتب اسم المادة.');$('np-ar').focus();return}
 if(P.some(p=>normK(p.ar)===normK(ar))&&!NP.dupOk){NP.dupOk=1;toast('اكو مادة بنفس الاسم. اضغط حفظ مرة ثانية إذا هاي مادة ثانية.');return}
 if(pc<1){toast('اكتب كم قطعة بالكارتونة.');$('np-pc').focus();return}
 if(q<0){toast('العدد ما يصير بالسالب.');return}
 const k='يدوي | '+uid(),p={k,ar,en:'',pc,stock:q,sec:+NP.sec||0,alias:[],b:[{id:'بدون شيت',d:today(),q,cost:{g:c,s:0,t:c}}]};
 if(NP.sell!==''&&NP.sell!=null&&+NP.sell>0)p.sellDz=+NP.sell;
 P.push(p);const mv={id:uid(),d:today(),k,q,why:'انضافت مادة بدون شيت: '+ar};M.unshift(mv);
 let ph=null;if(NPI){PH[k]=NPI.t;if(NPI.b)BIG[k]=NPI.b;savePhotos();ph=op.PH({[k]:NPI.b?{t:NPI.t,b:NPI.b}:NPI.t})}
 commit([op.P(k),op.M(mv),ph]);NP={};NPI=null;sel=k;from='products';go('item');toast('انضافت '+ar+'.');okFx('انضافت المادة')}
function histV(){
 return ['الفواتير السابقة',nW(liveI().length,'i'),'more',I.length?`<div class="list">${I.map(invRow).join('')}</div>`:emptyBox('ماكو فواتير بعد','الفواتير اللي تحفظها تطلع هنا.')];
}
function adjust(){
 if(!P.length)return ['تصحيح المخزن','','more',emptyBox('ماكو مواد بعد','')];
 if(!prod(adj.k))adj.k=P[0].k;const p=prod(adj.k);
 const why=adj.dir<0?['تالف','ناقص بالجرد','هدية أو عينة','غير']:['زايد بالجرد','رجع من زبون','غير'];if(!why.includes(adj.why))adj.why=why[0];
 return ['تصحيح المخزن','تالف أو ناقص أو زايد','more',`<div class="card stack">
  <label>المادة<select id="aj-k" data-f="aj.k">${P.map((x,j)=>`<option value="${j}"${x.k===adj.k?' selected':''}>${esc(x.ar)}</option>`).join('')}</select></label>
  <p class="note" style="margin:0">الموجود هسه ${f0(p.stock)} قطعة (${dz(p.stock)}).</p>
  <div class="seg" role="group" aria-label="نوع التصحيح"><button data-act="ajdir" data-v="-1" class="${adj.dir<0?'on':''}">نقص</button><button data-act="ajdir" data-v="1" class="${adj.dir>0?'on':''}">زيادة</button></div>
  <label>عدد القطع<input id="aj-q" type="number" inputmode="numeric" min="1" data-f="aj.q" value="${esc(adj.q)}"></label>
  <label>السبب<select id="aj-why" data-f="aj.why">${why.map(w=>`<option${w===adj.why?' selected':''}>${w}</option>`).join('')}</select></label>
  <button class="btn p full" data-act="ajsave">حفظ</button>
  <p class="note" style="margin:0">${adj.dir<0?'النقص ينشال من الدفعة الأقدم أول.':'الزيادة تنضاف على أحدث دفعة بكلفتها.'}</p></div>`];
}
function rates(){
 const nOK=nPerm()==='granted';
 return ['الإعدادات','','more',`<h2 style="margin-top:4px">الصرف والشحن والربح</h2><div class="card stack">
  <div class="k2"><label>كم يوان (RMB) بالدولار<input id="r-cny" type="number" inputmode="decimal" step="0.01" data-f="s.cny" value="${S.cny}"></label><label>كم دينار بالدولار<input id="r-iqd" type="number" inputmode="numeric" step="5" data-f="s.iqd" value="${S.iqd}"></label></div>
  <label>سعر المتر المكعب الواحد لحد بغداد (دولار)<input id="r-cbm" type="number" inputmode="decimal" data-f="s.cbmRate" value="${S.cbmRate}"></label>
  <p class="note" style="margin:0">هاي آخر أسعار. كل حاوية جديدة تبدي بيها وتگدر تغيرها، وكل حاوية تبقى على أسعارها. سعر الدينار يستعمل هم للفاتورة بالدولار.</p>
  <div class="k2"><label>نسبة الربح المقترحة (%)<input id="r-mk" type="number" inputmode="numeric" data-f="s.markup" value="${S.markup}"></label><label>الحد العام للتنبيه (كارتونة)<input id="r-low" type="number" inputmode="numeric" min="0" data-f="s.lowCtn" value="${S.lowCtn}"></label></div></div>
 <h2>الإشعارات</h2><div class="card stack"><p style="margin:0">${nOK?'الإشعارات مسموحة على هالموبايل. من مادة تنزل تحت حدها يطلع إشعار.':'من مادة تنزل تحت حدها يطلع إشعار على الموبايل. اضغط تشغيل ووافق.'}</p>
  <div class="k2"><button class="btn ${nOK?'':'p'}" data-act="push">${svg('bell')}${nOK?'تحديث الإشعارات':'تشغيل الإشعارات'}</button><button class="btn" data-act="pushtest" ${nOK?'':'disabled'}>إشعار تجربة</button></div>${nOK&&AND?'<p class="note" style="margin:8px 0 0">إذا الإشعار ما يوصل والتطبيق مسكّر: من إعدادات الموبايل، التطبيقات، غزالة بيوتي، البطارية، اختار بلا قيود.</p>':nOK&&/Android/i.test(navigator.userAgent)?'<p class="note" style="margin:8px 0 0">إذا الإشعار ما يوصل والتطبيق مسكّر: من إعدادات الموبايل، التطبيقات، Chrome، البطارية، اختار بلا قيود.</p>':''}</div>
 ${apkCard()}
 ${EXPON?`<h2>أنواع المصاريف</h2><div class="card stack"><p class="note" style="margin:0">هاي الأنواع تطلع لما تضيف مصروف. غيّر الاسم أو احذفه أو ضيف نوع جديد.</p>
  ${expT().map((n,i)=>`<div class="row" style="gap:8px"><input id="et${i}" data-f="expt.${i}" value="${esc(n)}" aria-label="نوع مصروف ${i+1}" style="flex:1"><button class="btn sm" data-act="etdel" data-v="${i}" aria-label="حذف ${esc(n)}">حذف</button></div>`).join('')}
  <div class="row" style="gap:8px"><input id="et-new" placeholder="نوع جديد، مثلاً: صيانة" style="flex:1"><button class="btn sm p" data-act="etadd">إضافة</button></div></div>`:''}
 <h2>أقسام المخزن</h2><div class="card stack">${S.secs.map((n,i)=>`<label>القسم ${i+1}<input id="sname${i}" data-f="sname.${i}" value="${esc(n)}"></label>`).join('')}</div>
 <h2>أسعار الشحن حسب اللون</h2><div class="card stack"><div class="list">${S.cats.map(c=>`<div class="it">${sw(c.f)}<div class="nm" style="flex:1;min-width:0"><input id="cn-${c.id}" data-f="catn.${c.id}" value="${esc(c.n)}" aria-label="اسم نوع الشحن، لون ${FAMN[c.f]}" style="min-height:40px"><small>${FAMN[c.f]}</small></div><input class="crin" id="sc-${c.id}" type="number" inputmode="decimal" min="0" data-f="scr.${c.id}" value="${S.cr[c.id]??''}" aria-label="سعر المتر المكعب لـ ${esc(c.n)}"></div>`).join('')}</div>
  <label>عمولة شركة الشحن (%)<input id="r-com" type="number" inputmode="decimal" step="0.1" min="0" data-f="scom.x" value="${S.com}"></label>
  <p class="note" style="margin:0">دولار للمتر المكعب. كل حاوية جديدة تبدي بيها، وملف الـPDF يغيرها لحاويته.</p></div>
 <h2>أجرة التوصيل للكارتونة</h2><div class="card stack"><div class="k2"><label>بغداد (دينار)<input id="r-dlb" type="number" inputmode="numeric" step="500" min="0" data-f="dlv.b" value="${S.dlv.b}"></label><label>المحافظات (دينار)<input id="r-dlp" type="number" inputmode="numeric" step="500" min="0" data-f="dlv.p" value="${S.dlv.p}"></label></div></div>
 <h2>بالفاتورة</h2><div class="card stack"><label>اسم المحل<input id="r-biz" data-f="s.biz" value="${esc(S.biz)}"></label><label>الاسم بالإنكليزي<input id="r-bizen" dir="ltr" data-f="s.bizEn" value="${esc(S.bizEn)}"></label><label>رقم الهاتف<input id="r-ph" type="tel" dir="ltr" data-f="s.phone" value="${esc(S.phone)}"></label></div>
 <h2>الربط بشيت گوگل</h2><div class="card stack"><p style="margin:0">${CFG?'مربوط.':'مو مربوط.'} ${OUT.length?`باقي ${OUT.length} تغييرات ما وصلت للشيت.`:'كل التغييرات واصلة.'}</p>
  <div class="k2"><button class="btn" data-act="reload">تحديث من الشيت</button><button class="btn" data-go="connect">تغيير الربط</button></div></div>`];
}

/* تقرير كل مادة حسب القسم: الكلي اللي إجانا، شكد انباع، شكد باقي، وشكد ربحت.
 الكلي = الباقي + اللي انباع بكل الفواتير − التصحيحات (تالف أو ناقص أو زايد). المبيع والربح حسب الفترة المختارة. */
const IPR={a:'كل الفترة',m:'هالشهر',w:'هالأسبوع',d:'اليوم'};
function itemsReport(){
 const R0=ipr==='a'?null:perRange(ipr,0),inR=d=>!R0||(d>=R0.a&&d<=R0.b);
 const KA=soldBy(liveI()),all={},sold={};Object.values(KA).forEach(o=>{all[o.k]=o.q});Object.values(R0?soldBy(liveI().filter(x=>inR(x.d))):KA).forEach(o=>{sold[o.k]={q:o.q,amt:o.amt,pr:o.amt-o.c}});
 const adj={};M.forEach(x=>{if(x.aj&&x.k)adj[x.k]=(adj[x.k]||0)+(+x.q||0)});
 const disc=liveI().filter(x=>inR(x.d)).reduce((s,x)=>s+(+x.disc||0),0);
 const rowOf=p=>{const o=sold[p.k]||{q:0,amt:0,pr:0},aj=adj[p.k]||0,got=Math.max(0,p.stock+(all[p.k]||0)-aj);return {p,got,q:o.q,left:p.stock,pr:o.pr,amt:o.amt,aj}};
 const pcs=n=>`<span class="num">${f0(n)}</span>`;
 const nz=v=>v<0?'<span style="color:var(--warn)">− '+iqd(-v)+'</span>':iqd(v);
 const kpis=A=>{const got=A.reduce((s,r)=>s+r.got,0),q=A.reduce((s,r)=>s+r.q,0),left=A.reduce((s,r)=>s+r.left,0),pr=A.reduce((s,r)=>s+r.pr,0);
  return `<div class="k2"><div class="card kpi"><span>الكلي اللي إجانا</span><b>${pcs(got)} قطعة</b><small>${dz(got)}</small></div><div class="card kpi"><span>انباع${R0?' '+IPR[ipr]:''}</span><b>${pcs(q)} قطعة</b><small>${dz(q)}</small></div><div class="card kpi"><span>الباقي هسه</span><b>${pcs(left)} قطعة</b><small>${dz(left)}</small></div><div class="card kpi ${pr<0?'warn':'hot'}"><span>الربح${R0?' '+IPR[ipr]:''}</span><b>${nz(pr)}</b><small>من ${f0(A.reduce((s,r)=>s+r.amt,0))} د.ع مبيعات</small></div></div>`};
 const itRow=r=>{const p=r.p,w=r.got?Math.min(100,Math.max(0,(r.got-r.left)/r.got*100)):0;
  return `<button class="it" data-act="item" data-k="${esc(p.k)}" style="align-items:flex-start">${pic(p.k)}<div class="nm" style="flex:1;min-width:0"><b>${esc(p.ar)}</b><small class="iq"><span>الكلي ${pcs(r.got)}</span><span>انباع ${pcs(r.q)}</span><span>باقي ${pcs(r.left)}</span>${r.aj?`<span style="color:var(--warn)">تصحيح ${r.aj>0?'+':'−'}${f0(Math.abs(r.aj))}</span>`:''}</small><div class="bar" style="height:6px;margin-top:6px" aria-hidden="true"><i style="width:${w}%;background:var(--rouge)"></i></div></div><div class="rt"><b class="num" style="color:var(${r.pr<0?'--warn':'--ok'})">${r.pr<0?'− ':''}${f0(Math.abs(r.pr))}</b><small class="mut">ربح · ${dz(r.q)}</small></div></button>`};
 const secs=isec<0?S.secs.map((_,i)=>i):[isec];
 let h=`<div class="seg" role="group" aria-label="فترة المبيع والربح" style="grid-template-columns:repeat(4,1fr);margin:6px 0 8px">${Object.entries(IPR).map(([k,t])=>`<button data-act="ipr" data-v="${k}" class="${ipr===k?'on':''}" aria-pressed="${ipr===k}">${t}</button>`).join('')}</div>
 <div class="chips" role="group" aria-label="الأقسام"><button data-act="isec" data-v="-1" class="${isec<0?'on':''}" aria-pressed="${isec<0}">كل الأقسام</button>${S.secs.map((n,i)=>`<button data-act="isec" data-v="${i}" class="${isec===i?'on':''}" aria-pressed="${isec===i}">${esc(n)}</button>`).join('')}</div>
 <p class="note" style="margin:6px 2px 10px">${R0?`المبيع والربح بس ${IPR[ipr]} (${esc(R0.label.replace(/^[^·]*· /,''))}). الكلي والباقي هسه.`:'كل رقم يتحدث ويا كل فاتورة. الربح = سعر البيع ناقص كلفة الدفعة اللي طلعت منها القطعة.'}</p>`;
 if(isec<0)h+=kpis(P.map(rowOf));
 secs.forEach(i=>{const A=P.filter(p=>(p.sec||0)===i).map(rowOf).sort((a,b)=>b.q-a.q||b.got-a.got);
  h+=`<h2>${esc(S.secs[i])}</h2>`;
  if(!A.length){h+='<div class="card mut">ماكو مواد بهالقسم.</div>';return}
  if(isec>=0)h+=kpis(A);else{const q=A.reduce((s,r)=>s+r.q,0),pr=A.reduce((s,r)=>s+r.pr,0),got=A.reduce((s,r)=>s+r.got,0),left=A.reduce((s,r)=>s+r.left,0);h+=`<div class="card"><div class="legend" style="margin-top:0"><span><span>الكلي</span><b>${f0(got)} قطعة</b></span><span><span>انباع</span><b>${f0(q)} قطعة</b></span><span><span>الباقي</span><b>${f0(left)} قطعة</b></span><span><span>الربح</span><b>${nz(pr)}</b></span></div></div>`}
  h+=`<div class="list" style="margin-top:8px">${A.map(itRow).join('')}</div>`});
 if(disc)h+=`<p class="note" style="margin:10px 2px 0">خصومات الفواتير (${f0(disc)} د.ع) مو مطروحة من ربح المواد، لأن الخصم على الفاتورة كلها.</p>`;
 return h;
}
function auditBar(){try{const A=audit();return A.length?`<a class="banner w" href="#reports">الفحص التلقائي لگى ${nW(A.length,'n')} بالأرقام. شوفها بالتقارير.</a>`:''}catch(e){return ''}}
/* 6 فحص تلقائي: بعد كل تعديل، الربح والمجاميع لازم تطلع نفسها بالتقارير والمخزن */
function auditNote(){let A;try{A=audit()}catch(e){return ''}
 if(!A.length)return `<p class="note audit ok" role="status">${svg('check')}فحص تلقائي: الربح والمجاميع متطابقة بكل التقارير والمخزن.</p>`;
 return `<div class="card audit bad" role="alert"><b>الفحص التلقائي لگى ${nW(A.length,'n')}: أرقام ما متطابقة</b><ul>${A.slice(0,5).map(t=>`<li>${esc(t)}</li>`).join('')}</ul>${A.length>5?`<p class="note" style="margin:4px 0 0">و${f0(A.length-5)} غيرها.</p>`:''}<p class="note" style="margin:6px 0 0">صوّر هالرسالة ودزها حتى تنصلّح.</p></div>`}
function reports(){
 const mo=per==='m',IV=liveI().filter(x=>!mo||x.d.startsWith(monthKey()));
 const tabs=[...(EXPON?[['sum','الملخص']]:[]),['items','كل مادة'],['stock','المخزن'],['sales','المبيعات'],['profit','الأرباح'],['cust','الزبائن'],['ship','الحاويات']];
 const nm=k=>(prod(k)||{ar:k}).ar;
 const row=(a,b)=>`<span><span>${a}</span><b>${b}</b></span>`;
 const perSeg=`<div class="seg" role="group" aria-label="الفترة" style="margin:6px 0 12px"><button data-act="per" data-v="m" class="${mo?'on':''}">${monthName()}</button><button data-act="per" data-v="a" class="${mo?'':'on'}">كل الفترة</button></div>`;
 const byK=soldBy(IV);
 const K=Object.values(byK),disc=IV.reduce((s,x)=>s+effDisc(x),0);
 const amt=K.reduce((s,o)=>s+o.amt,0),goods=amt-disc,cogs=K.reduce((s,o)=>s+o.c,0),dlv=IV.reduce((s,x)=>s+dlTot(x.dl),0);
 const tot=IV.reduce((s,x)=>s+Math.max(shopPaid(x),x.tot-dlTot(x.dl)-retVal(x)),0),paid=IV.reduce((s,x)=>s+shopPaid(x),0);
 const secOf=k=>(prod(k)||{sec:0}).sec;
 const pRow=(k,right)=>{const p=prod(k)||{k,ar:k};return itemRow(p,right,prod(k)?'item':'')};
 let h=`<div class="chips" role="group" aria-label="نوع التقرير">${tabs.map(t=>`<button data-act="rp" data-v="${t[0]}" class="${rp===t[0]?'on':''}">${t[1]}</button>`).join('')}</div>${auditNote()}<div id="rpbody">`;
 if(rp==='sum'&&EXPON)h+=sumReport(row,pRow);
 else if(rp==='items')h+=itemsReport();
 else if(rp==='stock'){
  const val=P.reduce((s,p)=>s+stockVal(p),0),sv=P.reduce((s,p)=>s+p.stock*sellOf(p),0);
  /* ربح اللي انباع فعلاً، من كل الفواتير: سعر البيع ناقص كلفة دفعته */
  const spr={},sq={};Object.values(soldBy(liveI())).forEach(o=>{spr[o.k]=o.amt-o.c;sq[o.k]=o.q});
  const prOf=A=>A.reduce((s,p)=>s+(spr[p.k]||0),0),qOf=A=>A.reduce((s,p)=>s+(sq[p.k]||0),0),sgn=v=>v<0?'<span style="color:var(--warn)">− '+iqd(-v)+'</span>':iqd(v);
  const sold=new Set();liveI().filter(x=>x.d>=daysAgo(30)).forEach(x=>x.lines.forEach(l=>sold.add(l.k)));
  const slow=P.filter(p=>p.stock>0&&!sold.has(p.k));
  const lost=M.filter(x=>x.q<0&&x.aj&&x.d.startsWith(monthKey()));
  h+=`<div class="k2" style="margin-top:8px"><div class="card kpi hot"><span>المخزن بالكلفة</span><b>${iqd(val)}</b><small>${f0(P.reduce((s,p)=>s+p.stock,0))} قطعة</small></div><div class="card kpi"><span>بسعر البيع</span><b>${iqd(sv)}</b><small>ربح متوقع ${f0(sv-val)}</small></div><div class="card kpi hot"><span>ربح اللي انباع</span><b>${sgn(prOf(P))}</b><small>${f0(qOf(P))} قطعة انباعت</small></div><div class="card kpi"><span>انباع</span><b>${dz(qOf(P))}</b><small>من كل الفواتير</small></div></div>
  ${S.secs.map((n,i)=>{const A=P.filter(p=>p.sec===i),pcs=A.reduce((s,p)=>s+p.stock,0),v=A.reduce((s,p)=>s+stockVal(p),0),w=A.reduce((s,p)=>s+p.stock*sellOf(p),0),lw=A.filter(low).length;
   if(!A.length)return `<h2>${esc(n)}</h2><div class="card mut">ماكو مواد بهالقسم.</div>`;
   return `<h2>${esc(n)}</h2><div class="card"><div class="legend">${row('المواد',A.length)}${row('القطع',f0(pcs)+' قطعة · '+dz(pcs))}${row('الكراتين',A.reduce((s,p)=>s+p.stock/(p.pc||1),0).toFixed(1))}${row('القيمة بالكلفة',iqd(v))}${row('القيمة بسعر البيع',iqd(w))}${row('انباع',f0(qOf(A))+' قطعة · '+dz(qOf(A)))}${row('<b>ربح اللي انباع</b>',sgn(prOf(A)))}</div>${lw?`<p class="note" style="margin:8px 0 0;color:var(--warn)">${nW(lw,'m')} قربت تخلص</p>`:''}</div>
   <div class="list" style="margin-top:8px">${A.map(p=>itemRow(p,`<b>${f0(p.stock)} قطعة</b><small class="mut">${f0(stockVal(p))} د.ع</small>${sq[p.k]?`<small style="color:var(${(spr[p.k]||0)<0?'--warn':'--ok'})">ربح ${(spr[p.k]||0)<0?'−':''}${f0(Math.abs(spr[p.k]||0))}</small>`:''}`,'item')).join('')||'<div class="it mut">ماكو مواد بهالقسم.</div>'}</div>`}).join('')}
  <h2>ما انباعت آخر 30 يوم</h2><div class="list">${slow.map(p=>itemRow(p,`<b>${f0(p.stock)} قطعة</b><small class="mut">${esc(S.secs[p.sec])}</small>`,'item')).join('')||'<div class="it mut">كل المواد انباع منها بآخر 30 يوم.</div>'}</div>
  <h2>تالف وناقص بـ${monthName()}</h2><div class="list">${lost.map(x=>`<div class="it"><div class="nm"><b>${esc(nm(x.k))}</b><small>${x.d} · ${esc(x.why)}</small></div><b class="rt" style="color:var(--warn)">${f0(-x.q)} قطعة</b></div>`).join('')||'<div class="it mut">ماكو تالف أو ناقص.</div>'}</div>`;
 }
 else if(rp==='sales'){
  const top=K.slice().sort((a,b)=>b.amt-a.amt);
  h+=perSeg+`<div class="k2"><div class="card kpi hot"><span>المبيعات</span><b>${iqd(goods)}</b><small>${nW(IV.length,'i')}</small></div><div class="card kpi"><span>الواصل</span><b>${iqd(paid)}</b><small>باقي ${f0(tot-paid)}</small></div><div class="card kpi"><span>معدل الفاتورة</span><b>${iqd(IV.length?goods/IV.length:0)}</b><small>بدون توصيل</small></div><div class="card kpi"><span>التوصيل</span><b>${iqd(dlv)}</b><small>${IV.reduce((s,x)=>s+(x.dl?+x.dl.ctn:0),0)} كارتونة</small></div></div>
  <h2>الأكثر مبيعاً</h2><div class="list">${top.map(o=>pRow(o.k,`<b>${dz(o.q)}</b><small class="mut">${f0(o.amt)} د.ع</small>`)).join('')||'<div class="it mut">ماكو مبيعات بهالفترة.</div>'}</div>
  <h2>حسب القسم</h2><div class="card"><div class="legend">${S.secs.map((n,i)=>{const A=K.filter(o=>secOf(o.k)===i);return row(esc(n),`${f0(A.reduce((s,o)=>s+o.amt,0))} <small class="mut" style="font-weight:500">· ${dz(A.reduce((s,o)=>s+o.q,0))}</small>`)}).join('')}</div></div>`;
 }
 else if(rp==='profit'){
  const pr=goods-cogs,top=K.slice().sort((a,b)=>(b.amt-b.c)-(a.amt-a.c));
  h+=perSeg+`<div class="k2"><div class="card kpi hot"><span>الربح</span><b>${iqd(pr)}</b><small>بعد كلفة البضاعة والخصم</small></div><div class="card kpi"><span>نسبة الربح</span><b>${goods?Math.round(pr/goods*100):0}%</b><small>من المبيعات</small></div></div>
  <div class="card" style="margin-top:10px"><div class="legend">${row('المبيعات',iqd(amt))}${row('كلفة البضاعة',iqd(cogs))}${disc?row('الخصومات',iqd(disc)):''}${row('الربح',iqd(pr))}</div><p class="note" style="margin:8px 0 0">الكلفة هي كلفة الدفعة اللي انباعت منها، يعني سعر الصين والشحن. التوصيل مو داخل بالربح لأن يروح لأجرة التوصيل.</p></div>
  <h2>ربح كل مادة</h2><div class="list">${top.map(o=>pRow(o.k,`<b class="num">${f0(o.amt-o.c)}</b><small class="mut">${o.amt?Math.round((o.amt-o.c)/o.amt*100):0}% · ${dz(o.q)}</small>`)).join('')||'<div class="it mut">ماكو مبيعات بهالفترة.</div>'}</div>
  <h2>حسب القسم</h2><div class="card"><div class="legend">${S.secs.map((n,i)=>{const A=K.filter(o=>secOf(o.k)===i);return row(esc(n),iqd(A.reduce((s,o)=>s+o.amt-o.c,0)))}).join('')}</div></div>`;
 }
 else if(rp==='cust'){
  const owe=C.map((c,i)=>[c,i]).filter(([c])=>!c.gone&&c.bal>0).sort((a,b)=>b[0].bal-a[0].bal);
  const by={};IV.forEach(x=>{const o=by[x.cu]||(by[x.cu]={n:0,a:0});o.n++;o.a+=invGoods(x)});
  const best=Object.entries(by).sort((a,b)=>b[1].a-a[1].a);
  h+=`<div class="k2" style="margin-top:8px"><div class="card kpi warn"><span>ديون الزبائن</span><b>${iqd(owe.reduce((s,[c])=>s+c.bal,0))}</b><small>على ${nW(owe.length,'c')}</small></div><div class="card kpi"><span>الزبائن</span><b>${C.filter(c=>!c.gone).length}</b><small>${C.filter(c=>!c.gone&&c.z==='p').length} بالمحافظات</small></div></div>
  <h2>منو عليه دين</h2><div class="list">${owe.map(([c])=>`<div class="it"><div class="nm"><b>${esc(c.ar)}</b><small>${esc(c.area||'—')}${c.ph?` · <span class="ltr">${esc(c.ph)}</span>`:''}</small></div><b class="rt num" style="color:var(--warn)">${f0(c.bal)}</b></div>`).join('')||'<div class="it mut">ماكو ديون.</div>'}</div>
  <h2>أكثر الزبائن شراء</h2>${perSeg}<div class="list">${best.map(([i,o])=>`<div class="it"><div class="nm"><b>${esc((C[i]||{ar:'—'}).ar)}</b><small>${nW(o.n,'i')}</small></div><b class="rt num">${f0(o.a)}</b></div>`).join('')||'<div class="it mut">ماكو فواتير بهالفترة.</div>'}</div>`;
 }
 else{
  const L=SH.filter(x=>x.saved).slice().reverse();
  h+=`<div class="stack" style="margin-top:8px">${L.map(sh=>{const r=calc(sh),pcs=sh.lines.reduce((s,l)=>s+qty(l),0),all=(r.goodsUsd+r.extra+r.comUsd)*sh.iqd;
   return `<div class="card"><div class="row sp"><b class="ltr">${esc(sh.id)}</b><span class="mut">${sh.date||''}</span></div><div class="legend" style="margin-top:8px">${row('المواد',nW(sh.lines.length,'m')+'، '+nW(sh.lines.reduce((s,l)=>s+l.ctn,0),'k'))}${row('الحجم',tCbm(sh).toFixed(3)+' متر مكعب')}${row('سعر البضاعة','$'+f0(r.goodsUsd))}${row('الشحن'+(sh.mode==='cat'?' (حسب اللون)':''),'$'+f0(r.extra))}${r.comUsd?row('عمولة الشركة','$'+f0(r.comUsd)):''}${row('الكلفة كلها',iqd(all))}${row('معدل كلفة القطعة',iqd(pcs?all/pcs:0))}</div></div>`}).join('')||'<div class="card mut">ماكو حاويات محفوظة.</div>'}</div>`;
 }
 h+=`</div><div style="margin-top:14px"><button class="btn full" data-act="rpshare" ${busy?'disabled':''}>${svg('share')}مشاركة التقرير PDF</button></div>`;
 return ['التقارير',esc(S.biz),'more',h];
}

const R={exp,newprod,stmt,connect,home,stock,item,invoice,preview,invview,customers,more,import:imp,products,history:histV,adjust,rates,reports};
const TAB={exp:'more',stmt:'customers',reports:'more',item:'stock',preview:'invoice',invview:'more',import:'more',products:'more',history:'more',rates:'more',adjust:'more',connect:'more'};

function draw(){
 let [t,sub,back,h]=R[view]();if(view!=='home'&&WAITV.includes(view)&&waiting()){sub='دا يحمّل…';h=skList()}
 $('phone').classList.toggle('sub',!!back||view==='connect');
 $('hd').innerHTML=`${back?`<button class="back" data-go="${back}" aria-label="رجوع">${svg('back')}</button>`:''}<h1>${t}${sub?`<small>${sub}</small>`:''}</h1><button class="sync" id="sync" data-act="syncnow" aria-live="polite"></button>`;
 paintSync($('sync'));
 const on=TAB[view]||view;
 const nv=$('nav');if(!nv.dataset.b){nv.innerHTML=TABS.map(x=>`<a href="#${x[0]}" data-t="${x[0]}" class="${x[0]==='invoice'?'fab':''}"><span>${svg(x[0])}</span><span>${x[1]}</span></a>`).join('')+'<i class="ind"></i>';nv.dataset.b=1}
 nv.querySelectorAll('a').forEach(a=>{const o=a.dataset.t===on;a.classList.toggle('on',o);if(o)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 $('main').innerHTML=h;
 $('sheet').innerHTML=sheetHtml();
 placeInd();
 saveLocal();
}
function sheetHtml(){
 if(sheet==='zoom'&&ZOOM)return `<div class="viewer" data-act="close" role="dialog" aria-label="الصورة"><img src="${esc(ZOOM.src)}" alt="" data-act="close"><div class="vcap" data-act="close">${esc(ZOOM.title||'')}${ZOOM.wait?' · دا تتحمل الصورة الكبيرة…':''}</div><button class="vx" data-act="close" data-v="x" aria-label="سد">×</button></div>`;
 if(sheet==='held'){const hs=S.held||[];return `<div class="sheet" data-act="close"><div role="dialog" aria-label="الفواتير المعلقة"><div class="grab"></div><b>الفواتير المعلقة</b><p class="note" style="margin:4px 0 10px">ما نقصت من المخزن ولا انضافت لحساب الزبون. كمّلها لما الزبون يثبت.</p><div class="list">${hs.map(h=>{const c=C[h.cu];return `<div class="it" style="flex-wrap:wrap"><div class="nm" style="flex:1"><b>${esc(c?c.ar:'—')}${c&&c.gone?' (محذوف)':''}</b><small>${h.at} · ${nW(h.lines.length,'m')} · ${iqd(heldTot(h))}</small></div><div class="row"><button class="btn sm" data-act="helddel" data-v="${esc(h.id)}" aria-label="حذف">حذف</button><button class="btn sm p" data-act="heldopen" data-v="${esc(h.id)}">كمّل</button></div></div>`}).join('')||'<div class="it mut">ماكو فواتير معلقة.</div>'}</div><button class="btn full" style="margin-top:10px" data-act="close" data-v="x">سد</button></div></div>`}
 if(sheet==='file'&&FILE)return `<div class="sheet" data-act="close"><div role="dialog" aria-label="الملف جاهز"><div class="grab"></div><b>${esc(FILE.name)} جاهز</b><p class="note" style="margin:6px 0 12px">اضغط مشاركة واختار الواتساب أو الملفات.</p><button class="btn p full" data-act="sharefile">${svg('share')}مشاركة</button><button class="btn full" style="margin-top:8px" data-act="close" data-v="x">سد</button></div></div>`;
 if(sheet==='wa'&&W){const link=`https://wa.me/${W.ph}?text=${encodeURIComponent(waText(W.x))}`;
  return `<div class="sheet" data-act="close"><div role="dialog" aria-label="إرسال للزبون"><div class="grab"></div><b>فاتورة ${esc(W.x.n)} لـ ${esc(W.name)}</b>
  <div class="row sp" style="margin-top:8px"><span class="mut">رقم الزبون</span><b class="ltr">${waShow(W.ph)}</b></div>
  <div class="msg" dir="auto">${esc(waText(W.x))}</div>
  ${AND?(W.img?`<button class="btn wa full" data-act="waand">${svg('share')}إرسال بالواتساب</button>`:`<button class="btn wa full" disabled>${W.err?esc(W.err):'دا أجهز صورة الفاتورة…'}</button>`)
   :W.img?`<button class="btn wa full" data-act="waimg">${svg('share')}إرسال صورة الفاتورة ويا الرسالة</button>`:`<button class="btn wa full" disabled>${W.err?esc(W.err):'دا أجهز صورة الفاتورة…'}</button>`}
  ${AND?`<p class="note" style="margin:8px 0">تختار الواتساب، وتنفتح محادثة ${esc(W.name)} والصورة والرسالة جاهزة. بس اضغط إرسال. الرسالة هم تنسخ لوحدها إذا احتجت تلصقها.</p>${W.img?'<button class="btn full" style="margin-bottom:8px" data-act="waandpick">اختيار من قائمة المشاركة</button>':''}`
   :`<p class="note" style="margin:8px 0">تنفتح قائمة المشاركة: اختار واتساب وبعدين محادثة ${esc(W.name)}. الرسالة تروح ويا الصورة، وإذا ما طلعت الصق الرسالة لأنها تنسخ لوحدها.</p>`}
  <div class="k2"><a class="btn" href="${esc(link)}" target="_blank" rel="noopener" data-act="wadone">الرسالة بس</a><button class="btn" data-act="close" data-v="x">سد</button></div></div></div>`}
 if(sheet==='shipdel'){const sh=SH.find(x=>x.saved&&x.id===DELSH);if(!sh)return '';const n=sh.lines.reduce((s,l)=>s+qty(l),0);return `<div class="sheet" data-act="close"><div role="dialog" aria-label="حذف الحاوية"><div class="grab"></div><b>حذف الحاوية <span class="ltr">${esc(sh.id)}</span>؟</b>
  <p style="margin:8px 0">تنشال ${nW(sh.lines.length,'m')} و${f0(n)} قطعة من المخزن. ما تگدر ترجعها، بس تگدر تستورد الشيت مرة ثانية.</p>
  <div class="k2"><button class="btn" data-act="close" data-v="x">لا</button><button class="btn" style="background:var(--warn);color:#fff;border-color:transparent" data-act="shipdelyes" data-id="${esc(sh.id)}">إي، احذفها</button></div></div></div>`}
 if(sheet==='payvoid'){const p=PAY.find(x=>x.id===VPAY);if(!p)return '';const c=C[p.cu]||{ar:''};return `<div class="sheet" data-act="close"><div role="dialog" aria-label="إلغاء الدفعة"><div class="grab"></div><b>إلغاء دفعة ${f0(p.amt)} د.ع؟</b>
  <p style="margin:8px 0">من حساب ${esc(c.ar)} بتاريخ ${esc(p.d||'')}. المبلغ يرجع على حسابه، والدفعة تبقى بالكشف ومكتوب عليها ملغية.</p>
  <div class="k2"><button class="btn" data-act="close" data-v="x">لا</button><button class="btn" style="background:var(--warn);color:#fff;border-color:transparent" data-act="payvoidyes" data-id="${esc(p.id)}">إي، ألغيها</button></div></div></div>`}
 if(sheet==='ret'){const x=I.find(v=>v.n===selInv);if(!x||x.void)return '';const c=C[x.cu]||{ar:''},L=x.lines.map((l,j)=>({l,j,left:netQ(l)})).filter(o=>o.left>0);
  return `<div class="sheet" data-act="close"><div role="dialog" aria-label="إرجاع مواد"><div class="grab"></div><b>شنو اللي رجع من الفاتورة ${esc(x.n)}؟</b>
  <p class="note" style="margin:6px 0 10px">اكتب عدد القطع اللي رجعت من كل مادة. القطع ترجع للمخزن لدفعاتها، وقيمتها تنشال من حساب ${esc(c.ar)}. إذا جانت مدفوعة، القيمة تصير رصيد إله.</p>
  <div class="stack" style="max-height:46vh;overflow:auto">${L.map(o=>{const p=prod(o.l.k)||{ar:o.l.k};return `<div class="row sp" style="gap:8px"><div class="nm" style="flex:1;min-width:0"><b>${esc(p.ar)}</b><small>بالفاتورة ${f0(o.left)} قطعة · ${dz(o.left)}</small></div><input id="rq${o.j}" type="number" inputmode="numeric" min="0" max="${o.left}" step="1" placeholder="0" style="width:84px" aria-label="القطع اللي رجعت من ${esc(p.ar)}"><button class="btn sm" data-act="rqall" data-i="${o.j}" data-v="${o.left}">كلها</button></div>`}).join('')}</div>
  <p class="note" id="rqsum" style="margin:10px 0">قيمة المرتجع: 0 د.ع</p>
  <div class="k2"><button class="btn" data-act="close" data-v="x">لا</button><button class="btn p" data-act="retsave" data-n="${esc(x.n)}">حفظ الإرجاع</button></div>
  <button class="btn full" style="margin-top:8px;color:var(--warn)" data-act="voidask" data-n="${esc(x.n)}">رجعت الفاتورة كلها (إلغاء)</button></div></div>`}
 if(sheet==='void'){const x=I.find(v=>v.n===selInv);if(!x)return '';return `<div class="sheet" data-act="close"><div role="dialog" aria-label="إلغاء الفاتورة"><div class="grab"></div><b>إلغاء الفاتورة ${esc(x.n)}؟</b>
  <p style="margin:8px 0">البضاعة ترجع للمخزن لدفعاتها، ومبلغها ينشال من حساب ${esc((C[x.cu]||{}).ar)}.${shopPaid(x)>0?` الواصل ${f0(shopPaid(x))} د.ع يبقى رصيد إله، وإذا رجعتله الفلوس سجلها من الزبائن.`:''} الفاتورة تبقى بالسجل ومكتوب عليها ملغية.</p>
  <div class="k2"><button class="btn" data-act="close" data-v="x">لا</button><button class="btn" style="background:var(--warn);color:#fff;border-color:transparent" data-act="voidyes" data-n="${esc(x.n)}">إي، ألغيها</button></div></div></div>`}
 return '';
}
function waText(x){const c=C[x.cu]||{ar:''},en=(x.lang||'ar')!=='ar',m=v=>money(v,x.cur||'IQD',en,x.rate),paid=+x.paid||0,all=(+x.prev||0)+x.tot-paid;
 if(invCash(x))return en?[`Hello ${c.en||c.ar},`,`Your invoice from ${S.bizEn}: ${x.n}`,`Date: ${x.d}`,`Total: ${m(x.tot)}${x.dl&&dlTot(x.dl)?' (delivery '+m(dlTot(x.dl))+')':''}`,`Thank you`].join('\n')
  :[`مرحبا ${c.ar}،`,`فاتورتك من ${S.biz}: ${x.n}`,`التاريخ: ${x.d}`,`المجموع: ${m(x.tot)}${x.dl&&dlTot(x.dl)?' (منها توصيل '+m(dlTot(x.dl))+')':''}`,`شكراً لتعاملك ويانا`].join('\n');
 return en?[`Hello ${c.en||c.ar},`,`Your invoice from ${S.bizEn}: ${x.n}`,`Date: ${x.d}`,`Total: ${m(x.tot)}${x.dl&&dlTot(x.dl)?' (delivery '+m(dlTot(x.dl))+')':''}`,`Paid now: ${m(paid)}`,`Left on this invoice: ${m(Math.max(0,x.tot-paid))}`,`Your total balance: ${m(Math.abs(all))}${all<0?' credit':''}`,`Thank you`].filter(Boolean).join('\n')
  :[`مرحبا ${c.ar}،`,`فاتورتك من ${S.biz}: ${x.n}`,`التاريخ: ${x.d}`,`المجموع: ${m(x.tot)}${x.dl&&dlTot(x.dl)?' (منها توصيل '+m(dlTot(x.dl))+')':''}`,`الواصل: ${m(paid)}`,`الباقي من الفاتورة: ${m(Math.max(0,x.tot-paid))}`,`مجموع حسابك: ${m(Math.abs(all))}${all<0?' لك':''}`,`شكراً لتعاملك ويانا`].filter(Boolean).join('\n')}

function setCu(i){D.cu=i;if(!D.dl)D.dl={z:'',ctn:null,rate:null};if(D.dl.z){D.dl.z=C[i].z||'b';D.dl.rate=null}}
/* سجل الشاشات: سحبة الرجوع بالآيفون (أو زر الرجوع بالأندرويد) ترجع للشاشة اللي قبلها بالتطبيق.
 زر الرجوع اللي فوق يرجع بنفس السجل، حتى السحبة بعده ما ترجعك للشاشة اللي طلعت منها. */
const NAV=[];
const navKey=()=>location.hash.slice(1).split(/[?&=]/)[0]||'home';
function navNote(){const k=navKey();if(NAV.length>1&&NAV[NAV.length-2]===k){NAV.pop();return true}if(NAV[NAV.length-1]!==k)NAV.push(k);return false}
function go(v){
 if(location.hash==='#'+v){route();return}
 if(goBack){if(NAV.length>1&&NAV[NAV.length-2]===v){history.back();return}
  history.replaceState(null,'',location.pathname+location.search+'#'+v);NAV[NAV.length-1]=v;route();return}
 location.hash=v}
function route(){const pv=view,pSub=$('phone').classList.contains('sub'),gb=goBack;goBack=false;const h=location.hash.slice(1).split(/[?&=]/)[0];view=R[h]?h:'home';if(!CFG&&view!=='connect')view='connect';sheet=pendSheet;pendSheet='';if(view!=='import')justSaved=false;if(view==='invoice'&&pv!=='invoice'&&pv!=='preview'&&!(D&&D.editOf))invPick=true;if(view==='invview'&&pv!=='stmt')invBack='history';if(view!=='customers'){addc=false;retInv=false;ec=-1;dc=-1;payc=-1;refc=-1}draw();const mn=$('main');mn.scrollTop=0;
 if(pv!==view){const nSub=$('phone').classList.contains('sub'),c=gb||(pSub&&!nSub)?'in-r':nSub?'in-l':'in-f';mn.classList.remove('in-f','in-l','in-r');void mn.offsetWidth;mn.classList.add(c);countUp(mn)}}

/* ---------- الإشعارات ---------- */
const nPerm=()=>AND?AND.notifyState():(('Notification' in window)?Notification.permission:'denied');
async function showLocal(title,o){if(AND){AND.notify(title,o.body||'',o.tag||'',new URL((o.data&&o.data.link)||'./#stock',location.href).href);return}
 const reg=await navigator.serviceWorker.ready;
 try{(await reg.getNotifications({tag:o.tag})).forEach(n=>n.close())}catch(e){}
 return reg.showNotification(title,Object.assign({icon:'icons/icon-192.png',badge:'icons/badge-96.png',lang:'ar',dir:'rtl'},o))}
const devId=()=>{let d=lsGet('gz.dev','');if(!d){d=uid();lsSet('gz.dev',d)}return d};
const lowMap=ks=>Object.fromEntries(ks.filter(prod).map(k=>[k,low(prod(k))]));
async function notifyLow(before){
 try{const nl=Object.keys(before).filter(k=>!before[k]&&prod(k)&&low(prod(k)));
  if(!nl.length||nPerm()!=='granted'||(!AND&&!navigator.serviceWorker))return;
  for(const k of nl){const p=prod(k);await showLocal('قربت تخلص: '+p.ar,{body:'باقي '+dz(p.stock)+'، والحد '+dz(minOf(p))+'.',tag:'low-'+k,data:{link:'./#stock'}})}}catch(e){}
}
const FB='https://www.gstatic.com/firebasejs/10.12.2/';
/* الجسر يرجع الأجوبة هنا */
const NATW={};
window.gzNative=(k,v)=>{if(k==='file'){takeShared();return}const f=NATW[k];if(f){delete NATW[k];f(v)}};
const natWait=(k,start,ms)=>new Promise(res=>{NATW[k]=res;start();setTimeout(()=>{if(NATW[k]){delete NATW[k];res('')}},ms||20000)});
async function enablePushAnd(){
 let st=AND.notifyState();
 if(st!=='granted')st=await natWait('perm',()=>AND.askNotify(),60000);
 draw();
 if(st!=='granted'){toast('ما انسمح بالإشعارات. تگدر تسمحها من إعدادات التطبيق بالموبايل.');return}
 if(!AND.pushReady()){toast('تشغلت. الإشعار يطلع وقت تنزل مادة تحت حدها.');return}
 const tok=await natWait('fcm',()=>AND.fcmToken());
 if(!tok){toast('الإشعارات المحلية شغالة، بس Firebase ما اشتغل.');return}
 try{await api('token',{token:tok,ua:navigator.userAgent,dev:devId()});lsSet('gz.push',tok);toast('تشغلت الإشعارات على هالموبايل.')}
 catch(e){toast('الإشعارات المحلية شغالة. ما گدرت أوصل للشيت هسه.')}
}
async function enablePush(){
 if(AND)return enablePushAnd();
 if(!('Notification' in window)||!('serviceWorker' in navigator)){toast('هالمتصفح ما يدعم الإشعارات. فتح التطبيق من كروم.');return}
 const perm=await Notification.requestPermission();
 if(perm!=='granted'){toast('ما انسمح بالإشعارات. تگدر تسمحها من إعدادات التطبيق بالموبايل.');draw();return}
 draw();
 let r;try{r=await api('fbconfig')}catch(e){toast('الإشعارات تطلع من الموبايل وقت الحفظ. ما گدرت أوصل للشيت هسه.');return}
 if(!r.cfg){toast('تشغلت. الإشعار يطلع وقت تنزل مادة تحت حدها. إشعارات كل ساعة تشتغل بعد إعداد Firebase.');return}
 try{await loadScript(FB+'firebase-app-compat.js');await loadScript(FB+'firebase-messaging-compat.js');
  if(!firebase.apps.length)firebase.initializeApp(r.cfg);
  const reg=await navigator.serviceWorker.ready;
  const tok=await firebase.messaging().getToken({vapidKey:r.vapid,serviceWorkerRegistration:reg});
  if(!tok)throw new Error('no token');
  await api('token',{token:tok,ua:navigator.userAgent,dev:devId()});lsSet('gz.push',tok);toast('تشغلت الإشعارات على هالموبايل.')}
 catch(e){toast('الإشعارات المحلية شغالة، بس Firebase ما اشتغل: '+(e.message||e))}
}

/* ---------- الأزرار ---------- */
const ph=$('phone');
async function onTap(e){
 const g=e.target.closest('[data-go]');if(g){goBack=g.classList.contains('back');if(g.dataset.go==='invoice'&&view==='invoice'&&!invPick){invPick=true;draw();$('main').scrollTop=0;return}go(g.dataset.go);return}
 const b=e.target.closest('[data-act]');if(!b)return;
 const a=b.dataset.act,i=+b.dataset.i;
 if(a==='undo'){if(UNDO)UNDO.back();return}
 if(a==='close'){if(e.target===b||b.dataset.v==='x'||sheet==='zoom'){sheet='';W=null;ZOOM=null;FILE=null;draw()}}
 else if(a==='zoom'){const k=b.dataset.k,p=prod(k);ZOOM={src:BIG[k]||PH[k],title:p?p.ar:k,wait:!BIG[k]};sheet='zoom';draw();
  if(!BIG[k]&&CFG){try{const r=await api('photo',{k});if(r.big)BIG[k]=r.big}catch(err){}if(ZOOM&&sheet==='zoom'){ZOOM.src=BIG[k]||ZOOM.src;ZOOM.wait=false;draw()}}}
 else if(a==='invimg'){const x=I.find(v=>v.n===b.dataset.n);if(!x)return;try{const cv=await invoiceCanvas(x);ZOOM={src:cv.toDataURL('image/jpeg',0.92),title:'فاتورة '+x.n};sheet='zoom';draw()}catch(err){toast('ما گدرت أسوي صورة الفاتورة.')}}
 else if(a==='zoomline'){const l=DR().lines[i];if(!l)return;ZOOM={src:l.big||l.img,title:l.ar||l.cn};sheet='zoom';draw()}
 else if(a==='sharefile'){if(FILE){const r=await shareFile(FILE.bytes,FILE.name,'application/pdf');if(r==='shared'){sheet='';FILE=null;draw()}else if(r==='download')toast('انحفظ الملف بالتنزيلات.')}}
 else if(a==='syncnow'){if(OUT.length)flush();else{await loadRemote();draw()}}
 else if(a==='cf-save'){let api_=$('cf-api').value.trim(),key=$('cf-key').value.trim();const pl=parseConnect(api_);if(pl){api_=pl.api;key=pl.key}else if(pl===false){toast('رابط الربط ناقص. انسخه كله مرة ثانية.');return}
  if(!/^https:\/\//.test(api_)||!key){toast('الصق رابط الربط كله، أو الرابط والمفتاح.');return}setCfg(api_,key);toast('دا أربط…');if(await loadRemote()){toast('انربط بالشيت.');go('home')}else toast('ما گدرت أوصل: '+syncErr)}
 else if(a==='reload'){setSync('loading');draw();if(await loadRemote())toast('تحدثت البيانات من الشيت.');draw()}
 else if(a==='item'){sel=b.dataset.k;if(view!=='item')from=view;go('item')}
 else if(a==='openinv'){selInv=b.dataset.n;go('invview')}
 else if(a==='newship'){SH.push(newDraft());ci=SH.length-1;step=1;draw();$('main').scrollTop=0}
 else if(a==='dropdraft'){const j=SH.findIndex(x=>!x.saved);if(j>=0)SH.splice(j,1);ci=-1;step=1;draw()}
 else if(a==='step'){step=+b.dataset.v;draw();$('main').scrollTop=0}
 else if(a==='fsec'){fsec=+b.dataset.v;draw()}
 else if(a==='newcust'){addc=true;retInv=b.dataset.v==='inv';if(view==='customers'){draw();$('main').scrollTop=0}else go('customers');const el=$('nc-name');if(el)el.focus()}
 else if(a==='nc-cancel'){addc=false;const back=retInv;retInv=false;if(back)go('invoice');else draw()}
 else if(a==='nc-save'){const n=$('nc-name').value.trim();if(!n){toast('اكتب اسم الزبون أول.');$('nc-name').focus();return}
  if(C.some(c=>!c.gone&&c.ar===n)){toast('اكو زبون بنفس الاسم.');$('nc-name').focus();return}
  const phn=DIG($('nc-ph').value).trim();if(phn&&!waNum(phn)){toast('رقم الهاتف مو صحيح. اكتبه مثل 0770 123 4567.');$('nc-ph').focus();return}
  C.push({en:'',ar:n,area:$('nc-area').value.trim(),z:$('nc-z').value,own:true,ph:phn,bal:Math.max(0,+$('nc-bal').value||0)});
  const id=C.length-1;commit([op.C(id)]);
  addc=false;const back=retInv;retInv=false;toast('انضاف '+n+'.');if(back){if(!D||D.editOf)D=newInv();setCu(id);go('invoice')}else draw()}
 else if(a==='payopen'){payc=i;dc=-1;ec=-1;refc=-1;draw();const el=$('pay'+i);if(el)el.focus()}
 else if(a==='paycancel'){payc=-1;draw()}
 else if(a==='refopen'){refc=i;payc=-1;dc=-1;ec=-1;draw();const el=$('ref'+i);if(el)el.focus()}
 else if(a==='refcancel'){refc=-1;draw()}
 else if(a==='refund'){const c=C[i],v=Math.round(+$('ref'+i).value||0),cr=Math.max(0,-c.bal);if(!(v>0)){toast('اكتب المبلغ اللي رجعته.');return}if(v>cr){toast('رصيده '+f0(cr)+' د.ع بس.');return}
  c.bal+=v;refc=-1;const pay={id:uid(),d:today(),cu:i,amt:-v,note:'رجّعت للزبون'};PAY.push(pay);commit([op.C(i),op.PAY(pay)]);draw();toast('انسجل إنك رجّعت '+f0(v)+' د.ع لـ '+c.ar+'.')}
 else if(a==='cedit'){ec=i;dc=-1;payc=-1;refc=-1;addc=false;draw();const el=$('ce-name');if(el)el.focus()}
 else if(a==='ce-cancel'){ec=-1;draw()}
 else if(a==='ce-save'){const c=C[i],n=$('ce-name').value.trim();if(!n){toast('اكتب اسم الزبون.');$('ce-name').focus();return}
  if(C.some((x,j)=>j!==i&&!x.gone&&x.ar===n)){toast('اكو زبون ثاني بنفس الاسم.');$('ce-name').focus();return}
  const phn=DIG($('ce-ph').value).trim();if(phn&&!waNum(phn)){toast('رقم الهاتف مو صحيح. اكتبه مثل 0770 123 4567.');$('ce-ph').focus();return}
  c.ar=n;c.en=$('ce-en').value.trim();c.area=$('ce-area').value.trim();c.z=$('ce-z').value;c.ph=phn;ec=-1;commit([op.C(i)]);draw();toast('انحفظ التعديل.')}
 else if(a==='cdel'){const c=C[i];if(c.bal){toast(c.bal>0?'عليه دين '+f0(c.bal)+' د.ع. صفّي حسابه أول وبعدين احذفه.':'إله رصيد '+f0(-c.bal)+' د.ع. صفّي حسابه أول وبعدين احذفه.');return}dc=i;ec=-1;draw()}
 else if(a==='cdel-no'){dc=-1;draw()}
 else if(a==='cdel-yes'){const c=C[i];c.gone=true;dc=-1;const dcu=D&&D.cu===i;if(dcu)D.cu=C.findIndex(x=>!x.gone);draw();undoToast('انحذف '+c.ar+'.',()=>{c.gone=false;if(dcu)D.cu=i;draw()},()=>commit([op.C(i)]))}
 else if(a==='saveShip')saveShip();
 else if(a==='pay'){const v=+$('pay'+i).value;if(!(v>0)){toast('اكتب مبلغ الدفعة أول.');const el=$('pay'+i);if(el)el.focus();return}
  C[i].bal-=v;payc=-1;const pay={id:uid(),d:today(),cu:i,amt:v,note:''};PAY.push(pay);commit([op.C(i),op.PAY(pay)]);draw();toast(C[i].bal<0?'انسجلت الدفعة، وصار إله رصيد '+f0(-C[i].bal)+' د.ع.':'انسجلت الدفعة.')}
 else if(a==='newinv'){if(!D||D.editOf)D=newInv();setCu(i);go('invoice')}
 else if(a==='addln'||a==='pickmore'){invPick=true;draw();$('main').scrollTop=0}
 else if(a==='invnext'){invPick=false;draw();$('main').scrollTop=0}
 else if(a==='padd'||a==='pq'){const k=b.dataset.k,p=prod(k);if(!p)return;let l=D.lines.find(x=>x.k===k);const dv=a==='pq'?+b.dataset.v:12;
  if(!l){if(dv<=0)return;l={k,q:0};D.lines.push(l)}
  const nq=Math.max(0,l.q+dv);if(dv>0&&nq>p.stock){toast('الموجود من '+p.ar+' '+dz(p.stock)+' بس.');if(!l.q)D.lines.splice(D.lines.indexOf(l),1);return}
  if(nq<=0)D.lines.splice(D.lines.indexOf(l),1);else l.q=nq;draw()}
 else if(a==='hold'){if(D&&D.editOf)return;const h=holdDraft();if(!h)return;const nm=(C[h.cu]||{ar:''}).ar;D=newInv();invPick=true;go('invoice');toast('انحفظت كفاتورة معلقة. ما نقصت من المخزن ولا انضافت لحساب '+nm+'.')}
 else if(a==='heldlist'){sheet='held';draw()}
 else if(a==='heldopen'){const h=(S.held||[]).find(x=>x.id===b.dataset.v);if(!h)return;let moved='';if(D.heldId!==h.id&&!D.editOf&&D.lines.some(l=>prod(l.k)&&l.q>0)){const o=holdDraft();if(o)moved='الفاتورة اللي جنت تسويها انحفظت هم كمعلقة.'}
  D={cu:C[h.cu]&&!C[h.cu].gone?h.cu:C.findIndex(c=>!c.gone),lines:h.lines.map(l=>({k:l.k,q:l.q,b:l.b||'',prDz:l.prDz})).filter(l=>prod(l.k)),disc:h.disc||0,paid:h.paid||0,debt:h.debt!=null?!!h.debt:!!(h.paid||0),dl:h.dl||{z:'',ctn:null,rate:null},cur:h.cur||'IQD',heldId:h.id};
  sheet='';invPick=false;draw();$('main').scrollTop=0;toast(C[h.cu]&&!C[h.cu].gone?(moved||'فتحت الفاتورة المعلقة. كمّلها وحفظها لما الزبون يثبت.'):'زبون هالفاتورة انحذف، اختار زبون ثاني.')}
 else if(a==='helddel'){const id=b.dataset.v,j=(S.held||[]).findIndex(x=>x.id===id);if(j<0)return;const h=S.held[j];S.held.splice(j,1);if(!S.held.length)sheet='';draw();
  undoToast('انحذفت الفاتورة المعلقة.',()=>{S.held=S.held||[];S.held.splice(Math.min(j,S.held.length),0,h);draw()},()=>commit([op.S()]))}
 else if(a==='stmt'){stc=i;go('stmt')}
 else if(a==='stshare'){const c=C[stc];if(!c)return;busy='pdf';draw();try{const bytes=await reportPdf($('stbody'),'كشف حساب · '+c.ar,today()+' · '+S.biz);busy='';FILE={bytes,name:'كشف حساب '+c.ar+' '+today()+'.pdf'};const r=await shareFile(bytes,FILE.name,'application/pdf');if(r==='tap'||r==='download'){sheet='file'}draw()}catch(err){busy='';draw();toast('ما گدرت أسوي الـPDF.')}}
 else if(a==='rm'){const ln=D.lines.splice(i,1)[0];draw();const p=ln&&prod(ln.k);undoToast('شلت '+(p?p.ar:'المادة')+' من الفاتورة.',()=>{D.lines.splice(Math.min(i,D.lines.length),0,ln);draw()})}
 else if(a==='lnreset'){D.lines[i].prDz=null;draw()}
 else if(a==='qty'){D.lines[i].q=Math.max(0,D.lines[i].q+(+b.dataset.v));draw()}
 else if(a==='cur'){D.cur=b.dataset.v;draw()}
 else if(a==='lang'){S.lang=b.dataset.v;commit([op.S()]);draw()}
 else if(a==='smode'){DR().mode=b.dataset.v;draw()}
 else if(a==='dlz'){D.dl={z:b.dataset.v,ctn:null,rate:null};draw()}
 else if(a==='rp'){rp=b.dataset.v;draw();$('main').scrollTop=0;countUp($('main'))}
 else if(a==='per'){per=b.dataset.v;draw();countUp($('main'))}
 else if(a==='ipr'){ipr=b.dataset.v;draw();countUp($('main'))}
 else if(a==='isec'){isec=+b.dataset.v;draw();countUp($('main'))}
 else if(a==='rpshare'){busy='pdf';draw();try{const tab=({items:'المواد'+(isec>=0?' · '+S.secs[isec]:''),stock:'المخزن',sales:'المبيعات',profit:'الأرباح',cust:'الزبائن',ship:'الحاويات'})[rp];const bytes=await reportPdf($('rpbody'),'تقرير '+tab+' · '+S.biz,today()+(rp==='sales'||rp==='profit'?' · '+(per==='m'?monthName():'كل الفترة'):rp==='items'?' · المبيع: '+IPR[ipr]:''));busy='';FILE={bytes,name:'تقرير '+tab+' '+today()+'.pdf'};sheet='file';draw()}catch(err){busy='';draw();toast('ما گدرت أسوي PDF للتقرير: '+(err.message||err))}}
 else if(a==='ajdir'){adj.dir=+b.dataset.v;draw()}
 else if(a==='ajsave'){const p=prod(adj.k),n=Math.round(+adj.q||0);if(!p||!(n>0)){toast('اكتب عدد القطع.');return}
  if(adj.dir<0&&n>p.stock){toast('الموجود بس '+f0(p.stock)+' قطعة.');return}
  const before=lowMap([p.k]);if(adj.dir<0)take(p,n);else addStock(p,n);
  const mv={id:uid(),d:today(),k:p.k,q:adj.dir*n,why:adj.why,aj:true};M.unshift(mv);commit([op.P(p.k),op.M(mv)]);notifyLow(before);
  adj.q='';toast('انحفظ. صار الموجود '+f0(p.stock)+' قطعة.');draw()}
 else if(a==='saveinv')saveInv(b.dataset.v==='wa');
 else if(a==='sendwa'){const x=I.find(v=>v.n===b.dataset.n);if(x)sendWa(x)}
 else if(a==='npsave')saveNewProd();
 else if(a==='waretry'){if(W)sendWa(W.x)}
 else if(a==='waimg'){if(!W||!W.img)return;const t=waText(W.x);try{navigator.clipboard&&navigator.clipboard.writeText(t).catch(()=>{})}catch(e){}const r=await shareFile(W.img,W.x.n+'.jpg','image/jpeg',t);if(r==='shared'){sheet='';W=null;draw()}else if(r==='download')toast('نزلت صورة الفاتورة والرسالة انتسخت. دزهن من الواتساب.');else if(r==='tap')toast('اضغط مرة ثانية.')}
 else if(a==='ext'){EX.t=b.dataset.v;exRead();draw()}
 else if(a==='exsave'){exRead();const n=Math.round(+EX.amt||0);if(!(n>0)){toast('اكتب مبلغ المصروف.');return}if(EX.k!=='i'&&!EX.t){toast('اختار نوع المصروف.');return}
  const nt=String(EX.note||'').trim(),inc=EX.k==='i';if(inc&&!nt){toast('اكتب ملاحظة: منين إجت الفلوس؟');return}
  const r={id:uid(),d:EX.d||today(),cu:inc?-2:-1,amt:n,note:inc?nt:EX.t+(nt?EXSEP+nt:'')};PAY.push(r);commit([op.PAY(r)]);EX.amt='';EX.note='';draw();okFx(inc?'انحفظ الدخل':'انحفظ المصروف')}
 else if(a==='exk'){exRead();EX.k=b.dataset.v;draw()}
 else if(a==='exdel'){const r=PAY.find(p=>p.id===b.dataset.id&&(isExRow(p)||isInRow(p)));if(!r||!(+r.amt>0))return;const a0=r.amt,n0=r.note;r.amt=0;r.note=EXDEL+f0(a0)+EXSEP+n0;draw();
  undoToast((isInRow(r)?'انحذف دخل ':'انحذف مصروف ')+f0(a0)+' د.ع.',()=>{r.amt=a0;r.note=n0;draw()},()=>commit([op.PAY(r)]))}
 else if(a==='etadd'){const el=$('et-new'),v=el&&el.value.trim();if(!v)return;const T=expT().slice();if(T.includes(v)){toast('هالنوع موجود.');return}T.push(v);S.expT=T;commit([op.S()]);draw()}
 else if(a==='etdel'){const T=expT().slice();if(T.length<=1){toast('لازم يبقى نوع واحد على الأقل.');return}const [g]=T.splice(+b.dataset.v,1);S.expT=T;if(EX.t===g)EX.t='';commit([op.S()]);draw();toast('انحذف نوع '+g+'. المصاريف القديمة بهالنوع تبقى.')}
 else if(a==='rper'){rper=b.dataset.v;roff=0;draw();countUp($('main'))}
 else if(a==='rnav'){roff=Math.min(0,roff+(+b.dataset.v));draw();countUp($('main'))}
 else if(a==='payvoidask'){VPAY=b.dataset.id;sheet='payvoid';draw()}
 else if(a==='payvoidyes'){voidPay(b.dataset.id)}
 else if(a==='payk'){D.debt=!!b.dataset.v;if(!D.debt)D.paid=0;draw()}
 else if(a==='waand'||a==='waandpick'){if(!W||!W.img||!AND)return;try{AND.sendWa(bytesB64(W.img),W.x.n+'.jpg',W.ph,waText(W.x),a==='waand'?'auto':'sheet');setTimeout(()=>{sheet='';W=null;draw()},400)}catch(e){toast('ما گدرت أفتح الواتساب: '+(e.message||e))}}
 else if(a==='apkup'){if(AND&&APK)AND.update(APK.url)}
 else if(a==='apklater'){APK=null;sessionStorage.setItem('gz.apkSkip','1');draw()}
 else if(a==='toapk'){toApk()}
 else if(a==='wadone'){setTimeout(()=>{sheet='';W=null;draw()},300)}
 else if(a==='sharepdf'){const x=I.find(v=>v.n===b.dataset.n);if(!x)return;try{const ready=PDFC[x.n];const bytes=ready||(PDFC[x.n]=await invoicePdf(x));const r=await shareFile(bytes,x.n+'.pdf','application/pdf');if(r==='tap'||(!ready&&r==='download')){FILE={bytes,name:x.n+'.pdf'};sheet='file';draw()}}catch(err){toast('ما گدرت أشارك الـPDF.')}}
 else if(a==='voidask'){selInv=b.dataset.n;sheet='void';draw()}
 else if(a==='appup'){b.disabled=true;appUp()}
 else if(a==='retask'){selInv=b.dataset.n;sheet='ret';draw()}
 else if(a==='editinv')startEdit(b.dataset.n);
 else if(a==='editcancel'){const n=D&&D.editOf;D=newInv();if(n&&I.some(v=>v.n===n)){selInv=n;go('invview')}else go('invoice');if(n)toast('تركت التعديل. الفاتورة '+n+' بقت مثل ما هي.')}
 else if(a==='rqall'){const el=$('rq'+i);if(el){el.value=b.dataset.v;rqSum()}}
 else if(a==='retsave')retSave(b.dataset.n);
 else if(a==='voidyes')voidInv(b.dataset.n);
 else if(a==='shipdelask'){const sh=SH.find(x=>x.saved&&x.id===b.dataset.id);if(!sh)return;const s=shipSold(sh);if(s>0){toast('طلع من هالحاوية '+f0(s)+' قطعة بفواتير أو جرد. ألغِ الفواتير أول، بعدين احذفها.');return}DELSH=sh.id;sheet='shipdel';draw()}
 else if(a==='shipdelyes'){sheet='';delShip(b.dataset.id)}
 else if(a==='push')enablePush();
 else if(a==='pushtest'){if(busy)return;busy='push';b.disabled=true;
  try{const r=await api('testpush',{later:1,dev:devId()});if(r.ok&&r.later){toast('سكّر التطبيق هسه. إشعار التجربة يوصل خلال دقيقة تقريباً.');clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').classList.remove('on'),8000)}else toast(r.ok?'انرسل إشعار تجربة.':(r.err||'ما انرسل.'))}catch(err){
   try{await showLocal('غزالة بيوتي',{body:'الإشعارات شغالة على هالموبايل ✓',tag:'test'});toast('هذا إشعار من الموبايل. إشعارات Firebase: '+err.message)}catch(e2){toast(err.message)}}
  setTimeout(()=>{busy='';b.disabled=false},3000)}
}
/* 1 منع الحفظ مرتين: ضغطتين ورا بعض على نفس زر الحفظ، الثانية تنهمل */
const ONCE=new Set(['editinv','saveinv','saveShip','hold','nc-save','ce-save','pay','refund','payvoidyes','voidyes','retsave','shipdelyes','ajsave','exsave','npsave','cf-save','etadd','cdel-yes','helddel']);
/* 2 الأزرار اللي تنتظر (PDF، الخادم): تتغير بنفس اللحظة وتطلع دائرة تحميل */
const SLOW=new Set(['sharepdf','stshare','rpshare','sharefile','waimg','push','pushtest','invimg','reload','syncnow']);
let lastTap={a:'',t:0};
ph.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]'),a=b&&!e.target.closest('[data-go]')?b.dataset.act:'';
 if(a&&ONCE.has(a)){const now=Date.now();if(lastTap.a===a&&now-lastTap.t<1200)return;lastTap={a,t:now}}
 const slow=a&&SLOW.has(a)&&b.tagName==='BUTTON';
 if(slow){if(b.classList.contains('wait'))return;b.classList.add('wait');b.setAttribute('aria-busy','true')}
 try{await onTap(e)}finally{if(slow&&b.isConnected){b.classList.remove('wait');b.removeAttribute('aria-busy')}}
});

let DELSH='';
/* القطع اللي طلعت من الحاوية (فواتير أو جرد) */
function shipSold(sh){const by={};sh.lines.forEach(l=>{if(l.to)by[l.to]=(by[l.to]||0)+qty(l)});let s=0;
 Object.entries(by).forEach(([k,q])=>{const p=prod(k),b=p&&(p.b||[]).find(x=>x.id===sh.id);if(b)s+=Math.max(0,q-b.q)});return s}
function delShip(id){
 const sh=SH.find(x=>x.saved&&x.id===id);if(!sh)return;if(shipSold(sh)>0){toast('طلع من هالحاوية قطع بفواتير. ألغِ الفواتير أول.');return}
 const keys=[...new Set(sh.lines.map(l=>l.to).filter(Boolean))],gp=[],touched=[];
 keys.forEach(k=>{const p=prod(k);if(!p)return;const b=(p.b||[]).find(x=>x.id===sh.id);if(b){p.stock-=b.q;p.b=p.b.filter(x=>x!==b)}
  if(!(p.b||[]).length){p.stock=0;p.minDz=0;gp.push(k)}touched.push(k)});
 const opP=op.P(...touched);
 S.gone=S.gone||{};S.gone.p=[...new Set([...(S.gone.p||[]),...gp])];S.gone.sh=[...new Set([...(S.gone.sh||[]),sh.id])];
 P=P.filter(p=>!gp.includes(p.k));SH=SH.filter(x=>x!==sh);
 const j=SH.findIndex(x=>!x.saved);ci=j>=0?j:SH.length-1;
 const n=sh.lines.reduce((s,l)=>s+qty(l),0),mv={id:uid(),d:today(),k:'',q:-n,why:'انحذفت الحاوية '+sh.id+'، '+sh.lines.length+' مواد'};M.unshift(mv);
 commit([opP,op.M(mv),op.S()]);draw();toast('انحذفت الحاوية '+sh.id+' وموادها من المخزن.')}
function saveShip(){
 const sh=DR();if(!sh||sh.saved)return;
 if(!sh.id){toast('اكتب رقم الحاوية بالخطوة 1.');step=1;draw();return}
 if(SH.some(x=>x!==sh&&x.saved&&x.id===sh.id)){toast('هالحاوية انحفظت قبل، فما أحفظها مرتين.');return}
 if(sh.mode==='cat'){const ui=sh.lines.findIndex(l=>!l.cat);if(ui>=0){toast('اختار نوع الشحن لـ '+(sh.lines[ui].ar||sh.lines[ui].cn)+' أول.');const el=$('lcat'+ui);if(el)el.focus();return}
  const g=catGroups(sh).find(g=>g.L.length&&!(+sh.cr[g.id]>0));if(g){toast('اكتب سعر المتر المكعب لـ '+g.n+' أول.');step=4;draw();const el=$('cr-'+g.id);if(el)el.focus();return}}
 else if(!(+sh.costs[0].a>0)){toast('اكتب سعر المتر المكعب أول.');step=4;draw();return}
 const miss=sh.lines.findIndex(l=>!String(l.ar||'').trim());
 if(miss>=0){toast('اكتب الاسم العربي لـ '+sh.lines[miss].cn+' أول.');const el=$('nar'+miss);if(el)el.focus();return}
 sh.lines.forEach((l,j)=>{let k=lineKey(sh,j),n=1;while(P.some(p=>p.k===k))k=lineKey(sh,j)+'.'+(++n);l.to=k});
 if(S.gone){S.gone.sh=(S.gone.sh||[]).filter(x=>x!==sh.id);S.gone.p=(S.gone.p||[]).filter(k=>!sh.lines.some(l=>l.to===k))}
 const rr=calc(sh),touched=new Set(),newPH={};
 sh.lines.forEach((l,j)=>{const o=rr.out[j],q=qty(l);
  const p={k:l.to,ar:String(l.ar).trim(),en:'',pc:l.pc,stock:q,sec:l.sec||0,alias:[],b:[{id:sh.id,d:sh.date||today(),q,cost:{g:o.g,s:o.s,t:o.g+o.s}}]};P.push(p);touched.add(p.k);
  if(l.img){PH[p.k]=l.img;newPH[p.k]=l.big?{t:l.img,b:l.big}:l.img;if(l.big)BIG[p.k]=l.big}});
 S.cny=sh.cny;S.iqd=sh.iqd;if(sh.mode!=='cat')S.cbmRate=sh.costs[0].a;else{S.cr={...S.cr,...Object.fromEntries(Object.entries(sh.cr).filter(([k,v])=>+v>0))};S.com=+sh.com||0}
 sh.saved=true;justSaved=true;if(!sh.date)sh.date=today();
 const mv={id:uid(),d:today(),k:'',q:sh.lines.reduce((s,l)=>s+qty(l),0),why:'انحفظت الحاوية '+sh.id+'، '+sh.lines.length+' مواد'};M.unshift(mv);
 /* 3 الحاوية نفسها تنحفظ أول وحدها، والصور بعدها على دفعات صغيرة (حوالي مليون حرف كل دفعة) */
 commit([op.SH(sh),op.P(...touched),op.M(mv),op.S()]);
 {let part={},size=0;Object.entries(newPH).forEach(([k,v])=>{const n=typeof v==='string'?v.length:(v.t||'').length+(v.b||'').length;if(size&&size+n>1000000){commit([op.PH(part)]);part={};size=0}part[k]=v;size+=n});if(size)commit([op.PH(part)])}
 savePhotos();
 draw();$('main').scrollTop=0;toast('انحفظت. المخزن والكلفة تحدثوا.');okFx('انحفظت الحاوية');
}
function saveInv(viaWa){
 if(busy)return;
 const L=D.lines.filter(l=>prod(l.k)&&l.q>0),cu=C[D.cu],wn=waNum(cu.ph);
 if(!L.length){toast('الفاتورة ما بيها ولا مادة. اكتب عدد القطع أول.');return}
 if(viaWa&&!wn){toast('ما محفوظ رقم واتساب صحيح لـ '+cu.ar+'. صلّحه من الزبائن، أو استعمل مشاركة PDF.');return}
 if(D.editOf&&!edOld()){toast('الفاتورة '+D.editOf+' انلغت أو انعدلت من قبل، فما ينحفظ هالتعديل.');return}
 const need={};L.forEach(l=>{const key=l.k+'\u0001'+(l.b||'');need[key]=(need[key]||0)+l.q});
 for(const key in need){const [k,bid]=key.split('\u0001');if(edAvail(prod(k),bid)<need[key]){toast('ماكو كمية كافية من '+prod(k).ar+(bid?' بالدفعة '+bid:'')+'. الموجود '+f0(edAvail(prod(k),bid))+' قطعة.');return}}
 const old=edOld(),pref={},moves=[],keys=[...new Set(L.map(l=>l.k))],before=lowMap(keys);
 /* تعديل: القديمة تنلغي هسه بس (وقت الحفظ). بضاعتها ترجع لدفعاتها، وحسابها ينشال كله. الواصل ما يبقى رصيد لأنه انتقل للجديدة (vc=0) */
 if(old){old.lines.forEach(l=>{const p=prod(l.k),n=netQ(l);if(!p||n<=0)return;const pl=partsLeft(l);giveBack(p,pl);(pref[l.k]=pref[l.k]||[]).push(...pl.map(y=>({...y})));keys.push(p.k);const mv={id:uid(),d:today(),k:p.k,q:n,why:'تعديل فاتورة '+old.n};moves.push(mv);M.unshift(mv)});
  if(C[old.cu])C[old.cu].bal-=old.tot-old.paid-retVal(old);old.void=true;old.vc=0;delete IMGC[old.n];delete PDFC[old.n]}
 const x=draftInv(old);if(old)old.lines[0].ed=x.n;
 L.forEach((l,j)=>{const parts=takePref(prod(l.k),l.q,l.b,pref[l.k]);x.lines[j].parts=parts;x.lines[j].c=parts.reduce((s,y)=>s+y.q*y.c,0)/l.q;const mv={id:uid(),d:x.d,k:l.k,q:-l.q,why:'فاتورة '+x.n+' '+cu.ar};moves.push(mv);M.unshift(mv)});
 if(D.heldId)S.held=(S.held||[]).filter(h=>h.id!==D.heldId);
 I.unshift(x);S.invSeq=(+S.invSeq||0)+1;cu.bal+=x.tot-x.paid;
 commit([old?op.I(old,x):op.I(x),op.P(...new Set(keys)),old?op.C(D.cu,old.cu):op.C(D.cu),op.M(...moves),op.S()]);notifyLow(before);
 const keepCu=D.cu;D=newInv();setCu(keepCu);D.dl={z:'',ctn:null,rate:null};
 selInv=x.n;
 if(viaWa)sendWa(x,true);go('invview');
 if(old)toast('انحفظ التعديل. الفاتورة '+old.n+' صارت معدّلة، والصحيحة هي '+x.n+'.'+(viaWa?'':' اضغط مشاركة PDF حتى تدزها.'));
 else if(!viaWa) toast('انحفظت الفاتورة '+x.n+'. اضغط مشاركة PDF حتى تدزها.');
 okFx('انحفظت الفاتورة');
 invoicePdf(x).then(bts=>{PDFC[x.n]=bts}).catch(()=>{});if(!viaWa)invoiceJpg(x).then(bts=>{IMGC[x.n]=bts}).catch(()=>{});
}
async function sendWa(x,afterNav){
 const c=C[x.cu],wn=waNum(c&&c.ph);if(!wn){toast('ما محفوظ رقم واتساب صحيح لهالزبون.');return}
 W={x,ph:wn,name:c.ar,img:IMGC[x.n]||null,err:''};if(afterNav)pendSheet='wa';else{sheet='wa';draw()}
 if(W.img)return;
 try{const bytes=IMGC[x.n]||(IMGC[x.n]=await invoiceJpg(x));if(W&&W.x===x){W.img=bytes;draw()}}
 catch(e){if(W&&W.x===x){W.err='ما گدرت أسوي صورة الفاتورة';draw()}}
}
/* تعديل فاتورة محفوظة: يفتح نسخة منها (اللي بقى بعد المرتجع) بنفس الزبون والأسعار والخصم والتوصيل والعملة، والواصل ينتقل.
   القديمة ما تتغير لحد ما تنحفظ الجديدة */
function startEdit(n){const x=I.find(v=>v.n===n);if(!x||x.void)return;
 let moved='';if(D&&!D.editOf&&D.lines.some(l=>prod(l.k)&&l.q>0)){const o=holdDraft();if(o)moved=' الفاتورة اللي جنت تسويها انحفظت كمعلقة.'}
 const lost=x.lines.filter(l=>netQ(l)>0&&!prod(l.k)).length;
 const lines=x.lines.filter(l=>netQ(l)>0&&prod(l.k)).map(l=>{const same=Math.abs(sellOf(prod(l.k))-(+l.pr||0))<1e-6;return {k:l.k,q:netQ(l),b:'',prDz:same?null:(+l.pr||0)*12}});
 const paidWas=x.dp?Math.max(0,(+x.paid||0)-dlTot(x.dl)):(+x.paid||0),cg=!C[x.cu]||C[x.cu].gone;
 D={cu:cg?C.findIndex(c=>!c.gone):x.cu,lines,disc:Math.max(0,Math.round(effDisc(x))),paid:paidWas,paidWas,debt:true,dl:x.dl&&x.dl.z?{z:x.dl.z,ctn:x.dl.ctn,rate:x.dl.rate}:{z:'',ctn:null,rate:null},cur:x.cur||'IQD',editOf:x.n,editD:x.d,rate:+x.rate||null};
 sheet='';invPick=false;go('invoice');
 toast((cg?'زبون هالفاتورة انحذف، اختار زبون ثاني. ':'')+'فتحت نسخة من الفاتورة '+x.n+'. عدّلها واحفظها.'+(lost?' '+nW(lost,'m')+' انحذفت من المخزن فما انضافت.':'')+moved)}
/* الإرجاع الجزئي: يقرا عدد القطع من شاشة الإرجاع */
function rqRead(x){const out=[];let bad='';x.lines.forEach((l,j)=>{const el=$('rq'+j);if(!el||String(el.value).trim()==='')return;const q=+el.value,p=prod(l.k)||{ar:l.k};
  if(!(q>=0)||Math.floor(q)!==q)bad='عدد القطع لازم يكون رقم صحيح.';else if(q>netQ(l))bad='من '+p.ar+' بالفاتورة '+f0(netQ(l))+' قطعة بس.';else if(q>0)out.push({j,q})});return {out,bad}}
function rqVal(x,j,q){const l=x.lines[j];return Math.round(q*(+l.pr||0)*discF(x))}
function rqSum(){const x=I.find(v=>v.n===selInv),el=$('rqsum');if(!x||!el)return;const r=rqRead(x);el.textContent=r.bad||('قيمة المرتجع: '+f0(r.out.reduce((s,o)=>s+rqVal(x,o.j,o.q),0))+' د.ع')}
function retSave(n){
 const x=I.find(v=>v.n===n);if(!x||x.void)return;
 const r=rqRead(x);if(r.bad){toast(r.bad);return}if(!r.out.length){toast('اكتب عدد القطع اللي رجعت أول.');return}
 /* إذا رجع كل اللي بقى بالفاتورة، هي إلغاء */
 if(x.lines.every((l,j)=>{const o=r.out.find(y=>y.j===j);return netQ(l)===(o?o.q:0)})){voidInv(n);return}
 const id=uid(),d=today(),keys=[],moves=[];let v=0;
 r.out.forEach(o=>{const l=x.lines[o.j],p=prod(l.k),parts=retParts(l,o.q),val=rqVal(x,o.j,o.q);
  (l.rt||(l.rt=[])).push({id,d,q:o.q,v:val,p:parts});v+=val;
  if(p){giveBack(p,parts);keys.push(p.k)}const mv={id:uid(),d,k:l.k,q:o.q,why:'مرتجع من فاتورة '+x.n};moves.push(mv);M.unshift(mv)});
 if(C[x.cu])C[x.cu].bal-=v;delete IMGC[x.n];delete PDFC[x.n];
 commit([op.I(x),op.P(...new Set(keys)),op.C(x.cu),op.M(...moves)]);sheet='';draw();
 toast('انحفظ الإرجاع. رجعت '+f0(r.out.reduce((s,o)=>s+o.q,0))+' قطعة للمخزن، وانشال '+f0(v)+' د.ع من حساب '+((C[x.cu]||{}).ar||'الزبون')+'.')}
function voidInv(n){
 const x=I.find(v=>v.n===n);if(!x||x.void)return;
 const keys=[],moves=[];
 x.lines.forEach(l=>{const p=prod(l.k),n=netQ(l);if(!p||n<=0)return;giveBack(p,partsLeft(l));keys.push(p.k);const mv={id:uid(),d:today(),k:p.k,q:n,why:'إلغاء فاتورة '+x.n};moves.push(mv);M.unshift(mv)});
 /* 5 الواصل يبقى رصيد للزبون، ويگدر يشيله من الزبائن إذا رجّعله الفلوس */
 const keep=shopPaid(x);if(C[x.cu])C[x.cu].bal-=x.tot-x.paid+keep-retVal(x);x.void=true;x.vc=1;delete IMGC[x.n];delete PDFC[x.n];
 commit([op.I(x),op.P(...keys),op.C(x.cu),op.M(...moves)]);sheet='';draw();toast(keep>0?'انلغت الفاتورة، والواصل '+f0(keep)+' د.ع بقى رصيد للزبون.':'انلغت الفاتورة.');
}

ph.addEventListener('change',async e=>{
 const t=e.target;
 if(t.id==='xfile'){const f=t.files&&t.files[0];t.value='';if(f)importFile(f);return}
 if(t.id==='pfile'){const f=t.files&&t.files[0];t.value='';if(f)importPdf(f);return}
 if(t.id==='npimg'){const f=t.files&&t.files[0];t.value='';if(!f)return;npRead();try{const u=await thumb(f,240),bg=await bigPic(f);NPI={t:u,b:bg||''};draw()}catch(err){toast('ما گدرت أقرا الصورة.')}return}
 if(t.id==='pimg'){const f=t.files&&t.files[0];t.value='';if(!f)return;try{const u=await thumb(f,240),bg=await bigPic(f);PH[sel]=u;if(bg)BIG[sel]=bg;savePhotos();commit([op.PH({[sel]:bg?{t:u,b:bg}:u})]);draw();toast('انحفظت الصورة.')}catch(err){toast('ما گدرت أقرا الصورة.')}return}
 const f=t.dataset.f;if(!f)return;
 const j=f.indexOf('.'),k=f.slice(0,j),rest=f.slice(j+1);const v=t.value;
 const [x,y]=rest.split('.');const sh=DR();let save=null;
 if(k==='s'){if(x==='biz'||x==='bizEn'||x==='phone'){S[x]=x==='phone'?DIG(v).trim():v.trim()}else{const n=+v;if(['cny','iqd','cbmRate'].includes(x)?n>0:n>=0)S[x]=n;else toast('الرقم لازم يكون أكبر من صفر.')}save=[op.S()]}
 else if(k==='sh'){if(+v>0)sh[x]=+v;else toast('الرقم لازم يكون أكبر من صفر.')}
 else if(k==='shid'){sh.id=v.trim()}
 else if(k==='shdate'){sh.date=v}
 else if(k==='catn'){const c=catBy(x);if(c&&v.trim())c.n=v.trim();else toast('اكتب اسم النوع.');save=[op.S()]}
 else if(k==='scr'){if(v===''||+v>=0)S.cr[x]=v===''?'':+v;save=[op.S()]}
 else if(k==='scom'){if(+v>=0&&+v<100)S.com=+v||0;save=[op.S()]}
 else if(k==='cr'){if(v===''||+v>=0)sh.cr[x]=v===''?'':+v}
 else if(k==='co'){sh.co=sh.co||{};sh.co[x]=v===''?'':Math.max(0,+v||0)}
 else if(k==='com'){if(+v>=0&&+v<100)sh.com=+v||0;else toast('العمولة نسبة بين 0 و100.')}
 else if(k==='lcat'){sh.lines[+x].cat=v}
 else if(k==='cost'){if(+v>=0)sh.costs[+x].a=+v}
 else if(k==='cbm'){if(+v>0)sh.lines[+x].cbm=+v;else toast('الحجم لازم يكون أكبر من صفر.')}
 else if(k==='nar'){sh.lines[+x].ar=v;saveLocal();return}
 else if(k==='link'){sh.lines[+x].to=v===''?'':P[+v].k}
 else if(k==='lsec'){sh.lines[+x].sec=+v}
 else if(k==='pmin'){const p=prod(rest);if(p){if(v==='')p.minDz=null;else if(+v>=0)p.minDz=Math.round(+v);else toast('الحد لازم يكون صفر أو أكثر.');save=[op.P(p.k)]}}
 else if(k==='psec'){const p=prod(rest);if(p){p.sec=+v;save=[op.P(p.k)]}}
 else if(k==='sname'){if(v.trim())S.secs[+x]=v.trim();save=[op.S()]}
 else if(k==='pname'){const p=prod(rest);if(p&&v.trim()){p.ar=v.trim();save=[op.P(p.k)]}}
 else if(k==='pen'){const p=prod(rest);if(p){p.en=v.trim();save=[op.P(p.k)]}}
 else if(k==='ex'){EX[x]=v;return}
 else if(k==='expt'){const T=expT().slice();if(v.trim()){const old0=T[+x];T[+x]=v.trim();S.expT=T;if(EX.t===old0)EX.t=T[+x];save=[op.S()]}}
 else if(k==='bcost'){const key=rest.slice(rest.indexOf('.')+1),p=prod(key),b=p&&(p.b||[])[+x],n=+v;if(b&&v!==''&&n>=0){const sh0=Math.min(b.cost.s||0,n);b.cost={g:n-sh0,s:sh0,t:n,m:1};save=[op.P(p.k)];toast('انحفظت الكلفة. الفواتير الجاية والتقارير تحسب عليها، والفواتير القديمة تبقى على كلفتها.')}else toast('اكتب الكلفة رقم صفر أو أكثر.')}
 else if(k==='sell'){const p=prod(rest);if(p){p.sellDz=v===''?null:Math.max(0,+v||0);save=[op.P(p.k)]}}
 else if(k==='d'){if(x==='cu')setCu(+v);else D[x]=Math.max(0,+v||0)}
 else if(k==='dl'){D.dl[x]=v===''?null:x==='ctn'?Math.max(1,Math.round(+v||1)):Math.max(0,+v||0)}
 else if(k==='dlv'){if(+v>=0&&v!==''){S.dlv[x]=+v;save=[op.S()]}else toast('اكتب سعر التوصيل.')}
 else if(k==='ln'){if(x==='k'){D.lines[+y].k=P[+v].k;D.lines[+y].b='';D.lines[+y].prDz=null}else if(x==='b')D.lines[+y].b=v;else if(x==='p')D.lines[+y].prDz=v===''?null:Math.max(0,+v||0);else D.lines[+y].q=Math.max(0,Math.round(+v||0))}
 else if(k==='aj'){if(x==='k')adj.k=P[+v].k;else adj[x]=v}
 if(save)commit(save);
 draw();
});
ph.addEventListener('keydown',e=>{const t=e.target;if(e.key==='Enter'&&t.id&&t.id.startsWith('pay')){e.preventDefault();const b=t.parentNode.querySelector('[data-act="pay"]');if(b)b.click()}});
ph.addEventListener('input',e=>{const id=e.target.id;if(/^rq\d+$/.test(id)){rqSum();return}if(/^(nc|ce)-ph$/.test(id)){const h=$(id+'-h');if(h&&h.classList.contains('bad'))phHint(e.target);return}if(id==='q'||id==='cq'||id==='iq'){if(id==='q')q=e.target.value;else if(id==='iq')iq=e.target.value;else cq=e.target.value;const v=e.target.value;draw();const el=$(id);if(el){el.focus();el.setSelectionRange(v.length,v.length)}}});
/* الرقم يتفحص لما تطلع من الحقل، مو بس بالحفظ. الأرقام العربية تصير إنكليزية */
function phHint(el){const h=$(el.id+'-h');if(!h)return;const v=el.value.trim(),w=v?waNum(v):'';h.className='phh'+(v?(w?' ok':' bad'):'');h.innerHTML=!v?'':w?'واتساب: <span class="ltr">'+esc(waShow(w))+'</span>':'الرقم مو صحيح. اكتبه مثل 0770 123 4567.'}
ph.addEventListener('focusout',e=>{const el=e.target;if(!el||!/^(nc|ce)-ph$/.test(el.id||''))return;const v=DIG(el.value).trim();if(v!==el.value)el.value=v;phHint(el)});
addEventListener('hashchange',async()=>{if(navNote())goBack=true;const c=readConnectHash();if(c===false){toast('رابط الربط ناقص. انسخه كله مرة ثانية.');return}if(c){route();if(await loadRemote()){toast('انربط بالشيت.');draw()}return}route()});

async function importFile(file){
 ensureDraft();if(DR().saved){SH.push(newDraft());ci=SH.length-1}
 busy='جاري قراءة الشيت والصور…';step=1;draw();
 try{const d=await readXlsx(file);const sh=DR();
  const old=SH.find(x=>x.saved&&(d.id?normK(d.id)===normK(x.id):x.file===d.file)&&x.lines.length===d.lines.length&&x.lines.every((l,j)=>normK(l.cn)===normK(d.lines[j].cn)&&+l.pc===+d.lines[j].pc&&+l.ctn===+d.lines[j].ctn));
  if(old){const o={};old.lines.forEach((l,j)=>{const k=l.to,n=d.lines[j];if(!k||!prod(k)||PH[k]||!n.img)return;PH[k]=n.img;if(n.big)BIG[k]=n.big;o[k]=n.big?{t:n.img,b:n.big}:n.img});
   const n=Object.keys(o).length;if(n){savePhotos();commit([op.PH(o)])}
   busy='';draw();toast(n?'هالحاوية '+old.id+' محفوظة قبل. رجعت منها صور '+nW(n,'m')+' ما جان بيها صورة.':'هالحاوية '+old.id+' محفوظة قبل، وكل موادها بيها صور.');return}
  Object.assign(sh,d,{saved:false,mode:'cat',cr:{...S.cr},com:S.com,co:{},cny:S.cny,iqd:S.iqd,pdf:null});sh.costs=[{n:'سعر المتر المكعب لحد بغداد',a:S.cbmRate,cur:'USD',per:'cbm'}];
  sh.lines.forEach(l=>{const G=prevOf(l.cn),nm=[...new Set(G.map(p=>normK(p.ar)))];if(G.length){l.sec=G[G.length-1].sec;if(!String(l.ar||'').trim()&&nm.length===1)l.ar=G[G.length-1].ar}});
  busy='';draw();toast('انقرا الشيت: '+sh.lines.length+' مواد'+(sh.lines.some(l=>l.img)?' ويا صورهن.':'.'))}
 catch(err){busy='';draw();toast(err.message||'ما گدرت أقرا الملف.')}
}
async function importPdf(file){
 ensureDraft();const sh=DR();if(sh.saved||!sh.lines.length){toast('ارفع شيت الإكسل أول، وبعدين ملف الـPDF.');go('import');return}
 toast('جاري قراءة ملف الأسعار…');
 try{const x=await readShipPdf(file);if(x.empty){toast('الملف صورة بدون كتابة، فما گدرت أقرا الأرقام. اكتبها بإيدك.');return}
  if(!x.found){toast('ما لگيت أسعار بالملف. اكتبها بإيدك.');return}
  applyShip(sh,x,file.name);step=4;if(view!=='import')go('import');else draw();toast(x.ok?'انقرا ملف الأسعار والأرقام تطابق.':'انقرا ملف الأسعار. راجع الأرقام، مو كلها طابقت.')}
 catch(e){toast(e&&e.name==='PasswordException'?'الملف مقفول بكلمة سر.':(e.message&&/قارئ/.test(e.message)?e.message:'ما گدرت أقرا ملف الـPDF. اكتب الأرقام بإيدك.'))}
}
/* ملف مشارك من الواتساب للتطبيق */
async function takeShared(){
 if(AND){try{if(!AND.hasFile())return;const name=AND.fileName()||'file';const r=await fetch('https://ghazala.native/shared',{cache:'no-store'});if(!r.ok)return;const blob=await r.blob();const f=new File([blob],name,{type:blob.type});
  if(view!=='import')go('import');if(/\.pdf$/i.test(name)||blob.type==='application/pdf')await importPdf(f);else await importFile(f)}catch(e){toast('ما گدرت أفتح الملف المشارك.')}return}
 if(!/[?&]shared=1/.test(location.search)||!('caches' in window))return;
 history.replaceState(null,'',location.pathname+'#import');
 try{const c=await caches.open('gz-share');const r=await c.match('shared-file');if(!r)return;await c.delete('shared-file');
  const name=decodeURIComponent(r.headers.get('x-name')||'file');const blob=await r.blob();const f=new File([blob],name,{type:blob.type});
  if(/\.pdf$/i.test(name)||blob.type==='application/pdf')await importPdf(f);else await importFile(f);}catch(e){toast('ما گدرت أفتح الملف المشارك.')}
}

/* ---------- تطبيق الأندرويد ---------- */
let APK=null,VPAY='';
let APKW=null;
async function checkApk(){
 if(!AND&&!/Android/i.test(navigator.userAgent))return;
 if(AND&&sessionStorage.getItem('gz.apkSkip'))return;
 try{const r=await fetch('android.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const j=await r.json();
  if(!AND){if(j&&j.code){APKW=j;if(view==='rates')draw()}return}
  if(j&&+j.code>AND.version()&&/^https:\/\/(zeus1m1\.github\.io\/ghazala\/app\/|github\.com\/Zeus1M1\/ghazala\/releases\/)/.test(j.url)){APK=j;draw()}}catch(e){}
}
function apkBar(){return APK?`<div class="banner" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span style="flex:1;min-width:160px">أكو نسخة جديدة من التطبيق. نزّلها ونصّبها فوك القديمة، والبيانات تبقى.</span><button class="btn sm p" data-act="apkup">تنزيل</button><button class="btn sm" data-act="apklater">بعدين</button></div>`:''}
/* من تطبيق كروم القديم: ينقل الربط لتطبيق الأندرويد */
const APK_PAGE='https://zeus1m1.github.io/ghazala/app/ghazala.apk';
function apkCard(){
 if(AND)return `<h2>تطبيق الأندرويد</h2><div class="card stack"><p style="margin:0">النسخة ${AND.version()}. التحديثات العادية توصل لوحدها، وإذا طلعت نسخة جديدة للتطبيق نفسه تطلعلك رسالة بالرئيسية.</p></div>`;
 if(!APKW||!CFG||DEMO||PREVIEW)return '';
 return `<h2>تطبيق الأندرويد</h2><div class="card stack"><p style="margin:0">بتطبيق الأندرويد الفاتورة تنفتح بمحادثة الزبون بالواتساب والصورة والرسالة جاهزة. نصّبه أول، بعدين اضغط هنا حتى ينتقل الربط.</p>
  <div class="k2"><a class="btn" href="${APK_PAGE}">تنزيل التطبيق</a><button class="btn p" data-act="toapk">نقل الربط للتطبيق</button></div></div>`}
async function toApk(){
 if(OUT.length){await flush();if(OUT.length){toast('باقي تغييرات ما وصلت للشيت. شغل الإنترنت وجرب.');return}}
 const c=btoa(unescape(encodeURIComponent(JSON.stringify({api:CFG.api,key:CFG.key})))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 location.href='intent://connect?c='+c+'#Intent;scheme=ghazala;package=com.ghazala.beauty;end';
}
function splashOut(){const sp=$('splash');if(!sp)return;const hd=$('hd'),h1=hd.querySelector('h1'),sl=sp.querySelector('.sl'),bt=sp.querySelector('b');
 sp.style.setProperty('--hh',hd.offsetHeight+'px');
 if(h1&&bt){const a=bt.getBoundingClientRect(),c=h1.getBoundingClientRect(),s=Math.min(1,21/28);sl.style.transform=`translate(${(c.right-a.right)}px,${(c.top+12-(a.top+a.height/2))}px) scale(${s})`}
 sp.classList.add('go');setTimeout(()=>sp.classList.add('end'),420);setTimeout(()=>sp.remove(),620)}
/* تصليح لمرة وحدة: مواد بنفس الاسم الصيني انجمعت بمادة وحدة، ترجع كل وحدة لوحدها */
function splitMerged(){
 if(S.fix1)return;const tp=new Set(),tsh=[];
 SH.filter(sh=>sh.saved).forEach(sh=>{const by={};sh.lines.forEach((l,j)=>{const n=normK(l.cn);(by[n]=by[n]||[]).push(j)});let ch=false,rr=null;
  Object.entries(by).forEach(([n,js])=>{const names=[...new Set(js.map(j=>normK(sh.lines[j].ar)))].filter(Boolean);if(names.length<2)return;
   const p=prod(sh.lines[js[0]].to)||known(n);if(!p)return;const b=(p.b||[]).find(x=>x.id===sh.id);if(!b)return;
   const tot=js.reduce((s,j)=>s+qty(sh.lines[j]),0);if(Math.round(b.q)!==Math.round(tot))return;
   rr=rr||calc(sh);const keep=names.includes(normK(p.ar))?normK(p.ar):names[0];
   names.forEach(nm=>{const G=js.filter(j=>normK(sh.lines[j].ar)===nm);let q=0,g=0,s=0;G.forEach(j=>{const k=qty(sh.lines[j]);q+=k;g+=rr.out[j].g*k;s+=rr.out[j].s*k});
    const cost={g:g/q,s:s/q,t:(g+s)/q},l0=sh.lines[G[0]];let t;
    if(nm===keep){t=p;b.q=q;b.cost=cost;p.stock-=tot-q;if(l0.pc)p.pc=l0.pc}
    else{const key=n+' | '+nm;t=prod(key);if(!t){t={k:key,ar:String(l0.ar).trim(),en:'',pc:l0.pc,stock:0,sec:p.sec||0,alias:[],b:[]};P.push(t)}t.stock+=q;t.b=(t.b||[]).filter(x=>x.id!==sh.id);t.b.push({id:sh.id,d:b.d,q,cost})}
    G.forEach(j=>{sh.lines[j].to=t.k});tp.add(t.k)});ch=true});
  if(ch)tsh.push(sh)});
 S.fix1=1;
 if(tp.size){commit([op.P(...tp),...tsh.map(op.SH),op.S()]);return tp.size}
 commit([op.S()]);return 0}
/* كل سطر بالشيت مادة لوحده: يفصل أي مادة بيها أكثر من سطر (نفس الاسم العربي، أو نفس المادة بشحنة ثانية) */
function splitLines(){
 if(S.fix2)return 0;const tp=new Set(),tsh=new Set(),kept={};
 SH.filter(sh=>sh.saved).slice().sort((a,b)=>String(a.date||'').localeCompare(String(b.date||''))).forEach(sh=>{let rr=null;const fix={};
  sh.lines.forEach((l,j)=>{const p=prod(l.to);if(!p)return;
   if(!kept[p.k]){kept[p.k]={id:sh.id,j};return}
   const b=(p.b||[]).find(x=>x.id===sh.id);if(!b)return;
   rr=rr||calc(sh);const o=rr.out[j],q=Math.min(qty(l),Math.max(0,b.q));
   let k=lineKey(sh,j),n=1;while(prod(k))k=lineKey(sh,j)+'.'+(++n);
   P.push({k,ar:String(l.ar||p.ar).trim(),en:'',pc:l.pc,stock:q,sec:p.sec||0,alias:[],b:[{id:sh.id,d:b.d,q,cost:{g:o.g,s:o.s,t:o.g+o.s}}]});
   b.q-=q;p.stock-=q;l.to=k;tp.add(k);tp.add(p.k);tsh.add(sh);fix[p.k]=1});
  Object.keys(fix).forEach(pk=>{const p=prod(pk),b=(p.b||[]).find(x=>x.id===sh.id);if(!b)return;
   if(kept[pk].id===sh.id){const o=rr.out[kept[pk].j];b.cost={g:o.g,s:o.s,t:o.g+o.s}}else if(b.q<=0)p.b=p.b.filter(x=>x!==b)})});
 S.fix2=1;
 if(tp.size){commit([op.P(...tp),...[...tsh].map(op.SH),op.S()]);return tp.size/2|0||1}
 commit([op.S()]);return 0}
/* شريط التحديث: إذا انرفعت نسخة جديدة والتطبيق مفتوح، يطلع شريط فوك وزر يحدّثه (بالمتصفح وبتطبيق الأندرويد) */
const APPV='gz-v38';let NEWV='';
async function checkVer(){try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r||!r.ok)return;const j=await r.json();const v=j&&String(j.v||'');if(v&&v!==APPV&&v!==NEWV){NEWV=v;upBar()}}catch(e){}}
function upBar(){let b=$('upbar');if(!NEWV){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='upbar';b.className='upbar';b.setAttribute('role','status');$('phone').insertBefore(b,$('main'))}
 b.innerHTML='<span>اكو تحديث جديد للتطبيق</span><button class="btn sm" data-act="appup">حدّث هسه</button>'}
async function appUp(){try{saveLocal()}catch(e){}
 /* يجيب ملفات التطبيق جديدة، حتى لو المتصفح أو الأندرويد محتفظ بنسخة قديمة */
 try{await Promise.race([Promise.all(['./','index.html','logic.js','files.js','store.js','app.js'].map(f=>fetch(f,{cache:'reload'}).catch(()=>{}))),new Promise(r=>setTimeout(r,4000))])}catch(e){}try{const rg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(rg)await Promise.race([rg.update(),new Promise(r=>setTimeout(r,2500))])}catch(e){}location.reload()}
async function start(){
 const c0=readConnectHash(),phl=lsGet(LSPHL,0);
 loadLocal();
 const j=SH.findIndex(x=>!x.saved);ci=j>=0?j:SH.length-1;
 if(PREVIEW){const b=document.createElement('div');b.className='pvbar';b.textContent='نسخة تجريبية ببيانات وهمية · التطبيق الأصلي ما يتأثر · تحديث 7';$('phone').insertBefore(b,$('main'))}
 else if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
 navNote();route();setTimeout(splashOut,PREVIEW?900:450);if(c0===false)toast('رابط الربط ناقص. انسخه كله مرة ثانية.');
 if(CFG){const ok=await loadRemote();if(PREVIEW&&ok&&!PAY.some(isExRow)){const e=(n,t,a,no)=>({id:uid(),d:daysAgo(n),cu:-1,amt:a,note:t+(no?EXSEP+no:'')});PAY.push(e(0,'أكل وشرب',15000,'غدا'),e(0,'نقل وتوصيل',25000,'كيا للشورجة'),e(1,'كهرباء ومولدة',60000,'اشتراك المولدة'),e(2,'نقل وتوصيل',20000),e(4,'أكل وشرب',12000),e(9,'رواتب',400000,'راتب العامل'),e(20,'إيجار',750000,'إيجار المخزن'));saveLocal()}if(ok&&loadedOnce){try{const nf=splitMerged();if(nf)toast('صلّحت مواد كانت منجمعة بمادة وحدة لأن اسمها الصيني نفسه. صارت '+nW(nf,'m')+' منفصلة.')}catch(e){}try{const n2=splitLines();if(n2)toast('فصلت أسطر كانت منجمعة بمادة وحدة. هسه كل سطر بالشيت مادة لوحده.')}catch(e){}}if(PV_WAIT){PV_WAIT=false;$('main').classList.add('in-f');countUp($('main'))}const jj=SH.findIndex(x=>!x.saved);ci=jj>=0?jj:SH.length-1;draw();flush();if(phl>1)setTimeout(()=>toast('بعض صور الحاوية ما وصلت للشيت، لأن التطبيق تسكّر قبل ما تخلص. استورد نفس شيت الحاوية مرة ثانية حتى ترجع الصور.'),1500)}
 takeShared();
 checkApk();
 setTimeout(checkVer,4000);setInterval(checkVer,15*60*1000);
 addEventListener('online',()=>flush());
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&UNDO)UNDO.fin();if(document.visibilityState==='visible')checkVer();if(document.visibilityState==='visible'&&CFG){if(OUT.length)flush();else loadRemote().then(ok=>{if(ok&&!$('sheet').innerHTML&&!/^(invoice|preview|import|item|adjust|rates|customers)$/.test(view))draw()})}});
}
start();
