// The weekly plan as a printable book: cover with the week, defrosting and prep; shopping list; then one page per meal.
import*as F from'./food.js?v=8.02';import{nutrition}from'./nutr.js?v=8.02';import*as X from'./smart.js?v=8.02';import{shopPlan,rangeTo,aisle,ORDER}from'./shop.js?v=8.02';import{roughRoute}from'./routes.js?v=8.02';import{entry}from'./diet.js?v=8.02';
import{api}from'./demo-db.js?v=8.02';
const key='demo',q=new URLSearchParams(location.search);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),D=s=>new Date(s+'T12:00'),plus=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return iso(d)},fm=(s,o)=>D(s).toLocaleDateString('en-US',o),today=iso(new Date());
const monday=s=>plus(s,-((D(s).getDay()+6)%7)),SLOT={breakfast:'Breakfast',lunch:'Lunch',dinner:'Dinner',snack:'Snacks',baking:'Baking'},COL=['#7a1f2b','#2e6b4a','#275c80','#8f5a0a','#6b3f74','#a1452b','#3c6660','#8b3458'];
const get=t=>api('/rest/v1/'+t);
const tidy=t=>String(t).replace(/\(\s*,\s*/g,'(').replace(/\*([^*]+)\*/g,'$1').replace(/\*+/g,'');
const pic=u=>/^(https:\/\/|data:image\/jpeg)/.test(u||'')?String(u).replace(/["'()\\\s]/g,c=>'%'+c.charCodeAt(0).toString(16).padStart(2,'0')):'';
const away=t=>/^(Eating out|Friend's house|Takeout)(:|$)/.test(t||'');

/* ---------- amounts: US and metric, scaled to the batch ---------- */
const V={'½':.5,'⅓':1/3,'⅔':2/3,'¼':.25,'¾':.75,'⅛':.125,'⅜':.375,'⅝':.625,'⅞':.875,'⅙':1/6,'⅕':.2};
const num=s=>{let t=0;for(const p of s.replace(/and|&/g,' ').trim().split(/\s+|(?=[½⅓⅔¼¾⅛⅜⅝⅞⅙⅕])/)){if(V[p])t+=V[p];else if(/^\d+\/\d+$/.test(p)){const[a,b]=p.split('/');t+=a/b}else t+=+p||0}return t};
const nice=n=>{if(n>=20)return String(Math.round(n));const w=Math.floor(n+1e-6),f=n-w;let b='',e=.04;for(const[s,v]of[...Object.entries(V).slice(0,9),['',0],['+',1]])if(Math.abs(f-v)<e){e=Math.abs(f-v);b=s}if(e===.04)return String(+n.toFixed(2));return b==='+'?String(w+1):(w||!b?w:'')+(b&&w?' ':'')+b};
const N='(?:\\d+\\s+(?:and|&)\\s+(?:\\d+\\/\\d+|[½⅓⅔¼¾⅛⅜⅝⅞])|\\d+\\s+\\d+\\/\\d+|\\d+\\/\\d+|\\d*\\.?\\d+\\s*[½⅓⅔¼¾⅛⅜⅝⅞⅙⅕]?|[½⅓⅔¼¾⅛⅜⅝⅞⅙⅕])',UW='(?:cups?|c\\.|tablespoons?|tbsps?\\.?|teaspoons?|tsps?\\.?|pounds?|lbs?\\.?|ounces?|oz\\.?|fluid ounces?|fl\\.? oz\\.?|quarts?|pints?|gallons?|sticks?|grams?|g|kg|ml|milliliters?|liters?|l)\\b\\.?';
const LEAD=new RegExp(`^\\s*(${N})(?:\\s*(?:-|–|to)\\s*(${N}))?\\s*(${UW})?\\s*`,'i');
const metric=(q,u)=>u==='g'?(q>=1000?(q/1000).toFixed(q%1000?2:0).replace(/0$/,'')+' kg':(q<10?+q.toFixed(1):Math.round(q))+' g'):u==='ml'?(q>=1000?+(q/1000).toFixed(2)+' L':(q<20?Math.max(.5,Math.round(q*2)/2):q<60?Math.round(q):Math.round(q/5)*5)+' ml'):'';
export function amounts(raw,l,m){const x=LEAD.exec(raw.replace(/⁄/g,'/')),met=l.qty!=null?metric(l.qty*m,l.unit):'';if(!x)return['',met&&l.qty?met:'',raw];let rest=raw.replace(/⁄/g,'/').slice(x[0].length).replace(/^\(\s*[^()]*\d\s*(g|grams?|ml|kg)\b[^()]*\)\s*/i,'').replace(/^\/\s*\d+\s*(g|ml)\b\s*/i,'').replace(/^of\s+/i,'');let u=x[3]||'';if(u.length>2&&!x[2]&&num(x[1])*m<=1)u=u.replace(/s(\.?)$/i,'$1');let us=nice(num(x[1])*m)+(x[2]?'-'+nice(num(x[2])*m):'')+(u?' '+u.toLowerCase():'');
  if(/^(g|grams?|kg|ml|milliliters?|l|liters?)$/i.test(u))us=l.qty!=null?F.fmt(l.qty*m,l.unit):us;return[us,met,rest||raw]}

async function build(){const[R,plan,inv,list,settings,stores,prices]=await Promise.all([get('recipes','&archived=is.false'),get('plan',`&day=gte.${plus(today,-14)}&order=day,id`),get('inventory'),get('list_items','&order=id'),get('settings'),get('stores','&order=sort'),get('prices','&order=id')]);
  const RM=new Map(R.map(r=>(r.parsed=(r.ingredients||[]).map(F.parseLine),[r.id,r])));
  const W=q.get('w')&&/^\d{4}-\d\d-\d\d$/.test(q.get('w'))?q.get('w'):monday(plus(today,1)),E=plus(W,6),days=[...Array(7)].map((_,i)=>plus(W,i)),P=plan.filter(p=>p.day>=W&&p.day<=E);
  const only=q.get('only')==='buy',buyPage=()=>shopPage({plan,inventory:inv,list_items:list,settings,stores,prices},RM,only?'':E);if(only)return buyPage();
  if(!P.length)return`<section class="cover"><h1>Nothing planned yet</h1><p class="sub">Add meals for ${fm(W,{month:'long',day:'numeric'})} to ${fm(E,{month:'long',day:'numeric'})}, then print again.</p></section>`;
  const rec=p=>RM.get(p.recipe_id||p.leftover_of),cook=[],meals=new Map();
  for(const p of P){const r=RM.get(p.recipe_id);if(!r||r.kind==='quick'||r.print===false||p.state==='cooked')continue;let e=cook.find(c=>c.r.id===r.id&&c.m===+p.mult);if(!e)cook.push(e={r,m:+p.mult,uses:[],k:p.day+'|'+p.slot});e.uses.push(p)}
  // one page per meal: every part of it that gets cooked, in the order the cooking happens
  for(const c of cook)(meals.get(c.k)||meals.set(c.k,[]).get(c.k)).push(c);
  const main=c=>c.r.kind==='side'?1:0,first=L=>L.map(c=>X.cookDay(c.uses[0])).sort()[0],SO=Object.keys(SLOT),pages=[...meals].map(([k,L])=>({day:k.split('|')[0],slot:k.split('|')[1],L:L.sort((a,b)=>main(a)-main(b))})).sort((a,b)=>first(a.L)<first(b.L)?-1:first(a.L)>first(b.L)?1:a.day<b.day?-1:a.day>b.day?1:SO.indexOf(a.slot)-SO.indexOf(b.slot));
  let n=0;pages.forEach((g,i)=>g.L.forEach(c=>{c.n=++n;c.c=COL[i%COL.length]}));const ordered=pages.flatMap(g=>g.L);
  const cell=(d,k)=>{const L=P.filter(p=>p.day===d&&p.slot===k),out=L.length&&L.every(p=>away(p.title)&&!p.who);return`<td${out?' class="out"':''}>${L.map(p=>{const c=cook.find(c=>c.uses.includes(p)),t=esc(p.title)+(p.leftover_of?' <i>(made)</i>':c?` <b>${c.n}</b>`:'');return`<div class="it ${p.who?p.who[0].toLowerCase():away(p.title)&&!out?'o':''}">${t}</div>`}).join('')}</td>`};
  const ph=ordered.filter(c=>pic(c.r.image)),rows=SO.filter(k=>k!=='baking'||P.some(p=>p.slot==='baking'));
  const sum=(d,w)=>P.filter(p=>p.day===d&&(!p.who||p.who===w)).map(p=>entry(p,RM)).filter(Boolean).reduce((a,n)=>[a[0]+n.kcal,a[1]+(+n.p||0),a[2]+(+n.c||0),a[3]+(+n.f||0)],[0,0,0,0]).map(Math.round),tx=(w,a)=>a[0]?`<div>${w?w+' ':''}<b>${a[0].toLocaleString('en-US')}</b> cal<br>P ${a[1]} C ${a[2]} F ${a[3]}</div>`:'';
  const cals=d=>{const a=sum(d,'Alex'),b=sum(d,'Sam');return(a.join()===b.join()?tx('Each',a):tx('Alex',a)+tx('Sam',b))+(P.some(p=>p.day===d&&away(p.title)&&p.kcal==null)?'<div>plus the meal out</div>':'')};
  const pc=ph.length<=7?ph.length:Math.ceil(ph.length/2);
  let h=`<section class="cover" data-min=".6"><div class="fit"><div class="top"><h1>Weekly Meal Plan</h1><div class="sub">${fm(W,{weekday:'long',month:'long',day:'numeric'})} to ${fm(E,{weekday:'long',month:'long',day:'numeric',year:'numeric'})}</div></div>${ph.length?`<div class="thumbs" style="--n:${pc}">${ph.map(c=>`<div><div style="background-image:url('${pic(c.r.image)}');--c:${c.c}"><b>${c.n}</b></div><span>${esc(short(c.r.title))}</span></div>`).join('')}</div>`:''}
   <table class="wk"><tr><th></th>${days.map(d=>`<th>${fm(d,{weekday:'short'})} ${D(d).getDate()}</th>`).join('')}</tr>${rows.map(k=>`<tr><td>${SLOT[k]}</td>${days.map(d=>cell(d,k)).join('')}</tr>`).join('')}<tr class="cal"><td>Day total</td>${days.map(d=>`<td>${cals(d)}</td>`).join('')}</tr></table><p class="kick">Numbers match the recipe pages. Blue is only for Alex, berry is only for Sam, yellow means nobody's cooking. Calories and grams of protein, carbs and fat are estimates for one serving each.</p>`;
  // defrost and prep, on the cover
  const T=X.defrosts(plan.filter(p=>p.day<=E),RM,inv,today<W?today:W,21).filter(e=>e.day<=plus(E,1)),J=new Map(),add=(d,t)=>(J.get(d)||J.set(d,[]).get(d)).push(t);
  for(const e of T)add(e.on,`<b>Defrost</b> ${esc(e.qty+e.item)} for ${fm(e.day,{weekday:'long'})}${e.sure?'':', if it\'s frozen'}`);
  for(const c of ordered)for(const p of c.uses)if(p.make_on&&p.make_on!==p.day)add(p.make_on,`<b>Make ahead</b> ${esc(p.title)}${p.who?` for ${p.who}`:''} (${c.n}), for ${fm(p.day,{weekday:'long'})}`);
  for(const p of P)if(p.make_on&&p.make_on!==p.day&&p.recipe_id&&!cook.some(c=>c.uses.includes(p)))add(p.make_on,`<b>Make ahead</b> ${esc(p.title)}${p.who?` for ${p.who}`:''}, for ${fm(p.day,{weekday:'long'})}`);
  for(const c of ordered)if(X.toolsFor(c.r).some(t=>t.name==='Slow cooker'))for(const p of c.uses)add(X.cookDay(p),`<b>Start in the morning</b> ${esc(p.title)} in the slow cooker (${c.n})`);
  h+=`<h2 class="sec">Defrost and prep</h2>${J.size?`<div class="jobs">${[...J].sort((a,b)=>a[0]<b[0]?-1:1).map(([d,L])=>`<div class="job"><b>${fm(d,{weekday:'long',month:'short',day:'numeric'})}</b><ul>${L.map(t=>`<li><span class="box"></span>${t}</li>`).join('')}</ul></div>`).join('')}</div>`:'<p>Nothing to defrost or make ahead this week.</p>'}</div></section>`;
  h+=buyPage();
  // one page per meal
  const dn=L=>{const a=[...new Set(L.map(p=>p.day))];return a.length===1?fm(a[0],{weekday:'long'}):a.map(d=>fm(d,{weekday:'short'})).join(', ').replace(/, (?=[^,]*$)/,' and ')};
  for(const g of pages){const rest=P.filter(p=>p.day===g.day&&p.slot===g.slot&&!g.L.some(c=>c.uses.includes(p))&&!away(p.title)).map(p=>{const c=cook.find(c=>c.uses.includes(p)),t=esc(p.title)+(p.who?` for ${p.who}`:'');return t+(p.leftover_of?' (already made)':c?` (recipe ${c.n})`:'')}),one=g.L.length===1;
   h+=`<section class="meal ${one?'one':'many'}" style="--c:${g.L[0].c}" data-min=".5"><div class="fit"><div class="mh"><b>${fm(g.day,{weekday:'long'})} ${SLOT[g.slot].toLowerCase().replace('snacks','snack')}</b><span>${fm(g.day,{month:'long',day:'numeric'})}</span>${rest.length?`<span class="rest">Also in this meal: ${rest.join(', ')}</span>`:''}</div>`;
   for(const{r,m,uses,n}of g.L){const nu=nutrition(r),T=X.toolsFor(r),by=new Map();for(const p of uses){const k=SLOT[p.slot].toLowerCase().replace('snacks','snack')+(p.who?' for '+p.who:'');(by.get(k)||by.set(k,[]).get(k)).push(p)}
    const when=[...by].map(([k,L])=>dn(L)+' '+k).join('; '),mk=[...new Set(uses.filter(p=>p.make_on&&p.make_on!==p.day).map(p=>p.make_on))];
    const st=[['For',when],mk.length?['Make ahead',mk.map(d=>fm(d,{weekday:mk.length>1?'short':'long'})).join(', ')]:0,r.servings?['Makes',`${+(r.servings*m).toFixed(1)} servings`]:0,r.minutes?['Total time',r.minutes>=90?`${Math.floor(r.minutes/60)} hr${r.minutes%60?' '+r.minutes%60+' min':''}`:r.minutes+' min']:0,nu?['Per serving',`${nu.kcal} cal, ${Math.round(nu.p||0)}g protein`]:0,m!==1?['Batch',`${m}x the recipe`]:0].filter(Boolean);
    h+=`<article><div class="rh">${pic(r.image)?`<div class="hero" style="background-image:url('${pic(r.image)}')"></div>`:''}<div><h2 class="rt"><span class="num">${n}</span>${esc(r.title)}</h2><div class="src">${r.source?`From ${esc(r.source)}`:'Meal Planner recipe'}</div></div></div><div class="stats">${st.map(([a,b])=>`<div><span>${a}</span><b>${esc(b)}</b></div>`).join('')}</div>
    ${r.ingredients.length?`<div class="cols"><div><h4>Ingredients</h4><table class="ing"><tr><th>US</th><th>Metric</th><th></th></tr>${r.parsed.map((l,i)=>{const raw=r.ingredients[i];if(l.skip&&!l.item&&!/\d/.test(raw))return`<tr><td class="g" colspan="3">${esc(raw.replace(/:$/,''))}</td></tr>`;const[a,b,t]=amounts(raw,l,m);return`<tr><td>${esc(a)}</td><td>${esc(b)}</td><td>${esc(tidy(t))}</td></tr>`}).join('')}</table>${T.length?`<p class="tl"><b>Tools:</b> ${esc(T.map(t=>t.name.toLowerCase()).join(', '))}</p>`:''}</div><div><h4>Method</h4>${r.steps?.length?`<ol class="steps">${r.steps.map(s=>s.startsWith('## ')?`<li class="h">${esc(s.slice(3))}</li>`:`<li>${esc(tidy(s))}</li>`).join('')}</ol>${m!==1?`<p class="tl">Amounts in the method are for the full recipe. The ingredient list is already ${m}x.</p>`:''}`:'<p>The steps are on the original page.</p>'}${r.notes?`<p class="tl"><b>Notes:</b> ${esc(r.notes)}</p>`:''}</div></div>`:`<p class="miss">This recipe is only a link so far, so its ingredients and steps can't be printed: ${esc(r.url||'')}</p>`}</article>`}
   h+='</div></section>'}
  document.title=`Meal Plan ${W}`;return h}
// the same list the Shopping tab shows: same items, stores, aisles, package sizes and prices
const usd=n=>'$'+n.toFixed(2);
function shopPage(S,RM,end){const mode=q.get('m')==='quick'?'quick':'big',set=(k,d)=>S.settings.find(x=>x.k===k)?.v??d,pl=set('places',{}),at=/at=(-?[\d.]+),(-?[\d.]+)/.exec(location.hash),s=q.get('s')||'here';let to=rangeTo(mode);if(end&&end>to)to=end;
  const{L,check,P,ks,st,home}=shopPlan(S,RM,{to,mode,st:s==='here'?(at?{lat:+at[1],lon:+at[2]}:null):pl[s]}),B=P.best,sn=k=>S.stores.find(x=>x.k===k)?.name||k,by=(I,f)=>{const M=new Map();for(const x of[...I].sort((a,b)=>ORDER.indexOf(aisle(a))-ORDER.indexOf(aisle(b))))(M.get(f(x))||M.set(f(x),[]).get(f(x))).push(x);return M};
  const row=(x,tag)=>{const o=B?.pick.get(x);return`<p><span class="box"></span><span>${esc(F.pretty(x.item))}${o?` <i>${tag?esc(sn(o.store))+', ':''}buy ${o.n>1?o.n+' × ':''}${F.fmt(o.size.qty,o.size.unit)}, ${usd(o.cost)}${o.o.estimate?' (estimate)':''}</i>`:''}</span><b>${x.qty==null?'':F.fmt(x.qty,x.unit)}</b></p>`},cols=n=>n>80?4:n>18?3:2;
  const block=(I,tag)=>`<div class="shop" style="columns:${cols(I.length)}">${[...by(I,aisle)].map(([a,J])=>`<div><h3>${esc(a)}</h3>${J.map(x=>row(x,tag)).join('')}</div>`).join('')}</div>`;
  const order=st&&home&&ks.length?roughRoute(ks,st,home).stops.map(p=>p[0]):ks,G=[...new Set([...order,...ks])].map(k=>[k,L.filter(x=>B?.pick.get(x)?.store===k)]).filter(x=>x[1].length),rest=L.filter(x=>!B?.pick.get(x)),store=q.get('g')!=='aisle'&&B;
  let h=`<section class="buy" data-min=".5"><div class="fit"><h2 class="sec">Shopping list</h2>`;if(!L.length&&!check.length)return h+'<p>You have everything.</p></div></section>';
  h+=`<p class="bsub">For meals through ${fm(to,{weekday:'long',month:'long',day:'numeric'})}.${B?` ${G.map(([k,I])=>`${esc(sn(k))} ${usd(I.reduce((a,x)=>a+B.pick.get(x).cost,0))}`).join(', then ')}. Prices cover ${B.pick.size} of ${L.length} items.`:''}</p>`;
  h+=store?[...G,...(rest.length?[['',rest]]:[])].map(([k,I])=>`<h3 class="sto"><span>${k?esc(sn(k)):'Any store'}</span><i>${k?I.length+' item'+(I.length===1?'':'s'):'No saved price at these stores'}</i></h3>${block(I)}`).join(''):block(L,1);
  if(check.length)h+=`<h3 class="sto"><span>Check at home first</span></h3><div class="shop" style="columns:4"><div style="break-inside:auto">${check.map(c=>`<p><span class="box"></span><span>${esc(F.pretty(c.item))}</span></p>`).join('')}</div></div>`;
  return h+'</div></section>'}
const short=t=>t.replace(/\(.*?\)/g,'').replace(/ (Lunches|Boxes)$/,'').trim();
// Every section is exactly one sheet: text grows or shrinks until it fits. Each row of facts stays on one line.
function fit(){for(const s of document.querySelectorAll('section')){const f=s.querySelector('.fit');if(!f)continue;const H=s.clientHeight-parseFloat(getComputedStyle(s).paddingTop)*2,lo=+s.dataset.min||.5;
  const ok=k=>{s.style.setProperty('--k',k);for(const r of s.querySelectorAll('.stats')){r.style.fontSize='';let z=1;while(r.scrollWidth>r.clientWidth+1&&z>.55){z-=.03;r.style.fontSize=z+'em'}}return f.scrollHeight<=H&&f.scrollWidth<=f.clientWidth+1};
  let k=s.classList.contains('one')?1.22:1.12;while(!ok(k)&&k>lo)k=+(k-.02).toFixed(2);s.dataset.k=k;
  // if a big meal would print too small to read, give each recipe its own sheet instead
  const A=[...s.querySelectorAll('article')];if(A.length>1&&k<.66){for(const a of A.slice(1).reverse()){const t=s.cloneNode(true);t.querySelectorAll('article').forEach(x=>x.remove());t.querySelector('.fit').append(a);t.className='meal one';s.after(t)}s.className='meal one';return fit()}}}
async function show(){document.getElementById('book').innerHTML=await build();await document.fonts.ready;await Promise.all(['600 12px Lora','700 12px Lora','400 12px "Source Sans 3"','600 12px "Source Sans 3"','700 12px "Source Sans 3"'].map(f=>document.fonts.load(f).catch(()=>{})));fit();
  const U=[...document.querySelectorAll('[style*="background-image"]')].map(e=>/url\(['"]?(.*?)['"]?\)/.exec(e.style.backgroundImage)?.[1]).filter(Boolean);await Promise.race([Promise.all([...new Set(U)].map(u=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=u}))),new Promise(r=>setTimeout(r,15000))])}
try{if(!key)throw new Error('Open this from the Print button in Meal Planner.');await show();
  document.getElementById('note').textContent='Ready. This is rebuilt from the plan every time you open it.';document.body.dataset.ready='1';if(!q.has('auto'))print();
  // coming back to this tab after changing the plan rebuilds it
  let gone=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)gone=Date.now();else if(gone&&Date.now()-gone>4000)show().catch(()=>{})})}
catch(e){document.getElementById('note').textContent=e.message;document.body.dataset.ready='error'}
