import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import './WeeklyPlanner.css';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const slots = ['Breakfast', 'Lunch', 'Dinner'];

const initialPlan = {
    'Mon-Breakfast': { title: 'Oatmeal with Blueberries', cal: 320 },
    'Mon-Lunch': { title: 'Chicken Caesar Salad', cal: 450 },
    'Tue-Lunch': { title: 'Turkey Sandwich', cal: 380 },
    'Wed-Dinner': { title: 'Grilled Salmon', cal: 520 },
};

const AddMealModal = ({ isOpen, onClose, onSave, day, slot, currentMeal }) => {
    const [title, setTitle] = useState(currentMeal?.title || '');
    const [calories, setCalories] = useState(currentMeal?.cal || '');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(day, slot, { title, cal: parseInt(calories) || 0 });
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content planner-modal" onClick={e => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}><X size={24} /></button>
                <div className="modal-body">
                    <h2>{currentMeal ? 'Edit' : 'Add'} Meal for {day}</h2>
                    <p className="slot-subtitle">{slot}</p>

                    <form onSubmit={handleSubmit} className="meal-form">
                        <div className="form-group">
                            <label>Meal Title</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g. Avocado Toast"
                                autoFocus
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Calories (kcal)</label>
                            <input
                                type="number"
                                value={calories}
                                onChange={(e) => setCalories(e.target.value)}
                                placeholder="e.g. 350"
                                required
                            />
                        </div>
                        <div className="modal-actions">
                            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
                            <button type="submit" className="btn-save">Save Plan</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

const WeeklyPlanner = () => {
    const [plan, setPlan] = useState(initialPlan);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeSlot, setActiveSlot] = useState(null);

    const handleSlotClick = (day, slot) => {
        setActiveSlot({ day, slot, meal: plan[`${day}-${slot}`] });
        setIsModalOpen(true);
    };

    const handleSaveMeal = (day, slot, mealData) => {
        setPlan({
            ...plan,
            [`${day}-${slot}`]: mealData
        });
        setIsModalOpen(false);
        setActiveSlot(null);
    };

    return (
        <div className="planner-container">
            <header className="dashboard-header">
                <h1>Weekly Meal Plan</h1>
                <p>Schedule your meals for the week ahead to stay on track.</p>
            </header>

            <div className="planner-grid">
                {days.map(day => (
                    <div key={day} className="day-column">
                        <div className={`day-header ${day === 'Fri' ? 'today' : ''}`}>
                            {day} {day === 'Fri' ? '(Today)' : ''}
                        </div>

                        {slots.map(slot => {
                            const meal = plan[`${day}-${slot}`];
                            return (
                                <div
                                    key={`${day}-${slot}`}
                                    className="meal-slot"
                                    onClick={() => handleSlotClick(day, slot)}
                                >
                                    <span className="slot-label">{slot}</span>
                                    {meal ? (
                                        <>
                                            <span className="meal-title">{meal.title}</span>
                                            <span className="meal-cal">{meal.cal} kcal</span>
                                        </>
                                    ) : (
                                        <div className="add-meal-btn">
                                            <Plus size={14} /> Add
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>

            <AddMealModal
                key={activeSlot ? `${activeSlot.day}-${activeSlot.slot}` : 'planner-modal'}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveMeal}
                day={activeSlot?.day}
                slot={activeSlot?.slot}
                currentMeal={activeSlot?.meal}
            />
        </div>
    );
};

export default WeeklyPlanner;
