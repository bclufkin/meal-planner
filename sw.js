// Shows alerts, and keeps a copy of the app's own files so it still opens without a signal. The newest copy always wins when there's a connection.
const SHELL='mp-shell';
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const mine=u=>u.origin===self.location.origin&&u.href.startsWith(self.registration.scope)&&!/\/(tools|mac)\//.test(u.pathname),font=u=>/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
const clean=u=>{const x=new URL(u);x.hash='';return x.href};
// a page is stored without its query, so the print page and the app each have one copy
const keyOf=r=>{const u=new URL(clean(r.url));if(r.mode==='navigate'||/\.html$/.test(u.pathname)){u.search='';if(u.pathname.endsWith('/index.html'))u.pathname=u.pathname.slice(0,-10)}return u.href};
async function keep(k,res){if(!res||!res.ok&&res.type!=='opaque')return;const c=await caches.open(SHELL);await c.put(k,res);const u=new URL(k);if(u.searchParams.has('v'))for(const q of await c.keys()){const z=new URL(q.url);if(z.pathname===u.pathname&&z.search!==u.search)await c.delete(q)}}
async function serve(r){const k=keyOf(r),c=await caches.open(SHELL),net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')keep(k,res.clone()).catch(()=>{});return res});net.catch(()=>{});
  const u=new URL(k),hit=await c.match(k);if(hit&&(font(u)||u.searchParams.has('v')))return hit;
  if(!hit)return net;let t;const late=new Promise(ok=>{t=setTimeout(()=>ok(null),4000)});try{return await Promise.race([net,late])||hit}catch{return hit}finally{clearTimeout(t)}}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(mine(u)||font(u))e.respondWith(serve(r))});
// saves the page and every file it leads to, by reading the links and imports in each one
async function crawl(u,seen){if(seen.has(u)||seen.size>80)return;seen.add(u);const x=new URL(u);if(!mine(x)&&!font(x))return;const k=keyOf({url:u,mode:''}),c=await caches.open(SHELL);let r=x.searchParams.has('v')||font(x)?await c.match(k):null;if(!r){r=await fetch(u,{signal:AbortSignal.timeout?.(20000)});if(!r.ok)return;await keep(k,r.clone())}
  if(!/html|javascript|css/.test(r.headers.get('content-type')||''))return;const t=await r.text(),base=r.url||u,L=[...t.matchAll(/(?:\bfrom|\bimport)\s*\(?\s*['"](\.\/[^'"]+)['"]|(?:src|href)="([^"]+\.(?:js|css|png)[^"]*|https:\/\/fonts\.googleapis[^"]+)"|url\((https:\/\/fonts\.gstatic\.com[^)]+)\)/g)].map(m=>(m[1]||m[2]||m[3]).replace(/&amp;/g,'&'));await Promise.allSettled(L.slice(0,40).map(z=>crawl(new URL(z,base).href,seen)))}
self.addEventListener('message',e=>{if(e.data?.keep)e.waitUntil(Promise.allSettled([].concat(e.data.keep).slice(0,4).map(u=>crawl(u,new Set()))))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(d.title||'Meal Planner',{body:d.body||'',icon:'icon.png',badge:'icon.png',tag:d.tag||'mp'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(c=>c[0]?c[0].focus():self.clients.openWindow('./')))});
