import React, { useState } from 'react';
import MacroBar from './MacroBar';
import Badge from './Badge';
import Button from './Button';
import { ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';

export default function MealCard({ meal, onSwap, mealType }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="bg-bg-card rounded-card shadow-card p-4 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
                <div>
                    <h4 className="text-base font-semibold text-text-primary">{meal.name}</h4>
                    <Badge color="orange" className="mt-1">{meal.calories} kcal</Badge>
                </div>
                <Button variant="ghost" size="sm" onClick={onSwap} aria-label="Swap this meal">
                    <RefreshCw size={14} /> Swap
                </Button>
            </div>

            <MacroBar protein={meal.protein} carbs={meal.carbs} fats={meal.fats} />

            <button
                onClick={() => setExpanded(e => !e)}
                className="flex items-center gap-1 text-sm text-primary hover:text-primary-hover font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                aria-expanded={expanded}
            >
                {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                {expanded ? 'Hide' : 'View'} ingredients
            </button>

            {expanded && (
                <div className="border-t border-bg-surface pt-3 space-y-2">
                    {meal.ingredients?.length > 0 && (
                        <ul className="flex flex-wrap gap-2">
                            {meal.ingredients.map((ing, i) => (
                                <li key={i} className="bg-bg-secondary text-text-secondary text-xs px-2 py-1 rounded-full">
                                    {ing}
                                </li>
                            ))}
                        </ul>
                    )}
                    {meal.instructions && (
                        <p className="text-sm text-text-secondary">{meal.instructions}</p>
                    )}
                </div>
            )}
        </div>
    );
}
