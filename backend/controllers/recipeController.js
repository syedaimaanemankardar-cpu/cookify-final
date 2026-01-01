const axios = require("axios");

exports.generateRecipe = async (req, res) => {
  try {
    const { ingredients } = req.body;

    // ✅ Validate input
    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ error: "Invalid ingredients format" });
    }

    // 1️⃣ Find recipe by ingredients
    const searchRes = await axios.get(
      "https://api.spoonacular.com/recipes/findByIngredients",
      {
        params: {
          ingredients: ingredients.join(","),
          number: 1,
          apiKey: process.env.SPOONACULAR_API_KEY,
        },
      }
    );

    if (!Array.isArray(searchRes.data) || searchRes.data.length === 0) {
      return res.status(404).json({ error: "No recipe found" });
    }

    const recipeId = searchRes.data[0].id;

    // 2️⃣ Get full recipe information
    const recipeRes = await axios.get(
      `https://api.spoonacular.com/recipes/${recipeId}/information`,
      {
        params: { apiKey: process.env.SPOONACULAR_API_KEY },
      }
    );

    const recipe = recipeRes.data;

    // 3️⃣ Extract ALL instruction steps correctly
    const steps =
      Array.isArray(recipe.analyzedInstructions)
        ? recipe.analyzedInstructions.flatMap((instruction) =>
            Array.isArray(instruction.steps)
              ? instruction.steps.map((s) => s.step)
              : []
          )
        : [];

    // 4️⃣ Format final recipe safely
    const formattedRecipe = {
      title: recipe.title || "Untitled Recipe",
      cookingTime: recipe.readyInMinutes
        ? `${recipe.readyInMinutes} minutes`
        : "N/A",
      ingredients: Array.isArray(recipe.extendedIngredients)
        ? recipe.extendedIngredients.map((i) => i.original)
        : [],
      steps: steps.length > 0 ? steps : ["Instructions not available"],
    };

    // 5️⃣ Final structure guarantee
    if (
      !formattedRecipe.title ||
      !Array.isArray(formattedRecipe.ingredients) ||
      !Array.isArray(formattedRecipe.steps)
    ) {
      return res.status(500).json({ error: "Invalid recipe format" });
    }

    res.json(formattedRecipe);
  } catch (error) {
    console.error(
      "SPOONACULAR ERROR:",
      error.response?.data || error.message
    );

    // ✅ Safe fallback (same structure as frontend expects)
    res.status(500).json({
      title: "Fallback Recipe",
      cookingTime: "20 minutes",
      ingredients: Array.isArray(req.body.ingredients)
        ? req.body.ingredients
        : [],
      steps: ["Cook ingredients together and serve hot."],
    });
  }
};
