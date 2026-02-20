const Progress = require('../models/Progress');

// GET /api/progress — all entries for charts
const getProgress = async (req, res, next) => {
    try {
        const { from, to } = req.query;
        const filter = { userId: req.user._id };
        if (from || to) {
            filter.date = {};
            if (from) filter.date.$gte = new Date(from);
            if (to) filter.date.$lte = new Date(to);
        }
        const entries = await Progress.find(filter).sort('date').limit(90);
        res.json({ success: true, entries });
    } catch (err) {
        next(err);
    }
};

// POST /api/progress — add a new entry
const addProgress = async (req, res, next) => {
    try {
        const { weight, bodyFat, measurements, steps, activeMinutes, sleepHours, caloriesBurned } = req.body;
        const entry = await Progress.create({
            userId: req.user._id,
            weight, bodyFat, measurements, steps, activeMinutes, sleepHours, caloriesBurned,
        });
        res.status(201).json({ success: true, entry });
    } catch (err) {
        next(err);
    }
};

module.exports = { getProgress, addProgress };
