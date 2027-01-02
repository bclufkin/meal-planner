// The demo's stand-in for the server: everything lives in this browser and nothing is sent anywhere.
import{make}from'./demo-data.js?v=10.21';
const KEY='mpdemo.db',day=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let D=null;const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{}};
// starts fresh on a new day, so the sample week is always current
function open(){let s=null;try{s=JSON.parse(localStorage.getItem(KEY))}catch{}if(s&&s._day===day()&&s._v===10)D=s;else if(!D||D._day!==day()){D={...make(),_day:day(),_v:10,_id:5000};save()}return D}
export function reset(){D=null;try{for(const k of Object.keys(localStorage))if(k.startsWith('mpdemo.'))localStorage.removeItem(k)}catch{}location.replace(location.pathname)}
const DEF={guides:{body:"",url:null},plan:{state:'planned',mult:1,who:null,make_on:null,leftover_of:null,recipe_id:null,leftover_inv:null,cook:null,kcal:null,used:[],side_ok:false,event_id:null},events:{eat_at:'17:00',guests:8,ovens:1,notes:null,dishes:[],tasks:[],done:[]},cook_log:{who:null,plan_id:null},recipes:{tags:[],kinds:[],steps:[],ingredients:[],archived:false,print:true,image:null,notes:null,fav:false,cuisine:null,difficulty:null,role:null,parts:null},inventory:{leftover:false,use_by:null,use_by_auto:true,loc:'pantry',level:null,qty:null,unit:null},list_items:{qty:null,unit:null,food:true},purchases:{undone:false}};
const id=()=>++D._id,now=()=>new Date().toISOString(),num=x=>x==null?null:+x;
function adjust(L){const o=[];for(const d of L||[]){if(d.id!=null){const r=D.inventory.find(x=>x.id===+d.id);if(!r)continue;if('level'in d){o.push({id:r.id,level:r.level});r.level=d.level}else{const q=Math.max(0,(+r.qty||0)+ +d.delta);o.push({id:r.id,delta:(+r.qty||0)-q});r.qty=q}r.updated_at=now()}
  else{const n={...DEF.inventory,id:id(),item:d.item,qty:num(d.qty),unit:d.unit??null,level:d.level??null,loc:d.loc||'pantry',use_by:d.use_by||null,leftover:!!d.leftover,added_on:day(),updated_at:now()};D.inventory.push(n);o.push({id:n.id,delta:-(n.qty||0),created:true})}}return o}
const undo=u=>{adjust(u.map(({created,...x})=>x));const C=new Set(u.filter(x=>x.created).map(x=>x.id));D.inventory=D.inventory.filter(r=>!(C.has(r.id)&&!r.qty))};
const RPC={check_key:()=>true,adjust:b=>adjust(b.deltas),
  buy:b=>{let l=null;if(b.p_list!=null){l=D.list_items.find(x=>x.id===+b.p_list);if(!l)throw new Error('Already bought or removed');D.list_items=D.list_items.filter(x=>x!==l)}const n={id:id(),...b.p,applied:adjust(b.deltas),list_row:l,bought_at:now(),undone:false};D.purchases.unshift(n);return n.id},
  unbuy:b=>{const r=D.purchases.find(x=>x.id===+b.p_id);if(!r)return null;undo(r.applied);if(r.list_row)D.list_items.push({...r.list_row,id:id()});D.purchases=D.purchases.filter(x=>x!==r);return null},
  cook:b=>{const p=D.plan.find(x=>x.id===+b.p_id);if(!p||p.state!=='planned')throw new Error('Already marked as cooked');Object.assign(p,{used:adjust(b.deltas),state:'cooked',mult:b.p_mult,cooked_at:now()});return null},
  photo_close:()=>null,photo_start:()=>{throw new Error('This part is turned off in the demo.')},
  email_status:()=>({connected:false}),email_connect:()=>{throw new Error('This part is turned off in the demo.')},
  uncook:b=>{const p=D.plan.find(x=>x.id===+b.p_id);if(p?.state==='cooked'){undo(p.used||[]);Object.assign(p,{state:'planned',cooked_at:null,used:[]})}return null}};
const SORT={plan:(a,b)=>a.day<b.day?-1:a.day>b.day?1:a.id-b.id,recipes:(a,b)=>a.title<b.title?-1:1,inventory:(a,b)=>a.item<b.item?-1:1,stores:(a,b)=>a.sort-b.sort,purchases:(a,b)=>a.bought_at<b.bought_at?1:-1};
export async function api(path,o={}){open();const u=new URL(path,'https://x'),t=u.pathname.split('/rest/v1/')[1]||'',b=o.body?JSON.parse(o.body):null,M=o.method||'GET';let r=null;
  if(t.startsWith('rpc/'))r=RPC[t.slice(4)](b);
  else{const T=D[t]||=[],w=[...u.searchParams].find(([,v])=>v.startsWith('eq.')),hit=x=>w&&String(x[w[0]])===w[1].slice(3);
    if(M==='GET')return structuredClone(T.filter(x=>!x.archived)).sort(SORT[t]||((a,b)=>a.id-b.id));
    if(M==='POST'){const k=u.searchParams.get('on_conflict'),L=[].concat(b);r=[];for(const x of L){if(k){const old=T.find(y=>y[k]===x[k]);if(old){Object.assign(old,x);r.push(old);continue}}const n={...(k?{}:{id:id(),created_at:now()}),...DEF[t],...x};T.push(n);r.push(n)}}
    if(M==='PATCH')T.filter(hit).forEach(x=>Object.assign(x,b));if(M==='DELETE')D[t]=T.filter(x=>!hit(x))}
  save();return structuredClone(r)}
