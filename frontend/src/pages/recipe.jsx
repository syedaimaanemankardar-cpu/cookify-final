import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ChefHat,
  Clock,
  Users,
  Heart,
  ArrowLeft,
  Check,
} from "lucide-react";

export default function RecipeDisplay() {
  const location = useLocation();
  const navigate = useNavigate();

  // ingredients passed from dashboard
  const ingredients =
  location.state?.ingredients ||
  JSON.parse(localStorage.getItem("ingredients")) ||
  [];


  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [checkedSteps, setCheckedSteps] = useState([]);
  const [saved, setSaved] = useState(false);
  const [servings, setServings] = useState(2);

  // 🔴 FETCH RECIPE
  const fetchRecipe = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("http://localhost:5000/api/recipe/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients }),
      });

      if (!res.ok) throw new Error("Recipe generation failed");

      const data = await res.json();

      // 🔴 HARD GUARD AGAINST BAD BACKEND DATA
      if (
        !data ||
        !data.title ||
        !Array.isArray(data.ingredients) ||
        !Array.isArray(data.steps)
      ) {
        throw new Error("Invalid recipe format from backend");
      }

      setRecipe(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔴 RUN API ON PAGE LOAD
  useEffect(() => {
  if (!ingredients || ingredients.length === 0) {
    setError("No ingredients provided");
    return;
  }

  fetchRecipe();
}, [ingredients]);

  const toggleStep = (index) => {
    setCheckedSteps((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  // 🔴 LOADING STATE
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        Generating recipe...
      </div>
    );
  }

  // 🔴 ERROR STATE
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-red-600 text-xl">
        <p>{error}</p>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-green-700 text-white px-6 py-3 rounded-xl"
        >
          Go Back
        </button>
      </div>
    );
  }

  // 🔴 SAFETY CHECK
  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        No recipe to display
      </div>
    );
  }

  // ✅ MAIN UI
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8 max-w-4xl mx-auto">
      {/* Back */}
      <button
        onClick={() => navigate("/dashboard")}
        className="flex items-center gap-2 text-green-700 font-semibold mb-6"
      >
        <ArrowLeft size={20} /> Back to Dashboard
      </button>

      {/* Title */}
      <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
        <div className="flex justify-between items-start">
          <h1 className="text-4xl font-bold text-gray-800">
            {recipe.title}
          </h1>
          <button
            onClick={() => setSaved(!saved)}
            className={`p-3 rounded-xl ${
              saved ? "bg-red-500 text-white" : "bg-red-100 text-red-500"
            }`}
          >
            <Heart fill={saved ? "white" : "none"} />
          </button>
        </div>

        {/* Stats */}
        <div className="flex gap-8 mt-6 text-gray-700">
          <div className="flex items-center gap-2">
            <Clock /> {recipe.cookingTime || "20 mins"}
          </div>
          <div className="flex items-center gap-2">
            <Users /> {servings} servings
          </div>
        </div>
      </div>

      {/* Ingredients */}
      <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
        <h2 className="text-2xl font-bold mb-4">Ingredients</h2>
        <ul className="space-y-3">
          {recipe.ingredients.map((item, i) => (
            <li
              key={i}
              className="bg-green-50 px-4 py-3 rounded-xl"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Steps */}
      <div className="bg-white rounded-3xl shadow-xl p-8">
        <h2 className="text-2xl font-bold mb-4">Instructions</h2>
        <div className="space-y-4">
          {recipe.steps.map((step, i) => (
            <div
              key={i}
              className={`flex gap-4 p-4 rounded-xl ${
                checkedSteps.includes(i)
                  ? "bg-green-100 line-through"
                  : "bg-gray-100"
              }`}
            >
              <button
                onClick={() => toggleStep(i)}
                className="w-10 h-10 rounded-full bg-green-700 text-white font-bold"
              >
                {checkedSteps.includes(i) ? <Check /> : i + 1}
              </button>
              <p className="text-lg">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
