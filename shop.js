// The shopping list and where to buy it. The Shopping tab and the printout both use this, so they always agree.
import*as F from'./food.js?v=10.3';import*as X from'./smart.js?v=10.3';import{roughRoute}from'./routes.js?v=10.3';
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
export const plus=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
export const todayIs=()=>iso(new Date());
// food whose date passed days ago is treated as gone, so nobody has to clear it out by hand
export const stale=r=>{const u=X.useBy(r);return!!u&&u<plus(todayIs(),-3)};
export const aisle=x=>x.manual&&!x.manual.food?'Household':F.info(x.item).aisle,ORDER=[...F.AISLES,'Household'];
// S = everything saved, mode = quick or big, st = where the trip starts
export function shopPlan(S,RM,{to,mode='big',st}){const set=(k,d)=>S.settings.find(x=>x.k===k)?.v??d,home=set('places',{}).home||null;st=st||home;
  const N=F.needs(S.plan.filter(p=>p.day>=todayIs()&&p.day<=to),RM),{buy,check}=F.shortfall(N,F.stock(S.inventory.filter(r=>!stale(r)))),L=buy.map(b=>({...b,key:'n:'+b.item+':'+(b.unit||'')}));
  for(const r of S.inventory)if(r.level==='out'&&!L.some(x=>x.item===r.item))L.push({item:r.item,qty:null,unit:null,from:new Map(),key:'n:'+r.item+':',out:true});
  for(const m of S.list_items){const w=m.food&&L.find(x=>x.item===m.item&&!x.manual&&(m.qty==null||x.qty==null||x.unit===m.unit));if(w){if(m.qty!=null){w.qty=(w.qty||0)+ +m.qty;w.unit=m.unit}w.manual=m;continue}L.push({item:m.item,qty:m.qty==null?null:+m.qty,unit:m.unit,from:new Map(),key:'m:'+m.id,manual:m})}
  const max=Math.min(6,Math.max(1,+set(mode==='quick'?'max_quick':'max_stops',mode==='quick'?1:2)));
  const P=F.planStores(L.filter(x=>!x.manual||x.manual.food),S.px||S.prices,S.stores,{max,stopCost:+set('stop_cost',1),bulk:!!set('bulk',true),pct:+set('bulk_pct',10),more:+set('bulk_more',15),picks:set('picks',{}),rate:+set('time_value',0),extra:st&&home&&(ks=>roughRoute(ks,st,home).extra)});
  // the stores to drive to: the planned ones, or the handiest one when nothing on the list has a price
  const B=P.best,ks=B?.set?.length?B.set:L.length&&st&&home?[S.stores.filter(s=>s.enabled).map(s=>[roughRoute([s.k],st,home).extra,s.k]).sort((a,b)=>a[0]-b[0])[0]?.[1]].filter(Boolean):[];
  return{L,check,P,N,max,st,home,ks}}
export const rangeTo=mode=>plus(todayIs(),mode==='quick'?1:13);
