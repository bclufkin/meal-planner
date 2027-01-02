// Turns saved prices into the ones to plan with: takes the delivery markup off, puts sales back to
// the regular price once they end, and learns regular prices from what was actually paid.
import*as F from'./food.js?v=10.3';
const med=L=>{const a=[...L].sort((x,y)=>x-y),n=a.length>>1;return a.length?a.length%2?a[n]:(a[n-1]+a[n])/2:null},r2=n=>Math.round(n*100)/100;
// delivery services charge more than the shelf. Starting guess until receipts show the real gap
export const MARK=1.15;
// prices found on a delivery service keep the price shown there at the end of their link
export const listed=p=>{const m=/#listed=(\d+(?:\.\d+)?)$/.exec(p.url||'');return m?+m[1]:null};
// bought at a price someone typed or a receipt showed, not one the app filled in
const real=p=>!p.undone&&p.store&&+p.price>0&&+p.qty>0&&p.unit&&(p.alt?._r||/^r\d+-\d+$/.test(p.uid||''));
const unit=(i,pr,q,u)=>{const c=F.conv(i,+q,u);return c.qty>0?{per:pr/c.qty,unit:c.unit,qty:c.qty}:null};
// what each food usually costs per unit at each store: the middle of everything paid, so one sale doesn't count for much
export function paidAt(P){const M=new Map();for(const p of P||[]){if(!real(p))continue;const c=unit(p.item,+p.price,p.qty,p.unit);if(!c)continue;const k=p.item+'|'+p.store;(M.get(k)||M.set(k,[]).get(k)).push({...c,at:p.bought_at})}return M}
// how much higher each store's delivery prices are: typed in, learned from 3 or more receipts lines, or the starting guess
export function markups(prices,P,set={}){const M=paidAt(P),R={};for(const p of prices){const l=listed(p);if(!l)continue;const r=R[p.store]||={L:[],n:0};const c=unit(p.item,l,p.size,p.unit);if(!c)continue;const H=(M.get(p.item+'|'+p.store)||[]).filter(h=>h.unit===c.unit&&h.qty/c.qty>.75&&h.qty/c.qty<1.34);if(H.length){const q=c.per/med(H.map(h=>h.per));if(q>.7&&q<2)r.L.push(q)}r.n++}
  for(const k in R){const{L,n}=R[k],own=+set[k]||0,ok=L.length>=3;R[k]={n,from:L.length,m:own>=1?own:ok?Math.min(1.5,Math.max(1,med(L))):MARK,how:own>=1?'set':ok?'receipts':'guess'}}return R}
export function adjust({prices,paid,purchases,settings},today){const P=paid||purchases||[],M=paidAt(P),K=markups(prices,P,settings?.find(s=>s.k==='markup')?.v||{});
  return prices.map(p=>{const o={...p,price:+p.price},l=listed(p),H=(M.get(p.item+'|'+p.store)||[]);if(l)o.price=Math.max(.01,r2(l/K[p.store].m));
    const c=H.length?F.conv(p.item,+p.size,p.unit):null,U=c?H.filter(h=>h.unit===c.unit&&h.qty/c.qty>.4&&h.qty/c.qty<2.5):[],usual=U.length?r2(med(U.map(h=>h.per))*c.qty):0;
    if(p.deal&&p.deal_ends&&p.deal_ends<today){const w=/was \$([\d.]+)/.exec(p.deal);o.deal=null;if(w&&+w[1]>=o.price){o.price=+w[1];o.note='regular price'}else if(usual>o.price){o.price=usual;o.note='usual price, from receipts'}else{o.note='sale may be over';o.estimate=true}}
    else if(/^Receipt: /.test(p.product)&&U.length>2&&usual>0&&Math.abs(usual-o.price)>.005&&(new Date(today)-new Date(p.checked))/864e5>14){o.price=usual;o.note='usual price, from receipts'}
    return o})}
