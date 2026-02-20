import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useGetWorkoutsQuery } from '../services/apiSlice';
import { selectCurrentUser } from '../features/authSlice';
import WorkoutCard from '../components/ui/WorkoutCard';
import FilterChip from '../components/ui/FilterChip';
import Input from '../components/ui/Input';
import { Search } from 'lucide-react';

const FILTERS = ['All', 'Strength', 'Cardio', 'Yoga', 'HIIT', 'Flexibility'];

export default function Workouts() {
    const user = useSelector(selectCurrentUser);
    const [search, setSearch] = useState('');
    const [active, setActive] = useState('All');

    const params = {};
    if (active !== 'All') params.type = active.toLowerCase();
    if (search.trim()) params.search = search;

    const { data, isLoading, isError } = useGetWorkoutsQuery(params);
    const savedIds = user?.savedWorkouts?.map(w => w._id || w) || [];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            <h1 className="text-2xl md:text-3xl font-bold text-cta">Workout Library</h1>

            {/* Search */}
            <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                    type="search" value={search} onChange={e => setSearch(e.target.value)}
                    placeholder="Search workouts…"
                    className="w-full pl-10 pr-4 py-3 rounded-btn bg-bg-card border border-bg-surface text-text-primary
            focus:outline-none focus-visible:ring-2 focus-visible:ring-primary min-h-[44px]"
                    aria-label="Search workouts"
                />
            </div>

            {/* Filter chips */}
            <div className="flex gap-2 flex-wrap" role="group" aria-label="Filter workouts">
                {FILTERS.map(f => (
                    <FilterChip key={f} label={f} active={active === f} onClick={() => setActive(f)} />
                ))}
            </div>

            {/* Grid */}
            {isLoading && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="h-64 bg-bg-card rounded-card animate-pulse" />
                    ))}
                </div>
            )}

            {isError && (
                <div role="alert" className="bg-red-50 border border-red-200 rounded-card p-6 text-red-700">
                    Failed to load workouts. Please refresh the page.
                </div>
            )}

            {!isLoading && !isError && (
                <>
                    <p className="text-sm text-text-muted">{data?.count || 0} workouts found</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {data?.workouts?.map(workout => (
                            <WorkoutCard
                                key={workout._id}
                                workout={workout}
                                isSaved={savedIds.includes(workout._id)}
                            />
                        ))}
                    </div>
                    {data?.workouts?.length === 0 && (
                        <div className="text-center py-16 text-text-muted">
                            <p className="text-4xl mb-4">🏋️</p>
                            <p className="text-lg font-medium">No workouts match your filters.</p>
                            <p className="text-sm">Try adjusting the search or filter chips.</p>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
