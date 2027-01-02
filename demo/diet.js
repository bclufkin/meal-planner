// What one person eats each day, compared with the targets they set. Everything here is an estimate from the recipes.
import{nutrition}from'./nutr.js?v=10.22';import{inKind}from'./food.js?v=10.22';
export const KEYS=[['kcal','Calories',''],['p','Protein','g'],['c','Carbs','g'],['f','Fat','g'],['fb','Fiber','g'],['fv','Fruit and veg','cups']];
// what everyone starts with: the Daily Values on US nutrition labels, plus the USDA's 2 cups of fruit and 2.5 of vegetables, all for 2,000 calories
export const STD={kcal:2000,p:50,c:275,f:78,fb:28,fv:4.5};
const MEALS=['breakfast','lunch','dinner'],out=t=>/^(Eating out|Friend's house|Takeout)(:|$)/.test(t||'');
// a typed-in number wins; otherwise the recipe's own or estimated values
export const entry=(p,RM)=>p.kcal!=null?{kcal:+p.kcal,typed:true}:nutrition(RM.get(p.recipe_id||p.leftover_of));
export function day(plan,d,who,RM){const L=plan.filter(p=>p.day===d&&p.slot!=='baking'&&(!p.who||p.who===who)),t={kcal:0,p:0,c:0,f:0,fb:0,fv:0},open=[],rough=[];
  for(const p of L){const n=entry(p,RM);if(!n){open.push(p);continue}if(n.typed)rough.push(p);for(const k of['kcal','p','c','f','fb'])t[k]+=+n[k]||0;t.fv+=(+n.fr||0)+(+n.vg||0)}
  const empty=MEALS.filter(m=>!L.some(p=>p.slot===m));return{d,L,t,empty,open,rough,any:L.length>0,full:!empty.length&&!open.length}}
export const average=(D,k)=>{const F=D.filter(x=>x.full&&(k==='kcal'||!x.rough.length));return F.length?F.reduce((a,x)=>a+x.t[k],0)/F.length:null};
const off=(t,T)=>(T.kcal?Math.abs(t.kcal-T.kcal)/T.kcal:0)+(T.p?Math.max(0,T.p-t.p)/T.p:0);
// one lunch or dinner to trade on each day that is well off target, using saved recipes that haven't come up lately
export function swaps(plan,D,who,T,RM,from){if(!T.kcal&&!T.p)return[];const O=[],used=new Set(plan.filter(p=>D.some(x=>Math.abs(new Date(p.day)-new Date(x.d))<7*864e5)).map(p=>p.recipe_id||p.leftover_of));
  for(const x of D){if(!x.full||x.d<from||x.rough.length)continue;const now=off(x.t,T);if(now<.12)continue;let best=null;
    for(const p of x.L){const r=RM.get(p.recipe_id);if(!r||p.state!=='planned'||p.leftover_of||p.kcal!=null||r.kind==='quick'||r.kind==='side'||!['lunch','dinner'].includes(p.slot)||plan.some(q=>q!==p&&(q.leftover_of===p.recipe_id||q.recipe_id===p.recipe_id)))continue;const a=nutrition(r);if(!a)continue;
      for(const c of RM.values()){if(used.has(c.id)||c.archived||c.kind==='quick'||c.kind==='side'||!c.ingredients?.length||!inKind(c,p.slot)||c.rating_alex&&c.rating_alex<3||c.rating_sam&&c.rating_sam<3)continue;const n=nutrition(c);if(!n||n.kcal<200)continue;
        const t={kcal:x.t.kcal-a.kcal+n.kcal,p:x.t.p-(a.p||0)+(n.p||0)},s=off(t,T)-((c.rating_alex||0)+(c.rating_sam||0))*.004-(c.fav?.03:0);if(s<now-.08&&(!best||s<best.s))best={s,p,r:c,t,d:x.d}}}
    if(best){O.push(best);used.add(best.r.id)}}
  return O.sort((a,b)=>a.d<b.d?-1:1).slice(0,3)}
