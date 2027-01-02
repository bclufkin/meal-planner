// Ingredient parsing, unit conversion and planning maths. No page access here, so it can be tested with node.
const FR={'½':.5,'⅓':1/3,'⅔':2/3,'¼':.25,'¾':.75,'⅛':.125,'⅜':.375,'⅝':.625,'⅞':.875,'⅙':1/6,'⅚':5/6,'⅕':.2,'⅖':.4,'⅗':.6,'⅘':.8};
// unit -> [dimension, size in base units (g, ml, ct)]
export const U={g:['g',1],kg:['g',1000],oz:['g',28.35],lb:['g',453.6],ml:['ml',1],l:['ml',1000],tsp:['ml',4.929],tbsp:['ml',14.787],cup:['ml',236.6],floz:['ml',29.57],pt:['ml',473.2],qt:['ml',946.4],gal:['ml',3785],ct:['ct',1],doz:['ct',12],pinch:['ml',.3]};
const UA=[[/^(grams?|gm|g)$/,'g'],[/^(kilograms?|kg)$/,'kg'],[/^(ounces?|oz)$/,'oz'],[/^(pounds?|lbs?)$/,'lb'],[/^(milliliters?|millilitres?|ml)$/,'ml'],[/^(liters?|litres?|l)$/,'l'],[/^(teaspoons?|tsps?|t)$/,'tsp'],[/^(tablespoons?|tbsps?|tbs|tbl)$/,'tbsp'],[/^(cups?|c)$/,'cup'],[/^(pints?|pt)$/,'pt'],[/^(quarts?|qt)$/,'qt'],[/^(gallons?|gal)$/,'gal'],[/^(dozen|doz)$/,'doz'],[/^(pinch|pinches|dash|dashes|drops?)$/,'pinch'],[/^(cloves?|heads?|bulbs?|bunch|bunches|stalks?|sticks?|ribs?|cans?|jars?|packages?|pkgs?|packets?|packs?|boxes|box|bags?|containers?|bottles?|tubes?|sprigs?|slices?|pieces?|sheets?|knobs?|blocks?|handfuls?|leaves|loaf|loaves|fillets?|ears?|racks?|strips?|envelopes?|cubes?|each|inch|inches|large|medium|small)$/,'']];
const unitOf=w=>{const raw=w.replace(/[.,;:]+$/,'');if(raw==='T')return'tbsp';const x=raw.toLowerCase();for(const[r,u]of UA)if(r.test(x))return u||('~'+x.replace(/(ch|x)es$/,'$1').replace(/^leaves$/,'leaf').replace(/^loaves$/,'loaf').replace(/s$/,''));return null};

