
import { useEffect, useState } from "react";

import api from "../services/api";
import { useAuth } from "../AuthContext";

function Recipes() {

  const { user, isAdmin, logout } = useAuth();

  const [recipes, setRecipes] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [mood, setMood] = useState("Comfort");
  const [prepTime, setPrepTime] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function fetchRecipes() {

    setLoading(true);
    setError("");

    try {

      const response = await api.get("/recipes");

      // Supports either an array or { data: [...] }
      const result = Array.isArray(response.data)
        ? response.data
        : response.data.data;

      setRecipes(Array.isArray(result) ? result : []);

    } catch (err) {

      if (err.response?.status === 401) {
        logout();
        return;
      }

      setError(
        err.response?.data?.message ||
        "Unable to load recipes."
      );

    } finally {

      setLoading(false);

    }
  }

  useEffect(() => {
    fetchRecipes();
  }, []);

  function resetForm() {

    setTitle("");
    setDescription("");
    setMood("Comfort");
    setPrepTime("");
    setImageUrl("");
    setIngredients("");
    setInstructions("");

    setEditingId(null);
  }

  async function handleSubmit(event) {

    event.preventDefault();

    setError("");
    setMessage("");

    if (
      !title.trim() ||
      !description.trim() ||
      !prepTime ||
      !ingredients.trim() ||
      !instructions.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    const recipeData = {
      title: title.trim(),
      description: description.trim(),
      mood,
      prep_time: Number(prepTime),
      image_url: imageUrl.trim(),
      ingredients: ingredients
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      instructions: instructions
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean)
    };

    if (
      !Number.isInteger(recipeData.prep_time) ||
      recipeData.prep_time <= 0
    ) {
      setError("Preparation time must be a positive whole number.");
      return;
    }

    if (
      recipeData.ingredients.length === 0 ||
      recipeData.instructions.length === 0
    ) {
      setError("Please enter at least one ingredient and instruction.");
      return;
    }

    setSaving(true);

    try {

      if (editingId !== null) {

        await api.put(
          `/recipes/${editingId}`,
          recipeData
        );

        setMessage("Recipe updated successfully.");

      } else {

        await api.post("/recipes", recipeData);

        setMessage("Recipe added successfully.");

      }

      resetForm();

      await fetchRecipes();

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Unable to save recipe."
      );

    } finally {

      setSaving(false);

    }
  }

  function handleEdit(recipe) {

    setEditingId(recipe.id);

    setTitle(recipe.title);
    setDescription(recipe.description);
    setMood(recipe.mood);
    setPrepTime(String(recipe.prep_time));
    setImageUrl(recipe.image_url || "");

    setIngredients(
      Array.isArray(recipe.ingredients)
        ? recipe.ingredients.join(", ")
        : ""
    );

    setInstructions(
      Array.isArray(recipe.instructions)
        ? recipe.instructions.join("\n")
        : ""
    );

    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  async function handleDelete(id) {

    const confirmed = window.confirm(
      "Are you sure you want to delete this recipe?"
    );

    if (!confirmed) {
      return;
    }

    setError("");
    setMessage("");

    try {

      await api.delete(`/recipes/${id}`);

      setMessage("Recipe deleted successfully.");

      if (editingId === id) {
        resetForm();
      }

      await fetchRecipes();

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Unable to delete recipe."
      );

    }
  }

  return (
    <div className="recipes-page">

      <h2>Explore Food_Mood Recipes</h2>

      <p>
        Welcome {user?.name || "Food Lover"}!
      </p>

      <p>
        Your role: {user?.role || "Guest"}
      </p>

      {isAdmin && (
        <section className="recipe-form">

          <h3>
            {editingId !== null
              ? "Update Recipe"
              : "Add New Recipe"}
          </h3>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Recipe title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <textarea
              placeholder="Recipe description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />

            <select
              value={mood}
              onChange={(e) => setMood(e.target.value)}
            >
              <option value="Comfort">Comfort</option>
              <option value="Happy">Happy</option>
              <option value="Energetic">Energetic</option>
              <option value="Relaxed">Relaxed</option>
            </select>

            <input
              type="number"
              placeholder="Preparation time in minutes"
              value={prepTime}
              onChange={(e) => setPrepTime(e.target.value)}
              min="1"
              required
            />

            <input
              type="text"
              placeholder="Image URL (optional)"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />

            <textarea
              placeholder="Ingredients separated by commas"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              required
            />

            <textarea
              placeholder="Instructions (one step per line)"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              required
            />

            <button type="submit" disabled={saving}>
              {saving
                ? "Saving..."
                : editingId !== null
                  ? "Update Recipe"
                  : "Add Recipe"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
              >
                Cancel Edit
              </button>
            )}

          </form>

        </section>
      )}

      {message && (
        <p className="message success">{message}</p>
      )}

      {error && (
        <p className="message error">{error}</p>
      )}

      <section className="recipe-list">

        <h3>Available Recipes</h3>

        {loading && <p>Loading recipes...</p>}

        {!loading && recipes.length === 0 && (
          <p>No recipes found.</p>
        )}

        <div className="recipe-grid">

          {recipes.map((recipe) => (

            <div className="recipe-card" key={recipe.id}>

              {recipe.image_url && (
                <img
                  src={recipe.image_url}
                  alt={recipe.title}
                />
              )}

              <h3>{recipe.title}</h3>

              <p>{recipe.description}</p>

              <p>
                <strong>Mood:</strong> {recipe.mood}
              </p>

              <p>
                <strong>Preparation time:</strong>{" "}
                {recipe.prep_time} minutes
              </p>

              <h4>Ingredients</h4>

              <ul>
                {Array.isArray(recipe.ingredients) &&
                  recipe.ingredients.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
              </ul>

              <h4>Instructions</h4>

              <ol>
                {Array.isArray(recipe.instructions) &&
                  recipe.instructions.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
              </ol>

              {isAdmin && (
                <div className="recipe-actions">

                  <button onClick={() => handleEdit(recipe)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(recipe.id)}>
                    Delete
                  </button>

                </div>
              )}

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default Recipes;
