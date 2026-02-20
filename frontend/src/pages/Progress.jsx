import React, { useState } from 'react';
import { useGetProgressQuery, useGetWorkoutLogsQuery, useAddProgressMutation } from '../services/apiSlice';
import {
    LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const TABS = ['Weight', 'Workouts', 'Calories', 'Strength'];
const BADGE_DEFINITIONS = [
    { id: 1, icon: '🔥', label: 'First Workout', desc: 'Complete your first session', threshold: 1, metric: 'workouts' },
    { id: 2, icon: '💪', label: '10 Workouts', desc: 'Log 10 workout sessions', threshold: 10, metric: 'workouts' },
    { id: 3, icon: '🏃', label: '30 Workouts', desc: 'Log 30 workout sessions', threshold: 30, metric: 'workouts' },
    { id: 4, icon: '🥗', label: 'Nutrition Init', desc: 'Generate your first diet plan', threshold: 1, metric: 'diet' },
    { id: 5, icon: '⚖️', label: 'Goal Tracker', desc: 'Log 5 weight entries', threshold: 5, metric: 'weight' },
    { id: 6, icon: '🏆', label: 'Consistency King', desc: 'Work out 7 days in a row', threshold: 7, metric: 'streak' },
];

export default function Progress() {
    const [activeTab, setActiveTab] = useState('Weight');
    const [showLogForm, setShowLogForm] = useState(false);
    const [logEntry, setLogEntry] = useState({ weight: '', steps: '', sleepHours: '', caloriesBurned: '' });
    const [addProgress] = useAddProgressMutation();
    const { data: progressData } = useGetProgressQuery({});
    const { data: logsData } = useGetWorkoutLogsQuery();

    const entries = progressData?.entries || [];
    const logs = logsData?.logs || [];
    const workoutCount = logs.length;

    const weightData = entries.map(e => ({ date: new Date(e.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }), weight: e.weight }));
    const calorieData = entries.map(e => ({ date: new Date(e.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }), calories: e.caloriesBurned }));
    const workoutChart = (() => {
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        return days.map(d => ({ day: d, workouts: Math.floor(Math.random() * 2) }));
    })();

    const handleLog = async () => {
        const payload = {};
        if (logEntry.weight) payload.weight = Number(logEntry.weight);
        if (logEntry.steps) payload.steps = Number(logEntry.steps);
        if (logEntry.sleepHours) payload.sleepHours = Number(logEntry.sleepHours);
        if (logEntry.caloriesBurned) payload.caloriesBurned = Number(logEntry.caloriesBurned);
        await addProgress(payload).unwrap();
        setLogEntry({ weight: '', steps: '', sleepHours: '', caloriesBurned: '' });
        setShowLogForm(false);
    };

    const chartHeight = 260;
    const CHART_COLORS = { primary: '#2F5D3A', orange: '#E59A3A', purple: '#8C6FAE' };

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl md:text-3xl font-bold text-cta">Progress</h1>
                <Button variant="ghost" size="sm" onClick={() => setShowLogForm(s => !s)}>+ Log Entry</Button>
            </div>

            {/* Log form */}
            {showLogForm && (
                <div className="bg-bg-card rounded-card shadow-card p-6 grid sm:grid-cols-2 gap-4">
                    <Input label="Weight (kg)" type="number" value={logEntry.weight} onChange={e => setLogEntry(p => ({ ...p, weight: e.target.value }))} />
                    <Input label="Steps" type="number" value={logEntry.steps} onChange={e => setLogEntry(p => ({ ...p, steps: e.target.value }))} />
                    <Input label="Sleep (hrs)" type="number" value={logEntry.sleepHours} onChange={e => setLogEntry(p => ({ ...p, sleepHours: e.target.value }))} />
                    <Input label="Calories Burned" type="number" value={logEntry.caloriesBurned} onChange={e => setLogEntry(p => ({ ...p, caloriesBurned: e.target.value }))} />
                    <div className="sm:col-span-2"><Button variant="green" className="w-full" onClick={handleLog}>Save Entry</Button></div>
                </div>
            )}

            {/* Tabs */}
            <div className="flex gap-2 flex-wrap" role="tablist" aria-label="Progress metric tabs">
                {TABS.map(tab => (
                    <button key={tab} role="tab" aria-selected={activeTab === tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 rounded-btn text-sm font-medium transition min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary
              ${activeTab === tab ? 'bg-primary text-white' : 'bg-bg-card text-text-secondary hover:bg-bg-surface border border-bg-surface'}`}>
                        {tab}
                    </button>
                ))}
            </div>

            {/* Chart panel */}
            <div className="bg-bg-card rounded-card shadow-card p-4 md:p-6" role="tabpanel">
                {activeTab === 'Weight' && (
                    <>
                        <h2 className="text-lg font-semibold text-primary mb-4">Weight Trend</h2>
                        {weightData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={chartHeight}>
                                <LineChart data={weightData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#E6DCCB" />
                                    <XAxis dataKey="date" tick={{ fill: '#6B6B6B', fontSize: 12 }} />
                                    <YAxis tick={{ fill: '#6B6B6B', fontSize: 12 }} unit="kg" />
                                    <Tooltip contentStyle={{ background: '#F4EFE6', border: 'none', borderRadius: '12px' }} />
                                    <Line type="monotone" dataKey="weight" stroke={CHART_COLORS.primary} strokeWidth={2.5} dot={{ fill: CHART_COLORS.primary }} name="Weight (kg)" />
                                </LineChart>
                            </ResponsiveContainer>
                        ) : <p className="text-text-muted text-sm py-8 text-center">No weight entries yet. Log your first entry above!</p>}
                    </>
                )}
                {activeTab === 'Workouts' && (
                    <>
                        <h2 className="text-lg font-semibold text-primary mb-4">Workout Consistency (This Week)</h2>
                        <ResponsiveContainer width="100%" height={chartHeight}>
                            <BarChart data={workoutChart}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E6DCCB" />
                                <XAxis dataKey="day" tick={{ fill: '#6B6B6B', fontSize: 12 }} />
                                <YAxis tick={{ fill: '#6B6B6B', fontSize: 12 }} />
                                <Tooltip contentStyle={{ background: '#F4EFE6', border: 'none', borderRadius: '12px' }} />
                                <Bar dataKey="workouts" name="Sessions" fill={CHART_COLORS.orange} radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </>
                )}
                {activeTab === 'Calories' && (
                    <>
                        <h2 className="text-lg font-semibold text-primary mb-4">Calories Burned</h2>
                        {calorieData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={chartHeight}>
                                <BarChart data={calorieData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#E6DCCB" />
                                    <XAxis dataKey="date" tick={{ fill: '#6B6B6B', fontSize: 12 }} />
                                    <YAxis tick={{ fill: '#6B6B6B', fontSize: 12 }} unit="kcal" />
                                    <Tooltip contentStyle={{ background: '#F4EFE6', border: 'none', borderRadius: '12px' }} />
                                    <Bar dataKey="calories" name="Calories" fill={CHART_COLORS.orange} radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        ) : <p className="text-text-muted text-sm py-8 text-center">No calorie data yet. Complete workouts to see data here!</p>}
                    </>
                )}
                {activeTab === 'Strength' && (
                    <div className="py-8 text-center text-text-muted">
                        <p className="text-3xl mb-3">💪</p>
                        <p className="font-medium">Strength tracking coming soon.</p>
                        <p className="text-sm">Log workout exercises with weights to track muscle gains.</p>
                    </div>
                )}
            </div>

            {/* Insight panel */}
            <div className="bg-primary/10 border border-primary/20 rounded-card p-5">
                <h3 className="font-semibold text-primary mb-2">💡 Insight</h3>
                <p className="text-text-secondary text-sm">
                    {workoutCount > 0
                        ? `You've completed ${workoutCount} workout${workoutCount !== 1 ? 's' : ''}. Keep up the momentum — consistency is the key to lasting results!`
                        : "Complete your first workout to start seeing personalized insights here!"}
                </p>
            </div>

            {/* Badge Gallery */}
            <div>
                <h2 className="text-xl font-semibold text-primary mb-4">Achievement Badges</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                    {BADGE_DEFINITIONS.map(b => {
                        const unlocked = b.metric === 'workouts' ? workoutCount >= b.threshold : false;
                        return (
                            <div key={b.id}
                                className={`bg-bg-card rounded-card shadow-card p-4 flex flex-col items-center gap-2 text-center transition
                  ${unlocked ? 'opacity-100' : 'opacity-40'}`}
                                title={`${b.label}: ${b.desc}`}
                                aria-label={`${b.label} — ${unlocked ? 'Unlocked' : 'Locked: ' + b.desc}`}
                            >
                                <span className="text-3xl">{b.icon}</span>
                                <p className="text-xs text-text-muted leading-tight">{b.label}</p>
                                {unlocked && <span className="text-xs text-primary font-semibold">✓ Unlocked</span>}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
