import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useGenerateDietMutation, useGetDietQuery, useSwapMealMutation, useLogFoodMutation, useGetFoodLogsQuery } from '../services/apiSlice';
import MealCard from '../components/ui/MealCard';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import ProgressBar from '../components/ui/ProgressBar';

const dietSchema = z.object({
    dietType: z.enum(['veg', 'non-veg', 'vegan', 'keto', 'paleo']),
    goal: z.enum(['weight-loss', 'muscle-gain', 'maintenance']),
    region: z.string().optional(),
    dailyCalorieTarget: z.coerce.number().min(1000).max(5000),
    budget: z.enum(['low', 'medium', 'high']),
});

const MEAL_SECTIONS = ['breakfast', 'lunch', 'dinner', 'snacks'];
const SECTION_LABELS = { breakfast: '🌅 Breakfast', lunch: '🌤️ Lunch', dinner: '🌙 Dinner', snacks: '🍎 Snacks' };

export default function DietPlan() {
    const { data: dietData, isFetching } = useGetDietQuery();
    const [generate, { isLoading }] = useGenerateDietMutation();
    const [swapMeal] = useSwapMealMutation();
    const [logFood] = useLogFoodMutation();
    const { data: logsData } = useGetFoodLogsQuery({});
    const [logEntry, setLogEntry] = useState({ mealType: 'breakfast', name: '', calories: '' });
    const [showForm, setShowForm] = useState(!dietData?.profile);

    const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(dietSchema) });

    const plan = dietData?.profile?.generatedPlan;
    const target = dietData?.profile?.dailyCalorieTarget || 2000;
    const todayLog = logsData?.logs?.[0];
    const consumed = todayLog?.totalCalories || 0;

    const onSubmit = async (data) => {
        await generate(data).unwrap();
        setShowForm(false);
    };

    const handleSwap = async (mealType, mealIndex) => {
        await swapMeal({ mealType, mealIndex }).unwrap();
    };

    const handleLogFood = async () => {
        if (!logEntry.name || !logEntry.calories) return;
        await logFood({ ...logEntry, calories: Number(logEntry.calories), targetCalories: target }).unwrap();
        setLogEntry({ mealType: 'breakfast', name: '', calories: '' });
    };

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl md:text-3xl font-bold text-cta">Diet Plan</h1>
                {plan && <Button variant="ghost" size="sm" onClick={() => setShowForm(s => !s)}>
                    {showForm ? 'Hide Form' : '✏️ Edit Preferences'}
                </Button>}
            </div>

            {/* Preferences Form */}
            {showForm && (
                <div className="bg-bg-card rounded-card shadow-card p-6 md:p-8">
                    <h2 className="text-xl font-semibold text-primary mb-6">Set Your Nutrition Preferences</h2>
                    <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-2 gap-6">
                        {/* Diet Type segmented */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-text-secondary mb-2">Diet Type</label>
                            <div className="flex flex-wrap gap-2">
                                {['veg', 'non-veg', 'vegan', 'keto', 'paleo'].map(d => (
                                    <label key={d} className="cursor-pointer">
                                        <input type="radio" value={d} {...register('dietType')} className="sr-only peer" />
                                        <span className="peer-checked:bg-primary peer-checked:text-white px-4 py-2 rounded-btn border border-bg-surface text-text-secondary text-sm capitalize cursor-pointer block transition hover:border-primary">
                                            {d}
                                        </span>
                                    </label>
                                ))}
                            </div>
                            {errors.dietType && <p className="text-xs text-red-600 mt-1">{errors.dietType.message}</p>}
                        </div>

                        {/* Goal radio cards */}
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-2">Goal</label>
                            <div className="space-y-2">
                                {['weight-loss', 'muscle-gain', 'maintenance'].map(g => (
                                    <label key={g} className="flex items-center gap-2 p-3 rounded-btn border cursor-pointer border-bg-surface hover:border-primary transition">
                                        <input type="radio" value={g} {...register('goal')} className="accent-primary" />
                                        <span className="text-sm capitalize text-text-primary">{g.replace('-', ' ')}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <Input label="Region / Cuisine (optional)" placeholder="e.g. Indian, Mediterranean" {...register('region')} />
                            <Input label="Daily Calorie Target" type="number" error={errors.dailyCalorieTarget?.message} {...register('dailyCalorieTarget')} defaultValue={2000} />
                            <div>
                                <label className="block text-sm font-medium text-text-secondary mb-2">Budget</label>
                                <div className="flex gap-2">
                                    {['low', 'medium', 'high'].map(b => (
                                        <label key={b} className="flex-1 cursor-pointer">
                                            <input type="radio" value={b} {...register('budget')} className="sr-only peer" />
                                            <span className="peer-checked:bg-primary peer-checked:text-white block text-center py-2 rounded-btn border border-bg-surface text-sm capitalize cursor-pointer transition hover:border-primary text-text-secondary">
                                                {b}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="md:col-span-2">
                            <Button type="submit" variant="green" size="lg" className="w-full" disabled={isLoading}>
                                {isLoading ? 'Generating your plan…' : '✨ Generate Meal Plan'}
                            </Button>
                        </div>
                    </form>
                </div>
            )}

            {/* Generated Meal Plan */}
            {plan && (
                <div className="space-y-6">
                    <h2 className="text-xl font-semibold text-primary">Your Meal Plan</h2>
                    {MEAL_SECTIONS.map(section => (
                        plan[section]?.length > 0 && (
                            <div key={section}>
                                <h3 className="text-lg font-semibold text-cta mb-3">{SECTION_LABELS[section]}</h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    {plan[section].map((meal, idx) => (
                                        <MealCard key={idx} meal={meal} mealType={section} onSwap={() => handleSwap(section, idx)} />
                                    ))}
                                </div>
                            </div>
                        )
                    ))}
                </div>
            )}

            {/* Food Diary */}
            <div className="bg-bg-card rounded-card shadow-card p-6 space-y-4">
                <h2 className="text-xl font-semibold text-primary">Food Diary</h2>

                {/* Consumed vs target */}
                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Calories consumed</span>
                        <span className="font-semibold text-primary">{consumed} / {target} kcal</span>
                    </div>
                    <ProgressBar value={(consumed / target) * 100} color={consumed > target ? 'bg-red-500' : 'bg-primary'} />
                    {consumed > target && <p className="text-sm text-red-600">You're {consumed - target} kcal over your target.</p>}
                </div>

                {/* Log food input */}
                <div className="flex flex-col sm:flex-row gap-3">
                    <select value={logEntry.mealType} onChange={e => setLogEntry(p => ({ ...p, mealType: e.target.value }))}
                        className="rounded-btn border border-bg-surface bg-bg-surface px-3 py-2 text-sm text-text-primary min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                        {['breakfast', 'lunch', 'dinner', 'snack'].map(t => <option key={t} value={t} className="capitalize">{t}</option>)}
                    </select>
                    <input type="text" placeholder="Food name" value={logEntry.name} onChange={e => setLogEntry(p => ({ ...p, name: e.target.value }))}
                        className="flex-1 rounded-btn border border-bg-surface bg-bg-surface px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary min-h-[44px]" />
                    <input type="number" placeholder="kcal" value={logEntry.calories} onChange={e => setLogEntry(p => ({ ...p, calories: e.target.value }))}
                        className="w-24 rounded-btn border border-bg-surface bg-bg-surface px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary min-h-[44px]" />
                    <Button variant="green" size="sm" onClick={handleLogFood}>Log</Button>
                </div>

                {/* Today's entries */}
                {todayLog?.entries?.length > 0 && (
                    <ul className="space-y-2">
                        {todayLog.entries.map((e, i) => (
                            <li key={i} className="flex items-center justify-between text-sm text-text-secondary border-b border-bg-surface pb-1">
                                <span className="capitalize">[{e.mealType}] {e.name}</span>
                                <span className="text-primary font-medium">{e.calories} kcal</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}
