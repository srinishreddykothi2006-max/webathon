const router = require('express').Router();
const {
    getWorkouts, getWorkoutById, getWorkoutLogs, logWorkout
} = require('../controllers/workoutController');
const { protect } = require('../middleware/auth');

// Order matters: specific paths before parametric
router.get('/logs', protect, getWorkoutLogs);
router.get('/', getWorkouts);
router.get('/:id', getWorkoutById);
router.post('/log', protect, logWorkout);

module.exports = router;
