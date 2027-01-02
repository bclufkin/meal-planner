// A big meal on one day: how much to make, what to do on which day, and how to share the oven.
import*as X from'./smart.js?v=10.22';import{inKind}from'./food.js?v=10.22';import{timeOf,span}from'./book.js?v=10.22';
export const plus=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const mins=t=>{const[h,m]=String(t||'17:00').split(':').map(Number);return h*60+(m||0)};
export const at=m=>{m=((Math.round(m)%1440)+1440)%1440;const h=Math.floor(m/60);return`${h%12||12}:${String(m%60).padStart(2,'0')} ${h<12?'AM':'PM'}`};
const steps=r=>(r.steps||[]).join(' ').replace(/⁄/g,'/');
export function ovenTemp(r){const s=steps(r);if(!/oven|\bbake|\broast/i.test(s))return null;const A=[...s.matchAll(/(\d{3})\s*(?:°|º|˚|degrees)?\s*F\b|(?:oven|heat)[^.]{0,30}?(\d{3})\s*(?:°|º|˚|degrees)/gi)].map(m=>+(m[1]||m[2])).filter(f=>f>=225&&f<=500);return A.length?A[A.length-1]:null}
export function ovenMin(r){const s=steps(r);let n=0;for(const m of s.matchAll(/\b(?:bake|roast|cook|return[^.]{0,20}oven)[^.]{0,70}?(?:(\d+(?:\.\d+)?)\s*(?:-|–|to)\s*)?(\d+(?:\.\d+)?)(?:\s+(1\/2))?\s*(minutes?|mins?|hours?|hrs?)\b/gi)){const v=(+m[2]+(m[3]?.5:0))*(/^h/i.test(m[4])?60:1);if(/^cook/i.test(m[0])&&!/oven/i.test(m[0]))continue;n+=v}return n&&n<900?Math.round(n):null}
const big=r=>/turkey|whole chicken|roast chicken|tenderloin|brisket|\bham\b|prime rib|pot roast|\bribs\b/i.test(r.title)&&!/chili|burger|sandwich|lunch/i.test(r.title);
// how far ahead a dish is usually made: days before the meal
export const aheadOf=r=>inKind(r,'dessert')||inKind(r,'baking')?1:/cranberry|sauce|dressing mix|slaw|dip\b/i.test(r.title)?1:0;
// everyone takes less of each dish when there are a lot of sides
export function sizeFor(r,guests,sides){const sv=+r.servings||0;if(!sv)return 1;const share=inKind(r,'side')&&sides>=4?.7:inKind(r,'dessert')&&guests>6?.8:1;return Math.max(.5,Math.ceil(guests*share/sv*2-.05)/2)}
// a dish's numbers: what was typed in wins, then what the recipe says
export function facts(d,r){const t=r&&timeOf(r),T=d.temp??(r?ovenTemp(r):null),o=d.oven??(T&&r?ovenMin(r):null)??0,total=d.min??t?.min??(o?o+20:null);return{temp:o?T||350:null,oven:o,total:total==null?null:Math.max(total,o),rest:d.rest??(r&&o&&big(r)?/turkey/i.test(r.title)?30:15:0),guess:d.min==null&&!r?.minutes}}
export function schedule(ev,RM,inv,today){const eat=mins(ev.eat_at),D=(ev.dishes||[]).map(d=>({d,r:RM.get(d.recipe_id)})).filter(x=>x.r||x.d.title).map(x=>({...x,title:x.r?.title||x.d.title,f:facts(x.d,x.r),ahead:x.d.ahead??(x.r?aheadOf(x.r):0)})),T=[],warn=[],add=(day,m,text,id,kind)=>T.push({day,m,text,id,kind});
  // shopping and thawing
  const shopDay=plus(ev.day,-3);if(D.length){add(shopDay,null,'Shop for everything that keeps. Leave salad greens and bread for the day before.','shop','shop')}
  const P=D.filter(x=>x.r).map(x=>({state:'planned',recipe_id:x.r.id,day:ev.day,make_on:plus(ev.day,-x.ahead),mult:+x.d.mult||1,title:x.title,slot:'dinner'}));
  for(const e of X.defrosts(P,RM,inv,today,400))add(e.on,null,`Move ${e.qty||''}${e.item} to the fridge to thaw for ${e.meals.join(' and ')}${e.sure?'':', if it\'s frozen'}`,'thaw-'+e.item,'thaw');
  for(const x of D.filter(x=>x.ahead>0)){add(plus(ev.day,-x.ahead),null,`Make ${x.title}${x.f.total?` (about ${span(x.f.total)})`:''}`,'make-'+(x.d.id),'make');if(x.d.warm)add(ev.day,eat-25,`Take out ${x.title} to warm up`,'warm-'+x.d.id,'cook')}
  // the oven: longest first, each as late as it can go; two dishes share it when their temperatures are close
  const N=+ev.ovens||1,busy=[...Array(N)].map(()=>[]),day=D.filter(x=>!x.ahead);
  for(const x of day.filter(x=>x.f.oven).sort((a,b)=>b.f.oven-a.f.oven)){let best=null;for(let o=0;o<N;o++){for(let end=eat-x.f.rest;end>eat-900;end-=5){const st=end-x.f.oven,C=busy[o].filter(b=>b.st<end&&b.end>st);if(C.length<3&&C.every(b=>Math.abs(b.temp-x.f.temp)<=25)){if(!best||end>best.end)best={o,st,end};break}}}
    // a short side can go in at a nearby temperature rather than hours early
    if(x.f.oven<=60&&(!best||best.end<eat-45)){let b2=null;for(let o=0;o<N;o++)for(let end=eat-x.f.rest;end>eat-120;end-=5){const st=end-x.f.oven,C=busy[o].filter(b=>b.st<end&&b.end>st);if(C.length&&C.length<3&&C.every(b=>Math.abs(b.temp-x.f.temp)<=75&&b.temp===C[0].temp)){if(!b2||end>b2.end)b2={o,st,end,use:C[0].temp};break}}if(b2&&(!best||b2.end>best.end+30)){best=b2;x.use=b2.use}}
    if(!best)continue;busy[best.o].push({...best,temp:x.use||x.f.temp,x});x.st=best.st;x.end=best.end;const gap=eat-x.f.rest-best.end;if(gap>45)warn.push(`${x.title} has to come out ${span(gap)} early to free the oven. Cover it with foil, or pick one that doesn't need the oven.`)}
  for(const x of day){const f=x.f;if(!x.r&&!f.total&&!f.oven)continue;if(f.total==null&&!f.oven){add(ev.day,eat-45,`Make ${x.title}. No time is saved for it, so check the recipe.`,'make-'+x.d.id,'cook');continue}
    if(f.oven){const prep=Math.max(10,Math.min(180,f.total-f.oven-f.rest));add(ev.day,x.st-prep,`Start getting ${x.title} ready`,'prep-'+x.d.id,'cook');add(ev.day,x.st,`${x.title} in the oven${N>1?' '+(busy.findIndex(B=>B.some(b=>b.x===x))+1):''} at ${x.use||f.temp}°F${x.use?` (the recipe says ${f.temp}°F, so ${x.use<f.temp?'give it a few more minutes':'check it early'})`:''}`,'in-'+x.d.id,'oven');add(ev.day,x.end,`${x.title} out of the oven${f.rest?`, rest ${span(f.rest)}`:''}`,'out-'+x.d.id,'oven')}
    else add(ev.day,eat-f.total,`Start ${x.title} (about ${span(f.total)})`,'make-'+x.d.id,'cook')}
  if(D.length)add(ev.day,eat-15,'Set everything out and fill water glasses','table','cook');
  for(const t of ev.tasks||[])add(t.day,t.time?mins(t.time):null,t.text,'own-'+t.id,'own');
  const late=T.filter(t=>t.day<today&&t.kind!=='own').map(t=>({...t,was:t.day,day:today}));const A=[...T.filter(t=>!(t.day<today&&t.kind!=='own')),...late];
  A.sort((a,b)=>a.day<b.day?-1:a.day>b.day?1:(a.m??-1)-(b.m??-1));
  return{dishes:D,tasks:A,warn,bars:busy.flatMap((B,o)=>B.map(b=>({o,st:b.st,end:b.end,temp:b.temp,title:b.x.title}))).sort((a,b)=>a.st-b.st),eat}}
