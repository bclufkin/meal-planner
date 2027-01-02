// What to use instead of an ingredient. Each swap says how much, and which foods it needs, so ones already in the kitchen come first.
// item | swap | foods needed (a/b means either) | note
const T=`vinegar|the same amount of lemon juice|lemon|
buttermilk|1 cup: 1 cup milk plus 1 tbsp lemon juice or vinegar, left 5 minutes|milk,lemon/white vinegar|
buttermilk|1 cup: ¾ cup plain yogurt or sour cream thinned with ¼ cup milk|greek yogurt/sour cream,milk|
milk|1 cup: ½ cup half and half or cream plus ½ cup water|half and half/heavy cream|
milk|the same amount of any unsweetened plant milk|almond milk/oat milk|
heavy cream|1 cup: ¾ cup milk plus ¼ cup melted butter|milk,butter|For sauces and baking. It won't whip.
heavy cream|the same amount of half and half|half and half|A thinner sauce. It won't whip.
half and half|1 cup: ¾ cup milk plus ¼ cup heavy cream|milk,heavy cream|
sour cream|the same amount of plain Greek yogurt|greek yogurt|Stir it into hot food off the heat so it doesn't split.
greek yogurt|the same amount of sour cream|sour cream|
ricotta|the same amount of cottage cheese, blended or mashed|cottage cheese|
cream cheese|the same amount of thick Greek yogurt or mascarpone|greek yogurt/mascarpone|For sauces and dips. Not for cheesecake or frosting.
mozzarella|the same amount of provolone or Monterey jack|provolone/monterey jack|
parmesan|the same amount of pecorino or asiago|pecorino/asiago|Pecorino is saltier, so add less salt.
cheddar cheese|the same amount of Colby, Monterey jack or gouda|monterey jack/gouda|
butter|1 cup: ¾ cup neutral oil|vegetable oil/olive oil|For pan cooking and quick breads. Not for cookies or pie crust.
butter|the same amount of margarine sticks|margarine|
eggs|1 egg: ¼ cup unsweetened applesauce|applesauce|For muffins, cakes and quick breads.
eggs|1 egg: 1 tbsp ground flaxseed plus 3 tbsp water, left 10 minutes|flaxseed|For baking, not for custards or meringue.
all-purpose flour|1 cup: 1 cup plus 2 tbsp cake flour|cake flour|
cake flour|1 cup: 1 cup minus 2 tbsp all-purpose flour, plus 2 tbsp cornstarch, sifted|all-purpose flour,cornstarch|
bread flour|the same amount of all-purpose flour|all-purpose flour|The loaf is a bit softer.
whole wheat flour|the same amount of all-purpose flour|all-purpose flour|
brown sugar|1 cup: 1 cup granulated sugar plus 1 tbsp molasses|granulated sugar,molasses|
brown sugar|the same amount of granulated sugar|granulated sugar|Less chewy and less caramel flavor.
granulated sugar|the same amount of packed brown sugar|brown sugar|
powdered sugar|1 cup: 1 cup granulated sugar plus 1 tbsp cornstarch, blended to a powder|granulated sugar,cornstarch|
honey|the same amount of maple syrup|maple syrup|
maple syrup|the same amount of honey|honey|
molasses|1 cup: ¾ cup packed brown sugar plus ¼ cup water|brown sugar|
baking powder|1 tsp: ¼ tsp baking soda plus ½ tsp cream of tartar|baking soda,cream of tartar|
baking powder|1 tsp: ¼ tsp baking soda plus ½ tsp lemon juice or vinegar|baking soda,lemon/white vinegar|
cornstarch|1 tbsp: 2 tbsp all-purpose flour|all-purpose flour|For thickening. Simmer a few minutes longer.
breadcrumbs|the same amount of crushed crackers or plain cereal|crackers/cereal|
breadcrumbs|1 cup: 2 or 3 slices of bread, toasted and crumbled|bread|
chicken stock|the same amount of vegetable or beef stock|vegetable stock/beef stock|
chicken stock|1 cup: 1 cup water plus 1 bouillon cube|bouillon|
beef stock|the same amount of chicken stock plus a splash of soy or Worcestershire sauce|chicken stock|
vegetable stock|the same amount of chicken stock|chicken stock|No longer vegetarian.
white wine|the same amount of stock plus 1 tbsp lemon juice or vinegar per cup|chicken stock/vegetable stock,lemon/white vinegar|
red wine|the same amount of beef stock plus 1 tbsp red wine vinegar per cup|beef stock,red wine vinegar/balsamic vinegar|
lemon|1 tbsp juice: 1 tbsp lime juice, or 1½ tsp vinegar|lime/white vinegar|
lime|the same amount of lemon|lemon|
apple cider vinegar|the same amount of white wine vinegar or rice vinegar|white wine vinegar/rice vinegar|
rice vinegar|the same amount of apple cider vinegar plus a pinch of sugar|apple cider vinegar|
balsamic vinegar|1 tbsp: 1 tbsp red wine or cider vinegar plus ½ tsp honey or sugar|red wine vinegar/apple cider vinegar,honey/granulated sugar|
soy sauce|the same amount of tamari|tamari|
soy sauce|1 tbsp: 1 tbsp Worcestershire sauce plus a pinch of salt|worcestershire sauce|
worcestershire sauce|1 tbsp: 2 tsp soy sauce plus 1 tsp vinegar|soy sauce,white vinegar/apple cider vinegar|
sriracha|the same amount of another hot sauce|hot sauce|
ketchup|1 cup: 1 cup tomato sauce plus 2 tbsp sugar and 2 tbsp vinegar|tomato sauce,granulated sugar/brown sugar,white vinegar/apple cider vinegar|
bbq sauce|1 cup: ¾ cup ketchup plus 2 tbsp brown sugar and 2 tbsp vinegar|ketchup,brown sugar,white vinegar/apple cider vinegar|
tomato paste|1 tbsp: 3 tbsp tomato sauce, simmered down|tomato sauce|
tomato sauce|1 cup: ⅓ cup tomato paste plus ⅔ cup water|tomato paste|
crushed tomatoes|the same amount of diced tomatoes, blended|diced tomatoes|
diced tomatoes|the same amount of crushed or chopped fresh tomatoes|crushed tomatoes/tomatoes|
garlic|1 clove: ⅛ tsp garlic powder|garlic powder|
ginger|1 tbsp fresh: ¼ tsp ground ginger|ground ginger|
onion|1 medium: 1 tbsp onion powder, or 3 shallots|onion powder/shallots|
shallots|3 shallots: 1 small onion|onion|
green onions|the same amount of chives, or a little minced onion|chives/onion|
basil|1 tbsp fresh: 1 tsp dried|dried basil|
parsley|1 tbsp fresh: 1 tsp dried, or the same amount of cilantro|dried parsley/cilantro|
thyme|1 tbsp fresh: 1 tsp dried|dried thyme|
rosemary|1 tbsp fresh: 1 tsp dried|dried rosemary|
cilantro|the same amount of parsley plus a squeeze of lime|parsley|
chicken breast|the same weight of boneless thighs|chicken thighs|Thighs need a few minutes more and stay juicier.
chicken thighs|the same weight of chicken breast|chicken breast|Take it off sooner so it doesn't dry out.
ground beef|the same weight of ground turkey, pork or chicken|ground turkey/ground pork/ground chicken|
ground turkey|the same weight of ground chicken or lean ground beef|ground chicken/ground beef|
ground pork|the same weight of ground turkey or ground beef|ground turkey/ground beef|
italian sausage|1 lb: 1 lb ground pork plus 1 tsp each fennel, garlic powder and Italian seasoning|ground pork|
bacon|the same number of slices of turkey bacon|turkey bacon|Add a little oil to the pan.
spinach|the same amount of kale or chard|kale/chard|Kale needs a few more minutes.
broccoli|the same amount of broccolini or cauliflower|broccolini/cauliflower|
broccolini|the same amount of broccoli, cut into long thin florets|broccoli|
zucchini|the same amount of yellow squash|yellow squash|
bell pepper|the same amount of poblano or another sweet pepper|poblano|
russet potatoes|the same weight of Yukon Gold potatoes|potatoes|
spaghetti|the same weight of any long pasta|linguine/fettuccine/angel hair|
orzo|the same amount of another tiny pasta, or rice|rice|Rice takes longer and needs more liquid.
rice|the same amount of quinoa|quinoa|
vanilla extract|1 tsp: 1 tsp maple syrup or bourbon|maple syrup/bourbon|
dijon mustard|1 tbsp: 1 tbsp yellow mustard, or 1 tsp mustard powder plus 2 tsp water|yellow mustard/mustard|
mayonnaise|the same amount of plain Greek yogurt or sour cream|greek yogurt/sour cream|
olive oil|the same amount of any neutral oil|vegetable oil|
vegetable oil|the same amount of olive oil or melted butter|olive oil/butter|
walnuts|the same amount of pecans|pecans|
pecans|the same amount of walnuts|walnuts|
pine nuts|the same amount of chopped walnuts or almonds|walnuts/almonds|
peanut butter|the same amount of almond or sunflower butter|almond butter|`;
const M=new Map();for(const l of T.split('\n')){const[item,say,need,note]=l.split('|');(M.get(item)||M.set(item,[]).get(item)).push({say,need:need.split(',').map(x=>x.split('/')),note})}
// the kitchen list keeps broader names than these, such as one "vinegar" for every kind
const KEY={'white vinegar':'vinegar','red wine vinegar':'vinegar','apple cider vinegar':'vinegar','white wine vinegar':'vinegar','provolone':'swiss or gruyere','monterey jack':'mexican cheese','pecorino':'parmesan','cheddar cheese':'cheddar','tamari':'soy sauce','worcestershire sauce':'worcestershire','crushed tomatoes':'canned tomatoes','diced tomatoes':'canned tomatoes','dried basil':'dried herbs','dried parsley':'dried herbs','dried thyme':'dried herbs','dried rosemary':'dried herbs','broccolini':'broccoli','russet potatoes':'potatoes','linguine':'spaghetti','fettuccine':'spaghetti','angel hair':'spaghetti','dijon mustard':'mustard','yellow mustard':'mustard','bourbon':'spirits'},key=n=>KEY[n]||n;
// has(item) says whether the kitchen has it. raw is the recipe's own line, which can name a more exact food.
const find=(item,raw='')=>{const t=String(raw).toLowerCase(),k=[...M.keys()].filter(n=>key(n)===item&&t.includes(n)).sort((a,b)=>b.length-a.length)[0];return k||(M.has(item)?item:[...M.keys()].find(n=>key(n)===item))};
export function swaps(item,has,raw){const k=find(item,raw);return(M.get(k)||[]).map(x=>{const miss=x.need.filter(a=>!a.some(n=>key(n)!==item&&has(key(n)))).map(a=>a.join(' or '));return{...x,miss,ready:!miss.length}}).sort((a,b)=>b.ready-a.ready||a.miss.length-b.miss.length)}
export const canSwap=(item,raw)=>!!find(item,raw);