// name | match | aisle | base | grams per cup | grams each | L = tracked as full/low/out
const C=`deli turkey|(deli|sliced|lunch\\w*|smoked).*turkey|turkey.*(deli|slices|sliced|lunch)|Meat & fish|g|225|28
cereal|\\bcereals?\\b|granola|Breakfast|g|40
crackers|(?<!graham )crackers?\\b|Snacks|g|60
chips|(tortilla|potato|corn) chips|Snacks|g|30
pears|\\bpears?\\b(?!.*vinegar)|Produce|g|140|178
sandwich cookies|sandwich cookies?|Snacks|ct
string cheese|string cheese|Dairy & eggs|g|0|28
turkey bacon|turkey bacon|Meat & fish|g|0|15
bagels|\\bbagels?\\b(?!.*season)|Bakery|ct
grapes|\\bgrapes\\b|Produce|g|150
strawberry banana juice|v8.*(juice|strawberry)|strawberry banana juice|Refrigerated|ml
soylent powder|soylent|Pantry|g|100
water chestnuts|water chestnut|Pantry|g|140
water|^((\\S+ ){0,3}water|ice|ice cubes)$|bamboo skewer|aluminum foil|parchment|^jars|skip
nonstick spray|cooking spray|non-?stick|pan spray|Oil & spices|ml|||L
olive oil|olive oil|Oil & spices|ml|216||L
sesame oil|sesame oil|Oil & spices|ml|218||L
coconut oil|coconut oil|Oil & spices|ml|218||L
vegetable oil|(vegetable|canola|neutral|avocado|peanut|grapeseed|sunflower|cooking|frying) oil|^oil\\b|oil for|peanut or vegetable oil|vegetable or light oil|Oil & spices|ml|218||L
powdered sugar|(powdered|confectioner\\S*|icing) sugar|Baking|g|120
brown sugar|brown sugar|Baking|g|213
coarse sugar|(coarse|turbinado|demerara|sanding|sparkling|pearl) sugar|Baking|g|200
granulated sugar|sugar(?!.*snap)|Baking|g|200
bread flour|bread flour|Baking|g|125
whole wheat flour|whole[- ]?wheat (pastry )?flour|Baking|g|120
cake flour|cake flour|Baking|g|115
almond flour|almond (flour|meal)|Baking|g|96
all-purpose flour|flour(?!.*tortilla)|Baking|g|125
baking powder|baking powder|Baking|ml|||L
baking soda|baking soda|bicarbonate|Baking|ml|||L
cornstarch|corn ?starch|cornflour|Baking|g|128
yeast|yeast(?!.*nutritional)|Baking|g|150|7
cocoa powder|cocoa|cacao powder|Baking|g|85
white chocolate|white (chocolate|baking)|Baking|g|170
chocolate chips|chocolate chip|chocolate morsel|Baking|g|170
baking chocolate|chocolate(?!.*(milk|syrup|wafer|sauce))|Baking|g|170
espresso powder|espresso|instant coffee|Baking|ml|||L
coffee liqueur|(coffee|orange|almond) liqueur|kahlua|Drinks|ml
chocolate coffee beans|(chocolate[- ]covered )?(coffee|espresso) beans?(?=.*chocolate)|chocolate[- ]covered (coffee|espresso) beans?|Baking|g||1.5
pickle juice|pickle (juice|brine)|Pantry|ml
celery salt|celery salt|Oil & spices|ml|||L
tahini|tahini|Sauces|ml|||L
vanilla wafers|vanilla wafers?|nilla wafers?|Snacks|g|80|3.6
chestnuts|(?<!water )chestnuts?|Produce|g|145
leeks|leeks?|Produce|ct|89|89
coffee|coffee|Drinks|g|85
vanilla extract|vanilla(?!.*(pudding|ice cream|yogurt|wafer|vodka))|Baking|ml|||L
peppermint extract|(peppermint|mint) extract|Baking|ml|||L
lemon extract|lemon extract|Baking|ml|||L
almond extract|almond extract|Baking|ml|||L
maple extract|maple (extract|emulsion|flavor)|Baking|ml|||L
extract|extract|Baking|ml|||L
basil pesto|pesto|Pantry|g|250
marmalade or jam|marmalade|\\bjam\\b|preserves|Pantry|ml|320
molasses|molasses|Baking|ml|337||L
corn syrup|corn syrup|golden syrup|Baking|ml|328||L
maple syrup|maple syrup|Baking|ml|322
honey|honey(?!.*(mustard|crisp))|Baking|ml|340
oats|oats|oatmeal|Breakfast|g|90
cream of tartar|cream of tartar|Baking|ml|||L
gelatin|gelatin|Baking|g|150|7
sprinkles|sprinkles\\b|jimmies|nonpareil|Baking|g|160
pie crust|pie (crust|shell|dough)|Refrigerated|ct
puff pastry|puff pastry|Frozen|g||245
graham crackers|graham|Snacks|g|100|15
cream cheese|cream cheese|Dairy & eggs|g|232|227
sour cream|sour cream|Dairy & eggs|g|230
buttermilk|buttermilk|Dairy & eggs|ml|245
peanut butter|peanut butter(?!.*(cookie|cup))|Pantry|g|258
butternut squash|butternut|Produce|g|140|1100
margarine|margarine|Dairy & eggs|g|227|113
butter|butter(?!.*(scotch|nut|finger|lettuce|cracker|flavor))|Dairy & eggs|g|227|113
half and half|half[- &]+(and[- ])?half|Dairy & eggs|ml|242
heavy cream|(heavy|whipping|double|thickened|light|single) (whipping )?cream|^cream$|Dairy & eggs|ml|238
condensed milk|condensed milk|Baking|g|306|397
evaporated milk|evaporated milk|Baking|ml|252
coconut milk|coconut (milk|cream)|Pantry|ml|240
milk|milk(?!.*chocolate)|Dairy & eggs|ml|245
egg noodles|egg noodle|Pantry|g|50
egg yolks|egg yolk|yolks?|Dairy & eggs|egg
egg whites|egg white|Dairy & eggs|egg
eggs|eggs?(?!.*(plant|roll))|Dairy & eggs|ct||50
greek yogurt|yogh?urt|Dairy & eggs|g|245
parmesan|parm(esan|igiano)?\\b|pecorino|Dairy & eggs|g|100
mozzarella|mozz?arella|Dairy & eggs|g|113|28
cheddar|cheddar|Dairy & eggs|g|113
ricotta|ricotta|Dairy & eggs|g|246
goat cheese|goat cheese|Dairy & eggs|g|113
feta|feta|Dairy & eggs|g|150
halloumi|halloumi|Dairy & eggs|g||225
mascarpone|mascarpone|Dairy & eggs|g|227
swiss or gruyere|gruy|swiss cheese|provolone|fontina|Dairy & eggs|g|108|28
american cheese|american cheese|Dairy & eggs|g|113|21
mexican cheese|(mexican|jack|taco).*(cheese|blend)|monterey|Dairy & eggs|g|113
chicken stock|chicken.*(stock|broth|bouillon|base)|Pantry|ml|240
beef stock|beef.*(stock|broth|bouillon|consomm|base)|Pantry|ml|240
vegetable stock|(vegetable|veggie).*(stock|broth|bouillon)|^(stock|broth)|turkey.*(stock|broth)|Pantry|ml|240
chicken thighs|chicken thigh|Meat & fish|g|140|130
chicken breast|chicken (breast|tender|cutlet)|breasts?.*chicken|Meat & fish|g|140|225
chicken wings|wings|Meat & fish|g||90
cooked chicken|(rotisserie|cooked|shredded).*chicken|chicken.*(cooked|shredded)|Meat & fish|g|140|900
whole chicken|whole chicken|roasting chicken|chicken.*whole|^chicken$|chicken.*pound|Meat & fish|g||1800
chicken drumsticks|drumstick|chicken leg|Meat & fish|g||110
ground turkey|ground turkey|Meat & fish|g|225
turkey|turkey(?!.*(bacon|sausage|stock|broth|drippings))|Meat & fish|g||5900
ground beef|(ground|minced?) (\\S+ )?(beef|chuck)|(beef|chuck).*ground|hamburger(?! (buns?|rolls?|helper))|Meat & fish|g|225
ground pork|ground pork|Meat & fish|g|225
italian sausage|sausage|chorizo|Meat & fish|g|225|100
bacon|bacon|pancetta|Meat & fish|g|225|28
ham|\\bham\\b|prosciutto|Meat & fish|g|140|14
pork ribs|baby back|spare ?rib|pork rib|(rack|racks) .*rib|^ribs|Meat & fish|g||1200|
pork tenderloin|pork (tender)?loin|Meat & fish|g||500
pork|pork|Meat & fish|g|225
beef chuck roast|chuck|pot roast|beef roast|stew(ing)? (meat|beef)|beef stew|Meat & fish|g|225
steak|steak|sirloin|filet|flank|brisket|round roast|eye of round|london broil|Meat & fish|g|225|280
shrimp|shrimp|prawn|Meat & fish|g|225|15
salmon|salmon|Meat & fish|g|225|170
lentils|lentils?|Pantry|g|200
hummus|hummus|Refrigerated|g|246
tofu|tofu|Produce|g|250|400
garlic powder|garlic (powder|granules)|granulated garlic|Oil & spices|ml|||L
garlic salt|garlic salt|Oil & spices|ml|||L
onion powder|onion powder|Oil & spices|ml|||L
fried onions|(crispy|french|fried).*(fried )?onions|Pantry|g|56
green onions|(green|spring) onion|scallion|Produce|ct|100|15
red onion|red onion|Produce|ct|150|170
shallots|shallot|Produce|ct|160|40
onion|onion|Produce|ct|150|200
garlic|garlic|Produce|clove|136|5
ground ginger|(ground|powdered|dried) ginger|ginger powder|Oil & spices|ml|||L
crystallized ginger|(crystalli[sz]ed|candied) ginger|Baking|g|160
ginger|ginger(?!.*(ale|snap|bread))|Produce|g|96|15
sweet potatoes|sweet potato|\\byams?\\b|Produce|g|150|200
mashed potatoes|mashed potato|Leftovers|g|230
potatoes|potato(?!.*(starch|chip|gnocchi|flake))|Produce|g|150|200
carrots|carrot|Produce|g|128|61
celery|celery(?!.*(salt|seed))|Produce|ct|101|40
bok choy|bok ch|Produce|g|70|150
brussels sprouts|brussel|Produce|g|88|19
spinach|spinach|Produce|g|30
kale|kale|collard|chard|escarole|Produce|g|40|200
cabbage|cabbage|coleslaw mix|Produce|g|89|900
lettuce|lettuce|salad greens|arugula|romaine|Produce|g|40|400
broccoli|broccoli|Produce|g|91|350
cauliflower|cauliflower|Produce|g|107|600
zucchini|zucchini|courgette|Produce|g|124|200
acorn squash|acorn squash|squash|Produce|g|140|600
green beans|green beans?|haricot|Produce|g|110
snap peas|snap pea|snow pea|Produce|g|98
peas|\\bpeas\\b|Frozen|g|145
chipotle|chipotle|Pantry|ml|||L
bell pepper|(?<!crushed )(bell|red|green|yellow|orange|sweet) peppers?(?!.*(flake|corn))|capsicum|Produce|ct|149|160
jalapeno|jalape|serrano|fresh chil|Produce|ct|90|14
mushrooms|mushroom(?!.*soup)|Produce|g|80|18
cream of mushroom soup|(cream|condensed).*soup|Pantry|g|245|298
corn|\\bcorn\\b(?!.*(tortilla|bread|meal|chip|starch))|Produce|g|154|100
cornmeal|cornmeal|polenta|Baking|g|150
asparagus|asparagus|Produce|g|134|16
cucumber|cucumber|Produce|ct|119|300
avocado|avocado|Produce|ct|150|150
sun-dried tomatoes|sun-?dried tomato|Pantry|g|110
tomato paste|tomato paste|Pantry|g|262|170
tomato sauce|tomato sauce|passata|tomato puree|Pantry|g|245|425
marinara sauce|marinara|pasta sauce|spaghetti sauce|Pantry|g|250|680
canned tomatoes|(canned|crushed|diced|stewed|roasted|whole peeled|peeled).*tomato|tomato.*(can\\b|crushed|juice|undrained)|Pantry|g|245|411
cherry tomatoes|(cherry|grape) tomato|Produce|g|149|17
tomatoes|tomato(?!.*soup)|Produce|ct|180|150
lemon|lemon(?!.*(grass|pepper|extract|powder))|Produce|lemon
lime|\\blimes?\\b|Produce|lime
orange|orange(?!.*(extract|liqueur|marmalade))|Produce|orange
apples|\\bapples?\\b(?!.*(cider|juice|sauce|butter))|Produce|g|110|180
applesauce|apple ?sauce|Pantry|g|244
apple cider|apple (cider|juice)(?!.*vinegar)|Drinks|ml|248
bananas|banana|Produce|ct|225|118
dried cranberries|dried cranberr|craisin|Baking|g|120
cranberries|cranberr|Produce|g|100
blueberries|blueberr|Produce|g|148
strawberries|strawberr|Produce|g|150|12
raspberries|raspberr|Produce|g|123
blackberries|blackberr|Produce|g|144
rhubarb|rhubarb|Produce|g|122|51
peaches|peach|Produce|ct|154|150
raisins|raisin|currant|Baking|g|145
pumpkin puree|pumpkin(?!.*(spice|pie spice|seed))|Pantry|g|245|425
black beans|black beans?|Pantry|g|172|425
white beans|(white|cannellini|navy|great northern|butter) beans?|Pantry|g|177|425
kidney beans|kidney bean|Pantry|g|177|425
beans|(pinto|chili|mixed)? ?beans|Pantry|g|177|425
chickpeas|chickpea|garbanzo|Pantry|g|164|425
arborio rice|arborio|carnaroli|risotto rice|Pantry|g|200
rice noodles|rice (noodle|vermicelli|stick)|pad thai noodle|Pantry|g|50
rice|\\brice\\b(?!.*(vinegar|wine|flour|krisp|paper))|Pantry|g|190
orzo|orzo|Pantry|g|200
lasagna noodles|lasagn(a|e)( |$)|Pantry|g||25
spaghetti|spaghetti|angel hair|linguine|fettucc?ine|bucatini|Pantry|g|100
pasta|pasta|penne|rigatoni|ziti|macaroni|rotini|farfalle|ditalini|elbow|shells|mafalda|campanelle|Pantry|g|100
ramen noodles|ramen|noodles?|udon|Pantry|g|60|85
orange juice|^(?!.*(fresh|squeez|zest)).*\\borange juice|Refrigerated|ml
frozen mango|frozen mango|mango chunks|Frozen|g|165
frozen strawberries|frozen strawberr|Frozen|g|150
pretzels|pretzels?\\b|Snacks|g|40
pickles|\\bpickles?\\b(?!.*(juice|brine|relish))|pickle (chips|spears)|Pantry|g|150
lemon juice powder|lemon juice powder|Baking|g|144
quinoa|quinoa|Pantry|g|170
breadcrumbs|(bread ?|panko)(crumb|\\b.*crumb)|panko|Pantry|g|60
bread|\\bbread\\b|baguette|brioche|ciabatta|sourdough|bread cube|Bakery|g|40|30
buns|\\bbuns?\\b|(potato|hamburger|slider|brioche) rolls?|Bakery|ct
tortillas|tortilla|Bakery|ct
walnuts|walnut|Baking|g|117
pecans|pecan|Baking|g|109
almonds|almond(?!.*(extract|milk))|Baking|g|95
pistachios|pistachio|Snacks|g|123
pine nuts|pine nut|Baking|g|135
peanuts|peanuts?\\b|Snacks|g|146
hazelnut spread|nutella|hazelnut spread|Pantry|g|300
sesame seeds|sesame seed|Oil & spices|ml|||L
soy sauce|soy sauce|\\btamari\\b|coconut aminos|Sauces|ml|||L
fish sauce|fish sauce|Sauces|ml|||L
oyster sauce|oyster sauce|Sauces|ml|||L
teriyaki sauce|teriyaki|Sauces|ml|270
liquid smoke|liquid smoke|Sauces|ml|||L
food coloring|food colou?r|Baking|ml|||L
ground chicken|ground chicken|Meat & fish|g|225
bean sprouts|bean sprout|Produce|g|100
fennel|fennel(?!.*seed)|Produce|ct|87|230
mixed berries|mixed berr|frozen berr|Frozen|g|145
hoisin|hoisin|Sauces|ml|||L
worcestershire|worcester|Sauces|ml|||L
gochujang|gochujang|Sauces|ml|||L
chili crisp|chil[ie] (crisp|oil)|Sauces|ml|||L
sriracha|sriracha|sambal|chil[ie] (garlic|paste|sauce)|Sauces|ml|||L
hot sauce|hot sauce|tabasco|pepper sauce|Sauces|ml|||L
bbq sauce|(bbq|barbecue|barbeque) sauce|Sauces|ml|270
ketchup|ketchup|catsup|Sauces|ml|||L
mayonnaise|mayo|Sauces|ml|||L
mustard|mustard(?!.*seed)|dijon|Sauces|ml|||L
rice vinegar|rice (wine )?vinegar|Sauces|ml|||L
balsamic vinegar|balsamic|Sauces|ml|||L
vinegar|vinegar|Sauces|ml|||L
miso|miso|Refrigerated|ml|||L
capers|caper|Pantry|ml|||L
olives|olive|Pantry|g|135
white wine|white wine|sauvignon|chardonnay|pinot grigio|Drinks|ml|236
red wine|red wine|marsala|sherry|mirin|rice wine|burgundy|Drinks|ml|236
spirits|vodka|bourbon|\\brum\\b|brandy|whiske?y|\\bgin\\b|vermouth|liqueur|cognac|everclear|Drinks|ml|236
beer|\\bbeer\\b|stout|Drinks|ml|236|355
cinnamon|cinnamon|Oil & spices|ml|||L
pumpkin pie spice|(pie|pumpkin|apple) spice|Oil & spices|ml|||L
seasoning blend|seasoning|spice mix|\\brub\\b|old bay|herbes|curry powder|garam|Oil & spices|ml|||L
red pepper flakes|(red|chil[ie]) ?(pepper)? ?flake|crushed red|Oil & spices|ml|||L
cayenne|cayenne|Oil & spices|ml|||L
paprika|paprika|Oil & spices|ml|||L
chili powder|chil[ie] powder|Oil & spices|ml|||L
cumin|cumin|Oil & spices|ml|||L
turmeric|turmeric|Oil & spices|ml|||L
nutmeg|nutmeg|Oil & spices|ml|||L
cloves (spice)|(ground|whole) cloves|^cloves$|Oil & spices|ml|||L
allspice|allspice|Oil & spices|ml|||L
cardamom|cardamom|Oil & spices|ml|||L
bay leaves|bay lea|Oil & spices|ct|||L
dried herbs|dried.*(oregano|basil|thyme|parsley|dill|rosemary|sage|marjoram|chive|mint)|(oregano|marjoram)|Oil & spices|ml|||L
basil|basil|Produce|g|24|20
cilantro|cilantro|coriander(?!.*(seed|ground))|Produce|g|16|60
parsley|parsley|Produce|g|40|60
thyme|thyme|Produce|g|40|20
rosemary|rosemary|Produce|g|40|20
sage|\\bsage\\b|Produce|g|32|20
dill|\\bdill\\b(?!.*pickle)|Produce|g|9|20
chives|chive|Produce|g|48|20
mint|\\bmint\\b|Produce|g|25|20
salt|\\bsalt\\b|Oil & spices|ml|||L
black pepper|\\bpepper\\b|peppercorn|Oil & spices|ml|||L
ice cream|ice cream|Frozen|ml|140
soda|\\bcola\\b|root beer|ginger ale|Drinks|ml|240|355`;
const AISLES=['Produce','Meat & fish','Dairy & eggs','Refrigerated','Bakery','Breakfast','Pantry','Sauces','Oil & spices','Baking','Snacks','Drinks','Frozen','Leftovers','Other'];
export{AISLES};
export const CAT=C.split('\n').map(l=>{const p=l.split(/\|/);const name=p[0];let i=p.findIndex((x,j)=>j>0&&(AISLES.includes(x)||x==='skip'));
  // aliases are regex alternatives split by |, so rejoin everything before the aisle
  return{name,re:new RegExp(p.slice(1,i).join('|'),'i'),aisle:p[i],base:p[i+1]||'ct',cup:+p[i+2]||0,each:+p[i+3]||0,level:p.includes('L',i)}});
