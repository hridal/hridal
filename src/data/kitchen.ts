// The Kitchen tab. Edit freely.
// `where` codes: any = any supermarket, world = world foods aisle or an Indian/Asian grocer, fresh = fruit & veg aisle or market.
export const whereLabels: Record<string, string> = {
  any: 'Any supermarket',
  world: 'World foods aisle, or an Indian / Asian grocer',
  fresh: 'Fruit & veg aisle, or a local market',
  chilled: 'Chilled aisle (near the cheese / tofu)',
};

// Your favourite weeknight meals. Their `id`s match recipes below, so each card opens the full recipe.
export const favourites = ['chana-masala', 'pesto-gnocchi-traybake', 'black-bean-tacos', 'paneer-tikka-wraps'];

export type Recipe = {
  id: string; name: string; blurb: string; minutes: number; serves: number;
  mood: string[]; protein: string;
  grams?: number;   // rough protein per serving, for the high-protein gym recipes
  ingredients: { item: string; where: string }[];
  steps: string[];
};

export const moods = [
  { id: 'quick', label: 'Something quick' },
  { id: 'comfort', label: 'Comfort food' },
  { id: 'protein', label: 'High protein' },
  { id: 'gym', label: 'Gym fuel' },
  { id: 'light', label: 'Light & fresh' },
  { id: 'indian', label: 'Indian' },
  { id: 'italian', label: 'Italian' },
  { id: 'asian', label: 'East Asian' },
  { id: 'mexican', label: 'Mexican' },
  { id: 'batch', label: 'Good for meal prep' },
];

