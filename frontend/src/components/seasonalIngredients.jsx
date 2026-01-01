import React, { useState } from 'react';
import { ChefHat, Leaf, Calendar, TrendingUp, ShoppingBag, Info, Heart, Search, Filter } from 'lucide-react';

export default function SeasonalIngredientsPage() {
  const [selectedMonth, setSelectedMonth] = useState('december');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedIngredient, setSelectedIngredient] = useState(null);
  const [savedIngredients, setSavedIngredients] = useState([]);

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const categories = ['all', 'vegetables', 'fruits', 'herbs', 'proteins'];

  const seasonalIngredients = {
    december: [
      {
        id: 1,
        name: 'Brussels Sprouts',
        category: 'vegetables',
        image: 'bg-green-600',
        peak: 'Dec - Feb',
        price: 'Low',
        nutrition: { calories: 43, protein: '3.4g', fiber: '3.8g', vitaminC: '85mg' },
        benefits: ['High in Vitamin C', 'Rich in antioxidants', 'Supports digestive health'],
        buyingTips: [
          'Choose bright green, firm sprouts',
          'Avoid yellowing or wilted leaves',
          'Smaller sprouts are sweeter and more tender'
        ],
        recipes: ['Roasted Brussels with Bacon', 'Maple Glazed Brussels', 'Brussels Sprouts Salad']
      },
      {
        id: 2,
        name: 'Butternut Squash',
        category: 'vegetables',
        image: 'bg-orange-600',
        peak: 'Oct - Feb',
        price: 'Low',
        nutrition: { calories: 45, protein: '1g', fiber: '2g', vitaminA: '11155 IU' },
        benefits: ['Excellent source of Vitamin A', 'Supports immune system', 'Anti-inflammatory properties'],
        buyingTips: [
          'Look for hard, heavy squash',
          'Avoid soft spots or cracks',
          'Tan color indicates ripeness'
        ],
        recipes: ['Butternut Squash Soup', 'Roasted Butternut Pasta', 'Squash Risotto']
      },
      {
        id: 3,
        name: 'Cranberries',
        category: 'fruits',
        image: 'bg-red-600',
        peak: 'Oct - Dec',
        price: 'Medium',
        nutrition: { calories: 46, protein: '0.4g', fiber: '4.6g', vitaminC: '13.3mg' },
        benefits: ['Urinary tract health', 'High in antioxidants', 'Heart healthy'],
        buyingTips: [
          'Choose firm, plump berries',
          'Avoid shriveled or soft cranberries',
          'Fresh cranberries should bounce'
        ],
        recipes: ['Cranberry Sauce', 'Cranberry Orange Bread', 'Cranberry Salad']
      },
      {
        id: 4,
        name: 'Pomegranate',
        category: 'fruits',
        image: 'bg-pink-600',
        peak: 'Oct - Jan',
        price: 'Medium',
        nutrition: { calories: 83, protein: '1.7g', fiber: '4g', vitaminC: '10.2mg' },
        benefits: ['Rich in antioxidants', 'Anti-inflammatory', 'Supports heart health'],
        buyingTips: [
          'Select heavy fruits for their size',
          'Skin should be firm and uncracked',
          'Deeper color indicates more flavor'
        ],
        recipes: ['Pomegranate Salad', 'Pomegranate Glazed Chicken', 'Pomegranate Smoothie']
      },
      {
        id: 5,
        name: 'Kale',
        category: 'vegetables',
        image: 'bg-emerald-700',
        peak: 'Nov - Mar',
        price: 'Low',
        nutrition: { calories: 33, protein: '2.9g', fiber: '2.6g', vitaminK: '547μg' },
        benefits: ['Extremely nutrient-dense', 'High in antioxidants', 'Supports bone health'],
        buyingTips: [
          'Choose dark, crisp leaves',
          'Avoid brown edges or yellowing',
          'Smaller leaves are more tender'
        ],
        recipes: ['Kale Caesar Salad', 'Kale Chips', 'Tuscan Kale Soup']
      },
      {
        id: 6,
        name: 'Rosemary',
        category: 'herbs',
        image: 'bg-teal-700',
        peak: 'Year-round (peak winter)',
        price: 'Low',
        nutrition: { calories: 131, protein: '3.3g', fiber: '14.1g', iron: '6.7mg' },
        benefits: ['Improves digestion', 'Boosts memory', 'Anti-inflammatory'],
        buyingTips: [
          'Look for vibrant green needles',
          'Avoid dried or brown sprigs',
          'Fresh rosemary should be fragrant'
        ],
        recipes: ['Rosemary Roasted Potatoes', 'Rosemary Focaccia', 'Herb-Crusted Lamb']
      },
      {
        id: 7,
        name: 'Winter Citrus',
        category: 'fruits',
        image: 'bg-yellow-500',
        peak: 'Nov - Mar',
        price: 'Low',
        nutrition: { calories: 47, protein: '0.9g', fiber: '2.4g', vitaminC: '53.2mg' },
        benefits: ['Boosts immune system', 'High in Vitamin C', 'Improves skin health'],
        buyingTips: [
          'Choose heavy fruits for size',
          'Skin should be firm and smooth',
          'Avoid soft spots or mold'
        ],
        recipes: ['Citrus Salad', 'Orange Chicken', 'Lemon Tart']
      },
      {
        id: 8,
        name: 'Wild Salmon',
        category: 'proteins',
        image: 'bg-pink-500',
        peak: 'Dec - Feb',
        price: 'High',
        nutrition: { calories: 206, protein: '22g', fat: '13g', omega3: '2.3g' },
        benefits: ['Rich in Omega-3', 'High quality protein', 'Supports brain health'],
        buyingTips: [
          'Look for bright, firm flesh',
          'Should smell fresh, not fishy',
          'Wild-caught is more nutritious'
        ],
        recipes: ['Grilled Salmon', 'Salmon Teriyaki', 'Baked Lemon Salmon']
      }
    ]
  };

  const filteredIngredients = seasonalIngredients[selectedMonth].filter(
    ing => selectedCategory === 'all' || ing.category === selectedCategory
  );

  const toggleSave = (id) => {
    setSavedIngredients(prev =>
      prev.includes(id) ? prev.filter(ingId => ingId !== id) : [...prev, id]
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

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-emerald-600 to-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center gap-4 mb-6">
            <Leaf size={48} />
            <h1 className="text-5xl font-bold">Seasonal Ingredients</h1>
          </div>
          <p className="text-2xl text-green-50 max-w-3xl mb-8">
            Discover what ingredients are fresh and in season this month. Cook with the best quality produce!
          </p>
          
          <div className="grid grid-cols-4 gap-6">
            {[
              { icon: Calendar, text: 'Monthly ingredient lists', color: 'bg-green-500' },
              { icon: ChefHat, text: 'Seasonal recipe suggestions', color: 'bg-emerald-500' },
              { icon: TrendingUp, text: 'Nutritional information', color: 'bg-teal-500' },
              { icon: ShoppingBag, text: 'Best buying tips', color: 'bg-cyan-500' }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-4 hover:bg-opacity-20 transition-all">
                <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-3`}>
                  <feature.icon size={24} />
                </div>
                <span className="text-sm font-semibold">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Month Selector */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Calendar size={24} className="text-green-600" />
            <h2 className="text-2xl font-bold text-gray-800">Select Month</h2>
          </div>
          <div className="grid grid-cols-6 md:grid-cols-12 gap-3">
            {months.map((month, idx) => (
              <button
                key={month}
                onClick={() => setSelectedMonth(month.toLowerCase())}
                disabled={month.toLowerCase() !== 'december'}
                className={`py-3 px-2 rounded-xl font-semibold text-sm transition-all ${
                  selectedMonth === month.toLowerCase()
                    ? 'bg-green-800 text-white shadow-lg'
                    : month.toLowerCase() === 'december'
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    : 'bg-gray-50 text-gray-400 cursor-not-allowed'
                }`}
              >
                {month.slice(0, 3)}
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-4 flex items-center gap-2">
            <Info size={16} />
            Currently showing ingredients for December 2024
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Filter size={20} className="text-gray-600" />
              <span className="font-semibold text-gray-800">Filter by Category:</span>
              <div className="flex gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg font-semibold capitalize transition-colors ${
                      selectedCategory === cat
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="text-sm text-gray-600">
              <strong>{filteredIngredients.length}</strong> ingredients
            </div>
          </div>
        </div>

        {/* Ingredients Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredIngredients.map(ingredient => (
            <div
              key={ingredient.id}
              onClick={() => setSelectedIngredient(ingredient)}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className={`${ingredient.image} h-48 flex items-center justify-center relative`}>
                <Leaf size={80} className="text-white opacity-30" />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSave(ingredient.id);
                  }}
                  className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:scale-110 transition-transform"
                >
                  <Heart
                    size={20}
                    className="text-red-500"
                    fill={savedIngredients.includes(ingredient.id) ? '#EF4444' : 'none'}
                  />
                </button>
              </div>
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 group-hover:text-green-700 transition-colors">
                      {ingredient.name}
                    </h3>
                    <span className="text-sm text-gray-500 capitalize">{ingredient.category}</span>
                  </div>
                </div>

                <div className="flex gap-3 mb-4">
                  <div className="bg-green-50 px-3 py-1 rounded-full">
                    <span className="text-xs font-semibold text-green-700">Peak: {ingredient.peak}</span>
                  </div>
                  <div className={`px-3 py-1 rounded-full ${
                    ingredient.price === 'Low' ? 'bg-blue-50 text-blue-700' :
                    ingredient.price === 'Medium' ? 'bg-yellow-50 text-yellow-700' :
                    'bg-red-50 text-red-700'
                  }`}>
                    <span className="text-xs font-semibold">${ingredient.price}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  {Object.entries(ingredient.nutrition).slice(0, 2).map(([key, value]) => (
                    <div key={key} className="bg-gray-50 p-2 rounded-lg">
                      <div className="text-xs text-gray-500 capitalize">{key}</div>
                      <div className="text-sm font-bold text-gray-800">{value}</div>
                    </div>
                  ))}
                </div>

                <button className="w-full bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ingredient Detail Modal */}
      {selectedIngredient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className={`${selectedIngredient.image} h-64 flex items-center justify-center relative`}>
              <Leaf size={120} className="text-white opacity-40" />
              <button
                onClick={() => setSelectedIngredient(null)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
              >
                <span className="text-2xl">×</span>
              </button>
            </div>

            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-4xl font-bold text-gray-800 mb-2">{selectedIngredient.name}</h2>
                  <div className="flex gap-3">
                    <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
                      Peak: {selectedIngredient.peak}
                    </span>
                    <span className="bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-semibold capitalize">
                      {selectedIngredient.category}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => toggleSave(selectedIngredient.id)}
                  className="bg-red-50 rounded-full p-3 hover:bg-red-100 transition-colors"
                >
                  <Heart
                    size={28}
                    className="text-red-500"
                    fill={savedIngredients.includes(selectedIngredient.id) ? '#EF4444' : 'none'}
                  />
                </button>
              </div>

              {/* Nutrition Facts */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <TrendingUp size={24} className="text-green-600" />
                  Nutrition Facts (per 100g)
                </h3>
                <div className="grid grid-cols-4 gap-4">
                  {Object.entries(selectedIngredient.nutrition).map(([key, value]) => (
                    <div key={key} className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl text-center">
                      <div className="text-sm text-gray-600 capitalize mb-1">{key}</div>
                      <div className="text-2xl font-bold text-green-800">{value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Health Benefits */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Heart size={24} className="text-red-500" />
                  Health Benefits
                </h3>
                <div className="grid gap-3">
                  {selectedIngredient.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-red-50 p-4 rounded-xl">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span className="text-gray-700 font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Buying Tips */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <ShoppingBag size={24} className="text-orange-500" />
                  Buying Tips
                </h3>
                <div className="grid gap-3">
                  {selectedIngredient.buyingTips.map((tip, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-orange-50 p-4 rounded-xl">
                      <span className="text-orange-500 font-bold text-lg">✓</span>
                      <span className="text-gray-700 font-medium">{tip}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recipe Suggestions */}
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <ChefHat size={24} className="text-purple-500" />
                  Recipe Suggestions
                </h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {selectedIngredient.recipes.map((recipe, idx) => (
                    <div key={idx} className="bg-purple-50 p-4 rounded-xl text-center hover:bg-purple-100 transition-colors cursor-pointer">
                      <span className="text-purple-800 font-semibold">{recipe}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full mt-8 bg-green-800 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-colors">
                Find Recipes with {selectedIngredient.name}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}