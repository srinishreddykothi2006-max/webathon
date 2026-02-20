import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useToggleSavedMutation } from '../../services/apiSlice';
import Badge from './Badge';
import Button from './Button';
import { Bookmark, BookmarkCheck, Clock, Dumbbell } from 'lucide-react';

const levelColor = { beginner: 'green', intermediate: 'orange', advanced: 'purple' };

export default function WorkoutCard({ workout, onStart, isSaved = false }) {
    const navigate = useNavigate();
    const [toggleSaved] = useToggleSavedMutation();

    const handleSave = async (e) => {
        e.stopPropagation();
        await toggleSaved({ type: 'workout', id: workout._id });
    };

    const handleClick = () => {
        navigate(`/workouts/${workout._id}`);
    };

    return (
        <article
            onClick={handleClick}
            className="bg-bg-card rounded-card shadow-card overflow-hidden cursor-pointer hover:shadow-lg transition-shadow group"
            aria-label={`${workout.title} workout`}
        >
            {/* Thumbnail */}
            <div className="relative aspect-video overflow-hidden bg-bg-surface">
                <img
                    src={workout.thumbnail || `https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400`}
                    alt={workout.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button
                    onClick={handleSave}
                    aria-label={isSaved ? 'Remove bookmark' : 'Save workout'}
                    className="absolute top-2 right-2 p-2 rounded-full bg-bg-card/80 hover:bg-bg-card transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                    {isSaved
                        ? <BookmarkCheck size={18} className="text-primary" />
                        : <Bookmark size={18} className="text-text-muted" />
                    }
                </button>
            </div>

            {/* Info */}
            <div className="p-4 flex flex-col gap-2">
                <h3 className="text-base font-semibold text-text-primary line-clamp-2">{workout.title}</h3>
                <div className="flex items-center gap-2 flex-wrap">
                    <Badge color={levelColor[workout.level] || 'muted'}>{workout.level}</Badge>
                    <Badge color="muted">{workout.type}</Badge>
                </div>
                <div className="flex items-center justify-between mt-1">
                    <div className="flex items-center gap-4 text-text-secondary text-sm">
                        <span className="flex items-center gap-1"><Clock size={14} />{workout.duration} min</span>
                        {workout.equipment?.length > 0 && (
                            <span className="flex items-center gap-1"><Dumbbell size={14} />{workout.equipment[0]}</span>
                        )}
                    </div>
                    <Button variant="green" size="sm" onClick={(e) => { e.stopPropagation(); onStart?.(workout); }}>
                        Start
                    </Button>
                </div>
            </div>
        </article>
    );
}