const BY=new Map(CAT.map(c=>[c.name,c]));
const LOC={'Produce':'fridge','Meat & fish':'fridge','Dairy & eggs':'fridge','Refrigerated':'fridge','Frozen':'freezer','Leftovers':'fridge'};
const COUNTER=new Set(['onion','red onion','shallots','garlic','potatoes','sweet potatoes','bananas','tomatoes','butternut squash','acorn squash','avocado']);
export const locFor=n=>COUNTER.has(n)?'pantry':LOC[info(n).aisle]||'pantry';
export function info(name){const n=String(name||'').trim().toLowerCase();return BY.get(n)||{name:n,aisle:'Other',base:'',cup:0,each:0,level:false,unknown:true}}
const STOP=/\b(fresh|freshly|finely|thinly|roughly|coarsely|lightly|very|chopped|minced|diced|sliced|grated|shredded|melted|softened|packed|large|medium|small|extra|ripe|peeled|cooked|uncooked|boneless|skinless|optional|organic|unsalted|salted|cold|warm|hot|room temperature|good quality|quality|store-bought|homemade|plus more|to taste|about|heaping|scant|level|low[- ]sodium|reduced[- ]sodium|cubed|halved|quartered|crushed|toasted|drained|rinsed|divided|beaten|trimmed|cut|of|the|a|an|your|favorite|whole|dry|dried|pure|full[- ]fat|low[- ]fat|nonfat)\b/gi;
export function matchItem(t){const s=t.toLowerCase();for(const c of CAT)if(c.name===s.trim())return c;
  // the main words come before the first comma or bracket; fall back to the whole text
  const head=s.replace(/\([^)]*\)/g,' ').split(/,| - | for (?!frying)|\bplus\b|\bor\b/)[0].trim();
  for(const x of/\b(stock|broth)\b/.test(s)?[s]:[head,s]){let best=null,at=1e9;for(const c of CAT){const m=c.re.exec(x);if(!m)continue;best=c;at=m.index;break}if(best)return best}return null}
