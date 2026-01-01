import React, { useState } from 'react';
import { ChefHat, Calendar, ShoppingCart, TrendingUp, Plus, X, Edit2, Trash2, Check } from 'lucide-react';

export default function MealPlannerPage() {
  const [selectedDay, setSelectedDay] = useState('monday');
  const [mealPlans, setMealPlans] = useState({
    monday: {
      breakfast: { name: 'Avocado Toast', calories: 320, time: '10 min' },
      lunch: { name: 'Caesar Salad', calories: 450, time: '15 min' },
      dinner: null
    },
    tuesday: {
      breakfast: { name: 'Greek Yogurt Bowl', calories: 280, time: '5 min' },
      lunch: null,
      dinner: { name: 'Grilled Salmon', calories: 520, time: '30 min' }
    },
    wednesday: {
      breakfast: null,
      lunch: { name: 'Chicken Wrap', calories: 480, time: '20 min' },
      dinner: null
    },
    thursday: { breakfast: null, lunch: null, dinner: null },
    friday: { breakfast: null, lunch: null, dinner: null },
    saturday: { breakfast: null, lunch: null, dinner: null },
    sunday: { breakfast: null, lunch: null, dinner: null }
  });
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState(null);

  const days = [
    { id: 'monday', label: 'Mon', full: 'Monday' },
    { id: 'tuesday', label: 'Tue', full: 'Tuesday' },
    { id: 'wednesday', label: 'Wed', full: 'Wednesday' },
    { id: 'thursday', label: 'Thu', full: 'Thursday' },
    { id: 'friday', label: 'Fri', full: 'Friday' },
    { id: 'saturday', label: 'Sat', full: 'Saturday' },
    { id: 'sunday', label: 'Sun', full: 'Sunday' }
  ];

  const mealTypes = ['breakfast', 'lunch', 'dinner'];

  const suggestedRecipes = [
    { name: 'Mediterranean Bowl', calories: 420, time: '25 min', tags: ['Healthy', 'Vegetarian'] },
    { name: 'Chicken Stir Fry', calories: 380, time: '20 min', tags: ['High Protein', 'Quick'] },
    { name: 'Pasta Primavera', calories: 450, time: '30 min', tags: ['Italian', 'Vegetarian'] },
    { name: 'Beef Tacos', calories: 520, time: '35 min', tags: ['Mexican', 'High Protein'] }
  ];

  const groceryList = [
    { category: 'Produce', items: ['Avocado (2)', 'Tomatoes (4)', 'Lettuce (1 head)', 'Cucumber (2)'] },
    { category: 'Protein', items: ['Chicken breast (500g)', 'Salmon fillet (400g)', 'Greek yogurt (500g)'] },
    { category: 'Grains', items: ['Whole wheat bread (1 loaf)', 'Brown rice (1 bag)'] },
    { category: 'Dairy', items: ['Parmesan cheese (200g)', 'Butter (1 pack)'] }
  ];

  const weeklyNutrition = {
    totalCalories: 3850,
    avgCaloriesPerDay: 550,
    protein: 245,
    carbs: 420,
    fat: 165
  };

  const openAddModal = (day, mealType) => {
    setSelectedDay(day);
    setSelectedMeal(mealType);
    setShowAddModal(true);
  };

  const addMeal = (recipe) => {
    setMealPlans(prev => ({
      ...prev,
      [selectedDay]: {
        ...prev[selectedDay],
        [selectedMeal]: { name: recipe.name, calories: recipe.calories, time: recipe.time }
      }
    }));
    setShowAddModal(false);
  };

  const removeMeal = (day, mealType) => {
    setMealPlans(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [mealType]: null
      }
    }));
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

      {/* Page Header */}
      <div className="bg-gradient-to-r from-green-700 to-green-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center gap-3 mb-4">
            <Calendar size={40} />
            <h1 className="text-4xl font-bold">Meal Planner Tool</h1>
          </div>
          <p className="text-xl text-green-100 max-w-3xl">
            Plan your meals for the week ahead with our intuitive meal planning tool. Save time and reduce food waste.
          </p>
          <div className="grid grid-cols-4 gap-6 mt-8">
            {[
              { icon: Calendar, text: 'Weekly meal calendar' },
              { icon: Plus, text: 'Drag and drop interface' },
              { icon: ShoppingCart, text: 'Automatic grocery list' },
              { icon: TrendingUp, text: 'Nutrition tracking' }
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                  <feature.icon size={20} />
                </div>
                <span className="text-sm font-semibold">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid lg:grid-cols-[1fr_350px] gap-8">
          {/* Main Calendar Section */}
          <div>
            {/* Week Navigation */}
            <div className="bg-white rounded-2xl shadow-lg mb-6 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-800">Week of Dec 28 - Jan 3</h2>
                <button className="bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
                  This Week
                </button>
              </div>
              
              {/* Day Tabs */}
              <div className="grid grid-cols-7 gap-2">
                {days.map(day => (
                  <button
                    key={day.id}
                    onClick={() => setSelectedDay(day.id)}
                    className={`py-3 px-2 rounded-lg font-semibold transition-colors ${
                      selectedDay === day.id
                        ? 'bg-green-800 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <div className="text-xs opacity-75">{day.label}</div>
                    <div className="text-sm">{day.id === 'monday' ? '29' : day.id === 'tuesday' ? '30' : day.id === 'wednesday' ? '31' : day.id === 'thursday' ? '1' : day.id === 'friday' ? '2' : day.id === 'saturday' ? '3' : '4'}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Meal Cards for Selected Day */}
            <div className="space-y-4">
              {mealTypes.map(mealType => (
                <div key={mealType} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 px-6 py-4">
                    <h3 className="text-white text-xl font-bold capitalize">{mealType}</h3>
                  </div>
                  
                  {mealPlans[selectedDay][mealType] ? (
                    <div className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="text-gray-800 text-lg font-bold mb-2">
                            {mealPlans[selectedDay][mealType].name}
                          </h4>
                          <div className="flex gap-4 text-sm text-gray-600">
                            <span className="font-semibold">{mealPlans[selectedDay][mealType].calories} cal</span>
                            <span>⏱️ {mealPlans[selectedDay][mealType].time}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 text-gray-500 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors">
                            <Edit2 size={18} />
                          </button>
                          <button 
                            onClick={() => removeMeal(selectedDay, mealType)}
                            className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => openAddModal(selectedDay, mealType)}
                      className="w-full p-8 flex flex-col items-center justify-center text-gray-400 hover:text-orange-500 hover:bg-gray-50 transition-colors group"
                    >
                      <div className="w-16 h-16 border-2 border-dashed border-gray-300 group-hover:border-orange-500 rounded-full flex items-center justify-center mb-3 transition-colors">
                        <Plus size={28} />
                      </div>
                      <span className="font-semibold">Add {mealType}</span>
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="mt-6 flex gap-4">
              <button className="flex-1 bg-green-800 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition-colors">
                Save Meal Plan
              </button>
              <button className="flex-1 bg-white text-gray-800 py-4 rounded-xl font-bold border-2 border-gray-300 hover:bg-gray-50 transition-colors">
                Clear Week
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Weekly Nutrition */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp size={24} className="text-green-600" />
                <h3 className="text-xl font-bold text-gray-800">Weekly Nutrition</h3>
              </div>
              
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-xl">
                  <div className="text-sm text-gray-600 mb-1">Total Calories</div>
                  <div className="text-3xl font-bold text-green-800">{weeklyNutrition.totalCalories}</div>
                  <div className="text-xs text-gray-500 mt-1">Avg {weeklyNutrition.avgCaloriesPerDay}/day</div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-blue-50 p-3 rounded-lg text-center">
                    <div className="text-xs text-gray-600 mb-1">Protein</div>
                    <div className="text-xl font-bold text-blue-600">{weeklyNutrition.protein}g</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg text-center">
                    <div className="text-xs text-gray-600 mb-1">Carbs</div>
                    <div className="text-xl font-bold text-orange-600">{weeklyNutrition.carbs}g</div>
                  </div>
                  <div className="bg-yellow-50 p-3 rounded-lg text-center">
                    <div className="text-xs text-gray-600 mb-1">Fat</div>
                    <div className="text-xl font-bold text-yellow-600">{weeklyNutrition.fat}g</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Grocery List */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <ShoppingCart size={24} className="text-orange-500" />
                  <h3 className="text-xl font-bold text-gray-800">Grocery List</h3>
                </div>
                <button className="text-orange-500 font-semibold text-sm hover:text-orange-600">
                  Export
                </button>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {groceryList.map((category, idx) => (
                  <div key={idx}>
                    <h4 className="font-bold text-gray-700 mb-2 text-sm">{category.category}</h4>
                    <div className="space-y-2">
                      {category.items.map((item, itemIdx) => (
                        <label key={itemIdx} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                          <input type="checkbox" className="w-4 h-4 text-green-600 rounded" />
                          <span className="text-gray-700 text-sm">{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-4 bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition-colors">
                Generate Full List
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add Meal Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-gray-800 capitalize">
                Add {selectedMeal} for {days.find(d => d.id === selectedDay)?.full}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-500 hover:text-gray-800 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              <h4 className="font-bold text-gray-700 mb-4">Suggested Recipes</h4>
              <div className="grid gap-4">
                {suggestedRecipes.map((recipe, idx) => (
                  <div
                    key={idx}
                    className="border-2 border-gray-200 rounded-xl p-4 hover:border-orange-500 transition-colors cursor-pointer"
                    onClick={() => addMeal(recipe)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h5 className="font-bold text-gray-800 text-lg">{recipe.name}</h5>
                      <button className="text-orange-500 font-semibold text-sm hover:text-orange-600">
                        Add
                      </button>
                    </div>
                    <div className="flex gap-4 text-sm text-gray-600 mb-3">
                      <span className="font-semibold">{recipe.calories} cal</span>
                      <span>⏱️ {recipe.time}</span>
                    </div>
                    <div className="flex gap-2">
                      {recipe.tags.map(tag => (
                        <span key={tag} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-6 bg-green-800 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors">
                Browse All Recipes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}