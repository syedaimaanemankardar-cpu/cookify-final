import React, { useState } from 'react';
import { ChefHat, Clock, Users, Heart, ArrowLeft, Share2, Printer } from 'lucide-react';

export default function RecipeResultsPage() {
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [expandedIngredients, setExpandedIngredients] = useState([]);
  const [expandedSteps, setExpandedSteps] = useState([]);
  const [ingredients] = useState("chicken, rice, tomatoes");

  const recipes = [
    {
      id: 1,
      title: "Mediterranean Chicken Rice Bowl",
      description: "A vibrant one-pot meal featuring tender chicken, fluffy rice, and juicy tomatoes with herbs and spices",
      time: "35 min",
      servings: 4,
      difficulty: "Easy",
      calories: 420,
      bgColor: "bg-red-500",
      ingredients: [
        "500g chicken breast, diced",
        "2 cups basmati rice",
        "4 large tomatoes, chopped",
        "1 onion, diced",
        "3 cloves garlic, minced",
        "2 cups chicken broth",
        "2 tbsp olive oil",
        "1 tsp oregano",
        "Salt and pepper to taste"
      ],
      steps: [
        "Heat olive oil in a large pan over medium-high heat",
        "Season chicken with salt, pepper, and oregano. Cook until golden brown, about 5 minutes",
        "Add onion and garlic, sauté for 2 minutes until fragrant",
        "Stir in rice and coat with the oil mixture",
        "Add tomatoes and chicken broth, bring to a boil",
        "Reduce heat, cover, and simmer for 20 minutes until rice is tender",
        "Fluff with a fork and serve hot"
      ],
      tags: ["High Protein", "One-Pot"]
    },
    {
      id: 2,
      title: "Spanish Chicken & Tomato Rice",
      description: "Classic Spanish-inspired dish with saffron-infused rice, succulent chicken, and fresh tomatoes",
      time: "40 min",
      servings: 4,
      difficulty: "Medium",
      calories: 385,
      bgColor: "bg-orange-500",
      ingredients: [
        "600g chicken thighs",
        "2 cups long-grain rice",
        "5 tomatoes, diced",
        "1 red bell pepper, sliced",
        "1 tsp smoked paprika",
        "Pinch of saffron",
        "3 cups chicken stock",
        "2 tbsp olive oil",
        "Fresh parsley for garnish"
      ],
      steps: [
        "Season chicken with paprika, salt, and pepper",
        "Brown chicken in olive oil in a large paella pan or skillet",
        "Remove chicken and set aside",
        "Sauté bell pepper in the same pan",
        "Add rice, saffron, and tomatoes, stir well",
        "Pour in stock, arrange chicken on top",
        "Cover and cook for 25 minutes until rice absorbs liquid",
        "Garnish with fresh parsley"
      ],
      tags: ["Gluten-Free", "Dairy-Free"]
    },
    {
      id: 3,
      title: "Asian Chicken Fried Rice",
      description: "Quick and flavorful fried rice loaded with tender chicken, tomatoes, and aromatic seasonings",
      time: "20 min",
      servings: 3,
      difficulty: "Easy",
      calories: 340,
      bgColor: "bg-green-500",
      ingredients: [
        "400g chicken breast, cubed",
        "3 cups cooked rice (day-old works best)",
        "2 tomatoes, diced",
        "2 eggs, beaten",
        "3 green onions, chopped",
        "3 tbsp soy sauce",
        "2 tbsp sesame oil",
        "1 tsp ginger, minced",
        "2 cloves garlic, minced"
      ],
      steps: [
        "Heat sesame oil in a wok or large pan over high heat",
        "Cook chicken until done, remove and set aside",
        "Scramble eggs in the same pan, break into small pieces",
        "Add garlic and ginger, stir-fry for 30 seconds",
        "Add rice, breaking up any clumps",
        "Stir in chicken, tomatoes, and soy sauce",
        "Toss everything together for 3-4 minutes",
        "Top with green onions and serve immediately"
      ],
      tags: ["Quick", "Kid-Friendly"]
    }
  ];

  const toggleSave = (id) => {
    setSavedRecipes(prev => 
      prev.includes(id) ? prev.filter(recipeId => recipeId !== id) : [...prev, id]
    );
  };

  const toggleIngredients = (id) => {
    setExpandedIngredients(prev =>
      prev.includes(id) ? prev.filter(recipeId => recipeId !== id) : [...prev, id]
    );
  };

  const toggleSteps = (id) => {
    setExpandedSteps(prev =>
      prev.includes(id) ? prev.filter(recipeId => recipeId !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-green-800 px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <ChefHat size={28} className="text-yellow-400" />
              <span className="text-white text-2xl font-bold">Cookify</span>
            </div>
            <nav className="flex gap-6">
              {['Home', 'Dashboard', 'Services', 'About Us', 'Contact Us'].map(item => (
                <a key={item} href="#" className="text-white hover:text-yellow-400 transition-colors">
                  {item}
                </a>
              ))}
            </nav>
          </div>
          <button className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition-colors">
            Logout
          </button>
        </div>
      </header>

      {/* Results Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <button className="flex items-center gap-2 text-green-800 font-semibold mb-4 hover:text-green-600 transition-colors">
            <ArrowLeft size={20} /> Back to Search
          </button>
          <h1 className="text-green-800 text-4xl font-bold mb-2">
            Your Generated Recipes
          </h1>
          <p className="text-gray-500 text-lg">
            Based on your ingredients: <span className="text-orange-500 font-semibold">{ingredients}</span>
          </p>
          <p className="text-gray-800 mt-3">
            We found <strong>{recipes.length} delicious recipes</strong> you can make right now!
          </p>
        </div>
      </div>

      {/* Recipe Cards */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-8">
          {recipes.map((recipe) => (
            <div key={recipe.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="grid md:grid-cols-[350px_1fr]">
                {/* Recipe Image */}
                <div className={`${recipe.bgColor} flex items-center justify-center p-12`}>
                  <ChefHat size={120} className="text-white" strokeWidth={1.5} />
                </div>

                {/* Recipe Content */}
                <div className="p-8">
                  {/* Title & Actions */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h2 className="text-gray-800 text-3xl font-bold mb-2">
                        {recipe.title}
                      </h2>
                      <p className="text-gray-500 text-base leading-relaxed">
                        {recipe.description}
                      </p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button 
                        onClick={() => toggleSave(recipe.id)}
                        className="border-2 border-red-500 rounded-lg p-2 hover:bg-red-50 transition-colors"
                      >
                        <Heart 
                          size={20} 
                          className="text-red-500"
                          fill={savedRecipes.includes(recipe.id) ? '#E63946' : 'none'} 
                        />
                      </button>
                      <button className="border-2 border-gray-400 rounded-lg p-2 hover:bg-gray-50 transition-colors">
                        <Share2 size={20} className="text-gray-400" />
                      </button>
                      <button className="border-2 border-gray-400 rounded-lg p-2 hover:bg-gray-50 transition-colors">
                        <Printer size={20} className="text-gray-400" />
                      </button>
                    </div>
                  </div>

                  {/* Recipe Stats */}
                  <div className="flex gap-8 mb-5 pb-5 border-b border-gray-200">
                    <div className="flex items-center gap-2">
                      <Clock size={18} className="text-amber-700" />
                      <span className="text-gray-800 font-semibold">{recipe.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={18} className="text-amber-700" />
                      <span className="text-gray-800 font-semibold">{recipe.servings} servings</span>
                    </div>
                    <div>
                      <span className="text-gray-800 font-semibold">Difficulty: </span>
                      <span className={`font-semibold ${recipe.difficulty === 'Easy' ? 'text-green-600' : 'text-orange-500'}`}>
                        {recipe.difficulty}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-800 font-semibold">{recipe.calories} cal/serving</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex gap-3 mb-6">
                    {recipe.tags.map(tag => (
                      <span key={tag} className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Ingredients & Steps */}
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Ingredients */}
                    <div>
                      <h3 className="text-gray-800 text-xl font-bold mb-3">Ingredients</h3>
                      <ul className="text-gray-800 text-sm leading-relaxed list-disc pl-5 space-y-1">
                        {(expandedIngredients.includes(recipe.id) ? recipe.ingredients : recipe.ingredients.slice(0, 5)).map((ingredient, idx) => (
                          <li key={idx}>{ingredient}</li>
                        ))}
                      </ul>
                      {recipe.ingredients.length > 5 && (
                        <button 
                          onClick={() => toggleIngredients(recipe.id)}
                          className="text-orange-500 font-semibold text-sm mt-2 hover:text-orange-600 transition-colors"
                        >
                          {expandedIngredients.includes(recipe.id) 
                            ? 'Show less' 
                            : `+ ${recipe.ingredients.length - 5} more`}
                        </button>
                      )}
                    </div>

                    {/* Steps Preview */}
                    <div>
                      <h3 className="text-gray-800 text-xl font-bold mb-3">Cooking Steps</h3>
                      <ol className="text-gray-800 text-sm leading-relaxed list-decimal pl-5 space-y-1">
                        {(expandedSteps.includes(recipe.id) ? recipe.steps : recipe.steps.slice(0, 3)).map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                      {recipe.steps.length > 3 && (
                        <button 
                          onClick={() => toggleSteps(recipe.id)}
                          className="text-orange-500 font-semibold text-sm mt-2 hover:text-orange-600 transition-colors"
                        >
                          {expandedSteps.includes(recipe.id) 
                            ? 'Show less' 
                            : `+ ${recipe.steps.length - 3} more steps`}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Action Button */}
                  <button className="bg-red-500 text-white w-full py-4 rounded-xl font-bold text-lg mt-6 hover:bg-red-600 transition-colors">
                    View Full Recipe
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Generate More Button */}
        <div className="text-center mt-12 pb-8">
          <button className="bg-green-800 text-white px-12 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-green-700 transition-colors">
            Generate More Recipes
          </button>
        </div>
      </div>
    </div>
  );
}