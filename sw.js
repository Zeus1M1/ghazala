/* غزالة بيوتي: يفتح التطبيق بسرعة، ويستلم الملفات المشاركة من الواتساب، ويطلع الإشعارات. */
const V='gz-v38';
const SHELL=['./','index.html','logic.js','files.js','store.js','app.js','manifest.webmanifest','demo.json','icons/icon-192.png','icons/icon-512.png','icons/badge-96.png','fonts/plex-arabic-400.woff2','fonts/plex-arabic-500.woff2','fonts/plex-arabic-600.woff2','fonts/plex-arabic-700.woff2','fonts/plex-latin-400.woff2','fonts/plex-latin-500.woff2','fonts/plex-latin-600.woff2','fonts/plex-latin-700.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='gz-share').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method==='POST'&&u.pathname.endsWith('/share-target')){e.respondWith(takeShare(e.request));return}
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.includes('/app/')||u.pathname.endsWith('android.json')||u.pathname.endsWith('version.json'))return; /* ملف التطبيق ورقم نسخته: دايماً من الشبكة */
  /* من الشبكة أول حتى التحديثات توصل، ومن الذاكرة إذا ماكو نت */
  e.respondWith(fetch(e.request.mode==='navigate'?e.request:new Request(e.request.url,{cache:'no-cache'})).then(r=>{if(r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
async function takeShare(req){
  try{const fd=await req.formData();const f=fd.get('file');
    if(f&&f.size){const c=await caches.open('gz-share');await c.put('shared-file',new Response(f,{headers:{'content-type':f.type||'application/octet-stream','x-name':encodeURIComponent(f.name||'file')}}))}}catch(e){}
  return Response.redirect('./?shared=1#import',303);
}
self.addEventListener('push',e=>{
  let d={};try{d=e.data?e.data.json():{}}catch(_){d={data:{body:e.data&&e.data.text()}}}
  const m=d.data||d.notification||d||{};
  e.waitUntil(self.registration.getNotifications(m.tag?{tag:m.tag}:{}).then(ns=>{if(m.tag)ns.forEach(n=>n.close())}).catch(()=>{}).then(()=>self.registration.showNotification(m.title||'غزالة بيوتي',{body:m.body||'',tag:m.tag||undefined,icon:'icons/icon-192.png',badge:'icons/badge-96.png',lang:'ar',dir:'rtl',data:{link:m.link||'./#stock'}})));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const link=(e.notification.data&&e.notification.data.link)||'./#stock';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if('focus' in c){c.navigate&&c.navigate(link);return c.focus()}}
    return self.clients.openWindow(link);
  }));
});
