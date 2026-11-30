
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import api from "../services/api";
import { useAuth } from "../AuthContext";

const moods = ["All", "Comfort", "Happy", "Energetic", "Relaxed"];

const fallbackImage =
  "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80";

function Recipes() {
  const { user, isAdmin, isAuthenticated, logout } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedMood = searchParams.get("mood") || "All";

  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");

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

      const result = Array.isArray(response.data)
        ? response.data
        : response.data.data;

      setRecipes(Array.isArray(result) ? result : []);
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        setError("Your session has expired. Please log in again.");
        return;
      }

      setError(
        err.response?.data?.message || "Unable to load recipes."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!isAuthenticated) {
      setRecipes([]);
      setLoading(false);
      return;
    }

    fetchRecipes();
  }, [isAuthenticated]);

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesMood =
        selectedMood === "All" || recipe.mood === selectedMood;

      const matchesSearch =
        recipe.title?.toLowerCase().includes(search.toLowerCase()) ||
        recipe.description?.toLowerCase().includes(search.toLowerCase());

      return matchesMood && matchesSearch;
    });
  }, [recipes, selectedMood, search]);

  function chooseMood(value) {
    if (value === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ mood: value });
    }
  }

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
      setError("Enter at least one ingredient and instruction.");
      return;
    }

    setSaving(true);

    try {
      if (editingId !== null) {
        await api.put(`/recipes/${editingId}`, recipeData);
        setMessage("Recipe updated successfully.");
      } else {
        await api.post("/recipes", recipeData);
        setMessage("Recipe added successfully.");
      }

      resetForm();
      await fetchRecipes();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save recipe."
      );
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(recipe) {
    setEditingId(recipe.id);
    setTitle(recipe.title || "");
    setDescription(recipe.description || "");
    setMood(recipe.mood || "Comfort");
    setPrepTime(String(recipe.prep_time || ""));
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

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this recipe?"
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      await api.delete(`/recipes/${id}`);
      setMessage("Recipe deleted successfully.");

      if (editingId === id) resetForm();

      await fetchRecipes();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete recipe."
      );
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="recipes-page">
        <section className="container login-required">
          <span>🍽️</span>
          <h1>Your next favourite recipe is waiting!</h1>
          <p>Please log in to explore recipes from Food_Mood.</p>
          <Link to="/login" className="btn primary">
            Login to Explore
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="recipes-page">
      <section className="recipes-hero">
        <div className="container">
          <p className="eyebrow">A PLATE FOR EVERY MOOD</p>
          <h1>Explore Our Recipes</h1>
          <p>
            Welcome, {user?.name || "Food Lover"}! Find something
            delicious to cook today.
          </p>
        </div>
      </section>

      <section className="container recipes-content">
        {isAdmin && (
          <section className="recipe-form-card">
            <div className="form-heading">
              <div>
                <p className="eyebrow">ADMIN PANEL</p>
                <h2>
                  {editingId !== null ? "Update Recipe" : "Add a New Recipe"}
                </h2>
              </div>
              <span className="admin-label">Administrator</span>
            </div>

            <form onSubmit={handleSubmit} className="recipe-form">
              <div className="form-grid">
                <div className="form-field">
                  <label>Recipe title</label>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Creamy Mushroom Pasta"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Mood</label>
                  <select
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                  >
                    {moods.slice(1).map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label>Preparation time (minutes)</label>
                  <input
                    type="number"
                    min="1"
                    value={prepTime}
                    onChange={(e) => setPrepTime(e.target.value)}
                    placeholder="30"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Image URL (optional)</label>
                  <input
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
              </div>

              <div className="form-field">
                <label>Description</label>
                <textarea
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your recipe..."
                  required
                />
              </div>

              <div className="form-field">
                <label>Ingredients (separate with commas)</label>
                <textarea
                  rows="3"
                  value={ingredients}
                  onChange={(e) => setIngredients(e.target.value)}
                  placeholder="Pasta, tomato, olive oil, garlic"
                  required
                />
              </div>

              <div className="form-field">
                <label>Instructions (one step per line)</label>
                <textarea
                  rows="5"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder={"Boil the pasta.\nPrepare the sauce.\nMix and serve."}
                  required
                />
              </div>

              <div className="form-actions">
                <button className="btn primary" type="submit" disabled={saving}>
                  {saving
                    ? "Saving..."
                    : editingId !== null
                      ? "Update Recipe"
                      : "Add Recipe"}
                </button>

                {editingId !== null && (
                  <button
                    className="btn secondary"
                    type="button"
                    onClick={resetForm}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </section>
        )}

        {message && <p className="message success">{message}</p>}
        {error && <p className="message error">{error}</p>}

        <div className="recipe-tools">
          <div>
            <p className="eyebrow">FIND YOUR FAVOURITE</p>
            <h2>What sounds delicious?</h2>
          </div>

          <input
            className="recipe-search"
            type="search"
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-row">
          {moods.map((item) => (
            <button
              key={item}
              type="button"
              className={`filter-button ${selectedMood === item ? "active" : ""}`}
              onClick={() => chooseMood(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="recipe-results-heading">
          <h2>
            {selectedMood === "All" ? "All Recipes" : `${selectedMood} Recipes`}
          </h2>
          <span>{filteredRecipes.length} found</span>
        </div>

        {loading && <p className="loading-text">Loading delicious recipes...</p>}

        {!loading && filteredRecipes.length === 0 && (
          <div className="empty-state">
            <span>🥣</span>
            <h3>No recipes found</h3>
            <p>Try another mood or search for something else.</p>
            <button className="btn secondary" onClick={() => {
              chooseMood("All");
              setSearch("");
            }}>
              Clear Filters
            </button>
          </div>
        )}

        <div className="recipe-list-grid">
          {filteredRecipes.map((recipe) => (
            <article className="full-recipe-card" key={recipe.id}>
              <div className="full-recipe-image">
                <img
                  src={recipe.image_url || fallbackImage}
                  alt={recipe.title}
                  onError={(event) => {
                    event.currentTarget.src = fallbackImage;
                  }}
                />
                <span className="recipe-mood-badge">{recipe.mood}</span>
              </div>

              <div className="full-recipe-body">
                <div className="recipe-card-top">
                  <h3>{recipe.title}</h3>
                  <span>⏱ {recipe.prep_time} min</span>
                </div>

                <p className="recipe-description">{recipe.description}</p>

                <div className="recipe-detail">
                  <h4>Ingredients</h4>
                  {Array.isArray(recipe.ingredients) &&
                    recipe.ingredients.length > 0 ? (
                    <ul>
                      {recipe.ingredients.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>Ingredients not provided.</p>
                  )}
                </div>

                <div className="recipe-detail">
                  <h4>How to prepare</h4>
                  {Array.isArray(recipe.instructions) &&
                    recipe.instructions.length > 0 ? (
                    <ol>
                      {recipe.instructions.map((step, index) => (
                        <li key={index}>{step}</li>
                      ))}
                    </ol>
                  ) : (
                    <p>Instructions not provided.</p>
                  )}
                </div>

                {isAdmin && (
                  <div className="recipe-actions">
                    <button
                      className="btn secondary"
                      onClick={() => handleEdit(recipe)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn danger"
                      onClick={() => handleDelete(recipe.id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Recipes;
