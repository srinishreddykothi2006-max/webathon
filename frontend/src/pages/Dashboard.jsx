import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { selectCurrentUser } from '../features/authSlice';
import { useGetWorkoutLogsQuery, useGetProgressQuery } from '../services/apiSlice';
import StatCard from '../components/ui/StatCard';
import { Flame, Footprints, Clock, Moon, Trophy } from 'lucide-react';
import {
    ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const mockWeekly = DAYS.map(d => ({
    day: d,
    calories: Math.floor(Math.random() * 400 + 200),
    steps: Math.floor(Math.random() * 5000 + 3000),
    workouts: Math.floor(Math.random() * 2),
}));

const BADGE_DATA = [
    { id: 1, icon: '🔥', label: 'First Workout', unlocked: true },
    { id: 2, icon: '💪', label: '3-Day Streak', unlocked: true },
    { id: 3, icon: '🥗', label: 'Nutrition Tracker', unlocked: false },
    { id: 4, icon: '🏆', label: '10 Workouts', unlocked: false },
    { id: 5, icon: '⚡', label: 'Speed Demon', unlocked: false },
];

export default function Dashboard() {
    const user = useSelector(selectCurrentUser);
    const { data: logsData } = useGetWorkoutLogsQuery();
    const { data: progressData } = useGetProgressQuery({});

    const totalCalories = logsData?.logs?.reduce((s, l) => s + (l.caloriesBurned || 0), 0) || 0;
    const latestProgress = progressData?.entries?.at(-1) || {};

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
            {/* Greeting */}
            <div>
                <h1 className="text-2xl md:text-3xl font-bold text-cta">
                    Good {new Date().getHours() < 12 ? 'morning' : 'afternoon'}, {user?.name?.split(' ')[0]} 👋
                </h1>
                <p className="text-text-secondary mt-1">Here's your wellness snapshot for today.</p>
            </div>

            {/* Spotify Banner */}
            <div className="bg-bg-card rounded-card shadow-card p-4 md:p-6 flex flex-col md:flex-row items-start md:items-center gap-4 border-l-4 border-primary">
                <div className="flex-1">
                    <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">🎵 Workout Vibes</p>
                    <p className="text-lg font-semibold text-cta">Power through your session with today's playlist</p>
                    <p className="text-text-secondary text-sm mt-1">Curated beats to keep you in the zone</p>
                </div>
                <div className="w-full md:w-80 shrink-0">
                    <iframe
                        style={{ borderRadius: '12px' }}
                        src="https://open.spotify.com/embed/playlist/37i9dQZF1DX76Wlfdnj7AP?utm_source=generator"
                        width="100%" height="152" frameBorder="0" allowFullScreen=""
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                        title="Spotify Workout Vibes Playlist"
                    />
                </div>
            </div>

            {/* Stats Grid */}
            <section aria-label="Today's stats">
                <h2 className="text-xl font-semibold text-primary mb-4">Today's Stats</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard icon={Flame} value={totalCalories || latestProgress.caloriesBurned || 0} label="Calories Burned" unit="kcal" trend={50} />
                    <StatCard icon={Footprints} value={latestProgress.steps || 0} label="Steps" unit="" trend={200} />
                    <StatCard icon={Clock} value={latestProgress.activeMinutes || 0} label="Active Minutes" unit="min" trend={5} />
                    <StatCard icon={Moon} value={latestProgress.sleepHours || 0} label="Sleep" unit="hrs" trend={0.5} />
                </div>
            </section>

            {/* Weekly Progress Chart */}
            <section aria-label="Weekly progress chart">
                <h2 className="text-xl font-semibold text-primary mb-4">Weekly Progress</h2>
                <div className="bg-bg-card rounded-card shadow-card p-4 md:p-6">
                    <ResponsiveContainer width="100%" height={260}>
                        <ComposedChart data={mockWeekly}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E6DCCB" />
                            <XAxis dataKey="day" tick={{ fill: '#6B6B6B', fontSize: 12 }} />
                            <YAxis tick={{ fill: '#6B6B6B', fontSize: 12 }} />
                            <Tooltip contentStyle={{ background: '#F4EFE6', border: 'none', borderRadius: '12px' }} />
                            <Legend />
                            <Bar dataKey="calories" name="Calories" fill="#E59A3A" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="steps" name="Steps (/10)" fill="#4F7C63" radius={[4, 4, 0, 0]} />
                            <Line type="monotone" dataKey="workouts" name="Workouts" stroke="#8C6FAE" strokeWidth={2} dot={{ fill: '#8C6FAE' }} />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </section>

            {/* Achievement Badges */}
            <section aria-label="Achievement badges">
                <h2 className="text-xl font-semibold text-primary mb-4">Achievements</h2>
                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
                    {BADGE_DATA.map(b => (
                        <div key={b.id}
                            className={`flex flex-col items-center gap-2 p-4 bg-bg-card rounded-card shadow-card min-w-[100px] transition-all
                ${b.unlocked ? 'opacity-100' : 'opacity-40'}`}
                            aria-label={`${b.label} badge — ${b.unlocked ? 'unlocked' : 'locked'}`}
                        >
                            <span className="text-3xl">{b.icon}</span>
                            <p className="text-xs text-text-muted text-center">{b.label}</p>
                            {b.unlocked && <span className="text-xs font-semibold text-primary">Unlocked!</span>}
                        </div>
                    ))}
                </div>
            </section>

            {/* Quick Nav */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { to: '/workouts', label: '🏋️ Workouts', desc: 'Browse plans' },
                    { to: '/diet', label: '🥗 Diet Plan', desc: 'View meals' },
                    { to: '/progress', label: '📊 Progress', desc: 'See charts' },
                    { to: '/saved', label: '🔖 Saved', desc: 'Your faves' },
                ].map(item => (
                    <Link key={item.to} to={item.to}
                        className="bg-bg-card rounded-card shadow-card p-5 hover:shadow-lg hover:border-primary/20 border border-transparent transition text-center group">
                        <p className="text-lg font-semibold text-cta group-hover:text-primary transition">{item.label}</p>
                        <p className="text-xs text-text-muted mt-1">{item.desc}</p>
                    </Link>
                ))}
            </section>
        </div>
    );
}
