import React, { useState } from 'react';
import { ChefHat, Clock, Users, Heart, ArrowLeft, Share2, Printer, ChevronRight, Star, MessageCircle } from 'lucide-react';

export default function SingleRecipePage() {
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('ingredients');
  const [servings, setServings] = useState(4);
  const [checkedSteps, setCheckedSteps] = useState([]);
  const [rating, setRating] = useState(0);

  const recipe = {
    title: "Mediterranean Chicken Rice Bowl",
    description: "A vibrant one-pot meal featuring tender chicken, fluffy rice, and juicy tomatoes with Mediterranean herbs and spices. Perfect for a weeknight dinner!",
    time: "35 min",
    prepTime: "10 min",
    cookTime: "25 min",
    servings: 4,
    difficulty: "Easy",
    calories: 420,
    protein: 32,
    carbs: 48,
    fat: 12,
    rating: 4.5,
    reviews: 127,
    author: "Chef Maria",
    datePosted: "Dec 15, 2024",
    bgColor: "bg-red-500",
    tags: ["High Protein", "One-Pot", "Mediterranean", "Healthy"],
    ingredients: [
      { item: "chicken breast, diced", amount: "500g" },
      { item: "basmati rice", amount: "2 cups" },
      { item: "large tomatoes, chopped", amount: "4" },
      { item: "onion, diced", amount: "1" },
      { item: "garlic cloves, minced", amount: "3" },
      { item: "chicken broth", amount: "2 cups" },
      { item: "olive oil", amount: "2 tbsp" },
      { item: "dried oregano", amount: "1 tsp" },
      { item: "salt and pepper", amount: "to taste" },
      { item: "fresh parsley, chopped", amount: "1/4 cup" },
      { item: "lemon wedges", amount: "for serving" }
    ],
    steps: [
      "Heat olive oil in a large pan over medium-high heat. Make sure the pan is hot before adding ingredients.",
      "Season diced chicken breast with salt, pepper, and oregano. Cook until golden brown on all sides, about 5-6 minutes. Remove and set aside.",
      "In the same pan, add diced onion and sauté for 2-3 minutes until translucent and fragrant.",
      "Add minced garlic and cook for another 30 seconds, stirring constantly to prevent burning.",
      "Stir in the basmati rice and coat well with the oil mixture for about 1 minute.",
      "Add chopped tomatoes and chicken broth. Bring the mixture to a rolling boil.",
      "Return the cooked chicken to the pan. Reduce heat to low, cover with a tight-fitting lid, and simmer for 20 minutes.",
      "After 20 minutes, check if rice is tender and has absorbed all liquid. Fluff with a fork.",
      "Garnish with fresh chopped parsley and serve hot with lemon wedges on the side."
    ],
    tips: [
      "Use day-old rice for a less sticky texture",
      "You can substitute chicken with tofu for a vegetarian version",
      "Add bell peppers for extra color and nutrition",
      "Store leftovers in an airtight container for up to 3 days"
    ],
    nutritionPerServing: {
      calories: 420,
      protein: "32g",
      carbs: "48g",
      fat: "12g",
      fiber: "3g",
      sodium: "580mg"
    }
  };

  const toggleStep = (index) => {
    setCheckedSteps(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const adjustServings = (change) => {
    const newServings = servings + change;
    if (newServings > 0 && newServings <= 12) {
      setServings(newServings);
    }
  };

  const getAdjustedAmount = (amount) => {
    const multiplier = servings / recipe.servings;
    const numMatch = amount.match(/[\d.]+/);
    if (numMatch) {
      const num = parseFloat(numMatch[0]);
      const adjusted = (num * multiplier).toFixed(1);
      return amount.replace(numMatch[0], adjusted);
    }
    return amount;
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

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <a href="#" className="hover:text-green-800">Home</a>
            <ChevronRight size={16} />
            <a href="#" className="hover:text-green-800">Recipes</a>
            <ChevronRight size={16} />
            <span className="text-gray-800 font-semibold">{recipe.title}</span>
          </div>
        </div>
      </div>

      {/* Recipe Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid lg:grid-cols-[1fr_400px] gap-8">
          {/* Main Content */}
          <div>
            {/* Recipe Header */}
            <div className="bg-white rounded-2xl p-8 mb-6 shadow-lg">
              <button className="flex items-center gap-2 text-green-800 font-semibold mb-4 hover:text-green-600 transition-colors">
                <ArrowLeft size={20} /> Back to Recipes
              </button>
              
              <h1 className="text-gray-800 text-4xl font-bold mb-3">{recipe.title}</h1>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">{recipe.description}</p>

              {/* Author & Date */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {recipe.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">{recipe.author}</div>
                    <div className="text-sm text-gray-500">{recipe.datePosted}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star
                        key={star}
                        size={20}
                        className={star <= recipe.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}
                      />
                    ))}
                  </div>
                  <span className="text-gray-600 font-semibold">{recipe.rating}</span>
                  <span className="text-gray-500 text-sm">({recipe.reviews} reviews)</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {recipe.tags.map(tag => (
                  <span key={tag} className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Recipe Stats */}
              <div className="grid grid-cols-4 gap-4 p-6 bg-gray-50 rounded-xl">
                <div className="text-center">
                  <Clock size={24} className="text-orange-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-800">{recipe.time}</div>
                  <div className="text-sm text-gray-500">Total Time</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">{recipe.prepTime}</div>
                  <div className="text-sm text-gray-500">Prep Time</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">{recipe.cookTime}</div>
                  <div className="text-sm text-gray-500">Cook Time</div>
                </div>
                <div className="text-center">
                  <Users size={24} className="text-orange-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-800">{recipe.servings}</div>
                  <div className="text-sm text-gray-500">Servings</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6">
                <button 
                  onClick={() => setSaved(!saved)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-colors ${
                    saved ? 'bg-red-500 text-white' : 'bg-red-50 text-red-500 hover:bg-red-100'
                  }`}
                >
                  <Heart size={20} fill={saved ? 'white' : 'none'} />
                  {saved ? 'Saved' : 'Save Recipe'}
                </button>
                <button className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
                  <Share2 size={20} />
                  Share
                </button>
                <button className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
                  <Printer size={20} />
                  Print
                </button>
              </div>
            </div>

            {/* Recipe Image */}
            <div className={`${recipe.bgColor} rounded-2xl h-96 flex items-center justify-center mb-6 shadow-lg`}>
              <ChefHat size={150} className="text-white" strokeWidth={1.5} />
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="flex border-b border-gray-200">
                {['ingredients', 'instructions', 'tips'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-4 px-6 font-semibold capitalize transition-colors ${
                      activeTab === tab
                        ? 'text-green-800 border-b-4 border-green-800 bg-green-50'
                        : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-8">
                {/* Ingredients Tab */}
                {activeTab === 'ingredients' && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold text-gray-800">Ingredients</h2>
                      <div className="flex items-center gap-3">
                        <span className="text-gray-600 font-semibold">Servings:</span>
                        <button
                          onClick={() => adjustServings(-1)}
                          className="w-8 h-8 bg-gray-200 rounded-full font-bold hover:bg-gray-300 transition-colors"
                        >
                          -
                        </button>
                        <span className="text-xl font-bold text-gray-800 w-8 text-center">{servings}</span>
                        <button
                          onClick={() => adjustServings(1)}
                          className="w-8 h-8 bg-gray-200 rounded-full font-bold hover:bg-gray-300 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {recipe.ingredients.map((ing, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                          <span className="font-semibold text-gray-800 min-w-[80px]">
                            {getAdjustedAmount(ing.amount)}
                          </span>
                          <span className="text-gray-600">{ing.item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Instructions Tab */}
                {activeTab === 'instructions' && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Cooking Instructions</h2>
                    <div className="space-y-4">
                      {recipe.steps.map((step, idx) => (
                        <div
                          key={idx}
                          className={`flex gap-4 p-4 rounded-lg transition-colors ${
                            checkedSteps.includes(idx) ? 'bg-green-50 border-2 border-green-600' : 'bg-gray-50 hover:bg-gray-100'
                          }`}
                        >
                          <button
                            onClick={() => toggleStep(idx)}
                            className={`min-w-[32px] w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold transition-colors ${
                              checkedSteps.includes(idx)
                                ? 'bg-green-600 border-green-600 text-white'
                                : 'border-gray-300 text-gray-500 hover:border-green-600'
                            }`}
                          >
                            {checkedSteps.includes(idx) ? '✓' : idx + 1}
                          </button>
                          <p className={`text-gray-700 leading-relaxed flex-1 ${checkedSteps.includes(idx) ? 'line-through' : ''}`}>
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tips Tab */}
                {activeTab === 'tips' && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Chef's Tips</h2>
                    <div className="space-y-4">
                      {recipe.tips.map((tip, idx) => (
                        <div key={idx} className="flex gap-3 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-lg">
                          <span className="text-yellow-600 font-bold text-lg">💡</span>
                          <p className="text-gray-700 leading-relaxed">{tip}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Nutrition Facts */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Nutrition Facts</h3>
              <div className="text-sm text-gray-600 mb-4">Per Serving</div>
              <div className="space-y-3">
                {Object.entries(recipe.nutritionPerServing).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center pb-3 border-b border-gray-100 last:border-0">
                    <span className="text-gray-600 capitalize">{key}</span>
                    <span className="font-bold text-gray-800">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Rate Recipe */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Rate This Recipe</h3>
              <div className="flex gap-2 justify-center mb-4">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      size={32}
                      className={star <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}
                    />
                  </button>
                ))}
              </div>
              {rating > 0 && (
                <button className="w-full bg-green-800 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors">
                  Submit Rating
                </button>
              )}
            </div>

            {/* Comments */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <MessageCircle size={24} className="text-gray-600" />
                <h3 className="text-xl font-bold text-gray-800">Comments</h3>
                <span className="text-sm text-gray-500">({recipe.reviews})</span>
              </div>
              <button className="w-full bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition-colors">
                View All Comments
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}