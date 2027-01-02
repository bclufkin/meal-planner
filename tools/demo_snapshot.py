# Turns an export of recipes, plan, inventory and tools into the public copy the demo uses.
# usage: python3 tools/demo_snapshot.py export.json [more words to check for]
# Left out on purpose: step-by-step text from other sites, ratings, household names, addresses and settings.
import json,re,sys,os,datetime as dt
d=json.load(open(sys.argv[1]));D=dt.date.fromisoformat
nm=lambda s:re.sub(r'\bWes\b','Sam',re.sub(r'\bBrad\b','Alex',s)) if s else s
def note(n):
    if not n:return None
    n=re.sub(r'First place, [^.]*\.|State Fair entry[^.]*\.|Your own recipe\.|(Doubled) for the 2026 boxes',lambda m:m[1] or '',n);return re.sub(r'\s+',' ',n).strip() or None
R=[]
# NYT Cooking photos stay in the private copy; the demo keeps the free photo it already had
OLD={}
try:OLD={r['id']:(r['image'],r['image_credit']) for r in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'demo-snapshot.json')))['recipes']}
except OSError:pass
NY=lambda u:'nyt.com' in (u or '') or 'nytimes.com' in (u or '')
for r in d['recipes']:
    img=r['image'] if (r['image'] or '').startswith('https://') else None
    if NY(img):img,r['image_credit']=OLD.get(r['id'],(None,None))
    R.append(dict(id=r['id'],title=r['title'],url=r['url'],source=r['source'],kind=r['kind'],kinds=r['kinds'] or [],tags=r['tags'],servings=r['servings'],yield_text=r['yield_text'],minutes=r['minutes'],ingredients=r['ingredients'] or [],steps=[] if r['url'] or 'NYT' in (r['notes'] or '') else (r['steps'] or []),image=img,image_credit=r['image_credit'],notes=note(r['notes']),rating_alex=None,rating_sam=None,fav=False,cuisine=r.get('cuisine'),difficulty=r.get('difficulty'),role=r.get('role'),parts=r.get('parts'),archived=False,nutrition=r['nutrition'],tools=r['tools'],print=r['print']))
# the busiest planned week, stored as days from its Monday
wk={}
for p in d['plan'] or []:x=D(p['day']);wk.setdefault(x-dt.timedelta(x.weekday()),[]).append(p)
mo=max(wk,key=lambda w:len(wk[w]));off=lambda s:(D(s)-mo).days if s else None
P=[dict(d=off(p['day']),slot=p['slot'],recipe_id=p['recipe_id'],leftover_of=p['leftover_of'],title=re.sub(r"^(Eating out|Friend's house|Takeout):.*",r'\1',p['title']),mult=p['mult'],who=nm(p['who']),mk=off(p['make_on'])) for p in wk[mo]]
I=[dict(item=i['item'],qty=i['qty'],unit=i['unit'],level=i['level'],loc=i['loc'],leftover=i['leftover'],age=(dt.date.today()-D(i['added_on'])).days) for i in d['inventory'] or []]
out=json.dumps(dict(recipes=R,plan=P,inventory=I,tools=d['tools']),ensure_ascii=False,separators=(',',':'))
bad=[w for w in (r'\bBrad\b',r'\bWes\b',*sys.argv[2:]) if re.search(w,re.sub(r'Karen and Brad Emerson','',out))];print('names found:',bad)
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'demo-snapshot.json'),'w').write(out);print(len(R),'recipes,',sum(bool(r['steps']) for r in R),'with steps,',len(P),'meals,',len(out)//1000,'KB')
