const DietProfile = require('../models/DietProfile');
const FoodLog = require('../models/FoodLog');
const { generateMealPlan } = require('../utils/mealGenerator');

// POST /api/diet/generate
const generateDiet = async (req, res, next) => {
    try {
        const { dietType, goal, region, restrictions, dailyCalorieTarget, budget } = req.body;
        const plan = generateMealPlan({ dietType, goal, region, restrictions, dailyCalorieTarget, budget });

        let profile = await DietProfile.findOneAndUpdate(
            { userId: req.user._id },
            {
                userId: req.user._id,
                dietType, goal, region, restrictions, dailyCalorieTarget, budget,
                generatedPlan: plan,
                lastGeneratedAt: new Date(),
            },
            { new: true, upsert: true, runValidators: true }
        );
        res.json({ success: true, profile });
    } catch (err) {
        next(err);
    }
};

// GET /api/diet
const getDiet = async (req, res, next) => {
    try {
        const profile = await DietProfile.findOne({ userId: req.user._id });
        if (!profile) return res.status(404).json({ success: false, message: 'No diet profile found' });
        res.json({ success: true, profile });
    } catch (err) {
        next(err);
    }
};

// PATCH /api/diet/swap
const swapMeal = async (req, res, next) => {
    try {
        const { mealType, mealIndex } = req.body;
        const profile = await DietProfile.findOne({ userId: req.user._id });
        if (!profile) return res.status(404).json({ success: false, message: 'No diet profile found' });

        const meals = profile.generatedPlan[mealType];
        if (!meals || !meals[mealIndex]) {
            return res.status(400).json({ success: false, message: 'Invalid meal reference' });
        }
        // Mark as swapped and regenerate just that slot
        const { generateSingleMeal } = require('../utils/mealGenerator');
        const newMeal = generateSingleMeal(profile.dietType, mealType, profile.dailyCalorieTarget);
        meals[mealIndex] = { ...newMeal, isSwapped: true };
        profile.generatedPlan[mealType] = meals;
        profile.markModified('generatedPlan');
        await profile.save();
        res.json({ success: true, profile });
    } catch (err) {
        next(err);
    }
};

// POST /api/diet/log — log food diary entry
const logFood = async (req, res, next) => {
    try {
        const { mealType, name, calories, protein, carbs, fats, targetCalories } = req.body;
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        let foodLog = await FoodLog.findOne({ userId: req.user._id, date: { $gte: today } });
        if (!foodLog) {
            foodLog = new FoodLog({ userId: req.user._id, date: new Date(), entries: [], targetCalories });
        }
        foodLog.entries.push({ mealType, name, calories, protein, carbs, fats });
        foodLog.totalCalories = foodLog.entries.reduce((sum, e) => sum + (e.calories || 0), 0);
        await foodLog.save();
        res.status(201).json({ success: true, foodLog });
    } catch (err) {
        next(err);
    }
};

// GET /api/diet/log
const getFoodLog = async (req, res, next) => {
    try {
        const { from, to } = req.query;
        const filter = { userId: req.user._id };
        if (from || to) {
            filter.date = {};
            if (from) filter.date.$gte = new Date(from);
            if (to) filter.date.$lte = new Date(to);
        }
        const logs = await FoodLog.find(filter).sort('-date').limit(30);
        res.json({ success: true, logs });
    } catch (err) {
        next(err);
    }
};

module.exports = { generateDiet, getDiet, swapMeal, logFood, getFoodLog };
