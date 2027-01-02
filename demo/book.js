// Works out two things for the printout: when to start each dish so a meal finishes together, and where the leftovers go.
import{inKind}from'./food.js?v=10.21';
const plus=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
// total time: saved with the recipe, in its name, or added up from its steps (then it's only about right)
export function timeOf(r){if(r.minutes)return{min:+r.minutes};const t=/(\d+)[ -]minute/i.exec(r.title||'');if(t)return{min:+t[1],about:true};const s=(r.steps||[]).join(' ').replace(/⁄/g,'/');if(!s||/per pound|overnight|12 to 72/i.test(s))return null;let n=0;
  for(const m of s.matchAll(/(?:(\d+(?:\.\d+)?)\s*(?:-|–|to)\s*)?(\d+(?:\.\d+)?)(?:\s+(1\/2))?\s*(minutes?|mins?|hours?|hrs?)\b/gi))n+=(+m[2]+(m[3]?.5:0))*(/^h/i.test(m[4])?60:1);return n>=10?{min:Math.round((n+10)/5)*5,about:true}:null}
export const span=m=>m<90?m+' min':Math.floor(m/60)+' hr'+(m%60?' '+m%60+' min':'');
const ovenOf=r=>{const s=(r.steps||[]).join(' ');if(!/oven|\bbake|\broast/i.test(s))return null;const m=/(\d{3})\s*(?:°|º|˚|degrees)?\s*F\b|(?:oven|heat)[^.]{0,30}?(\d{3})\s*(?:°|º|˚|degrees)/i.exec(s),f=m&&+(m[1]||m[2]);return f>=225&&f<=500?f:null};
// dishes cooked for the same meal, longest first. at: the time to eat as HH:MM, or nothing
export function timeline(L,at){const A=L.map(c=>({...c,t:timeOf(c.r),oven:ovenOf(c.r)})),K=A.filter(x=>x.t).sort((a,b)=>b.t.min-a.t.min),max=K[0]?.t.min||0,clock=m=>{const[h,n]=at.split(':').map(Number);let x=((h*60+n-m)%1440+1440)%1440;const H=Math.floor(x/60);return`${H%12||12}:${String(x%60).padStart(2,'0')} ${H<12?'AM':'PM'}`};
  const o=A.filter(x=>x.oven),T=[...new Set(o.map(x=>x.oven))];
  return{rows:K.map(x=>({c:x,min:x.t.min,about:!!x.t.about,w:x.t.min/max,when:at?clock(x.t.min):span(x.t.min)+' before'})),none:A.filter(x=>!x.t),eat:at?clock(0):'',oven:o.length<2?'':T.length===1?`These can share the oven at ${T[0]}°F: `+o.map(x=>x.r.title).join(' and ')+'.':'These need the oven at different temperatures: '+o.map(x=>`${x.r.title} at ${x.oven}°F`).join(', ')+'.'}}
// every batch cooked for the week, who eats it when, and what's left. Two people unless a meal is for one.
export function leftovers(P,RM,keep=4){const n=p=>p.who?1:2,B=[];for(const p of[...P].sort((a,b)=>(a.make_on||a.day)<(b.make_on||b.day)?-1:1)){const r=p.recipe_id&&RM.get(p.recipe_id);if(!r||r.kind==='quick'||r.kind==='drink'||!+r.servings)continue;B.push({r,p,cooked:p.make_on||p.day,makes:+r.servings*(+p.mult||1),eat:[{p,n:n(p)}]})}
  for(const p of[...P].sort((a,b)=>a.day<b.day?-1:1)){if(!p.leftover_of)continue;const b=B.filter(b=>b.r.id===p.leftover_of&&b.cooked<=p.day).pop();if(b)b.eat.push({p,n:n(p)})}
  return B.map(b=>{const used=b.eat.reduce((a,x)=>a+x.n,0),left=Math.round((b.makes-used)*2)/2;return{...b,left,later:b.eat.slice(1),by:plus(b.cooked,keep),late:b.eat.filter(x=>x.p.day>plus(b.cooked,keep)),bake:inKind(b.r,'baking')||inKind(b.r,'dessert')}}).filter(b=>b.left>0||b.later.length||b.left<0)}
