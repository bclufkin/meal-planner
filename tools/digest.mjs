// Builds the Saturday email from an export of the database.
// usage: TZ=America/New_York node tools/digest.mjs export.json out-folder
// The export holds: recipes, plan, inventory, list_items, stores, prices, settings, purchases.
import{readFileSync as rd,writeFileSync as wr,mkdirSync}from'fs';
import*as F from'../food.js';import{buildMail}from'../mail.js';import{adjust}from'../cost.js';
let raw=JSON.parse(rd(process.argv[2],'utf8'));
// accept the export however the query tool wrapped it
const find=x=>{if(typeof x==='string'){for(const m of[x,x.slice(x.indexOf('['),x.lastIndexOf(']')+1)])try{const r=find(JSON.parse(m));if(r)return r}catch{}return null}if(!x||typeof x!=='object')return null;if(x.recipes&&'plan'in x)return x;for(const v of Object.values(x)){const r=find(v);if(r)return r}return null};
const S=find(raw);if(!S)throw new Error('No meal planner export in that file');
for(const k of['recipes','plan','inventory','list_items','stores','prices','settings','purchases'])S[k]||=[];
for(const r of S.recipes){r.ingredients||=[];r.tags||=[];r.parsed=r.ingredients.map(F.parseLine)}
S.px=adjust(S,new Date().toLocaleDateString('en-CA'));
const{subject,html,text,summary}=buildMail(S);
const o=process.argv[3]||'.';mkdirSync(o,{recursive:true});wr(o+'/subject.txt',subject);wr(o+'/body.html',html);wr(o+'/body.txt',text);
console.log(JSON.stringify({...summary,html_bytes:html.length}));
