// Rules-based meal plan generator (v1) — no external API required
// Matches meals based on diet type, region, calorie range, and budget

const MEAL_DB = {
    veg: {
        breakfast: [
            { name: 'Masala Oats', calories: 320, protein: 12, carbs: 55, fats: 6, ingredients: ['oats', 'milk', 'onion', 'tomato', 'jeera', 'turmeric'], instructions: 'Temper jeera, sauté onion-tomato, add oats and milk, cook 5 min.', region: ['indian', 'south-asian'] },
            { name: 'Avocado Toast', calories: 380, protein: 10, carbs: 40, fats: 18, ingredients: ['sourdough', 'avocado', 'lemon', 'chili flakes', 'salt'], instructions: 'Toast bread, mash avocado with lemon and salt, season with chili.', region: ['western', 'mediterranean'] },
            { name: 'Greek Yogurt Parfait', calories: 290, protein: 18, carbs: 38, fats: 5, ingredients: ['Greek yogurt', 'granola', 'mixed berries', 'honey'], instructions: 'Layer yogurt, granola & berries. Drizzle honey.', region: ['western', 'mediterranean'] },
            { name: 'Poha', calories: 260, protein: 6, carbs: 48, fats: 5, ingredients: ['flattened rice', 'peanuts', 'onion', 'mustard seeds', 'curry leaves', 'turmeric'], instructions: 'Temper, sauté onion, toss in soaked poha, cook 3 min.', region: ['indian', 'south-asian'] },
            { name: 'Banana Smoothie Bowl', calories: 340, protein: 8, carbs: 62, fats: 6, ingredients: ['banana', 'peanut butter', 'oat milk', 'chia seeds', 'granola'], instructions: 'Blend banana & oat milk, pour in bowl, top with seeds & granola.', region: ['western'] },
        ],
        lunch: [
            { name: 'Dal Tadka with Rice', calories: 480, protein: 18, carbs: 78, fats: 10, ingredients: ['yellow lentils', 'rice', 'ghee', 'cumin', 'garlic', 'tomato'], instructions: 'Cook dal with spices, temper with ghee and cumin, serve over rice.', region: ['indian', 'south-asian'] },
            { name: 'Quinoa Buddha Bowl', calories: 520, protein: 20, carbs: 65, fats: 14, ingredients: ['quinoa', 'chickpeas', 'roasted veggies', 'tahini', 'lemon'], instructions: 'Roast chickpeas/veggies, serve over quinoa, drizzle tahini-lemon.', region: ['western', 'mediterranean'] },
            { name: 'Paneer Stir Fry', calories: 440, protein: 24, carbs: 30, fats: 22, ingredients: ['paneer', 'bell peppers', 'onion', 'soy sauce', 'ginger-garlic'], instructions: 'Stir fry paneer with veggies and soy-ginger sauce.', region: ['indian', 'south-asian'] },
            { name: 'Falafel Wrap', calories: 460, protein: 16, carbs: 58, fats: 15, ingredients: ['falafel', 'pita', 'hummus', 'cucumber', 'tomato', 'tahini'], instructions: 'Warm pita, spread hummus, add falafel and veggies.', region: ['mediterranean', 'middle-eastern'] },
            { name: 'Caprese Pasta', calories: 490, protein: 16, carbs: 72, fats: 14, ingredients: ['pasta', 'cherry tomatoes', 'mozzarella', 'basil', 'olive oil'], instructions: 'Cook pasta, toss with halved tomatoes, mozzarella, basil, olive oil.', region: ['western', 'mediterranean'] },
        ],
        dinner: [
            { name: 'Palak Paneer with Roti', calories: 420, protein: 20, carbs: 42, fats: 18, ingredients: ['spinach', 'paneer', 'cream', 'spices', 'whole wheat roti'], instructions: 'Blend cooked spinach into sauce, simmer paneer, serve with roti.', region: ['indian', 'south-asian'] },
            { name: 'Lentil Soup with Bread', calories: 380, protein: 18, carbs: 55, fats: 7, ingredients: ['red lentils', 'carrots', 'celery', 'cumin', 'crusty bread'], instructions: 'Simmer lentils with aromatics, blend half for texture.', region: ['western', 'mediterranean'] },
            { name: 'Veggie Thai Curry', calories: 450, protein: 12, carbs: 52, fats: 20, ingredients: ['coconut milk', 'thai curry paste', 'tofu', 'broccoli', 'jasmine rice'], instructions: 'Sauté paste, add coconut milk, simmer tofu and veggies, serve with rice.', region: ['asian'] },
            { name: 'Rajma Chawal', calories: 500, protein: 22, carbs: 82, fats: 8, ingredients: ['kidney beans', 'tomato', 'onion', 'spices', 'rice'], instructions: 'Pressure cook rajma, make thick gravy, serve with steamed rice.', region: ['indian', 'south-asian'] },
            { name: 'Mediterranean Stuffed Peppers', calories: 390, protein: 14, carbs: 48, fats: 12, ingredients: ['bell peppers', 'rice', 'feta', 'olives', 'tomato sauce'], instructions: 'Fill peppers with rice-feta mix, bake in tomato sauce 25 min.', region: ['mediterranean'] },
        ],
        snacks: [
            { name: 'Hummus & Veggie Sticks', calories: 180, protein: 8, carbs: 20, fats: 8, ingredients: ['hummus', 'carrots', 'cucumber', 'celery'], instructions: 'Serve hummus with cut veggies.', region: ['all'] },
            { name: 'Mixed Nuts & Dried Fruits', calories: 220, protein: 6, carbs: 24, fats: 12, ingredients: ['almonds', 'walnuts', 'cashews', 'raisins'], instructions: 'Mix and portion 30g.', region: ['all'] },
            { name: 'Makhana (Fox Nuts)', calories: 150, protein: 5, carbs: 28, fats: 2, ingredients: ['fox nuts', 'ghee', 'black pepper', 'salt'], instructions: 'Roast makhana in ghee, season with pepper and salt.', region: ['indian', 'south-asian'] },
            { name: 'Apple with Peanut Butter', calories: 200, protein: 6, carbs: 26, fats: 9, ingredients: ['apple', 'peanut butter'], instructions: 'Slice apple, dip in peanut butter.', region: ['all'] },
        ],
    },
    'non-veg': {
        breakfast: [
            { name: 'Egg Bhurji with Toast', calories: 380, protein: 22, carbs: 36, fats: 16, ingredients: ['eggs', 'onion', 'tomato', 'green chili', 'spices', 'bread'], instructions: 'Scramble eggs with sautéed masala, serve on toast.', region: ['indian', 'south-asian'] },
            { name: 'Greek Omelette', calories: 350, protein: 26, carbs: 8, fats: 22, ingredients: ['eggs', 'feta', 'spinach', 'olive oil', 'tomato'], instructions: 'Whisk eggs, cook with spinach-feta filling.', region: ['western', 'mediterranean'] },
            { name: 'Chicken & Egg Wrap', calories: 420, protein: 32, carbs: 38, fats: 14, ingredients: ['tortilla', 'chicken', 'egg', 'lettuce', 'mayo'], instructions: 'Cook chicken and egg, wrap with lettuce and mayo.', region: ['western'] },
            { name: 'Smoked Salmon Bagel', calories: 410, protein: 28, carbs: 42, fats: 12, ingredients: ['bagel', 'smoked salmon', 'cream cheese', 'capers', 'red onion'], instructions: 'Toast bagel, spread cream cheese, layer salmon with capers.', region: ['western'] },
            { name: 'Keema Paratha', calories: 460, protein: 28, carbs: 48, fats: 16, ingredients: ['whole wheat flour', 'chicken mince', 'onion', 'spices', 'ghee'], instructions: 'Stuff spiced keema in paratha dough, cook on tawa with ghee.', region: ['indian', 'south-asian'] },
        ],
        lunch: [
            { name: 'Chicken Biryani', calories: 580, protein: 38, carbs: 68, fats: 16, ingredients: ['basmati rice', 'chicken', 'fried onions', 'yogurt', 'spices', 'saffron'], instructions: 'Layer marinated chicken with parcooked rice, dum cook 20 min.', region: ['indian', 'south-asian'] },
            { name: 'Grilled Chicken Salad', calories: 380, protein: 40, carbs: 15, fats: 14, ingredients: ['chicken breast', 'mixed greens', 'avocado', 'cherry tomatoes', 'olive oil'], instructions: 'Grill seasoned chicken, slice over greens with dressing.', region: ['western', 'mediterranean'] },
            { name: 'Fish Tacos', calories: 450, protein: 32, carbs: 48, fats: 16, ingredients: ['white fish', 'corn tortillas', 'coleslaw', 'lime', 'chipotle mayo'], instructions: 'Season and pan-fry fish, assemble tacos with slaw.', region: ['western', 'mexican'] },
            { name: 'Chicken Stir Fry with Rice', calories: 500, protein: 36, carbs: 58, fats: 12, ingredients: ['chicken', 'broccoli', 'snap peas', 'soy sauce', 'ginger', 'jasmine rice'], instructions: 'Stir fry chicken in wok, add veggies and sauce, serve over rice.', region: ['asian'] },
            { name: 'Mutton Keema with Pav', calories: 520, protein: 34, carbs: 44, fats: 22, ingredients: ['mutton mince', 'onion', 'tomato', 'spices', 'pav bread'], instructions: 'Brown keema with aromatics and spices, serve with toasted pav.', region: ['indian', 'south-asian'] },
        ],
        dinner: [
            { name: 'Butter Chicken with Naan', calories: 560, protein: 40, carbs: 52, fats: 20, ingredients: ['chicken', 'butter', 'cream', 'tomato puree', 'naan', 'spices'], instructions: 'Marinate and cook chicken in rich tomato-cream gravy, serve with naan.', region: ['indian', 'south-asian'] },
            { name: 'Grilled Salmon with Veggies', calories: 480, protein: 44, carbs: 22, fats: 22, ingredients: ['salmon', 'broccoli', 'asparagus', 'olive oil', 'lemon', 'garlic'], instructions: 'Season salmon, grill alongside veggies, squeeze lemon to finish.', region: ['western', 'mediterranean'] },
            { name: 'Chicken Pasta Bake', calories: 520, protein: 36, carbs: 58, fats: 16, ingredients: ['penne', 'chicken', 'tomato sauce', 'mozzarella', 'basil'], instructions: 'Mix cooked pasta, chicken and sauce, top with cheese, bake 20 min.', region: ['western'] },
            { name: 'Prawn Curry with Steamed Rice', calories: 440, protein: 36, carbs: 52, fats: 10, ingredients: ['prawns', 'coconut milk', 'curry paste', 'rice', 'coriander'], instructions: 'Cook prawns in coconut curry, serve over steamed rice.', region: ['south-asian', 'indian'] },
            { name: 'Beef Steak with Sweet Potato', calories: 540, protein: 48, carbs: 36, fats: 20, ingredients: ['beef steak', 'sweet potato', 'rosemary', 'butter', 'garlic'], instructions: 'Season steak, sear to preferred doneness, serve with roasted sweet potato.', region: ['western'] },
        ],
        snacks: [
            { name: 'Boiled Eggs', calories: 140, protein: 12, carbs: 1, fats: 10, ingredients: ['eggs', 'salt', 'pepper'], instructions: 'Boil 2 eggs for 7 min, season.', region: ['all'] },
            { name: 'Chicken Jerky', calories: 180, protein: 22, carbs: 5, fats: 4, ingredients: ['chicken breast', 'soy sauce', 'garlic powder'], instructions: 'Marinate, dehydrate or bake at low temp 3h.', region: ['all'] },
            { name: 'Tuna on Crackers', calories: 200, protein: 20, carbs: 16, fats: 6, ingredients: ['canned tuna', 'whole wheat crackers', 'lemon', 'black pepper'], instructions: 'Season tuna, serve on crackers.', region: ['all'] },
            { name: 'Egg & Cheese Muffin', calories: 240, protein: 16, carbs: 20, fats: 10, ingredients: ['egg', 'cheese', 'english muffin', 'tomato'], instructions: 'Scramble egg, melt cheese, assemble on muffin.', region: ['all'] },
        ],
    },
    vegan: {
        breakfast: [
            { name: 'Overnight Chia Pudding', calories: 310, protein: 10, carbs: 42, fats: 12, ingredients: ['chia seeds', 'oat milk', 'maple syrup', 'berries', 'almonds'], instructions: 'Mix chia with oat milk, refrigerate overnight, top with berries.', region: ['all'] },
            { name: 'Tofu Scramble', calories: 290, protein: 18, carbs: 16, fats: 14, ingredients: ['firm tofu', 'turmeric', 'bell pepper', 'spinach', 'nutritional yeast'], instructions: 'Crumble tofu, cook with spices and veggies for 8 min.', region: ['all'] },
            { name: 'Açaí Bowl', calories: 340, protein: 6, carbs: 58, fats: 10, ingredients: ['açaí', 'banana', 'oat milk', 'granola', 'coconut flakes', 'kiwi'], instructions: 'Blend açaí and banana, pour, top with granola and fruit.', region: ['western'] },
            { name: 'PB Banana Toast', calories: 360, protein: 12, carbs: 50, fats: 14, ingredients: ['whole grain bread', 'peanut butter', 'banana', 'chia seeds', 'cinnamon'], instructions: 'Toast bread, spread PB, layer banana slices, dust cinnamon.', region: ['all'] },
        ],
        lunch: [
            { name: 'Vegan Grain Bowl', calories: 490, protein: 18, carbs: 68, fats: 14, ingredients: ['brown rice', 'edamame', 'avocado', 'roasted veggies', 'miso dressing'], instructions: 'Assemble grains, edamame, avocado, roasted veg, drizzle miso.', region: ['all'] },
            { name: 'Black Bean Tacos', calories: 440, protein: 16, carbs: 62, fats: 12, ingredients: ['black beans', 'corn tortillas', 'salsa', 'guacamole', 'cilantro', 'lime'], instructions: 'Warm beans, assemble tacos with salsa and guacamole.', region: ['western', 'mexican'] },
            { name: 'Lentil & Veggie Soup', calories: 360, protein: 18, carbs: 52, fats: 6, ingredients: ['lentils', 'carrot', 'celery', 'tomatoes', 'cumin', 'lemon'], instructions: 'Simmer all ingredients 20 min, finish with lemon juice.', region: ['all'] },
            { name: 'Chickpea Shawarma Bowl', calories: 480, protein: 18, carbs: 64, fats: 14, ingredients: ['chickpeas', 'rice', 'cucumber', 'tahini', 'tomato', 'parsley'], instructions: 'Roast spiced chickpeas, serve over rice with tahini drizzle.', region: ['mediterranean', 'middle-eastern'] },
        ],
        dinner: [
            { name: 'Jackfruit Curry', calories: 420, protein: 8, carbs: 60, fats: 14, ingredients: ['jackfruit', 'coconut milk', 'spices', 'tomato', 'steamed rice'], instructions: 'Simmer jackfruit in spiced coconut curry, serve with rice.', region: ['indian', 'south-asian'] },
            { name: 'Tempeh Stir Fry', calories: 460, protein: 28, carbs: 42, fats: 18, ingredients: ['tempeh', 'broccoli', 'snap peas', 'soy sauce', 'sesame oil', 'noodles'], instructions: 'Pan-fry tempeh, stir fry veggies, toss noodles in soy-sesame sauce.', region: ['asian'] },
            { name: 'Stuffed Bell Peppers', calories: 380, protein: 14, carbs: 52, fats: 10, ingredients: ['bell peppers', 'quinoa', 'black beans', 'corn', 'tomato sauce'], instructions: 'Mix quinoa-bean filling, stuff into peppers, bake 25 min.', region: ['western'] },
            { name: 'Dal Makhani (Vegan)', calories: 440, protein: 18, carbs: 58, fats: 14, ingredients: ['whole urad dal', 'kidney beans', 'cashew cream', 'spices', 'roti'], instructions: 'Slow cook dal, add cashew cream instead of dairy, serve with roti.', region: ['indian', 'south-asian'] },
        ],
        snacks: [
            { name: 'Trail Mix', calories: 200, protein: 6, carbs: 22, fats: 12, ingredients: ['almonds', 'pumpkin seeds', 'dark chocolate chips', 'dried cranberries'], instructions: 'Mix all, portion 30g.', region: ['all'] },
            { name: 'Rice Cakes with Almond Butter', calories: 180, protein: 5, carbs: 28, fats: 7, ingredients: ['rice cakes', 'almond butter'], instructions: 'Spread almond butter on rice cakes.', region: ['all'] },
            { name: 'Edamame', calories: 160, protein: 14, carbs: 12, fats: 5, ingredients: ['edamame pods', 'sea salt'], instructions: 'Steam or boil, season with sea salt.', region: ['all'] },
        ],
    },
    keto: {
        breakfast: [
            { name: 'Bacon & Egg Cup', calories: 340, protein: 24, carbs: 2, fats: 26, ingredients: ['bacon', 'eggs', 'cheddar', 'chives', 'butter'], instructions: 'Line muffin tin with bacon, crack egg in, top with cheese, bake 15 min.', region: ['western'] },
            { name: 'Keto Avocado Bowl', calories: 380, protein: 14, carbs: 6, fats: 34, ingredients: ['avocado', 'eggs', 'bacon bits', 'salsa'], instructions: 'Halve avocado, crack egg in pit, bake 12 min at 200°C.', region: ['all'] },
            { name: 'Almond Flour Pancakes', calories: 320, protein: 16, carbs: 8, fats: 26, ingredients: ['almond flour', 'eggs', 'cream cheese', 'vanilla', 'butter'], instructions: 'Mix batter, cook on buttered non-stick pan over medium heat.', region: ['western'] },
        ],
        lunch: [
            { name: 'Keto Cobb Salad', calories: 480, protein: 36, carbs: 6, fats: 34, ingredients: ['chicken breast', 'bacon', 'eggs', 'avocado', 'blue cheese', 'lettuce'], instructions: 'Arrange all over romaine, drizzle ranch dressing.', region: ['western'] },
            { name: 'Zucchini Noodles with Pesto Chicken', calories: 420, protein: 40, carbs: 8, fats: 24, ingredients: ['zucchini', 'chicken', 'pesto', 'cherry tomatoes', 'parmesan'], instructions: 'Spiralize zucchini, toss with pesto and grilled chicken.', region: ['western', 'mediterranean'] },
            { name: 'Bunless Beef Burger', calories: 500, protein: 40, carbs: 4, fats: 36, ingredients: ['beef patty', 'lettuce wrap', 'cheddar', 'bacon', 'mayo', 'tomato'], instructions: 'Grill patty, assemble with toppings in lettuce wrap.', region: ['western'] },
        ],
        dinner: [
            { name: 'Butter Garlic Prawns', calories: 360, protein: 38, carbs: 3, fats: 22, ingredients: ['prawns', 'butter', 'garlic', 'parsley', 'lemon', 'cauliflower rice'], instructions: 'Sauté prawns in butter-garlic, serve over cauliflower rice.', region: ['all'] },
            { name: 'Steak with Chimichurri', calories: 540, protein: 48, carbs: 4, fats: 36, ingredients: ['ribeye', 'parsley', 'garlic', 'olive oil', 'red wine vinegar', 'chili'], instructions: 'Sear steak to doneness, rest, serve with chimichurri sauce.', region: ['western'] },
            { name: 'Salmon with Asparagus', calories: 480, protein: 44, carbs: 6, fats: 28, ingredients: ['salmon', 'asparagus', 'butter', 'lemon', 'dill'], instructions: 'Bake salmon and asparagus together at 200°C for 15 min.', region: ['western', 'mediterranean'] },
        ],
        snacks: [
            { name: 'Cheese & Pepperoni Plate', calories: 220, protein: 14, carbs: 1, fats: 18, ingredients: ['cheddar', 'pepperoni', 'olives'], instructions: 'Arrange and serve.', region: ['all'] },
            { name: 'Pork Rinds', calories: 160, protein: 18, carbs: 0, fats: 9, ingredients: ['pork rinds', 'hot sauce'], instructions: 'Serve straight from bag with hot sauce.', region: ['all'] },
            { name: 'Celery with Cream Cheese', calories: 140, protein: 4, carbs: 4, fats: 12, ingredients: ['celery', 'cream cheese'], instructions: 'Fill celery stalks with cream cheese.', region: ['all'] },
        ],
    },
    paleo: {
        breakfast: [
            { name: 'Sweet Potato Hash', calories: 360, protein: 20, carbs: 42, fats: 12, ingredients: ['sweet potato', 'eggs', 'onion', 'bell pepper', 'coconut oil', 'paprika'], instructions: 'Cube and cook sweet potato, add veggies, top with fried eggs.', region: ['all'] },
            { name: 'Banana Almond Smoothie', calories: 320, protein: 10, carbs: 44, fats: 12, ingredients: ['banana', 'almond butter', 'almond milk', 'medjool dates', 'cinnamon'], instructions: 'Blend all ingredients until smooth.', region: ['all'] },
            { name: 'Paleo Egg Muffins', calories: 280, protein: 22, carbs: 6, fats: 18, ingredients: ['eggs', 'spinach', 'mushroom', 'turkey sausage', 'coconut oil'], instructions: 'Mix all, pour into greased muffin tin, bake 20 min at 180°C.', region: ['western'] },
        ],
        lunch: [
            { name: 'Lettuce Wrapped Turkey', calories: 380, protein: 36, carbs: 10, fats: 18, ingredients: ['ground turkey', 'lettuce', 'avocado', 'salsa', 'onion', 'lime'], instructions: 'Cook seasoned turkey, serve in lettuce cups with avocado and salsa.', region: ['western'] },
            { name: 'Paleo Chicken Salad', calories: 420, protein: 38, carbs: 16, fats: 20, ingredients: ['chicken', 'almonds', 'grapes', 'celery', 'olive oil', 'lemon'], instructions: 'Mix shredded chicken with almonds, grapes, celery and dressing.', region: ['all'] },
            { name: 'Beet & Walnut Salad', calories: 340, protein: 12, carbs: 30, fats: 20, ingredients: ['roasted beets', 'walnuts', 'arugula', 'olive oil', 'balsamic', 'orange'], instructions: 'Roast beets, toss with arugula and walnuts, dress with oil-balsamic.', region: ['western', 'mediterranean'] },
        ],
        dinner: [
            { name: 'Roast Chicken & Veggies', calories: 500, protein: 44, carbs: 26, fats: 22, ingredients: ['chicken thighs', 'root vegetables', 'olive oil', 'rosemary', 'garlic'], instructions: 'Toss chicken and veggies in oil-herb mix, roast 40 min at 200°C.', region: ['western', 'mediterranean'] },
            { name: 'Paleo Meatballs in Tomato Sauce', calories: 460, protein: 36, carbs: 20, fats: 24, ingredients: ['ground beef', 'almond flour', 'egg', 'tomato sauce', 'basil'], instructions: 'Form meatballs, bake 15 min, simmer in tomato sauce 10 min.', region: ['western'] },
            { name: 'Shrimp Cauliflower Fried Rice', calories: 400, protein: 34, carbs: 22, fats: 16, ingredients: ['shrimp', 'cauliflower', 'eggs', 'coconut aminos', 'sesame oil', 'scallions'], instructions: 'Rice cauliflower, stir fry with shrimp and eggs, season with aminos.', region: ['asian', 'western'] },
        ],
        snacks: [
            { name: 'Apple & Almond Butter', calories: 210, protein: 5, carbs: 28, fats: 10, ingredients: ['apple', 'almond butter'], instructions: 'Slice apple, dip in almond butter.', region: ['all'] },
            { name: 'Coconut Macaroons', calories: 180, protein: 2, carbs: 20, fats: 10, ingredients: ['shredded coconut', 'maple syrup', 'vanilla', 'almond flour'], instructions: 'Mix, shape into balls, bake 10 min at 170°C.', region: ['all'] },
            { name: 'Beef Jerky', calories: 170, protein: 22, carbs: 6, fats: 5, ingredients: ['lean beef', 'coconut aminos', 'garlic powder', 'black pepper'], instructions: 'Marinate strips, dehydrate at low temp 4h.', region: ['all'] },
        ],
    },
};

