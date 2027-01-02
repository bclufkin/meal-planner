// Shows an ingredient line at any batch size, in US or metric amounts, keeping the recipe's own wording.
import{conv,fmt,U,info}from'./food.js?v=10.22';
const V={'½':.5,'⅓':1/3,'⅔':2/3,'¼':.25,'¾':.75,'⅛':.125,'⅜':.375,'⅝':.625,'⅞':.875,'⅙':1/6,'⅕':.2},FC={'1/2':'½','1/3':'⅓','2/3':'⅔','1/4':'¼','3/4':'¾','1/8':'⅛','3/8':'⅜','5/8':'⅝','7/8':'⅞'};
const N='(?:\\d+\\s*[½⅓⅔¼¾⅛⅜⅝⅞⅙⅕]|\\d+/\\d+|\\d*\\.?\\d+|[½⅓⅔¼¾⅛⅜⅝⅞⅙⅕])';
const num=s=>{const m=/^(\d+)?\s*([½⅓⅔¼¾⅛⅜⅝⅞⅙⅕])$/.exec(s);if(m)return(+m[1]||0)+V[m[2]];if(/\//.test(s)){const[a,b]=s.split('/');return a/b}return+s};
export const nice=n=>{if(n>=20)return String(Math.round(n));const w=Math.floor(n+1e-6),f=n-w;let b='',e=.045;for(const[s,v]of[...Object.entries(V).slice(0,9),['',0],['+',1]])if(Math.abs(f-v)<e){e=Math.abs(f-v);b=s}if(!w&&Math.abs(n-.0625)<.01)return'1/16';if(e===.045||!w&&!b)return String(+n.toFixed(n<1?2:1));return b==='+'?String(w+1):(w||!b?w:'')+b};
const UW=[['cup','cups?'],['tbsp','tablespoons?|tbsps?|tbs|T'],['tsp','teaspoons?|tsps?'],['lb','pounds?|lbs?'],['floz','fluid ounces?|fl\\.? ?oz'],['oz','ounces?|oz'],['qt','quarts?|qts?'],['pt','pints?|pts?'],['gal','gallons?|gal'],['g','grams?|g|gr'],['kg','kilograms?|kg'],['ml','milliliters?|millilitres?|ml'],['l','liters?|litres?|l'],['stick','sticks?'],['n','cloves?|slices?|sprigs?|sheets?|stalks?']];
const cups=n=>{const w=Math.floor(n),f=n-w,b=[['',0],...Object.entries(V).slice(0,9).filter(([,v])=>n<1||v*8%2===0||v*3%1<.01||v*3%1>.99),['+',1]].reduce((a,x)=>Math.abs(x[1]-f)<Math.abs(a[1]-f)?x:a),q=w+b[1];return(b[0]==='+'?w+1:(w||'')+b[0]||'⅛')+(q>1?' cups':' cup')};
const uk=w=>{const x=w.replace(/\.$/,'');return x==='T'?'tbsp':UW.find(([,r])=>new RegExp('^(?:'+r+')$','i').test(x))?.[0]};
const AM=new RegExp(`(?<![\\d.½⅓⅔¼¾⅛⅜⅝⅞A-Za-z]|\\d\\/)(${N})(\\s*(?:-|–|to|or)\\s*)?(?:(?<=(?:-|–|to|or)\\s*)(${N}))?\\s*-?\\s*(${UW.map(x=>x[1]).join('|')})(?![A-Za-z])\\.?`,'gi');
const SPIRIT=/\b(gin|vodka|rum|tequila|bourbon|whiske?y|vermouth|liqueur|juice|syrup|wine|champagne|soda|campari|aperol)\b/i;
// 1 large egg, 2 large eggs
const HEAD='head|bunch|recipe|bulb|handful|piece|stalk|package|can|jar|bag|box|rack|loaf|batch',NOUN='egg|yolk|onion|lemon|lime|orange|apple|banana|carrot|potato|tomato|pepper|shallot|cucumber|breast|thigh|tenderloin|avocado|pear|peach|clove|cube|bun|tortilla|scallion|squash|leaf|sausage|chicken|turkey|cabbage|eggplant|date|crust';
const many=w=>/(potato|tomato|bunch|box|batch|peach|squash)$/i.test(w)?w+'es':/(leaf|loaf)$/i.test(w)?w.slice(0,-1)+'ves':w+'s',single=w=>/ves$/i.test(w)?w.slice(0,-3)+'f':/(potato|tomato|bunch|box|batch|peach|squash)es$/i.test(w)?w.slice(0,-2):w.replace(/s$/i,'');
function count(s,was,now){if(was>1===now>1)return s;const pp=/^\S+ \([^)]*\)/.exec(s)?.[0].length||0,k0=s.slice(pp).search(/[,(;]| - |\/| (?:cut|with|or|for) /),k=k0<0?-1:k0+pp,a=k<0?s:s.slice(0,k),h=new RegExp(`\\b((?:${HEAD}|(?:${NOUN}))(?:s|es)?|leaves|loaves)\\b`,'gi'),L=[...a.matchAll(h)];if(!L.length)return s;const x=L.find(x=>new RegExp('^(?:'+HEAD+'|loaves)(?:s|es)?$','i').test(x[0]))||L[L.length-1],base=single(x[0]);if(/^(chicken|turkey|cabbage)$/i.test(base)&&L.length>1&&x!==L[L.length-1])return s;return s.slice(0,x.index)+(now>1?many(base):base)+s.slice(x.index+x[0].length)}
const MET=new Set(['g','kg','ml','l']),KEEP=new Set(['tsp','tbsp','n']),PK='cans?|jars?|packages?|pkgs?|bags?|box(?:es)?|containers?|tubs?|bottles?|packets?|blocks?|tins?|cartons?|loaf|loaves|envelopes?';
const mfmt=(q,u)=>{if(u==='kg'){q*=1000;u='g'}if(u==='l'){q*=1000;u='ml'}if(q>=1000)return+(q/1000).toFixed(2)+(u==='g'?' kg':' L');return(q<10?+q.toFixed(1):u==='ml'&&q>20?Math.round(q/5)*5:Math.round(q))+' '+u};
const plural=(w,q)=>/^(cup|tablespoon|teaspoon|pound|ounce|quart|pint|gallon|stick|clove|slice|sprig|sheet|stalk|lb)s?\.?$/i.test(w)?(b=>q>1&&!/^lb$/i.test(b)?b+'s':q>1?w.replace(/\.$/,''):b)(w.replace(/s?\.?$/i,'')):w;
export const tidy=s=>String(s).replace(/⁄/g,'/').replace(/[\u2009\u200a\u00a0]/g,' ').replace(/\(\(([^()]*)\)([^()]*)\)/g,'($1$2)').replace(/\(\s*,\s*/g,'(').replace(/\*([^*]+)\*/g,'$1').replace(/\*+/g,'').replace(/(?<![\d/])(\d+\s+(?:and\s+)?)?(\d\/\d)(?![\d/])/g,(m,a,f)=>FC[f]?(a?parseInt(a):'')+FC[f]:m).replace(/(\d)\s+([½⅓⅔¼¾⅛⅜⅝⅞])/g,'$1$2').replace(/\s+([,;])/g,'$1').replace(/\s+/g,' ').trim();
// l is the parsed line, m the batch size, sys 'us' or 'metric'
export function line(raw,l,m=1,sys='us'){let s=tidy(raw);const A=[];
  for(const x of s.matchAll(AM)){const u=uk(x[4]);if(!u)continue;const a=s.slice(0,x.index),z=s.slice(x.index+x[0].length);
    if(/\b(into|every|per|by)\s+(about\s+)?$/i.test(a)||u==='n'&&x.index&&!/\($/.test(a))continue;
    const pr=A[A.length-1],pkg=pr?.pkg&&/^[\s/]+$/.test(s.slice(pr.e,x.index))||new RegExp(`^\\s*[^()\\w]*\\)?\\s*(?:${PK})\\b`,'i').test(z)||/^\s*(each|apiece)\b|^[^()]*\beach\)/i.test(z)||new RegExp(`^(?:about )?${N}(?: (?:${PK}))?\\s*\\(?$`,'i').test(a)||new RegExp(`\\b(?:${PK})\\s*\\((?:about )?$`,'i').test(a);
    A.push({i:x.index,e:x.index+x[0].length,q:num(x[1]),j:x[2]||'',q2:x[3]?num(x[3]):null,u,w:x[4],pkg,end:/\.$/.test(x[0])?'.':''})}
  const met=A.some(a=>MET.has(a.u)&&!a.pkg),us=A.some(a=>!MET.has(a.u)&&a.u!=='n'&&!a.pkg),out=[];let p=0,skip=-1;
  const show=a=>{const k=a.pkg?1:m,q=a.q*k,q2=a.q2==null?null:a.q2*k,j=/to|or/.test(a.j)?a.j.replace(/\s+/g,' '):'-',two=f=>q2==null?f(q):f(q).replace(/ [A-Za-z]+$/,'')+j+f(q2),M=MET.has(a.u);
    if(sys==='metric'&&!M&&!KEEP.has(a.u)){const d=a.u==='stick'?['g',113.4]:U[a.u],c=d[0]==='ml'&&a.u!=='floz'&&l?.item?conv(l.item,1,a.u):null,f=c&&c.unit==='g'&&info(l.item).base==='g'?[c.qty,'g']:a.u==='oz'&&(info(l?.item||'').base==='ml'||SPIRIT.test(s))&&!a.pkg?[29.57,'ml']:[d[1],d[0]];return two(x=>mfmt(x*f[0],f[1]))}
    if(M&&sys==='us'&&!us&&!a.pkg){const d=U[a.u],c=d[0]==='g'&&l?.item?info(l.item):null,g=/\($/.test(s.slice(0,a.i))||a.pkg?'':' ('+two(x=>mfmt(x,a.u))+')';if(c?.cup&&c.aisle==='Baking'&&!a.pkg){const k=q*d[1]/c.cup;return two(x=>k<.24?fmt(x*d[1]/c.cup*236.6,'ml'):cups(x*d[1]/c.cup))+g}if(d[0]==='g'&&q*d[1]<440)return two(x=>nice(Math.max(.25,Math.round(x*d[1]/28.35*4)/4))+' oz')+g;return two(x=>fmt(x*d[1],d[0]))+g}
    return M?two(x=>mfmt(x,a.u)):two(x=>nice(x)+' '+(k===1?a.w:plural(a.w,q2??q)))+(k===1?a.end:'')};
  const lead=new RegExp(`^((?:about|approximately|approx\\.?|scant|heaping|generous|juice (?:of|from)|zest (?:of|from)|(?:juice and zest|zest and juice) of) )?(${N})(?:(\\s*(?:-|–|to|or)\\s*)(${N}))?(?=[\\s(]|$)(?!\\s*%)`,'i').exec(s),first=A[0]&&!/[A-Za-z]{3}/.test(s.slice(0,A[0].i).replace(/^(about|approximately|scant|heaping|generous) /i,''))&&!/\d|[½⅓⅔¼¾⅛⅜⅝⅞]/.test(s.slice(0,A[0].i))?A[0]:null;
  // in metric, a line that already gives grams, ml or a weight uses that instead of working it out from cups
  if(sys==='metric'&&first&&!first.pkg&&!KEEP.has(first.u)&&!MET.has(first.u)){let n=0,e=first.e,g=null,w=first.u==='oz'||first.u==='lb'?first:null;for(;n<A.length;n++){const a=A[n];if(n&&!/^[\s()/,.]*(about |or )?[\s(]*$/i.test(s.slice(A[n-1].e,a.i)))break;if(a.pkg)break;if(MET.has(a.u))g??=a;else if(a.u==='oz'||a.u==='lb')w??=a;e=a.e}
    let best=g||(n>1?w:null);if(!g){const t=A.slice(n).find(a=>MET.has(a.u)&&!a.pkg&&/\((about )?$/.test(s.slice(0,a.i))&&/^\)/.test(s.slice(a.e)));if(t){const b=s.slice(0,t.i).replace(/\((about )?$/,'').length;s=s.slice(0,b)+' '.repeat(t.e+1-b)+s.slice(t.e+1);A.splice(A.indexOf(t),1);best=t}}
    if(best&&(best!==first||n>1)){const cut=s.slice(first.i,e),open=cut.split('(').length-cut.split(')').length;if(open>0){const c=s.indexOf(')',e);if(c>=0&&!/[A-Za-z]{4}/.test(s.slice(e,c)))e=c+1;else e=-1}if(e>0){out.push(s.slice(0,first.i),show(best));p=e;skip=n}}}
  A.forEach((a,n)=>{if(n<skip)return;
    if(!out.length&&lead&&!first){const q=num(lead[2])*m,q2=lead[4]?num(lead[4])*m:null;out.push((lead[1]||'')+nice(q)+(q2==null?'':(/to|or/.test(lead[3])?lead[3]:'-')+nice(q2)));p=lead[0].length}
    if(a.i<p)return;out.push(s.slice(p,a.i));if(a===first&&a.pkg&&m!==1)out.push(nice(m)+' × ');out.push(show(a));p=a.e});
  if(!out.length&&lead){const q=num(lead[2])*m,q2=lead[4]?num(lead[4])*m:null;out.push((lead[1]||'')+nice(q)+(q2==null?'':(/to|or/.test(lead[3])?lead[3]:'-')+nice(q2)));p=lead[0].length}
  s=out.join('')+s.slice(p);
  if(m!==1&&first)s=s.replace(new RegExp(`\\(((?:about )?)(${N})(?= (?:small|medium|large) )`),(_,a,b)=>'('+a+nice(num(b)*m));
  if(m!==1)s=s.replace(/^one\b/i,nice(m)).replace(/^two\b/i,nice(2*m)).replace(/^three\b/i,nice(3*m)).replace(new RegExp(`((?:g|kg|ml)\\)? \\/ )(${N})(?= [A-Z])`),(_,a,b)=>a+nice(num(b)*m));
  if(!first&&lead)s=count(s,num(lead[4]||lead[2]),num(lead[4]||lead[2])*m);
  return s.replace(/\(\s*\)/g,'').replace(/\s+([,)])/g,'$1').replace(/\s{2,}/g,' ').trim()}
// oven and meat temperatures inside the steps
const DG='(?:°|º|˚|degrees?)',T1=`(\\d{2,3})(?:(\\s*(?:-|–|to|and)\\s*)(\\d{2,3}))?\\s*${DG}?\\s*([FC])(?![A-Za-z])(?:\\s*${DG}(?!\\w))?`;
export function temps(t,sys='us'){const w=sys==='metric'?'C':'F',cv=(n,f)=>f===w?n:w==='C'?(c=>n>=250?Math.round(c/5)*5:Math.round(c))((n-32)/1.8):Math.round((n*1.8+32)/5)*5,sh=(a,j,b,f)=>cv(+a,f)+(b?j+cv(+b,f):'')+'°'+w;
  return String(t).replace(new RegExp(T1+`\\s*(?:\\(|\\/|or )\\s*`+T1+`(?:\\s*\\))?`,'g'),(m,a,j,b,f,c,k,d,g,z)=>(f===g?m:f===w?sh(a,j,b,f):sh(c,k,d,g))).replace(new RegExp(T1,'g'),(m,a,j,b,f)=>f===w?m:sh(a,j,b,f)).replace(new RegExp(`(\\d{3})(?:(\\s*(?:-|–|to)\\s*)(\\d{3}))?\\s*${DG}(?!\\s*[FC](?![a-z]))(?!\\s*(angle|turn))`,'g'),(m,a,j,b)=>w==='F'?m:sh(a,j,b,'F'))}

// what a recipe's ingredients cost at the lowest saved price per ounce, counting only the amount used
export function cost(r,prices,m=1){const miss=new Set(),from=new Set();let sum=0,n=0,all=0,date='';const M=new Map();for(const l of r.parsed||[]){if(l.skip||l.optional||!l.item||/^(ice )?water$|^ice$/.test(l.item)||info(l.item).level)continue;const k=l.item,e=M.get(k)||[];e.push(l);M.set(k,e)}
  for(const[item,L]of M){all++;const P=prices.filter(p=>p.item===item&&+p.price>0);let c=0,ok=L.length>0,hit=null;for(const l of L){if(l.qty==null){ok=L.some(x=>x.qty!=null)&&ok;continue}let b=null;for(const p of P){const s=conv(item,+p.size,p.unit);if(s.unit!==l.unit||!s.qty)continue;const per=p.price/s.qty;if(!b||per<b.per)b={per,p}}if(!b){ok=false;break}c+=b.per*l.qty*m;hit=b.p}
    if(ok&&hit){sum+=c;n++;from.add(hit.store);if(!date||hit.checked<date)date=hit.checked}else miss.add(item)}
  return{sum,n,all,date,miss:[...miss],stores:[...from]}}
