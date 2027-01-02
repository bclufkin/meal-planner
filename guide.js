// Cooking reference pages. Plain text: "# heading", "- point", "| cell | cell" for a table row (the first row is its header).
const NYT=(n,u)=>['NYT Cooking: '+n,'https://cooking.nytimes.com/'+u],GOV=(n,u)=>['FoodSafety.gov: '+n,'https://www.foodsafety.gov/'+u];
export const GROUPS={safe:'Temperatures and storage',measure:'Measuring',swap:'Swaps',how:'Techniques',own:'Your pages'};
export const PAGES=[
{id:'temps',g:'safe',t:'Safe cooking temperatures',s:'Meat, fish, eggs and leftovers',re:/\bchicken|turkey|\bpork\b|ground (beef|turkey|pork)|meatloaf|meatball|\bham\b|salmon|sausage/i,b:`Check the thickest part with an instant-read thermometer, away from bone.
| Food | Safe at | Rest
| Chicken and turkey, whole, parts or ground | 165°F | none
| Ground beef, pork, lamb, and sausage | 160°F | none
| Beef, pork and lamb steaks, chops, roasts | 145°F | 3 minutes
| Fresh ham | 145°F | 3 minutes
| Ham that's already cooked | 165°F, or 140°F if packed in a USDA plant | none
| Fish | 145°F, or opaque and flaking | none
| Egg dishes, such as quiche | 160°F | none
| Casseroles, leftovers, stuffing | 165°F | none
Shrimp, crab and scallops are done when they turn opaque. Clams and mussels are done when they open.`,src:[GOV('safe temperatures','food-safety-charts/safe-minimum-internal-temperatures')]},
{id:'steak',g:'safe',t:'Steak doneness',s:'What rare to well done means in degrees',re:/steak|filet mignon|roast beef|flank|\blamb\b/i,b:`Take the meat off about 5°F early. It keeps climbing while it rests.
| | Final temperature | Inside
| Rare | 120 to 125°F | cool red
| Medium rare | 130 to 135°F | warm red
| Medium | 140 to 145°F | pink
| Medium well | 150 to 155°F | a little pink
| Well done | 160°F and up | no pink
The USDA's safe temperature for steaks is 145°F with a 3 minute rest, so rare and medium rare are below it.
- Pat steak dry before it goes in the pan. Wet meat steams.
- Slice flank and skirt steak thin, across the grain.`,src:[GOV('safe temperatures','food-safety-charts/safe-minimum-internal-temperatures')]},
{id:'keep',g:'safe',t:'How long food keeps',s:'Fridge at 40°F, freezer at 0°F',b:`| Food | Fridge | Freezer
| Ground meat | 1 to 2 days | 3 to 4 months
| Steaks, chops, roasts | 3 to 5 days | 4 to 12 months
| Whole chicken or turkey | 1 to 2 days | 1 year
| Chicken or turkey pieces | 1 to 2 days | 9 months
| Salmon, tuna and other fatty fish | 1 to 3 days | 2 to 3 months
| Shrimp | 3 to 5 days | 6 to 18 months
| Bacon | 1 week | 1 month
| Raw sausage | 1 to 2 days | 1 to 2 months
| Deli meat, opened | 3 to 5 days | 1 to 2 months
| Eggs in the shell | 3 to 5 weeks | don't
| Hard-boiled eggs | 1 week | don't
| Soups and stews | 3 to 4 days | 2 to 3 months
| Cooked meat and other leftovers | 3 to 4 days | 2 to 6 months
| Pizza | 3 to 4 days | 1 to 2 months
Freezer times are about quality. Food held at 0°F stays safe longer.`,src:[GOV('cold food storage','food-safety-charts/cold-food-storage-charts')]},
{id:'thaw',g:'safe',t:'Thawing',s:'Fridge, cold water or microwave',b:`Don't thaw on the counter or in hot water.
- Fridge: a day for most cuts, and about 24 hours per 4 to 5 pounds for big ones. It can be refrozen without cooking.
- Cold water: about 30 minutes per pound, in a sealed bag. Change the water every 30 minutes and cook right away.
- Microwave: use defrost and cook right away.
# Whole turkey
| Weight | In the fridge | In cold water
| 4 to 12 lb | 1 to 3 days | 2 to 6 hours
| 12 to 16 lb | 3 to 4 days | 6 to 8 hours
| 16 to 20 lb | 4 to 5 days | 8 to 10 hours
| 20 to 24 lb | 5 to 6 days | 10 to 12 hours
Once thawed in the fridge, a turkey keeps 1 to 2 days before cooking.`,src:[['USDA: thawing a turkey','https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/poultry/happy-thanksgiving']]},
{id:'spoons',g:'measure',t:'Spoons, cups and ounces',s:'Quick conversions',b:`| This | Is the same as
| 1 tablespoon | 3 teaspoons, 15 ml
| ¼ cup | 4 tablespoons, 59 ml
| ⅓ cup | 5 tablespoons plus 1 teaspoon
| ½ cup | 8 tablespoons, 118 ml
| 1 cup | 16 tablespoons, 8 fl oz, 237 ml
| 1 pint | 2 cups
| 1 quart | 4 cups, 946 ml
| 1 gallon | 16 cups, 3.8 liters
| 1 stick of butter | 8 tablespoons, ½ cup, 113 g
| 1 ounce | 28 g
| 1 pound | 16 ounces, 454 g
| 1 large egg without its shell | about 50 g
| 1 lemon | about 2 to 3 tablespoons juice, 1 tablespoon zest
| Juice of 1 lime | about 2 tablespoons`},
{id:'grams',g:'measure',t:'What a cup weighs',s:'Grams for baking ingredients',re:/^(?=.*(cake|cookie|bread|pie|tart|muffin|scone|biscuit|brownie|dough|cinnamon roll)).*$/i,kind:'baking',b:`For flour, spoon it into the cup and level it. Scooping packs in more.
| 1 cup of | Weighs
| All-purpose, bread or cake flour | 120 g
| Almond flour | 96 g
| Granulated sugar | 198 g
| Brown sugar, packed | 213 g
| Powdered sugar | 113 g
| Cornstarch | 112 g
| Rolled oats | 89 g
| Butter | 226 g
| Vegetable oil | 198 g
| Honey | 336 g
| Milk, sour cream or cream cheese | 227 g
| Peanut butter | 270 g
| Chocolate chips | 170 g
| Parmesan, grated | 100 g
| Walnuts, chopped | 113 g
| Raisins | 149 g
Some sites use 125 or 128 g for a cup of flour. If a recipe gives grams, go with its number.`,src:[['King Arthur: ingredient weights','https://www.kingarthurbaking.com/learn/ingredient-weight-chart']]},
{id:'salt',g:'measure',t:'Which salt, and how much',s:'Table, Morton and Diamond Crystal',b:`The same spoon holds very different amounts of salt depending on the brand.
| Table salt | Morton kosher | Diamond Crystal kosher
| ½ tsp | ¾ tsp | 1 tsp
| 1 tsp | 1½ tsp | 2 tsp
| 1 tbsp | 1½ tbsp | 2 tbsp
NYT Cooking recipes usually mean Diamond Crystal. With table salt, start with half.
For pasta water, use about 1 to 2 tablespoons of kosher salt per gallon.`,src:[['America\'s Test Kitchen: kosher salt','https://www.americastestkitchen.com/how-tos/6221-kosher-salt']]},
{id:'oven',g:'measure',t:'Oven temperatures',s:'Fahrenheit, Celsius and convection',b:`| °F | °C | Good for
| 300 | 150 | slow roasts, drying
| 325 | 165 | cheesecake, big roasts
| 350 | 175 | cakes, cookies, casseroles
| 375 | 190 | pies, muffins
| 400 | 205 | chicken pieces, potatoes
| 425 | 220 | vegetables, biscuits
| 450 | 230 | pizza, sheet-pan dinners
- Convection or air fry: lower the temperature by 25°F and check early.
- Most home ovens run hot or cold. A cheap oven thermometer tells you by how much.`},
{id:'pans',g:'measure',t:'Swapping pan sizes',s:'Which pans hold the same amount',kind:'baking',b:`Pans with about the same area can trade places. Check early in a bigger pan, because thinner batter bakes faster.
| Pan | Area | Batter, 2 inches deep
| 8-inch round | 50 sq in | 6 cups
| 9-inch round | 64 sq in | 8 cups
| 8-inch square | 64 sq in | 8 cups
| 9-inch square | 81 sq in | 10 cups
| 9 x 13-inch | 117 sq in | 14 to 15 cups
| 9 x 5-inch loaf | 45 sq in | 8 cups
| 12-cup muffin tin | | about 6 cups
- 8-inch square and 9-inch round are an even swap.
- Two 8-inch squares, or two 9-inch rounds, are close to one 9 x 13.
- Fill cake pans half to two-thirds full.`},
{id:'swaps',g:'swap',t:'How to think about swaps',s:'Cheese, greens, vegetables, fish and oil',b:`Swap within a group and the dish usually still works. Baking is fussier than cooking. Exact amounts for single ingredients are on each recipe, under Out of something?
# Cheese
- Soft and wet: cottage cheese, cream cheese, ricotta
- Soft and creamy: brie, camembert, taleggio
- Melting: cheddar, colby, fontina, gouda, Monterey jack, mozzarella, Swiss
- Hard: asiago, gruyère, manchego, parmesan, pecorino
# Greens
- Mild and tender: chard, lettuce, spinach
- Mild and firm: bok choy, cabbage, collards
- Bitter and tender: arugula, endive, radicchio, watercress
- Bitter and firm: escarole, kale, mustard greens
# Vegetables
- Quick: asparagus, broccoli, brussels sprouts, cauliflower, corn, mushrooms, peas, peppers, zucchini
- Slow: beets, carrots, parsnips, potatoes, turnips, winter squash
# Fish
- Lean: bass, catfish, cod, flounder, halibut, snapper, tilapia
- Rich: char, mahi-mahi, salmon, swordfish, tuna
# Meat
- Trade tough cuts for tough cuts (chuck, brisket, round) and tender for tender (strip, flank, filet).
- Any ground meat can stand in for another. Lean ones need a little oil.
# Oil and fat
- High heat: canola, grapeseed, peanut, vegetable, ghee
- Medium-high: avocado, olive, sesame, sunflower
- Lower heat: butter, bacon fat, lard`,src:[NYT('substitutions','article/ingredient-substitutions')]},
{id:'dairy',g:'swap',t:'Dairy and egg swaps',s:'With amounts for baking',re:/buttermilk|heavy cream|half and half|sour cream/i,ing:1,b:`# Dairy
| Instead of | Use
| 1 cup buttermilk | 1 tbsp lemon juice or vinegar, plus milk to make 1 cup
| 1 cup heavy cream | ¾ cup milk and ¼ cup melted butter (won't whip)
| Half and half | milk with 1 tbsp flour or cornstarch per cup, or cream with a splash of water
| Milk | cream or half and half thinned with water, or any plant milk
| Sour cream, yogurt, crème fraîche, mascarpone | each other
# One egg in baking
- 3 tablespoons mashed banana, applesauce or pumpkin. Adds moisture and a little flavor.
- 3 tablespoons yogurt, buttermilk or coconut milk.
- ¼ cup liquid from a can of chickpeas. Light and springy.
- 1 tablespoon ground flax with 3 tablespoons water, rested 5 to 15 minutes. The fluffiest.
These work when a recipe uses an egg or two. Nothing replaces eggs in custard or an omelet.`,src:[NYT('substitutions','article/ingredient-substitutions')]},
{id:'herbs',g:'swap',t:'Herb and spice swaps',s:'What stands in for what',b:`1 tablespoon of fresh herbs is about 1 teaspoon dried.
# Herbs
Swap tender for tender and woody for woody.
| Out of | Try
| Basil | parsley, cilantro, mint, oregano
| Cilantro | parsley, basil, mint, chives
| Chives | parsley, cilantro, a little onion powder
| Dill | parsley, basil, mint
| Mint | basil, cilantro, parsley
| Parsley | basil, cilantro, chives, dill
| Bay, oregano, rosemary, sage, thyme | any of the others
# Spices
| Out of | Try
| Allspice | cinnamon, cloves and nutmeg, or one of them
| Cardamom | coriander, ginger, fennel
| Cayenne | chili powder, paprika, red pepper flakes, hot sauce
| Chili powder | paprika, cumin, oregano, garlic and onion powder, a little cayenne
| Cinnamon | allspice, nutmeg, pumpkin pie spice
| Cumin | coriander, chili powder, curry powder
| Ginger, ground | allspice, cinnamon, cloves
| Nutmeg | allspice, cinnamon, cloves
| Paprika | chili powder, a little cayenne
| Turmeric | curry powder
Start with less, taste, and add.`,src:[NYT('substitutions','article/ingredient-substitutions')]},
{id:'stock',g:'swap',t:'Stock and wine swaps',s:'With and without alcohol',re:/white wine|red wine|dry sherry|vermouth/i,ing:1,b:`# Stock
- For a splash, use water.
- For a lot, use water with something savory: soy sauce, miso, butter, mushroom soaking water or a little wine. Add it slowly and taste, since some are salty or sweet.
# White wine, vermouth, sake, light beer
- These can trade places.
- Without alcohol: stock with a squeeze of lemon, apple juice, or a light vinegar thinned with water.
# Red wine, port, dark beer
- These can trade places.
- Without alcohol: pomegranate or cranberry juice, or a dark vinegar thinned with water.`,src:[NYT('substitutions','article/ingredient-substitutions')]},
{id:'turkey',g:'how',t:'Turkey, start to finish',s:'Buying, thawing, salting, roasting and carving',re:/turkey(?!.*(chili|bacon|burger|ground|meatball|sandwich|cheese|wrap))/i,b:`# Buying
- 12 to 14 pounds cooks most evenly. For a crowd, add an extra breast instead of a bigger bird. Plan on 1 pound per person.
- Frozen is usually a better bet than supermarket "fresh", unless it's from a local farm.
- Look for an ingredient list that just says turkey. Birds injected with salty liquid can turn out spongy.
# Before the day
- Thaw in the fridge, one day per 4 pounds, and add the salting time on top.
- Salt under the skin 24 to 48 hours ahead, or brine 6 to 14 hours. Salting takes less room and gives crisper skin. Skip both if the bird is kosher or self-basting.
- Leave it uncovered on a rack in the fridge to dry the skin: the whole time if salted, or 8 to 24 hours after brining.
# Roasting
- Heat a baking stone with the roasting pan on it at least 30 minutes. The hot pan helps the legs keep up with the breast.
- Oil the pan, put the turkey in breast up, and cover the breast with foil.
- Start hot for 45 minutes, then take the foil off and lower the heat.
- Tie the legs or tuck them in. Don't baste. It softens the skin and cools the oven.
# When it's done
- Ignore the pop-up timer. Check the breast from the neck end and the thigh between leg and breast, away from bone.
- America's Test Kitchen takes it out at 160°F in the breast and 175°F in the thigh. The USDA says 165°F everywhere, so make sure the breast gets there as it rests.
- Rest about 45 minutes, uncovered, then carve in the kitchen.`,src:[['America\'s Test Kitchen: turkey guide','https://www.americastestkitchen.com/articles/everything-you-need-to-know-to-make-the-perfect-thanksgiving-turkey'],GOV('safe temperatures','food-safety-charts/safe-minimum-internal-temperatures')]},
{id:'jam',g:'how',t:'Jam and marmalade',s:'Telling when it\'s set',re:/\bjam\b|marmalade|jelly|preserves/i,b:`# How it thickens
Water cooks off, the sugar gets thicker and the fruit's pectin sets. Small, fast bubbles turn into big, slow ones. From then on, stir the bottom constantly, because that's when it burns.
# The cold plate test
- Put a small plate in the fridge before you start.
- Spoon on a little jam, chill 2 minutes and drag a finger through.
- It's ready if the line stays open. If it runs, cook a few more minutes and test again.
# Fruit
- Raspberries and citrus have plenty of pectin and set firmly.
- Strawberries have less and stay looser.
- Add lemon juice near the end.
- Soak sliced citrus peel at least 8 hours, or it turns chewy.
# Keeping it
In the fridge, use it within a couple of weeks. To store jars at room temperature they have to be processed in boiling water, using a tested recipe.`,src:[NYT('how to make jam','guides/45-how-to-make-jam'),['National Center for Home Food Preservation','https://nchfp.uga.edu/']]},
{id:'pasta',g:'how',t:'Pasta and silky sauces',s:'Using the cooking water',re:/pasta|spaghetti|noodle|alfredo|ziti|linguine|fettuccine|macaroni|orzo/i,b:`- Salt the water well, and save at least a cup of it before you drain.
- Stop a minute early. The pasta finishes in the sauce.
- For butter and cheese sauces, toss hard with hot pasta water. The starch holds the fat and water together, so it turns glossy.
- If cheese clumps, the pan was too hot or there wasn't enough water. Take it off the heat and add a splash.
- Grate cheese finely so it melts quickly.
- Plan on 3 to 4 ounces of dry pasta per person.`},
{id:'grains',g:'how',t:'Rice and grains',s:'Water and time for 1 cup',re:/\brice\b(?! vinegar)|quinoa|couscous|farro|lentil/i,b:`| 1 cup dry | Water | Time | Makes
| White rice, long grain | 1¾ cups | 15 to 18 min | 3 cups
| Jasmine or basmati | 1½ cups | 15 min | 3 cups
| Brown rice | 2¼ cups | 40 to 45 min | 3 cups
| Quinoa | 1¾ cups | 15 min | 3 cups
| Farro | plenty, then drain | 25 to 30 min | 2 to 3 cups
| Couscous | 1 to 1¼ cups, boiling | 5 min off the heat | 2½ cups
| Brown or green lentils | 3 cups | 20 to 30 min | 2½ cups
- Rinse rice and quinoa first.
- Keep the lid on, then let it stand 10 minutes and fluff.
- Cool leftover rice quickly and refrigerate it within 2 hours.
Package directions win if they're different.`},
{id:'eggs',g:'how',t:'Boiled eggs',s:'Minutes from runny to firm',b:`Lower cold eggs into boiling water, keep it at a simmer, then move them to ice water.
| Minutes | Yolk
| 6 | runny, white just set
| 7 to 8 | jammy
| 10 | mostly firm
| 12 | fully firm
- Older eggs peel more easily than fresh ones.
- They keep a week in the fridge in the shell.`},
{id:'veg',g:'how',t:'Roasting vegetables',s:'Times at 425°F',re:/roast(ed)? (broccoli|potato|carrot|brussels|vegetable|cauliflower|asparagus)|sheet[- ]pan/i,b:`Cut everything the same size, use about 1 tablespoon of oil per pound and leave space between pieces. A crowded pan steams.
| Vegetable | Minutes
| Asparagus | 10 to 15
| Green beans | 15 to 20
| Broccoli | 15 to 20
| Cauliflower | 20 to 30
| Brussels sprouts, halved | 20 to 25
| Carrots, in sticks | 20 to 30
| Butternut squash, cubed | 25 to 35
| Potatoes, 1-inch pieces | 30 to 40
- Turn once, about halfway.
- These are rough. Look for browned edges and a fork that goes in easily.`},
{id:'tofu',g:'how',t:'Crisp tofu',s:'Drying, coating and marinating',re:/tofu/i,b:`- Buy extra-firm. Slice it first, then press the slices between towels, which dries it faster than pressing the block.
- A coat of cornstarch gives a thin, crisp crust. Sesame seeds and pepper can go in with it.
- Let it sit in the pan until it lets go, 4 to 6 minutes a side.
- Marinades soak in better if the tofu goes in hot from the pan.
- In the oven: 20 to 25 minutes at 450°F.`},
{id:'mash',g:'how',t:'Mashed potatoes',s:'Fluffy, creamy or whipped',re:/mashed potato|shepherd|cottage pie/i,b:`- Yukon Golds are creamy and russets are fluffy. A mix is good.
- Cook until a knife meets almost no resistance. Under is worse than over.
- Shake the drained potatoes in the hot pot for a minute to dry them.
- Warm the butter and milk first. Go easy on milk, which dulls the flavor.
- The more you work them, the denser they get, and a mixer can turn them gluey in seconds. A ricer gives the smoothest mash.
- Too thin: stir over medium-low until they tighten up.
- They hold about 30 minutes covered, longer over barely simmering water, and freeze up to 2 months.`,src:[NYT('mashed potatoes','recipes/1016898-mashed-potatoes')]},
{id:'pastry',g:'how',t:'Pie crust and flaky dough',s:'Keeping butter cold',re:/\bpie\b(?!.*pot)|tarts?\b|danish|pastry|scone|biscuit|galette|croissant|rugelach|turnover/i,b:`Flakes come from pieces of cold butter that melt in the oven and leave gaps.
- Keep everything cold. If the butter gets soft or the dough fights back, chill it 20 to 30 minutes.
- Leave pea-size pieces of butter for pie crust, and bigger ones for Danish dough.
- Add water a spoonful at a time, just until it holds when squeezed.
- Rest the dough at least 30 minutes before rolling so it doesn't shrink.
- For layered dough, roll it out, fold it in thirds like a letter, turn it a quarter turn and repeat. Chill between rounds.
- Blind baking: line the shell with parchment, fill it with dried beans and bake until the edge is set. Then take the beans out and bake until the bottom is dry.`},
{id:'cheesecake',g:'how',t:'Cheesecake and custard pies',s:'No cracks, no lumps',re:/cheesecake|custard|pumpkin pie|cr[eè]me br|flan|key lime/i,b:`- Bring cream cheese, sour cream and eggs to room temperature, or you'll get lumps.
- Beat the cheese and sugar well, then add the eggs on low. Extra air makes cracks.
- A water bath keeps the edges from cooking too fast. Wrap the pan in heavy foil and pour in an inch of hot water.
- It's done when the edge is set and the middle still jiggles a little. It firms up as it cools.
- Loosen the edge with a knife after 10 minutes so it can shrink without tearing.
- Chill overnight before slicing. Dip the knife in hot water between cuts.`}];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function html(b){const o=[];let ul=[],tb=[];const end=()=>{if(ul.length)o.push(`<ul>${ul.map(x=>`<li>${x}</li>`).join('')}</ul>`);if(tb.length){const[h,...r]=tb;o.push(`<div class="gtw"><table class="gt"><thead><tr>${h.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${r.map(x=>`<tr>${x.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`)}ul=[];tb=[]};
  for(const l of String(b||'').split('\n').map(x=>x.trim())){if(/^[-*•]\s+/.test(l)){if(tb.length)end();ul.push(esc(l.replace(/^[-*•]\s+/,'')))}else if(l[0]==='|'){if(ul.length)end();tb.push(l.slice(1).replace(/\|$/,'').split('|').map(c=>esc(c.trim())))}else{end();if(/^#+\s/.test(l))o.push(`<h3>${esc(l.replace(/^#+\s+/,''))}</h3>`);else if(l)o.push(`<p>${esc(l)}</p>`)}}end();return o.join('')}
// pages worth opening alongside a recipe, most specific first
const ORDER=['turkey','jam','cheesecake','mash','tofu','pastry','steak','pasta','veg','grains','temps','dairy','stock','grams'];
export function pagesFor(r){if(r.kind==='quick'||r.kind==='drink')return[];const t=r.title||'',i=(r.ingredients||[]).join('\n'),bake=[r.kind,...(r.kinds||[])].some(k=>k==='baking');return ORDER.map(k=>PAGES.find(p=>p.id===k)).filter(p=>p.ing?p.re.test(i):p.re.test(t)||p.id==='temps'&&/(\blb|pounds?)\b.*(chicken|turkey|pork|ground)/i.test(i)||p.kind&&bake&&p.id==='grams').slice(0,3)}
