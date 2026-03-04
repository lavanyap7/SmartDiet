import React, { useState } from 'react';
import { Trash2, Search, Plus, Utensils, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './CalorieTracker.css';

const initialLoggedMeals = [
    { id: 1, name: 'Greek Yogurt with Berry', time: '08:00 AM', calories: 240, protein: 18, carbs: 12, fats: 8, mood: '😊' },
    { id: 2, name: 'Quinoa Chicken Bowl', time: '01:30 PM', calories: 550, protein: 42, carbs: 45, fats: 14, mood: '⚡' },
    { id: 3, name: 'Protein Shake', time: '04:00 PM', calories: 180, protein: 30, carbs: 5, fats: 3, mood: '😐' },
];

const moods = [
    { emoji: '😊', label: 'Happy' },
    { emoji: '⚡', label: 'Energetic' },
    { emoji: '😐', label: 'Neutral' },
    { emoji: '😴', label: 'Tired' },
    { emoji: '😫', label: 'Stressed' },
];

const foodSuggestions = [
    { name: 'Apple', calories: 95, protein: 0.5, carbs: 25, fats: 0.3 },
    { name: 'Oatmeal', calories: 150, protein: 5, carbs: 27, fats: 3 },
    { name: 'Greek Yogurt', calories: 120, protein: 12, carbs: 6, fats: 4 },
    { name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fats: 3.6 },
    { name: 'Almonds', calories: 160, protein: 6, carbs: 6, fats: 14 },
];

const moodRecipes = {
    '😊': [
        { id: 1, title: 'Avocado Toast', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=500' },
        { id: 13, title: 'Banana Pancakes', image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&q=80&w=500' }
    ],
    '⚡': [
        { id: 12, title: 'Shrimp Scampi', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db76?auto=format&fit=crop&q=80&w=500' },
        { id: 3, title: 'Quinoa Salad', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=500' }
    ],
    '😐': [
        { id: 4, title: 'Tomato Pasta', image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=500' },
        { id: 15, title: 'Greek Salad', image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=500' }
    ],
    '😴': [
        { id: 5, title: 'Berry Smoothie', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&q=80&w=500' },
        { id: 9, title: 'Overnight Oats', image: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&q=80&w=500' }
    ],
    '😫': [
        { id: 2, title: 'Grilled Salmon', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=500' },
        { id: 7, title: 'Stuffed Chicken', image: 'https://images.unsplash.com/photo-1626082866644-8efe26e13b82?auto=format&fit=crop&q=80&w=500' }
    ]
};

const CalorieTracker = () => {
    const navigate = useNavigate();
    const [meals, setMeals] = useState(initialLoggedMeals);
    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [isFocused, setIsFocused] = useState(false);
    const [selectedMood, setSelectedMood] = useState('😊');
    const [activeDiscoveryMood, setActiveDiscoveryMood] = useState('😊');

    const handleSearchChange = (e) => {
        const query = e.target.value;
        setSearchQuery(query);
        if (query.length > 1) {
            const filtered = foodSuggestions.filter(f =>
                f.name.toLowerCase().includes(query.toLowerCase())
            );
            setSuggestions(filtered);
        } else {
            setSuggestions([]);
        }
    };

    const calculateDominantMood = () => {
        if (meals.length === 0) return { emoji: '?', label: 'No data' };
        const counts = meals.reduce((acc, meal) => {
            acc[meal.mood] = (acc[meal.mood] || 0) + 1;
            return acc;
        }, {});
        const dominant = Object.entries(counts).reduce((a, b) => a[1] > b[1] ? a : b)[0];
        return moods.find(m => m.emoji === dominant) || { emoji: dominant, label: 'Dominant' };
    };

    const getHealthTip = () => {
        if (meals.length === 0) return "Log your first meal to see personalized insights!";
        const highProtein = meals.filter(m => m.protein > 25);
        const dominantAfterProtein = highProtein.length > 0
            ? highProtein[0].mood
            : null;

        if (dominantAfterProtein === '⚡') return "You feel Energetic after high-protein meals! Keep it up.";
        if (dominantAfterProtein === '😊') return "Protein-rich meals seem to keep you happy and satisfied.";
        return "Try adding more protein to your meals to boost your afternoon energy levels.";
    };

    const handleAddFood = (food) => {
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const newMeal = {
            id: Date.now(),
            name: food.name || searchQuery || 'Unknown Food',
            time: timeStr,
            calories: food.calories || 0,
            protein: food.protein || 0,
            carbs: food.carbs || 0,
            fats: food.fats || 0,
            mood: selectedMood
        };

        setMeals([newMeal, ...meals]);
        setSearchQuery('');
        setSuggestions([]);
    };

    const handleDeleteMeal = (id) => {
        setMeals(meals.filter(meal => meal.id !== id));
    };

    const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);

    return (
        <div className="tracker-container">
            <header className="dashboard-header">
                <h1>Calorie Tracker</h1>
                <p>Log your meals and monitor your energy balance.</p>
            </header>

            <div className="search-section-interactive">
                <div className="search-container">
                    <div className={`search-input-wrapper ${isFocused ? 'focused' : ''}`}>
                        <Search className="search-icon" size={20} />
                        <input
                            type="text"
                            placeholder="Search for food..."
                            value={searchQuery}
                            onChange={handleSearchChange}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                        />
                        {isFocused && suggestions.length > 0 && (
                            <div className="suggestions-dropdown">
                                {suggestions.map((food, index) => (
                                    <div
                                        key={index}
                                        className="suggestion-item"
                                        onClick={() => handleAddFood(food)}
                                    >
                                        <Utensils size={14} />
                                        <span className="food-name">{food.name}</span>
                                        <span className="food-cal">{food.calories} kcal</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    <div className="mini-mood-picker">
                        {moods.map(m => (
                            <button
                                key={m.label}
                                className={`mini-mood-btn ${selectedMood === m.emoji ? 'active' : ''}`}
                                onClick={() => setSelectedMood(m.emoji)}
                                title={m.label}
                            >
                                {m.emoji}
                            </button>
                        ))}
                    </div>
                    <button
                        onClick={() => handleAddFood({ name: searchQuery })}
                        className="add-food-btn"
                    >
                        <Plus size={20} /> Add Food
                    </button>
                </div>
            </div>

            <div className="log-section">
                <div className="log-header">
                    <h3>Logged Meals</h3>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total: <strong>{totalCalories} kcal</strong></span>
                </div>

                <div className="log-list">
                    {meals.map(meal => (
                        <div key={meal.id} className="log-item">
                            <div className="meal-info">
                                <span className="meal-name">{meal.name} <span className="meal-mood">{meal.mood}</span></span>
                                <span className="meal-time">{meal.time}</span>
                            </div>
                            <div className="meal-macros">
                                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>P: {meal.protein}g | C: {meal.carbs}g | F: {meal.fats}g</span>
                                <span className="calorie-value">{meal.calories} kcal</span>
                                <button
                                    onClick={() => handleDeleteMeal(meal.id)}
                                    className="delete-btn"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                    {meals.length === 0 && (
                        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                            No meals logged yet. Start by adding one above!
                        </div>
                    )}
                </div>
            </div>

            <div className="mood-insights">
                <header className="insights-header">
                    <h3>Personalized Mood Insights</h3>
                    <p>Understanding how your nutrition affects your well-being.</p>
                </header>
                <div className="insights-grid">
                    <div className="insight-card">
                        <div className="insight-visual">
                            <span className="insight-emoji">{calculateDominantMood().emoji}</span>
                        </div>
                        <div className="insight-content">
                            <h4>Dominant Post-Meal Mood</h4>
                            <p>You most often feel <strong>{calculateDominantMood().label}</strong></p>
                        </div>
                    </div>
                    <div className="insight-card highlight">
                        <div className="insight-visual tip">
                            <span className="insight-emoji">💡</span>
                        </div>
                        <div className="insight-content">
                            <h4>Nutrition Discovery</h4>
                            <p>{getHealthTip()}</p>
                        </div>
                    </div>
                </div>

                <div className="mood-recipe-discovery">
                    <h4>Explore Recipes by Mood</h4>
                    <p>Select a mood to see your personalized food suggestions.</p>

                    <div className="discovery-mood-selector">
                        {moods.map((m) => (
                            <button
                                key={m.label}
                                className={`discovery-mood-pill ${activeDiscoveryMood === m.emoji ? 'active' : ''}`}
                                onClick={() => setActiveDiscoveryMood(m.emoji)}
                            >
                                <span className="discovery-emoji">{m.emoji}</span>
                                <span className="discovery-label">{m.label}</span>
                            </button>
                        ))}
                    </div>

                    <div className="mood-discovery-grid focused">
                        {moodRecipes[activeDiscoveryMood].map((recipe, index) => (
                            <button
                                key={index}
                                className="mood-discovery-card large"
                                style={{ backgroundImage: `url(${recipe.image})` }}
                                onClick={() => navigate('/recipes', { state: { recipeId: recipe.id } })}
                            >
                                <div className="card-overlay highlight">
                                    <span className="recipe-title">{recipe.title}</span>
                                    <span className="view-recipe">View Recipe <ArrowRight size={16} /></span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CalorieTracker;
