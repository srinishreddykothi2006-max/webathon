const Workout = require('../models/Workout');
const WorkoutLog = require('../models/WorkoutLog');

// GET /api/workouts — list with filters
const getWorkouts = async (req, res, next) => {
    try {
        const { type, level, equipment, search } = req.query;
        const filter = { isPublished: true };
        if (type) filter.type = type;
        if (level) filter.level = level;
        if (equipment) filter.equipment = { $in: equipment.split(',') };
        if (search) filter.title = { $regex: search, $options: 'i' };

        const workouts = await Workout.find(filter).select('-exercises');
        res.json({ success: true, count: workouts.length, workouts });
    } catch (err) {
        next(err);
    }
};

// GET /api/workouts/logs — user's workout history
const getWorkoutLogs = async (req, res, next) => {
    try {
        const logs = await WorkoutLog.find({ userId: req.user._id })
            .sort('-completedAt')
            .limit(50)
            .populate('workoutId', 'title type duration');
        res.json({ success: true, logs });
    } catch (err) {
        next(err);
    }
};

// GET /api/workouts/:id — single workout with exercises
const getWorkoutById = async (req, res, next) => {
    try {
        const workout = await Workout.findById(req.params.id);
        if (!workout) return res.status(404).json({ success: false, message: 'Workout not found' });
        res.json({ success: true, workout });
    } catch (err) {
        next(err);
    }
};

// POST /api/workouts/log — log a completed session
const logWorkout = async (req, res, next) => {
    try {
        const { workoutId, durationMins, caloriesBurned, exercises, notes } = req.body;
        const log = await WorkoutLog.create({
            userId: req.user._id,
            workoutId,
            durationMins,
            caloriesBurned,
            exercises,
            notes,
        });
        res.status(201).json({ success: true, log });
    } catch (err) {
        next(err);
    }
};

module.exports = { getWorkouts, getWorkoutById, getWorkoutLogs, logWorkout };
