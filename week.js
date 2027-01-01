// Builds a week of meals for the empty spots, led by what's already in the kitchen.
import*as F from'./food.js?v=9.0';import*as X from'./smart.js?v=9.0';
const plus=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},gap=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5),dow=d=>new Date(d+'T12:00').getDay();
// what one batch needs, without spices, oils and other things nobody measures
function lines(r){if(r._n2)return r._n2;const M=new Map();for(const l of r.parsed||[]){if(l.skip||l.optional||!l.item||/^(ice )?water$|^ice$/.test(l.item)||F.info(l.item).level)continue;const k=l.item+'|'+l.unit,e=M.get(k)||{item:l.item,unit:l.unit,qty:null};if(l.qty!=null)e.qty=(e.qty||0)+l.qty;M.set(k,e)}const L=[...M.values()];Object.defineProperty(r,'_n2',{value:L,configurable:true});return L}
const inUnit=(row,unit)=>row.unit===unit?1:(b=>b.unit===unit?b.qty:0)(F.conv(row.item,1,row.unit));
// food on hand, soonest date first. Meals already planned have first claim on it.
export function pantry(inv,plan,RM,today){const S=inv.filter(r=>!r.leftover&&(r.qty==null?r.level&&r.level!=='out':+r.qty>0)).map(r=>({item:r.item,unit:r.unit,qty:r.qty==null?null:+r.qty,by:X.useBy(r)||null})).sort((a,b)=>(a.by||'9')<(b.by||'9')?-1:1);
  for(const p of plan.filter(p=>p.state==='planned'&&p.recipe_id&&p.day>=today).sort((a,b)=>a.day<b.day?-1:1)){const r=RM.get(p.recipe_id);if(r)take(S,r,p.day,+p.mult||1)}return S}
function take(S,r,d,m=1){for(const l of lines(r)){let q=(l.qty||0)*m;for(const s of S){if(q<=1e-6)break;if(s.item!==l.item||!s.qty||s.by&&s.by<d)continue;const f=inUnit(s,l.unit);if(!f)continue;const t=Math.min(s.qty,q/f);s.qty-=t;q-=t*f}}}
export function cover(S,r,d){const L=lines(r),have=[],need=[],soon=new Map();let sum=0;for(const l of L){const A=S.filter(s=>s.item===l.item&&(s.qty==null||s.qty>1e-6)&&!(s.by&&s.by<d));let q=0,any=0;for(const s of A){any=1;q+=s.qty==null?1e9:s.qty*inUnit(s,l.unit)}const f=!any?0:l.qty==null?1:Math.min(1,q/l.qty);sum+=f;(f>=.9?have:need).push(l.item);if(f>=.25){const s=A.find(s=>s.by&&s.by<=plus(d,3));if(s)soon.set(l.item,s.by)}}
  const u=a=>[...new Set(a)];return{have:u(have),need:u(need).filter(x=>!have.includes(x)),n:u(L.map(l=>l.item)).length,f:L.length?sum/L.length:0,soon:[...soon].map(([item,by])=>({item,by}))}}
const SKIP=/thanksgiving|turkey 101|dry-brine|roast turkey|\blunches\b/i;
export function buildWeek({days,slots,recipes,RM,plan,inv,today,pins=new Map(),bans=new Map(),drops=new Set(),jit=()=>0}){
  const S=pantry(inv,plan,RM,today),used=new Set(),tail=r=>r.title.toLowerCase().replace(/\(.*?\)/g,'').split(/ with | and |,/)[0].trim().split(/\s+/).pop(),out=[],hist=plan.filter(p=>p.recipe_id).map(p=>({d:p.day,id:p.recipe_id})),K=(d,s)=>d+'|'+s,taken=(d,s)=>plan.some(p=>p.day===d&&p.slot===s);
  const near=(id,d)=>hist.reduce((a,h)=>h.id===id?Math.min(a,Math.abs(gap(h.d,d))):a,60),avg=r=>{const L=[r.rating_brad,r.rating_wes].filter(Boolean).map(Number);return L.length?[L.reduce((a,b)=>a+b)/L.length,Math.min(...L)]:[3,3]};
  const C={dinner:recipes.filter(r=>r.kind!=='quick'&&F.inKind(r,'dinner')&&r.parsed.length&&!SKIP.test(r.title)),breakfast:recipes.filter(r=>r.parsed.length&&(r.kind==='breakfast'||r.kind==='quick'&&r.tags.includes('breakfast'))),lunch:recipes.filter(r=>r.parsed.length&&(r.kind==='lunch'||r.kind==='quick'&&r.tags.includes('lunch'))),snack:recipes.filter(r=>r.parsed.length&&r.kind==='quick'&&r.tags.includes('snack'))};
  // the dinner eaten on a day, whether it was planned before or suggested here
  const dinner=d=>{const p=plan.find(p=>p.day===d&&p.slot==='dinner'&&p.recipe_id&&RM.get(p.recipe_id));return p?{r:RM.get(p.recipe_id),m:+p.mult||1}:(o=>o&&{r:o.r,m:1})(out.find(o=>o.d===d&&o.slot==='dinner'))};
  const big=x=>x&&x.r.servings&&x.r.servings*x.m>=4&&x.r.kind!=='breakfast';
  for(const slot of['dinner','lunch','breakfast','snack'].filter(s=>slots.includes(s)))for(const d of days){const k=K(d,slot);if(drops.has(k)||taken(d,slot))continue;const ban=bans.get(k)||new Set();
    if(slot==='lunch'&&!ban.has('L')&&!pins.has(k)){const y=plus(d,-1),x=dinner(y);if(big(x)&&!plan.some(p=>p.leftover_of===x.r.id&&p.day>=y)){out.push({k,d,slot,r:x.r,left:true});continue}}
    const wk=![0,6].includes(dow(d)),prev=slot==='dinner'?dinner(plus(d,-1))?.r:null;let best=null;
    for(const r of C[slot]){if(ban.has(r.id))continue;if(pins.has(k)&&pins.get(k)!==r.id)continue;const c=cover(S,r,d),ago=near(r.id,d),[a,lo]=avg(r),lv=X.levelOf(r)||1;
      let s=7*c.f+Math.min(3,c.soon.reduce((a,x)=>a+(used.has(x.item)?.3:1.5),0))+(r.fav?1:0)+(a-3)*.6-(lo<2.5?4:0)+Math.min(ago,42)/42*1.5+jit(r.id);
      if(slot==='dinner'){s-=ago<8?8:0;if(days.some(z=>z!==d&&(y=>y&&tail(y.r)===tail(r))(dinner(z))))s-=2.5;if(prev){if(X.mainOf(prev)===X.mainOf(r))s-=1.2;if(X.cuisineOf(r)!=='american'&&X.cuisineOf(prev)===X.cuisineOf(r))s-=.8}if(wk)s-=lv===3?1.5:lv===2?.3:0;if(r.kind==='breakfast')s-=.5}
      else{s-=ago<2?3:ago<4?1:0;if(wk&&r.kind!=='quick')s-=lv>1?3:.8;if(c.need.length>4)s-=2}
      if(!best||s>best.s)best={s,r,c}}
    if(!best)continue;take(S,best.r,d);best.c.soon.forEach(x=>used.add(x.item));hist.push({d,id:best.r.id});out.push({k,d,slot,r:best.r,...best.c,left:false})}
  const O=['breakfast','lunch','dinner','snack'];return out.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:O.indexOf(a.slot)-O.indexOf(b.slot))}