const num=s=>{s=s.trim();let m;if(m=/^(\d+)\s*[-\s]\s*(\d+)\/(\d+)$/.exec(s))return+m[1]+m[2]/m[3];if(m=/^(\d+)\/(\d+)$/.exec(s))return m[1]/m[2];return parseFloat(s)};
const N='(?:\\d+\\s+\\d+\\/\\d+|\\d+-\\d+\\/\\d+|\\d+\\/\\d+|\\d*\\.\\d+|\\d+)';
export function parseLine(raw){
  let s=String(raw).replace(/[\u2009\u200a\u00a0]/g,' ').replace(/[–—]/g,'-').replace(/⁄/g,'/').replace(/(\d)?\s*([½⅓⅔¼¾⅛⅜⅝⅞⅙⅚⅕⅖⅗⅘])/g,(_,d,f)=>(d?+d+FR[f]:FR[f]).toFixed(3).replace(/0+$/,'')).replace(/^[\s*•▢□\-]+/,'').replace(/(\d)\s+(?:and|&)\s+(\d+\/\d+|0?\.\d+)/i,(_,a,b)=>b.includes('/')?a+' '+b:String(+a+ +b)).replace(/\s+/g,' ').trim();
  const r={raw:String(raw),qty:null,unit:null,item:'',base:null,skip:false};
  if(!s||/:$/.test(s)||/^for (the )?[\w\s]+$/i.test(s)&&!/\d/.test(s)){r.skip=true;return r}
  s=s.replace(/^(juice|zest) (of|from)\s+/i,(_,w)=>{r.part=w;return''}).replace(/^(about|approximately|approx\.?|around|scant|heaping|generous)\s+/i,'').replace(/^(a|an)\s+(?=(pinch|dash|handful|few|couple|small|large|medium)\b)/i,'1 ').replace(/^one\b/i,'1').replace(/^two\b/i,'2').replace(/^three\b/i,'3').replace(/^half (a |an )?/i,'0.5 ').replace(/^\$[\d.]+\s*/,'');
  let q=null,m;
  if(m=new RegExp('^('+N+')\\s*(?:-|to|or)\\s*('+N+')(?!\\s*\\/)(?=\\s|[a-z(]|$)','i').exec(s)){q=num(m[2]);s=s.slice(m[0].length)}
  else if(m=new RegExp('^('+N+')').exec(s)){q=num(m[1]);s=s.slice(m[0].length)}
  s=s.replace(/^\s*[-x×]\s*/,' ').trim();
  let unit=null,cont=null,pack=null;
  if(q!=null){
    const pk=new RegExp('^(?:of\\s+)?\\(?\\s*(?:'+N+'\\s*(?:-|to)\\s*)?('+N+')\\s*-?\\s*(ounces?|oz\\.?|pounds?|lbs?\\.?|grams?|g|ml)\\b\\.?\\s*(?:\\/\\s*[\\d.]+\\s*\\w+)?\\s*\\)?\\s*','i');
    if(m=pk.exec(s)){pack=[num(m[1]),unitOf(m[2])];s=s.slice(m[0].length)}
    for(let k=0;k<3;k++){const w=/^\(?([A-Za-z]+)[.,)]?(?=\s|$|\/)/.exec(s);if(!w)break;const fl=/^fl(uid)?$/i.test(w[1]);if(fl){s=s.replace(/^\S+\s*(ounces?|oz)\.?\s*/i,'');unit='floz';break}
      const u=unitOf(w[1]);if(!u)break;if(u[0]==='~'){cont=u.slice(1);s=s.slice(w[0].length).trim();if(!pack&&(m=pk.exec(s))){pack=[num(m[1]),unitOf(m[2])];s=s.slice(m[0].length)}continue}
      unit=u;s=s.slice(w[0].length).trim();break}
    if(unit&&(m=new RegExp('^(?:\\+|plus|and)\\s*('+N+')\\s*([A-Za-z]+)\\.?\\s','i').exec(s))){const u2=unitOf(m[2]);if(u2&&U[u2]&&U[unit][0]===U[u2][0]){q+=num(m[1])*U[u2][1]/U[unit][1];s=s.slice(m[0].length)}}
  }
  s=s.replace(/^[\s/]*(of\s+)?/i,'').replace(/^\/?\s*[\d.]+\s*(g|grams|ml|oz)\b\s*/i,'');
  const c=matchItem(s);
  if(c&&c.aisle==='skip'||/^((warm|hot|cold|lukewarm|boiling|ice|room temperature|filtered) )*water\b(?! chestnut)/i.test(s)){r.skip=true;r.item='water';return r}
  r.item=c?c.name:s.replace(/\([^)]*\)/g,' ').split(/,| - |;/)[0].replace(STOP,' ').replace(/[^\w\s'&-]/g,' ').replace(/\s+/g,' ').trim().toLowerCase().slice(0,40);
  if(!r.item){r.skip=true;return r}
  if(/^(serving|topping|garnish)/.test(r.item)||(!c&&/\b(for serving|garnish)\b/i.test(raw)&&q==null))r.optional=true;
  if(/\boptional\b|for (serving|garnish)|to serve\b/i.test(raw))r.optional=true;
  // choose an amount
  if(q==null){r.qty=null;return fix(r,c,s)}
  if(pack&&!unit){q=q*pack[0];unit=pack[1]}
  if(!unit)unit='ct';
  return amount(r,c,q,unit,cont,s);
}
const CITRUS={lemon:45,lime:30,orange:75};
function amount(r,c,q,u,cont,text){
  if(c&&/^egg (yolks|whites)$/.test(c.name)){r.item='eggs';r.qty=u==='ct'?q:Math.ceil(q*U[u][1]/(c.name==='egg yolks'?18:33));r.unit='ct';return r}
  if(c&&CITRUS[c.name]){const j=U[u][0]==='ml'&&/juice/.test(text),z=U[u][0]==='ml'&&/zest|peel|rind/.test(text);r.unit='ct';r.qty=j?q*U[u][1]/CITRUS[c.name]:z?q*U[u][1]/14.8:U[u][0]==='g'?q*U[u][1]/(c.name==='orange'?180:c.name==='lemon'?110:65):q;r.qty=Math.ceil(r.qty*4-.05)/4;return r}
  if(c&&c.name==='garlic'){r.unit='ct';const minced=U[u][0]==='ml';r.qty=minced?q*U[u][1]/4.93:(cont==='head'||cont==='bulb')?q*11:u==='ct'?q:q*U[u][1]/5;return r}
  if(c&&!cont&&u==='ct'){if(/leaves/.test(text)&&/^(sage|basil|mint)$/.test(c.name))cont='leaf';else if(/bouillon cube/.test(text))cont='cube'}
  if(c&&cont){const E={stick:{butter:113.4},bunch:{'green onions':['ct',7],basil:['g',30]},head:{cabbage:['g',900],lettuce:['g',400],broccoli:['g',450],cauliflower:['g',600],'bok choy':['g',400]},stalk:{},sprig:{thyme:['g',1],rosemary:['g',2],basil:['g',2],parsley:['g',1],dill:['g',1],mint:['g',1],sage:['g',1]},leaf:{basil:['g',.5],sage:['g',.4],mint:['g',.3]},rack:{},cube:{'chicken stock':['ml',240],'beef stock':['ml',240],'vegetable stock':['ml',240]},loaf:{bread:['g',450]},slice:{bread:['g',30],bacon:['g',28]}}[cont];
    const e=E&&E[c.name];if(e&&u==='ct'){if(typeof e==='number'){r.qty=q*e;r.unit='g'}else{r.qty=q*e[1];r.unit=e[0]}return r}}
  if(c&&c.name==='rice'&&/(^|[^n])cooked/i.test(text))q/=3;const b=toBase(c||info(r.item),q,u);r.qty=b.qty;r.unit=b.unit;return r}
function fix(r){return r}
// convert to the item's own tracking unit where a conversion is known
export function toBase(c,q,u){const[d,k]=U[u]||['ct',1];let v=q*k;const b=['g','ml','ct'].includes(c.base)?c.base:c.base?'ct':d;
  if(d===b)return{qty:v,unit:b};const dens=c.cup/236.6;
  const g=d==='g'?v:d==='ml'?(dens?v*dens:null):(c.each?v*c.each:null);if(g==null)return{qty:v,unit:d};
  if(b==='g')return{qty:g,unit:'g'};if(b==='ml'&&dens)return{qty:g/dens,unit:'ml'};if(b==='ct'&&c.each)return{qty:g/c.each,unit:'ct'};return{qty:v,unit:d}}
export const conv=(name,q,u)=>toBase(info(name),+q,u);
export function parseEntry(t){const p=parseLine(t);if(p.skip)return{item:String(t).trim().toLowerCase(),qty:null,unit:null};return p}
const nice=x=>{if(x>=20)return String(Math.round(x));const f=Math.floor(x+.02),r=x-f;const F=[[0,''],[.125,'⅛'],[.25,'¼'],[1/3,'⅓'],[.5,'½'],[2/3,'⅔'],[.75,'¾'],[1,'']];let b=F[0];for(const y of F)if(Math.abs(y[0]-r)<Math.abs(b[0]-r))b=y;if(Math.abs(b[0]-r)>.07)return String(+x.toFixed(x<1?2:1));const w=f+(b[0]===1?1:0);return(w||!b[1]?w:'')+b[1]};
export function fmt(q,u){if(q==null)return'';if(u==='g'){if(q<14)return Math.max(1,Math.round(q))+' g';return q>=453.6*.98?nice(q/453.6)+' lb':nice(q/28.35)+' oz'}
  if(u==='ml'){if(q>=3700)return nice(q/3785)+' gal';if(q>=940)return nice(q/946.4)+' qt';if(q>=55){const c=nice(q/236.6);return c+' cup'+(c==='1'||q<236?'':'s')};if(q>=14)return nice(q/14.787)+' tbsp';return nice(Math.max(.6,q)/4.929)+' tsp'}
  return nice(q)}
export const pretty=n=>n.charAt(0).toUpperCase()+n.slice(1);

// total the ingredients of planned meals, item by item
export function needs(plans,recipes){const M=new Map();for(const p of plans){if(p.state!=='planned')continue;const r=recipes.get(p.recipe_id);if(!r)continue;for(const l of r.parsed){if(l.skip||l.optional)continue;const k=l.item;const e=M.get(k)||{item:k,amt:{},from:new Map(),vague:false};if(l.qty==null)e.vague=true;else e.amt[l.unit]=(e.amt[l.unit]||0)+l.qty*p.mult;const f=e.from.get(p.id)||{plan:p,amt:{}};if(l.qty!=null)f.amt[l.unit]=(f.amt[l.unit]||0)+l.qty*p.mult;e.from.set(p.id,f);M.set(k,e)}}return M}
// stock on hand per item: { level, amt:{unit:qty}, rows }
export function stock(inv){const M=new Map();for(const r of inv){if(r.leftover)continue;const e=M.get(r.item)||{level:null,amt:{},rows:[]};e.rows.push(r);if(r.level)e.level=e.level==='full'?'full':r.level;if(r.qty!=null&&r.unit)e.amt[r.unit]=(e.amt[r.unit]||0)+ +r.qty;M.set(r.item,e)}return M}
// what still has to be bought
export function shortfall(N,S){const buy=[],check=[];for(const e of N.values()){const c=info(e.item),s=S.get(e.item);
    if(c.level||e.vague&&!Object.keys(e.amt).length){if(!s)check.push(e);else if(c.level?(s.level==='low'||s.level==='out'||(!s.level&&!s.rows.some(r=>r.qty>0))):!s.rows.some(r=>r.qty>0||r.level==='full'||r.level==='low'))buy.push({...e,qty:null,unit:null});continue}
    let any=false;for(const[u,q]of Object.entries(e.amt)){let have=0;if(s)for(const[su,sq]of Object.entries(s.amt)){if(su===u)have+=sq;else{const b=conv(e.item,sq,su);if(b.unit===u)have+=b.qty}}
      const left=q-have;if(left>q*.02&&left>.01){buy.push({...e,qty:left,unit:u,have});any=true}}}
  return{buy,check}}
// inventory changes for cooking lines [{item,qty,unit}]
export function cookDeltas(lines,inv){const D=[],miss=[];const left=new Map(inv.map(r=>[r.id,+r.qty||0]));for(const l of lines){if(l.qty==null||info(l.item).level)continue;let q=l.qty;const rows=inv.filter(r=>!r.leftover&&r.item===l.item&&r.qty>0).sort((a,b)=>/^freezer/.test(a.loc)-/^freezer/.test(b.loc)||((a.added_on||'')<(b.added_on||'')?-1:1));
    for(const r of rows){if(q<=1e-6)break;let f=1;if(r.unit!==l.unit){const b=conv(l.item,1,r.unit);if(b.unit!==l.unit||!b.qty)continue;f=b.qty}const t=Math.min(left.get(r.id),q/f);if(t<=0)continue;left.set(r.id,left.get(r.id)-t);q-=t*f;D.push({id:r.id,delta:-t})}
    if(q>l.qty*.05)miss.push({...l,qty:q})}
  const J=new Map();for(const d of D)J.set(d.id,(J.get(d.id)||0)+d.delta);return{deltas:[...J].map(([id,delta])=>({id,delta})),miss}}
// a new purchase is its own lot (so each keeps its own date), except pantry goods, which just top up
export function buyDeltas(item,qty,unit,inv,loc=locFor(item)){const c=info(item);if(c.level||qty==null){const r=inv.find(r=>r.item===item&&!r.leftover);return[r?{id:r.id,level:'full'}:{item,level:'full',loc}]}
  const b=conv(item,qty,unit);const r=inv.find(r=>r.item===item&&!r.leftover&&r.unit===b.unit&&r.loc==='pantry'&&loc==='pantry'&&!COUNTER.has(item));return[r?{id:r.id,delta:b.qty}:{item,qty:b.qty,unit:b.unit,loc}]}
// sold by weight: "per lb" products are bought to the nearest 1/4 lb, everything else in whole packages
export const weighed=o=>o.unit==='lb'&&+o.size===1&&/\b(per|by the) lb$/i.test(o.product||'');
const packs=(qty,s,o)=>weighed(o)?Math.max(.25,Math.ceil(qty/s.qty*4-.05)/4):Math.max(1,Math.ceil(qty/s.qty-.05));
export const amt=o=>weighed(o.o)?fmt(o.size.qty*o.n,o.size.unit):`${o.n>1?o.n+' × ':''}${fmt(o.size.qty,o.size.unit)}`,times=o=>weighed(o.o)?amt(o)+' × ':o.n>1?o.n+' × ':'';
// cheapest way to buy `qty` of an item from one store's offers
export function bestOffer(offers,item,qty,unit,bulk){let best=null;for(const o of offers){const s=conv(item,+o.size,o.unit);let n=1;if(qty!=null&&unit){if(s.unit!==unit)continue;n=packs(qty,s,o)}const cost=n*o.price,per=o.price/s.qty,k=bulk?per:cost+per*1e-4;if(!best||k<best.k)best={o,n,cost,per,k,size:s}}return best}
// choose stores: every combination up to `max`, each extra stop has to save more than stopCost
// opts: max stores, stopCost, bulk (allow big packages of things that keep), picks {item:{s:store,z:size}}, rate ($/hour of driving), extra(stores)=added minutes
const KEEP=['Baking','Pantry','Sauces','Oil & spices','Snacks','Breakfast','Frozen','Meat & fish'];
export const keeps=i=>i==='butter'||KEEP.includes(info(i).aisle);
export const cheapest=A=>A.reduce((b,o)=>!b||o.cost<b.cost-1e-9||Math.abs(o.cost-b.cost)<1e-9&&o.per<b.per?o:b,null),lowUnit=A=>A.reduce((b,o)=>!b||o.per<b.per-1e-12||Math.abs(o.per-b.per)<1e-12&&o.cost<b.cost?o:b,null);
export function offers(prices,it){const R=[];for(const o of prices){if(o.item!==it.item)continue;const s=conv(it.item,+o.size,o.unit);let n=1;if(it.qty!=null&&it.unit){if(s.unit!==it.unit)continue;n=packs(it.qty,s,o)}R.push({o,n,cost:n*o.price,per:o.price/s.qty,size:s,store:o.store})}return R}
// pct: how much lower the unit price has to be; more: the most extra to spend on one item for a bigger package
export function choose(A,item,mode,{pct=10,more=15}={}){const c=cheapest(A);if(!c)return null;if(mode==='bulk')return lowUnit(A);if(mode==='auto'&&keeps(item)){const b=lowUnit(A.filter(o=>o.per<=(1-pct/100)*c.per+1e-12&&o.cost-c.cost<=more));if(b&&b!==c)return{...b,bulk:c}}return c}
export function planStores(list,prices,stores,{max=2,stopCost=5,bulk=false,pct=10,more=15,picks={},rate=0,extra=null}={}){
  const live=stores.map(s=>s.k),on=stores.filter(s=>s.enabled).map(s=>s.k),priced=[],unpriced=[],ev=new Map(),forced=new Set(),mode=i=>picks[i]?.z||(bulk?'auto':'need');
  for(const it of list){const A=offers(prices,it).filter(o=>live.includes(o.store));if(!A.length){unpriced.push(it);continue}priced.push(it);const f=picks[it.item]?.s,fx=f&&A.some(o=>o.store===f)?f:null;if(fx)forced.add(fx);ev.set(it,{A,f:fx,low:cheapest(A).cost})}
  const F=[...forced],free=on.filter(k=>!forced.has(k)),top=[];
  // stores are compared on unit price for bulk packages: what the needed amount costs at the bulk price, since the rest gets used later
  const evalSet=set=>{const all=new Set([...F,...set]);let cost=0,miss=0,total=0,eff=0;const pick=new Map();for(const it of priced){const e=ev.get(it),b=choose(e.A.filter(o=>e.f?o.store===e.f:all.has(o.store)),it.item,mode(it.item),{pct,more});if(b){total+=b.cost;eff+=b.bulk?Math.min(b.cost,b.per*b.bulk.n*b.bulk.size.qty):b.cost;pick.set(it,b)}else{miss++;cost+=e.low+10}}return{set:[...all],n:set.length,pick,miss,total,score:cost+eff+stopCost*Math.max(0,set.length-1)}};
  const M=Math.max(max,4),go=(i,set)=>{if(set.length||F.length){const r=evalSet(set),z=set.length,b=top[z];if(!b||r.score<b.score-1e-9){if(rate&&extra)r.score+=extra(r.set)/60*rate;if(!b||r.score<b.score-1e-9)top[z]=r}}if(set.length>=M)return;for(let j=i;j<free.length;j++)go(j+1,[...set,free[j]])};
  if(priced.length)go(0,[]);let best=null;const byN=[];for(let n=0;n<=M;n++){if(top[n]&&(!best||top[n].score<best.score-1e-9))best=top[n];byN[n]=best}
  best=byN[max]||null;if(best){const used=new Set([...best.pick.values()].map(b=>b.store));best={...best,set:best.set.filter(k=>used.has(k)),forced:F}}
  return{best,byN,unpriced,priced,ev,missing:best?priced.filter(x=>!best.pick.has(x)):[]}}
// rank meals for an empty night
export function suggest(recipes,plans,S,today){const last=new Map();for(const p of plans){const d=p.day;if(p.recipe_id&&(!last.has(p.recipe_id)||last.get(p.recipe_id)<d))last.set(p.recipe_id,d)}
  return recipes.filter(r=>inKind(r,'dinner')&&!r.archived&&r.parsed.length).map(r=>{let have=0,n=0;for(const l of r.parsed){if(l.skip||l.optional||info(l.item).level)continue;n++;if(S.get(l.item)?.rows.some(x=>x.qty>0))have++}const rt=[r.rating_alex,r.rating_sam].filter(Boolean);const avg=rt.length?rt.reduce((a,b)=>a+b)/rt.length:3;const lo=rt.length?Math.min(...rt):3;const ago=last.has(r.id)?(new Date(today)-new Date(last.get(r.id)))/864e5:60;return{r,have,n,ago,score:(r.fav?2:0)+avg*.7+lo*.5+(n?have/n*3:0)+Math.min(ago,42)/42*2-(ago<8?6:0)-(/thanksgiving|turkey 101|dry-brine|roast turkey/i.test(r.title)?5:0)}}).sort((a,b)=>b.score-a.score)}

// a recipe can sit in several sections; "kind" is the main one and "kinds" holds all of them
export const inKind=(r,k)=>r.kinds?.length?r.kinds.includes(k):r.kind===k;
// sweet things you'd serve after dinner; muffins, scones, breads and doughs stay in Baking and Breakfast
const DESSERT=/cookie|cakes?\b|cupcake|brownie|\bpies?\b|\btarts?\b|galette|cobbler|crisp\b|pudding|mousse|ice cream|sorbet|gelato|flan\b|custard|cheesecake|\bbars?\b|shortbread|rugelach|pinwheel|thumbprint|turnover|apple rings|donut loaf|fudge|truffle|trifle|tiramisu/,NOTDESSERT=/pie (crust|dough|shell)|pot pie|crab cake|potato cake|pancake|cornbread|rice cake|granola bar/;
export function guessKinds(title,ing=[],main){const t=String(title||'').toLowerCase(),k=main||guessKind(title,ing),K=new Set([k]),has=(re,...a)=>re.test(t)&&a.forEach(x=>K.add(x));
  if(k==='dinner'){has(/soup|chili|stew|minestrone|pasta|ziti|lasagna|orzo|noodle|pad thai|spaghetti|alfredo|hamburger|gnocchi|risotto|jambalaya|fried rice|bowl|wrap|salad|sandwich|burger|stuffed pepper|tofu|\btenders\b|pot pie|halloumi|baked potato|beans|broccoli|casserole/,'lunch');has(/baked potato/,'side');has(/meatball sauce/,'sauce')}
  if(k==='lunch'){has(/chicken|beef|pork|turkey|rice|pasta|soup/,'dinner');has(/marmalade|jam|toast/,'breakfast','snack')}
  if(k==='breakfast'){has(/pancake|waffle|omelet|frittata|hash|bacon/,'dinner');has(/smoothie/,'snack','drink');has(/yogurt|granola|parfait/,'snack')}
  if((k==='baking'||k==='dessert')&&DESSERT.test(t)&&!NOTDESSERT.test(t))K.add('dessert');
  if(k==='baking'){has(/muffin|scone|coffee cake|crumb cake|cinnamon bread|banana bread|biscuit|sticky bun|cinnamon roll(?! cookie)|donut|doughnut|danish|turnover|homemade bread|wheat bread|yogurt cake/,'breakfast');has(/cookie|brownie(?! pudding)|muffin|bars?\b|rugelach|shortbread|thumbprint|pinwheel|snickerdoodle|twist|apple rings|banana bread/,'snack');has(/dinner roll|focaccia|biscuit|cornbread|homemade bread|wheat bread/,'side');has(/^(?!.*(potato|pumpkin|apple|berry|lime|silk)).*(pie crust|pie dough)|danish dough/,'sauce')}
  if(k==='side'){has(/potato cake|hash/,'breakfast','snack');has(/cauliflower rice/,'lunch')}
  return[...K]}

// guess the section for a new recipe
export function guessKind(title,ing=[]){const t=title.toLowerCase(),L=ing.map(x=>parseLine(x).item);
  if(/pancake|waffle|french toast/.test(t))return'breakfast';
  if(/cookie|cake|brownie|\bpie\b|tart|muffin|scone|bread|biscuit|roll\b|rolls\b|cobbler|crisp\b|galette|pudding|cheesecake|ice cream|\bbars?\b|donut|doughnut|bun\b|buns\b|frosting|fudge|loaf(?!.*meat)|pastr/.test(t)&&!/meat ?loaf|crab cake|pot pie|shepherd|potato cake/.test(t))return'baking';
  if(/cocktail|martini|margarita|latte|hot chocolate|lemonade|smoothie|\btea\b|creamer/.test(t))return/smoothie/.test(t)?'breakfast':'drink';
  if(/pancake|waffle|oatmeal|granola|omelet|frittata|french toast|breakfast/.test(t))return'breakfast';
  if(/sauce|dressing|vinaigrette|gravy|\bdip\b|marinade|seasoning|\bjam\b/.test(t)&&!/ in | with /.test(t))return'sauce';
  if(/jerky|trail mix|popcorn|snack/.test(t))return'snack';
  const meat=L.some(i=>info(i).aisle==='Meat & fish'||i==='tofu');
  if(!meat&&/bok choy|sprouts|carrots|zucchini|broccoli|cauliflower|green bean|potatoes|squash(?!.*soup)/.test(t)&&!/soup|pasta|risotto|gnocchi|chicken|curry/.test(t))return'side';
  if(/salad|roasted|side|slaw|mashed|fries|wedges|green beans|brussels|asparagus/.test(t)&&!meat&&!/chicken|turkey|pork|beef|salmon/.test(t))return'side';
  if(/sandwich|wrap/.test(t))return'lunch';
  if(!meat&&L.includes('all-purpose flour')&&L.includes('granulated sugar')&&(L.includes('baking powder')||L.includes('baking soda')))return'baking';return'dinner'}
// turn text read from a cookbook photo into a recipe draft
export function recipeFromText(text){const amt=/^(\d|[½⅓⅔¼¾⅛⅜⅝⅞]|a pinch|pinch|one |two |three |salt\b|kosher salt|freshly ground|black pepper|cooking spray|nonstick)/i;
  const unitish=/^\W*(?:[\d½⅓⅔¼¾⅛⅜⅝⅞][\d\s\/.½⅓⅔¼¾⅛⅜⅝⅞\-–]*)\(?\s*(cups?|c\.|tablespoons?|tbsps?\b|teaspoons?|tsps?\b|ounces?|oz\b|pounds?|lbs?\b|grams?|g\b|kg\b|ml\b|cloves?|cans?|sticks?|large|medium|small|bunch|packages?|slices?|stalks?|sprigs?|heads?|pinch|whole|quarts?|pints?|eggs?|-?inch)/i;
  const verb=/^(\d{1,2}[.)]\s*)?(preheat|heat|mix|stir|combine|bake|cook|add|place|whisk|beat|in a|in the|bring|pour|remove|serve|cut|melt|roll|transfer|cover|let|spread|fold|season|make|line|grease|sprinkle|toss|drain|using|while|meanwhile|divide|arrange|set|reduce|simmer|roast|grill|when|to make|to serve|with|turn|slice|return|put|cool|chill|refrigerate)\b/i;
  const L=text.replace(/\r/g,'').split('\n').map(x=>x.replace(/[|_~=«»]+/g,' ').replace(/^[\s•*·°®©+>-]+(?=\S)/,'').replace(/\s+/g,' ').trim()).filter(x=>x.length>1&&/[a-z\d½¼¾⅓⅔]/i.test(x));
  let servings=null;const rest=[];for(const l of L){const m=/^(?:serves|servings?|makes|yields?)\b[:\s]*(?:about\s*)?(\d+)/i.exec(l)||/^(\d+)\s*(?:to\s*\d+\s*)?servings?\b/i.exec(l);if(m&&l.length<60){servings=servings??+m[1];continue}rest.push(l)}
  const step=l=>verb.test(l)||/^\d{1,2}[.)]\s+[A-Z]/.test(l)&&!unitish.test(l);
  const isI=l=>/\(check amount\)$/.test(l)||!step(l)&&l.length<90&&(unitish.test(l)||amt.test(l)&&l.length<60&&!/[.!?]$/.test(l)&&!/^\d+$/.test(l)&&!/\b(minutes?|hours?|degrees)\b/i.test(l));
  const first=rest.findIndex(isI);const head=rest.slice(0,first<0?3:first).filter(l=>/[a-z]{3}/i.test(l)&&l.length<70&&!/^(ingredients|directions|method|prep|cook|total|chapter|page)\b/i.test(l)&&!/[.!?]$/.test(l));
  const caps=x=>(x.match(/[A-Z]/g)||[]).length/(x.match(/[a-z]/gi)||[1]).length;let title=head.find(l=>caps(l)>.7&&l.length>5)||head[0]||'';if(caps(title)>.7)title=title.toLowerCase().replace(/(^|\s|-)([a-z])/g,(_,a,b)=>a+b.toUpperCase());
  const ingredients=[],steps=[];let mode='';for(let k=0;k<rest.length;k++){const l=rest[k];if(k<first&&first>=0){if(step(l)){steps.push(l);mode='s'}else if(mode==='s')steps[steps.length-1]+=' '+l;continue}
    if(/^ingredients:?$/i.test(l)){mode='i';continue}if(/^(directions|method|instructions|preparation|steps):?$/i.test(l)){mode='d';continue}
    if(isI(l)){ingredients.push(l);mode='i';continue}
    if(step(l)){const num=/^\d{1,2}[.)]\s/.test(l),prev=steps[steps.length-1];if(prev&&mode==='s'&&!num&&!/[.!?:]$/.test(prev))steps[steps.length-1]+=' '+l;else steps.push(l);mode='s';continue}
    if(mode==='i'&&l.length<45&&(/^[a-z(]/.test(l)||/,$/.test(ingredients[ingredients.length-1]||''))&&ingredients.length){ingredients[ingredients.length-1]+=' '+l;continue}
    if(mode==='s'&&steps.length){steps[steps.length-1]+=' '+l;continue}if(l.length>50){steps.push(l);mode='s'}}
  return{title,servings,ingredients,steps:steps.map(x=>x.replace(/^\d{1,2}[.)]\s*/,'').replace(/(\w)- (?=[a-z])/g,'$1'))}}