export const recipes: Recipe[] = [
  { id: 'chana-masala', name: 'One-pot chana masala', blurb: 'Spiced chickpeas in a rich tomato and onion sauce.', minutes: 30, serves: 3,
    mood: ['indian','comfort','protein','batch'], protein: 'Chickpeas',
    ingredients: [
      { item: '2 tins chickpeas', where: 'any' }, { item: '1 tin chopped tomatoes', where: 'any' },
      { item: '1 onion, 3 garlic cloves, thumb of ginger', where: 'fresh' }, { item: '1 tsp each cumin seeds, garam masala, ground coriander, turmeric', where: 'world' },
      { item: '1 green chilli, fresh coriander, lemon', where: 'fresh' }, { item: 'Rice or rotis to serve', where: 'any' } ],
    steps: ['Fry cumin seeds in oil, then the chopped onion until golden.', 'Add garlic, ginger, chilli and the ground spices for a minute.', 'Tip in tomatoes and simmer 10 minutes.', 'Add drained chickpeas with a splash of water and simmer 10 more. Finish with lemon and coriander.'] },
  { id: 'pesto-gnocchi-traybake', name: 'Pesto gnocchi traybake', blurb: 'Crispy gnocchi, roasted veg, one tray, almost no washing up.', minutes: 30, serves: 2,
    mood: ['italian','quick','comfort'], protein: 'Mozzarella',
    ingredients: [
      { item: '500g pack gnocchi', where: 'chilled' }, { item: 'Cherry tomatoes, a courgette, a red onion', where: 'fresh' },
      { item: '3 tbsp green pesto (check it’s vegetarian, without Parmesan)', where: 'any' }, { item: '1 ball mozzarella', where: 'chilled' },
      { item: 'Handful of spinach', where: 'fresh' } ],
    steps: ['Heat oven to 220°C.', 'Toss gnocchi and chopped veg in oil on a tray; roast 20 minutes.', 'Stir through pesto and spinach, tear over mozzarella, roast 5 more minutes.'] },
  { id: 'black-bean-tacos', name: 'Smoky black bean tacos', blurb: 'Crispy spiced beans, quick pickled onions, lime crema.', minutes: 20, serves: 2,
    mood: ['mexican','quick','protein'], protein: 'Black beans',
    ingredients: [
      { item: '1 tin black beans', where: 'any' }, { item: '1 tsp smoked paprika, 1 tsp cumin', where: 'any' },
      { item: 'Small tortillas', where: 'any' }, { item: '1 red onion, 2 limes, an avocado, coriander', where: 'fresh' },
      { item: 'Greek yoghurt or soured cream', where: 'chilled' } ],
    steps: ['Thinly slice the onion and squeeze over a lime with a pinch of salt; leave to pickle.', 'Fry drained beans with the spices until they crisp up a little; lightly mash some.', 'Mix yoghurt with lime juice.', 'Warm tortillas and pile up beans, avocado, onions, crema and coriander.'] },
  { id: 'paneer-tikka-wraps', name: 'Paneer tikka wraps', blurb: 'Charred spiced paneer with mint yoghurt and crunchy salad.', minutes: 25, serves: 2,
    mood: ['indian','protein','quick'], protein: 'Paneer',
    ingredients: [
      { item: '225g block paneer', where: 'chilled' }, { item: '2 tbsp tikka paste', where: 'world' },
      { item: 'Greek yoghurt', where: 'chilled' }, { item: 'Mint, cucumber, red onion, lettuce, a pepper', where: 'fresh' },
      { item: 'Wraps or naan', where: 'any' } ],
    steps: ['Cube paneer and pepper; coat in tikka paste and a spoon of yoghurt.', 'Fry or grill on high heat until charred, about 8 minutes.', 'Mix remaining yoghurt with chopped mint.', 'Fill wraps with salad, paneer and mint yoghurt.'] },
  { id: 'tofu-stir-fry', name: 'Sticky sesame tofu stir-fry', blurb: 'Crispy tofu in a sweet, salty, garlicky glaze.', minutes: 25, serves: 2,
    mood: ['asian','protein','quick'], protein: 'Tofu',
    ingredients: [
      { item: '280g block firm tofu', where: 'chilled' }, { item: '1 tbsp cornflour', where: 'any' },
      { item: '3 tbsp soy sauce, 1 tbsp honey or maple syrup, 1 tbsp rice vinegar', where: 'world' },
      { item: 'Garlic, ginger, broccoli, a pepper, spring onions', where: 'fresh' }, { item: 'Sesame seeds, rice or noodles', where: 'any' } ],
    steps: ['Press the tofu dry, cube it and toss in cornflour.', 'Fry until golden on all sides; set aside.', 'Stir-fry veg with garlic and ginger for 4 minutes.', 'Add sauce, return tofu, toss until sticky. Top with sesame and spring onion.'] },
  { id: 'red-lentil-dal', name: 'Coconut red lentil dal', blurb: 'Creamy, gentle and cheap. Better the next day.', minutes: 30, serves: 4,
    mood: ['indian','comfort','batch','protein'], protein: 'Red lentils',
    ingredients: [
      { item: '250g red lentils', where: 'any' }, { item: '1 tin coconut milk', where: 'any' },
      { item: '1 onion, garlic, ginger, spinach', where: 'fresh' }, { item: '1 tsp each turmeric, cumin, garam masala; mustard seeds', where: 'world' },
      { item: 'Vegetable stock cube', where: 'any' } ],
    steps: ['Soften onion, garlic and ginger in oil with the spices.', 'Add rinsed lentils, coconut milk and 500ml stock.', 'Simmer 20 minutes, stirring, until soft and thick.', 'Wilt in spinach. Optional: top with mustard seeds sizzled in oil.'] },
  { id: 'halloumi-couscous', name: 'Halloumi & roasted veg couscous', blurb: 'Salty halloumi, sweet roast veg, lemony herby couscous.', minutes: 30, serves: 2,
    mood: ['light','protein','batch'], protein: 'Halloumi',
    ingredients: [
      { item: '1 block halloumi', where: 'chilled' }, { item: 'Couscous', where: 'any' },
      { item: 'A pepper, courgette, red onion, lemon, parsley or mint', where: 'fresh' }, { item: 'Pomegranate seeds (optional)', where: 'fresh' } ],
    steps: ['Roast chopped veg at 200°C for 25 minutes.', 'Pour boiling stock over couscous, cover for 5 minutes, then fluff with lemon and herbs.', 'Fry sliced halloumi until golden.', 'Pile it all together; scatter pomegranate.'] },
  { id: 'mushroom-risotto', name: 'Easy oven mushroom risotto', blurb: 'All the comfort, none of the stirring.', minutes: 40, serves: 3,
    mood: ['italian','comfort'], protein: 'Cheese',
    ingredients: [
      { item: '250g risotto rice', where: 'any' }, { item: '250g mushrooms, an onion, garlic, thyme', where: 'fresh' },
      { item: '750ml vegetable stock', where: 'any' }, { item: 'Vegetarian hard cheese (most Parmesan isn’t vegetarian)', where: 'chilled' },
      { item: 'Knob of butter', where: 'chilled' } ],
    steps: ['Heat oven to 200°C. Soften onion, garlic and mushrooms in an ovenproof pan.', 'Stir in rice, then pour in hot stock. Cover and bake 25 minutes.', 'Stir hard with butter and grated cheese until creamy.'] },
  { id: 'greek-salad-bowl', name: 'Big Greek chickpea salad', blurb: 'Crunchy, fresh and filling enough for dinner.', minutes: 10, serves: 2,
    mood: ['light','quick','protein','batch'], protein: 'Chickpeas & feta',
    ingredients: [
      { item: '1 tin chickpeas', where: 'any' }, { item: 'Feta', where: 'chilled' },
      { item: 'Cucumber, tomatoes, red onion, a pepper', where: 'fresh' }, { item: 'Kalamata olives, olive oil, red wine vinegar, oregano', where: 'any' } ],
    steps: ['Chop the veg into chunks.', 'Add drained chickpeas, olives and crumbled feta.', 'Dress with oil, vinegar, oregano, salt and pepper.'] },
  { id: 'veggie-chilli', name: 'Sweet potato & bean chilli', blurb: 'Freezer-friendly, warming, makes loads.', minutes: 45, serves: 4,
    mood: ['mexican','comfort','batch','protein'], protein: 'Beans',
    ingredients: [
      { item: '2 tins mixed beans, 1 tin chopped tomatoes', where: 'any' }, { item: '2 sweet potatoes, an onion, a pepper, garlic', where: 'fresh' },
      { item: '1 tsp each cumin, smoked paprika, chilli powder', where: 'any' }, { item: 'Rice, yoghurt and coriander to serve', where: 'any' } ],
    steps: ['Soften onion, pepper and garlic with the spices.', 'Add cubed sweet potato, beans, tomatoes and a tin of water.', 'Simmer 30 minutes until the potato is soft and the chilli thick.'] },
  { id: 'peanut-noodles', name: 'Cold peanut sesame noodles', blurb: 'Great for packed lunches the next day.', minutes: 15, serves: 2,
    mood: ['asian','quick','light','batch'], protein: 'Edamame & peanuts',
    ingredients: [
      { item: 'Noodles (soba or egg-free)', where: 'world' }, { item: '2 tbsp peanut butter, 2 tbsp soy sauce, 1 tbsp rice vinegar, 1 tsp sesame oil', where: 'any' },
      { item: 'Frozen edamame', where: 'any' }, { item: 'Cucumber, carrot, spring onion, lime', where: 'fresh' } ],
    steps: ['Cook noodles and edamame; rinse under cold water.', 'Whisk the sauce with a splash of hot water until smooth.', 'Toss everything with shredded veg; finish with lime.'] },
  { id: 'shakshuka', name: 'Spiced shakshuka', blurb: 'Eggs baked in peppery tomato sauce. Dinner in one pan.', minutes: 25, serves: 2,
    mood: ['comfort','quick','protein'], protein: 'Eggs',
    ingredients: [
      { item: '4 eggs', where: 'any' }, { item: '1 tin chopped tomatoes', where: 'any' },
      { item: 'An onion, a red pepper, garlic, parsley', where: 'fresh' }, { item: '1 tsp cumin, 1 tsp paprika, chilli flakes', where: 'any' },
      { item: 'Crusty bread, feta (optional)', where: 'any' } ],
    steps: ['Soften onion, pepper and garlic with the spices.', 'Add tomatoes and simmer 8 minutes.', 'Make wells, crack in the eggs, cover and cook 6–8 minutes until set.', 'Scatter herbs and feta; mop up with bread.'] },

  // ---- Gym fuel: high-protein meals, about 25–40 g protein a serving, to spread over the day ----
  { id: 'soya-keema', name: 'Soya chunk keema', blurb: 'Spiced soya mince with peas. The most protein for the money.', minutes: 30, serves: 2,
    mood: ['gym','indian','protein','batch'], protein: 'Soya chunks', grams: 32,
    ingredients: [
      { item: '100g dry soya chunks', where: 'world' }, { item: '1 onion, 2 tomatoes, 3 garlic cloves, thumb of ginger, 1 green chilli', where: 'fresh' },
      { item: '1 tsp cumin seeds, 1 tsp garam masala, 1 tsp ground coriander, ½ tsp turmeric, chilli powder', where: 'world' },
      { item: '1 cup frozen peas', where: 'any' }, { item: 'Fresh coriander, lemon, rotis or rice', where: 'fresh' } ],
    steps: ['Soak the soya chunks in hot salted water for 10 minutes, squeeze them dry, then pulse in a blender into mince.', 'Fry cumin seeds, then the chopped onion until golden. Add garlic, ginger and chilli for a minute.', 'Add tomatoes and the ground spices and cook until it thickens, about 5 minutes.', 'Stir in the soya mince and peas with a splash of water and cook 8 minutes. Finish with lemon and coriander.'] },
  { id: 'tofu-tikka-bowl', name: 'Tofu tikka bowl with raita', blurb: 'Crispy tikka tofu, rice and cool hung-curd raita.', minutes: 35, serves: 2,
    mood: ['gym','indian','protein'], protein: 'Tofu', grams: 30,
    ingredients: [
      { item: '300g block extra-firm tofu', where: 'chilled' }, { item: '2 tbsp tikka paste', where: 'world' },
      { item: '300g Greek yoghurt or hung curd', where: 'chilled' }, { item: '1 pepper, 1 red onion, cucumber, mint', where: 'fresh' },
      { item: 'Rice to serve', where: 'any' } ],
    steps: ['Heat the oven to 220°C. Press the tofu dry with kitchen paper and cut it into cubes.', 'Toss the tofu, pepper and onion with the tikka paste, 2 tbsp of the yoghurt and a little oil. Roast for 25 minutes, turning once.', 'Grate the cucumber, squeeze out the water and stir into the rest of the yoghurt with chopped mint and a pinch of salt.', 'Serve the tofu over rice with a big spoon of raita.'] },
  { id: 'paneer-bhurji', name: 'Paneer and pea bhurji', blurb: 'Scrambled spiced paneer. Ready in 15 minutes.', minutes: 15, serves: 2,
    mood: ['gym','indian','quick','protein'], protein: 'Paneer', grams: 26,
    ingredients: [
      { item: '225g block paneer', where: 'chilled' }, { item: '1 onion, 1 tomato, 1 green chilli', where: 'fresh' },
      { item: '½ tsp cumin seeds, ½ tsp turmeric, ½ tsp garam masala', where: 'world' }, { item: '½ cup frozen peas', where: 'any' },
      { item: 'Rotis or toast, fresh coriander', where: 'any' } ],
    steps: ['Fry cumin seeds, then the chopped onion and chilli until soft.', 'Add the tomato, turmeric and peas and cook 3 minutes.', 'Crumble in the paneer with the garam masala and cook 3 to 4 minutes, stirring.', 'Finish with coriander and eat with rotis or toast.'] },
  { id: 'masala-egg-wrap', name: 'Masala omelette wrap', blurb: 'Three-egg omelette with cheese, rolled up to eat on the go.', minutes: 10, serves: 1,
    mood: ['gym','quick','protein'], protein: 'Eggs', grams: 30,
    ingredients: [
      { item: '3 eggs', where: 'any' }, { item: '30g grated cheddar', where: 'chilled' },
      { item: 'Half an onion, half a tomato, 1 green chilli, coriander', where: 'fresh' }, { item: 'Pinch of turmeric and chilli powder', where: 'world' },
      { item: '1 large tortilla wrap', where: 'any' } ],
    steps: ['Beat the eggs with the finely chopped onion, tomato, chilli, coriander, spices and a pinch of salt.', 'Pour into a hot oiled pan and cook until almost set.', 'Lay the wrap on top for 30 seconds to warm, then flip the whole thing.', 'Sprinkle with cheese, roll it up and slice in half.'] },
  { id: 'rajma-bowl', name: 'Rajma rice bowl', blurb: 'Kidney bean curry with rice and a scoop of hung curd.', minutes: 40, serves: 3,
    mood: ['gym','indian','comfort','batch'], protein: 'Rajma (kidney beans)', grams: 24,
    ingredients: [
      { item: '2 tins kidney beans', where: 'any' }, { item: '1 tin chopped tomatoes', where: 'any' },
      { item: '1 onion, 3 garlic cloves, thumb of ginger', where: 'fresh' }, { item: '1 tsp cumin seeds, 1 tsp garam masala, 1 tsp ground coriander, chilli powder', where: 'world' },
      { item: 'Greek yoghurt or hung curd', where: 'chilled' }, { item: 'Rice to serve', where: 'any' } ],
    steps: ['Fry cumin seeds, then the onion until deep golden. Add garlic and ginger for a minute.', 'Add the tomatoes and spices and cook down for 8 minutes.', 'Add the drained beans and a cup of water and simmer 20 minutes, mashing a few beans to thicken.', 'Serve over rice with a big spoon of yoghurt on top.'] },
  { id: 'chana-paneer-salad', name: 'Chana and paneer chaat salad', blurb: 'Crunchy, tangy and filling. No cooking.', minutes: 10, serves: 2,
    mood: ['gym','light','quick','protein','indian'], protein: 'Chickpeas and paneer', grams: 25,
    ingredients: [
      { item: '1 tin chickpeas', where: 'any' }, { item: '150g paneer', where: 'chilled' },
      { item: 'Cucumber, tomato, red onion, coriander, a lemon', where: 'fresh' }, { item: '1 tsp chaat masala, ½ tsp roasted cumin', where: 'world' },
      { item: 'Handful of pomegranate seeds (optional)', where: 'fresh' } ],
    steps: ['Drain and rinse the chickpeas. Cube the paneer.', 'Chop the cucumber, tomato and onion small.', 'Toss everything with lemon juice, chaat masala, cumin and salt.', 'Top with coriander and pomegranate.'] },
  { id: 'dal-tadka-paneer', name: 'Dal tadka with paneer', blurb: 'Everyday dal with paneer stirred in to double the protein.', minutes: 35, serves: 3,
    mood: ['gym','indian','comfort','batch'], protein: 'Dal and paneer', grams: 25,
    ingredients: [
      { item: '200g toor or masoor dal', where: 'world' }, { item: '225g paneer, cubed', where: 'chilled' },
      { item: '1 onion, 2 tomatoes, 3 garlic cloves, 1 green chilli', where: 'fresh' }, { item: '1 tsp cumin seeds, ½ tsp turmeric, pinch of hing, 1 dried red chilli', where: 'world' },
      { item: '1 tbsp ghee or oil', where: 'any' } ],
    steps: ['Rinse the dal and simmer with turmeric and 750ml water for 20 to 25 minutes until soft.', 'Meanwhile fry the onion, garlic, chilli and tomatoes until soft, then stir into the dal with the paneer and simmer 5 minutes.', 'For the tadka, heat the ghee and fry cumin seeds, hing and the red chilli for 30 seconds.', 'Pour the sizzling tadka over the dal and serve with rice or rotis.'] },
  { id: 'protein-oats', name: 'Overnight protein oats', blurb: 'Make it the night before. Breakfast that’s already done.', minutes: 5, serves: 1,
    mood: ['gym','quick','protein'], protein: 'Whey, Greek yoghurt and milk', grams: 40,
    ingredients: [
      { item: '50g oats, 1 tbsp chia seeds', where: 'any' }, { item: '1 scoop whey protein', where: 'any' },
      { item: '100g Greek yoghurt', where: 'chilled' }, { item: '150ml milk', where: 'any' },
      { item: 'Berries or a banana, a little honey', where: 'fresh' } ],
    steps: ['Stir the oats, chia and whey together in a jar.', 'Mix in the yoghurt and milk until smooth.', 'Cover and leave in the fridge overnight.', 'Top with fruit and honey in the morning.'] },
  { id: 'banana-pb-shake', name: 'Banana peanut butter shake', blurb: 'An easy way to add protein and calories after training.', minutes: 5, serves: 1,
    mood: ['gym','quick','protein'], protein: 'Whey and milk', grams: 38,
    ingredients: [
      { item: '1 scoop whey protein', where: 'any' }, { item: '300ml milk', where: 'any' },
      { item: '1 banana', where: 'fresh' }, { item: '1 tbsp peanut butter, 2 tbsp oats', where: 'any' } ],
    steps: ['Put everything in a blender with a few ice cubes.', 'Blend until smooth and drink straight away.'] },
];
