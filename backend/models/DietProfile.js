const mongoose = require('mongoose');
const { Schema } = mongoose;

const MealItemSchema = new Schema({
    name: { type: String },
    calories: { type: Number },
    protein: { type: Number },          // grams
    carbs: { type: Number },
    fats: { type: Number },
    ingredients: [{ type: String }],
    instructions: { type: String },
    isSwapped: { type: Boolean, default: false },
});

const DietProfileSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    dietType: { type: String, enum: ['veg', 'non-veg', 'vegan', 'keto', 'paleo'] },
    goal: { type: String, enum: ['weight-loss', 'muscle-gain', 'maintenance'] },
    region: { type: String },
    restrictions: [{ type: String }],
    dailyCalorieTarget: { type: Number },
    budget: { type: String, enum: ['low', 'medium', 'high'] },
    generatedPlan: {
        breakfast: [MealItemSchema],
        lunch: [MealItemSchema],
        dinner: [MealItemSchema],
        snacks: [MealItemSchema],
    },
    lastGeneratedAt: { type: Date },
}, { timestamps: true });

DietProfileSchema.index({ userId: 1 });

module.exports = mongoose.model('DietProfile', DietProfileSchema);