/**
 * Filter meals by region preference. Returns all if no match.
 */
const filterByRegion = (meals, region) => {
    if (!region) return meals;
    const r = region.toLowerCase();
    const filtered = meals.filter(m => m.region.includes(r) || m.region.includes('all'));
    return filtered.length > 0 ? filtered : meals;
};

/**
 * Filter by calorie budget per meal (rough thirds of daily target)
 */
const filterByCalories = (meals, perMealTarget, tolerance = 150) => {
    const filtered = meals.filter(m => Math.abs(m.calories - perMealTarget) <= tolerance);
    return filtered.length > 0 ? filtered : meals;
};

/**
 * Pick a random item from an array
 */
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/**
 * Generate a single meal for a given type and diet
 */
const generateSingleMeal = (dietType, mealType, dailyCalorieTarget) => {
    const diets = MEAL_DB[dietType] || MEAL_DB['veg'];
    const meals = diets[mealType] || diets.snacks;
    const calorieSplit = { breakfast: 0.25, lunch: 0.35, dinner: 0.30, snacks: 0.10 };
    const perMealCal = dailyCalorieTarget * (calorieSplit[mealType] || 0.25);
    const filtered = filterByCalories(meals, perMealCal);
    const meal = pick(filtered);
    return { ...meal };
};

/**
 * Generate a full meal plan based on diet profile
 */
const generateMealPlan = ({ dietType, region, dailyCalorieTarget = 2000, budget }) => {
    const diet = MEAL_DB[dietType] || MEAL_DB['veg'];
    const calorieSplit = { breakfast: 0.25, lunch: 0.35, dinner: 0.30, snacks: 0.10 };

    const selectMeal = (mealType) => {
        let candidates = filterByRegion(diet[mealType] || [], region);
        candidates = filterByCalories(candidates, dailyCalorieTarget * calorieSplit[mealType]);
        return [{ ...pick(candidates), isSwapped: false }];
    };

    return {
        breakfast: selectMeal('breakfast'),
        lunch: selectMeal('lunch'),
        dinner: selectMeal('dinner'),
        snacks: selectMeal('snacks'),
    };
};

module.exports = { generateMealPlan, generateSingleMeal };
