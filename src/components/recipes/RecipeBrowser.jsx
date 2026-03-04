import React, { useState, useEffect } from 'react';
import { Clock, Users, Flame, ChevronRight, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import './Recipes.css';

const recipes = [
    {
        id: 1,
        title: 'Avocado Toast with Poached Egg',
        image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=500',
        time: '15 min',
        servings: 1,
        calories: 320,
        macros: { protein: 14, carbs: 24, fats: 18 },
        type: 'Breakfast',
        ingredients: [
            '2 slices whole-grain bread',
            '1 ripe avocado',
            '2 eggs',
            'Salt and pepper',
            'Red pepper flakes (optional)',
            'Lemon squeeze'
        ],
        instructions: [
            'Toast the bread until golden brown.',
            'In a bowl, mash the avocado with salt, pepper, and a squeeze of lemon.',
            'Poach the eggs in simmering water for 3-4 minutes.',
            'Spread mashed avocado on toast and top with poached eggs.',
            'Sprinkle with red pepper flakes if desired.'
        ]
    },
    {
        id: 2,
        title: 'Grilled Salmon with Asparagus',
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=500',
        time: '25 min',
        servings: 2,
        calories: 450,
        macros: { protein: 38, carbs: 12, fats: 28 },
        type: 'Dinner',
        ingredients: [
            '2 salmon fillets (6oz each)',
            '1 bunch asparagus',
            '2 tbsp olive oil',
            '1 lemon',
            '2 cloves garlic, minced',
            'Fresh dill'
        ],
        instructions: [
            'Preheat grill or pan to medium-high heat.',
            'Season salmon and asparagus with olive oil, salt, pepper, and garlic.',
            'Grill salmon for 4-5 minutes per side until cooked through.',
            'Grill asparagus for 5-7 minutes until tender-crisp.',
            'Serve with lemon wedges and fresh dill.'
        ]
    },
    {
        id: 3,
        title: 'Quinoa Salad Bowl',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=500',
        time: '20 min',
        servings: 1,
        calories: 380,
        macros: { protein: 12, carbs: 54, fats: 14 },
        type: 'Lunch',
        ingredients: [
            '1 cup cooked quinoa',
            '1/2 cup chickpeas',
            '1/2 cucumber, diced',
            'Cherry tomatoes',
            'Feta cheese',
            'Lemon-tahini dressing'
        ],
        instructions: [
            'Combine quinoa, chickpeas, cucumber, and tomatoes in a large bowl.',
            'Drizzle with dressing and toss to combine.',
            'Top with crumbled feta cheese.',
            'Serve chilled.'
        ]
    },
    {
        id: 4,
        title: 'Pasta with Cherry Tomatoes',
        image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=500',
        time: '12 min',
        servings: 2,
        calories: 410,
        macros: { protein: 12, carbs: 68, fats: 8 },
        type: 'Lunch',
        ingredients: [
            '8oz whole wheat pasta',
            '2 cups cherry tomatoes',
            '3 cloves garlic',
            'Fresh basil',
            'Olive oil',
            'Parmesan cheese'
        ],
        instructions: [
            'Cook pasta according to package instructions.',
            'Sauté garlic in olive oil, add halved cherry tomatoes until softened.',
            'Toss pasta with the tomato mixture and fresh basil.',
            'Garnish with parmesan.'
        ]
    },
    {
        id: 5,
        title: 'Berry Smoothie Bowl',
        image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&q=80&w=500',
        time: '10 min',
        servings: 1,
        calories: 290,
        macros: { protein: 8, carbs: 45, fats: 6 },
        type: 'Breakfast',
        ingredients: [
            '1 cup frozen mixed berries',
            '1/2 frozen banana',
            '1/2 cup almond milk',
            'Toppings: granola, chia seeds, fresh fruit'
        ],
        instructions: [
            'Blend berries, banana, and almond milk until smooth and thick.',
            'Pour into a bowl.',
            'Add your favorite toppings.',
            'Eat immediately.'
        ]
    },
    {
        id: 6,
        title: 'Honey Garlic Glazed Chicken',
        image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=500',
        time: '30 min',
        servings: 2,
        calories: 420,
        macros: { protein: 35, carbs: 18, fats: 22 },
        type: 'Dinner',
        ingredients: [
            '2 chicken breasts',
            '3 tbsp honey',
            '2 tbsp soy sauce',
            '3 cloves garlic',
            '1 tbsp olive oil',
            'Steamed broccoli for serving'
        ],
        instructions: [
            'Season chicken with salt and pepper.',
            'In a small bowl, mix honey, soy sauce, and minced garlic.',
            'Pan-fry chicken in olive oil for 6-7 minutes per side.',
            'Pour glaze over chicken and simmer until sauce thickens.',
            'Serve with steamed broccoli.'
        ]
    },
    {
        id: 7,
        title: 'Spinach and Feta Stuffed Chicken',
        image: 'https://images.unsplash.com/photo-1626082866644-8efe26e13b82?auto=format&fit=crop&q=80&w=500',
        time: '40 min',
        servings: 2,
        calories: 380,
        macros: { protein: 42, carbs: 5, fats: 20 },
        type: 'Dinner',
        ingredients: [
            '2 chicken breasts',
            '1 cup fresh spinach, chopped',
            '1/4 cup feta cheese',
            '1 tbsp cream cheese',
            '1 tsp paprika',
            'Olive oil'
        ],
        instructions: [
            'Preheat oven to 375°F (190°C).',
            'Mix spinach, feta, and cream cheese in a bowl.',
            'Cut a pocket into each chicken breast.',
            'Stuff with the spinach mixture and seal with toothpicks.',
            'Rub with olive oil and paprika, then bake for 25-30 minutes.'
        ]
    },
    {
        id: 8,
        title: 'Mediterranean Chickpea Salad',
        image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=500',
        time: '15 min',
        servings: 1,
        calories: 340,
        macros: { protein: 12, carbs: 48, fats: 14 },
        type: 'Lunch',
        ingredients: [
            '1 can chickpeas, rinsed',
            '1/2 red onion, diced',
            '1 red bell pepper, chopped',
            'Fresh parsley',
            'Lemon juice',
            'Olive oil and oregano'
        ],
        instructions: [
            'Combine chickpeas, onion, and bell pepper in a bowl.',
            'Whisk lemon juice, olive oil, and oregano for the dressing.',
            'Toss the salad with dressing and fresh parsley.',
            'Let sit for 10 minutes for flavors to meld.'
        ]
    },
    {
        id: 9,
        title: 'Overnight Oats with Chia',
        image: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&q=80&w=500',
        time: '5 min + overnight',
        servings: 1,
        calories: 310,
        macros: { protein: 10, carbs: 42, fats: 12 },
        type: 'Breakfast',
        ingredients: [
            '1/2 cup rolled oats',
            '1/2 cup almond milk',
            '1 tbsp chia seeds',
            '1 tsp maple syrup',
            'Fresh berries for topping'
        ],
        instructions: [
            'Mix oats, milk, chia seeds, and syrup in a jar.',
            'Cover and refrigerate overnight.',
            'In the morning, stir and add fresh berries.',
            'Add a splash of milk if it\'s too thick.'
        ]
    },
    {
        id: 10,
        title: 'Turkey and Avocado Wrap',
        image: 'https://images.unsplash.com/photo-1509722747041-61cfbc189b4e?auto=format&fit=crop&q=80&w=500',
        time: '10 min',
        servings: 1,
        calories: 350,
        macros: { protein: 22, carbs: 32, fats: 16 },
        type: 'Lunch',
        ingredients: [
            '1 whole-wheat tortilla',
            '4 slices turkey breast',
            '1/2 avocado, sliced',
            'Handful of spinach',
            '1 tsp mustard'
        ],
        instructions: [
            'Lay the tortilla flat and spread mustard.',
            'Layer turkey, avocado slices, and spinach.',
            'Roll tightly and cut in half.',
            'Serve with a side of fruit or nuts.'
        ]
    },
    {
        id: 11,
        title: 'Roasted Vegetable Platter',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=500',
        time: '35 min',
        servings: 2,
        calories: 250,
        macros: { protein: 6, carbs: 32, fats: 12 },
        type: 'Lunch',
        ingredients: [
            '1 zucchini',
            '1 bell pepper',
            '1/2 head cauliflower',
            '2 carrots',
            'Olive oil and balsamic glaze',
            'Hummus for dipping'
        ],
        instructions: [
            'Cut vegetables into bite-sized pieces.',
            'Toss with olive oil, salt, and pepper.',
            'Roast at 400°F (200°C) for 25-30 minutes.',
            'Drizzle with balsamic glaze and serve with hummus.'
        ]
    },
    {
        id: 12,
        title: 'Shrimp Scampi with Zoodles',
        image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db76?auto=format&fit=crop&q=80&w=500',
        time: '20 min',
        servings: 2,
        calories: 280,
        macros: { protein: 28, carbs: 8, fats: 15 },
        type: 'Dinner',
        ingredients: [
            '1/2 lb large shrimp, peeled',
            '2 zucchinis, spiralized',
            '3 cloves garlic',
            '1/4 cup white wine or broth',
            'Lemon juice and red pepper flakes'
        ],
        instructions: [
            'Sauté garlic in olive oil, then add shrimp until pink.',
            'Remove shrimp, add broth and lemon juice to pan, simmer.',
            'Add zucchini noodles and cook for 2 minutes.',
            'Toss shrimp back in and sprinkle with red pepper flakes.'
        ]
    },
    {
        id: 13,
        title: 'Banana Protein Pancakes',
        image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&q=80&w=500',
        time: '15 min',
        servings: 1,
        calories: 340,
        macros: { protein: 25, carbs: 42, fats: 8 },
        type: 'Breakfast',
        ingredients: [
            '1 ripe banana',
            '2 eggs',
            '1 scoop protein powder',
            '1/4 tsp cinnamon',
            'Coconut oil for frying'
        ],
        instructions: [
            'Mash banana in a bowl until smooth.',
            'Whisk in eggs, protein powder, and cinnamon.',
            'Cook small pancakes in coconut oil over medium heat.',
            'Flip when bubbles form and serve warm.'
        ]
    },
    {
        id: 14,
        title: 'Beef and Broccoli Stir-Fry',
        image: 'https://images.unsplash.com/photo-1512058560366-18510be2db19?auto=format&fit=crop&q=80&w=500',
        time: '25 min',
        servings: 2,
        calories: 440,
        macros: { protein: 36, carbs: 14, fats: 26 },
        type: 'Dinner',
        ingredients: [
            '1/2 lb flank steak, sliced thinly',
            '2 cups broccoli florets',
            '2 tbsp ginger-soy sauce',
            '1 tsp sesame seeds',
            'Sesame oil'
        ],
        instructions: [
            'Sauté beef in sesame oil until browned.',
            'Add broccoli and a splash of water, cover to steam.',
            'Pour in stir-fry sauce and toss until coated.',
            'Garnish with sesame seeds and serve.'
        ]
    },
    {
        id: 15,
        title: 'Greek Salad with Grilled Chicken',
        image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=500',
        time: '20 min',
        servings: 1,
        calories: 390,
        macros: { protein: 32, carbs: 12, fats: 24 },
        type: 'Lunch',
        ingredients: [
            '1 grilled chicken breast',
            'Romaine lettuce',
            'Cucumber, tomatoes, olives',
            'Feta cheese',
            'Greek vinaigrette'
        ],
        instructions: [
            'Chop lettuce and vegetables into a large bowl.',
            'Slice grilled chicken and place on top.',
            'Add olives and crumbled feta.',
            'Toss with dressing just before serving.'
        ]
    }
];

const RecipeModal = ({ recipe, isOpen, onClose }) => {
    if (!isOpen || !recipe) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}><X size={24} /></button>
                <div className="modal-grid">
                    <div className="modal-image" style={{ backgroundImage: `url(${recipe.image})` }}>
                        <span className="recipe-tag">{recipe.type}</span>
                    </div>
                    <div className="modal-body">
                        <h2>{recipe.title}</h2>
                        <div className="recipe-meta">
                            <span><Clock size={16} /> {recipe.time}</span>
                            <span><Users size={16} /> {recipe.servings} Serves</span>
                        </div>

                        <div className="modal-sections">
                            <section>
                                <h3>Ingredients</h3>
                                <ul>
                                    {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
                                </ul>
                            </section>
                            <section>
                                <h3>Instructions</h3>
                                <ol>
                                    {recipe.instructions.map((step, i) => <li key={i}>{step}</li>)}
                                </ol>
                            </section>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const RecipeCard = ({ recipe }) => (
    <div className="recipe-card">
        <div
            className="recipe-image"
            style={{ backgroundImage: `url(${recipe.image})` }}
        >
            <span className="recipe-tag">{recipe.type}</span>
        </div>
        <div className="recipe-info">
            <h4>{recipe.title}</h4>
            <div className="recipe-meta">
                <span><Clock size={16} /> {recipe.time}</span>
                <span><Users size={16} /> {recipe.servings} Serves</span>
            </div>
            <div className="recipe-macros">
                <span className="macro-pill"><strong>{recipe.calories}</strong> cal</span>
                <span className="macro-pill"><strong>{recipe.macros.protein}g</strong> prot</span>
                <span className="macro-pill"><strong>{recipe.macros.carbs}g</strong> carbs</span>
            </div>
        </div>
    </div>
);

const RecipeBrowser = () => {
    const location = useLocation();
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        if (location.state && location.state.recipeId) {
            const recipe = recipes.find(r => r.id === location.state.recipeId);
            if (recipe) {
                setSelectedRecipe(recipe);
                setIsModalOpen(true);
            }
        }
    }, [location.state]);

    const handleExploreAll = () => alert('Navigating to full recipe library...');
    const handleRecipeClick = (recipe) => {
        setSelectedRecipe(recipe);
        setIsModalOpen(true);
    };

    return (
        <div className="recipe-browser">
            <header className="recipe-header">
                <div className="header-text">
                    <h1>Recipe Suggestions</h1>
                    <p>Curated meals matching your diet plan and macro goals.</p>
                </div>
                <button
                    onClick={handleExploreAll}
                    className="explore-btn"
                >
                    Explore All <ChevronRight size={16} />
                </button>
            </header>

            <div className="recipe-grid">
                {recipes.map(recipe => (
                    <div key={recipe.id} onClick={() => handleRecipeClick(recipe)} style={{ cursor: 'pointer' }}>
                        <RecipeCard recipe={recipe} />
                    </div>
                ))}
            </div>

            <RecipeModal
                recipe={selectedRecipe}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
};

export default RecipeBrowser;