// rebuild reading order from word boxes, so an ingredient column beside a method column stays separate
export function layoutText(lines){const L=lines.map(l=>({w:(l.words||[]).filter(w=>w.text.trim()&&(w.confidence>25||w.text.length<5)&&/[\w½¼¾⅓⅔%¥]/.test(w.text)).map(w=>({t:w.text,a:w.bbox.x0,b:w.bbox.x1,y0:w.bbox.y0,y1:w.bbox.y1})).sort((p,q)=>p.a-q.a)})).filter(l=>l.w.length);if(!L.length)return'';
  const hs=L.flatMap(l=>l.w.map(w=>w.y1-w.y0)).sort((a,b)=>a-b),h=hs[hs.length>>1]||20;for(const l of L){l.y=l.w.reduce((s,w)=>s+(w.y0+w.y1)/2,0)/l.w.length;l.gaps=[];for(let i=1;i<l.w.length;i++)if(l.w[i].a-l.w[i-1].b>h*1.1)l.gaps.push([l.w[i-1].b,l.w[i].a])}
  const x0=Math.min(...L.map(l=>l.w[0].a)),x1=Math.max(...L.map(l=>l.w[l.w.length-1].b));let best=null;
  for(let x=x0+(x1-x0)*.2;x<x0+(x1-x0)*.8;x+=h*.3){let cut=0,left=0,right=0,hit=0;const rows=[];for(const l of L){const cross=l.w.some(w=>w.a<x&&w.b>x);if(cross){cut++;continue}const g=l.gaps.some(g=>g[0]<=x&&g[1]>=x);const le=l.w[l.w.length-1].b<=x,ri=l.w[0].a>=x;if(g){hit++;rows.push(l.y)}else if(le)left++;else if(ri){right++;rows.push(l.y)}else cut++}
    const sc=hit*2+Math.min(left,right)*2-cut*.4;if((hit>=3||Math.min(left,right)>=4)&&(!best||sc>best.sc))best={x,sc,top:Math.min(...rows),bot:Math.max(...rows)}}
  const txt=w=>w.map(z=>z.t).join(' ');L.sort((a,b)=>a.y-b.y);if(!best)return L.map(l=>txt(l.w)).join('\n');
  const A=[],B=[],C=[],E=[];for(const l of L){const cross=l.w.some(w=>w.a<best.x-h*.2&&w.b>best.x+h*.2);const inside=l.y>=best.top-h&&!cross;if(!inside){(l.y<(best.top+best.bot)/2?A:E).push(txt(l.w));continue}const a=l.w.filter(w=>(w.a+w.b)/2<best.x),b=l.w.filter(w=>(w.a+w.b)/2>=best.x);if(a.length)B.push(txt(a));if(b.length)C.push(txt(b))}
  return[...A,...B,...C,...E].join('\n')}
// printed fraction glyphs are often misread; make a best guess and flag it
export function fixFractions(text){const u='(cups?|teaspoons?|tablespoons?|tsps?|tbsps?|pounds?|ounces?|lbs?|oz|sticks?|pints?|quarts?|inch)\\b';return text.split('\n').map(l=>{if(new RegExp('^\\W{0,3}'+u+'\\s+[a-z]','i').test(l))return l.replace(/^\W+/,'')+' (check amount)';const m=new RegExp('^\\W{0,2}(\\d{0,2}?)\\s?((?:[%¥VYyv]|1[4A]|[Il]4)[\\dAaz%,.\'’]{0,2})\\s+(?='+u+')').exec(l);if(!m)return l;const g=m[2];const f=/3|%4|¥4|¥%/.test(g)&&!/^1/.test(g)?'¾':/4|A/.test(g)?'¼':'½';return m[1]+f+' '+l.slice(m[0].length)+' (check amount)'}).join('\n')}
