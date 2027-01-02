// Money saved: what was paid, against buying the same things on one trip to the cheapest single supermarket.
import*as F from'./food.js?v=10.22';
// full-service supermarkets; warehouse clubs, discounters and big-box stores aren't the "otherwise" trip unless picked
export const STD=['gi','ht','sw','we'];
const r2=n=>Math.round(n*100)/100;
// what this amount costs at each store. Unit price, so a store that only sells a bigger bag isn't counted as dearer than it is
export function alts(prices,item,qty,unit){if(!qty||!unit)return null;const A=F.offers(prices,{item,qty,unit}),o={};for(const k of new Set(A.map(x=>x.store))){const c=F.cheapest(A.filter(x=>x.store===k));if(c)o[k]=r2(c.per*qty)}return Object.keys(o).length?o:null}
// lines: [{store,price,alt}], extra(stores) = added minutes of driving
export function trip(lines,std,{rate=0,extra=null}={}){const L=lines.filter(l=>l.price>0&&l.alt&&std.some(k=>l.alt[k]>0));if(!L.length)return null;
  let b=null;for(const k of std){const C=L.filter(l=>l.alt[k]>0);if(!C.length)continue;const score=L.reduce((a,l)=>a+(l.alt[k]>0?l.alt[k]:Math.min(...std.map(z=>l.alt[z]>0?l.alt[z]:1e9))+10),0);if(!b||score<b.score-1e-9)b={k,C,score}}
  const was=b.C.reduce((a,l)=>a+l.alt[b.k],0),paid=b.C.reduce((a,l)=>a+ +l.price,0),vis=[...new Set(lines.map(l=>l.store).filter(Boolean))],drive=rate&&extra&&vis.length?Math.max(0,extra(vis)-extra([b.k]))/60*rate:0;
  return{k:b.k,n:b.C.length,of:lines.length,was:r2(was),paid:r2(paid),drive:r2(drive),saved:r2(was-paid-drive),stores:vis}}
const dayOf=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
// everything bought on one day is one trip
export function history(P,std,o,today){const G=new Map();for(const p of P){const d=dayOf(p.bought_at);(G.get(d)||G.set(d,[]).get(d)).push(p)}const T=[...G].map(([d,L])=>({d,...trip(L,std,o)})).filter(t=>t.k).sort((a,b)=>a.d<b.d?1:-1),sum=f=>r2(T.filter(f).reduce((a,t)=>a+t.saved,0));
  return{trips:T,month:sum(t=>t.d.slice(0,7)===today.slice(0,7)),year:sum(t=>t.d.slice(0,4)===today.slice(0,4)),last:T[0]||null}}
