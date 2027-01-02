# Rebuilds /demo from the live app. Run after every release.
import re,os,shutil,json
P=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';O=P+'demo/';W=P+'tools/';os.makedirs(O,exist_ok=True)
def names(s):
    s=s.replace('Brad','Alex').replace('brad','alex')
    return re.sub(r'(?<![A-Za-z])wes(?![A-Za-z])','sam',re.sub(r'\bWes\b','Sam',s))
for f in ['app.js','food.js','nutr.js','photos.js','print.css','print.html','print.js','routes.js','shop.js','week.js','save.js','cost.js','mail.js','units.js','pair.js','book.js','subs.js','step.js','feast.js','guide.js','off.js','log.js','diet.js','smart.js','style.css','index.html']:open(O+f,'w').write(names(open(P+f).read()))
shutil.copy(P+'icon.png',O+'icon.png')
shutil.copytree(P+'vendor',O+'vendor',dirs_exist_ok=True)
def ed(f,L):
    s=open(O+f).read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:80]);s=s.replace(a,b)
    open(O+f,'w').write(s)
s=open(O+'app.js').read();ver=re.search(r"VER='([\d.]+)'",s)[1]
def cut(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
cut("const API='","const $=","import{api,reset}from'./demo-db.js?v=8.0';const API='';const OFF=()=>{throw new Error('This part is turned off in the demo.')};\n")
s=s.replace("'mp.'+k","'mpdemo.'+k")
cut("let key=(location.hash","let S={","const key='demo',kc={async get(){return key},async set(){}},incoming='';\n")
cut("const H=()=>","const db={","")
s=s.replace("start:ls.get('start')||'here'","start:ls.get('start')||'home'")
cut("const prCall=","function priceSheet","const prCall=async()=>OFF();\n")
s=s.replace("pushon:async e=>{","pushon:async e=>{return toast('Alerts are turned off in the demo.');",1)
s=s.replace("try{const x=await fetch(API+'/functions/v1/import-recipe'","try{OFF();const x=await fetch(API+'/functions/v1/import-recipe'",1)
s=s.replace("if(!document.querySelector('link[rel=manifest]'))manifest();","").replace("key='';ls.set('key','');","").replace("key=k;ls.set('key',k)","")
assert s.count('${nytPhotos()}')==1;s=s.replace('${nytPhotos()}','')
assert s.count(';flushOut();keepShell()')==1;s=s.replace(';flushOut();keepShell()',';flushOut()')
s+="\ndocument.getElementById('demo-reset').onclick=()=>{if(confirm('Put the demo back to how it started?'))reset()};\n"
open(O+'app.js','w').write(s)
t=open(O+'print.js').read()
t=re.sub(r"const API='[^\n]*?';\nconst key=.*?,q=new","import{api}from'./demo-db.js?v=8.0';\nconst key='demo',q=new",t,flags=re.S)
t=re.sub(r"const get=async.*?;return r\.json\(\)\};","const get=t=>api('/rest/v1/'+t);",t,flags=re.S)
open(O+'print.js','w').write(t)
bar='<div id="demo-bar"><span><b>Demo.</b> The people and prices are made up. Anything you change stays on this device.</span><button id="demo-reset">Start over</button></div>'
ed('index.html',[('<body data-tab="week"><header','<body data-tab="week">'+bar+'<header'),('<title>Meal Planner</title>','<title>Meal Planner demo</title><meta property="og:title" content="Meal Planner demo"><meta property="og:description" content="Plan meals, build the shopping list and compare stores. Sample data, safe to click around in.">')])
open(O+'style.css','a').write('\n#demo-bar{display:flex;gap:12px;align-items:center;justify-content:space-between;background:var(--sunt);color:var(--sun);font-size:14px;padding:8px 16px;margin-top:env(safe-area-inset-top)}#demo-bar+#hdr{padding-top:6px}@media(min-width:1000px){#demo-bar{padding:10px 36px;margin-top:0}#demo-bar+#hdr{padding-top:24px}}#demo-bar button{flex:none;min-height:38px;padding:6px 12px;border-radius:9px;border:1px solid currentColor;background:none;color:inherit;font:inherit;font-weight:600}\n')
d=open(W+'demo-data.js').read()
d=d.replace('const X={};','const X='+open(W+'demo-snapshot.json').read()+';',1)
open(O+'demo-data.js','w').write(d);shutil.copy(W+'demo-db.js',O+'demo-db.js')
for f in os.listdir(O):
    if f.endswith(('.js','.html')):
        x=open(O+f).read();open(O+f,'w').write(re.sub(r"(\?v=)8\.0\b",r"\g<1>"+ver,x))
for f in os.listdir(O):
    if f.endswith('png') or f=='vendor':continue
    x=open(O+f).read();bad=[w for w in [r'\bBrad\b(?! Emerson)','rating_brad','\\bWes\\b','rating_wes','supabase','odukdq','sb_publishable'] if re.search(w,x)];print(f,bad) if bad else None
