
import { Link } from "react-router-dom";

const moods = [
  { name: "Happy", emoji: "😃" },
  { name: "Relaxed", emoji: "😌" },
  { name: "Stressed", emoji: "😣" },
  { name: "Romantic", emoji: "😍" },
  { name: "Sad", emoji: "🙁" },
  { name: "Energetic", emoji: "😆" }
];

const recipes = [
  {
    name: "Creamy Pasta",
    description: "A rich and creamy pasta dish perfect for a happy mood.",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700",
    mood: "Happy"
  },
  {
    name: "Chocolate Brownies",
    description: "A sweet treat for a better mood.",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700",
    mood: "Sad"
  },
  {
    name: "Fresh Garden Salad",
    description: "A light and healthy option.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
    mood: "Relaxed"
  },
  {
    name: "Vegetable Soup",
    description: "Warm and comforting.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
    mood: "Comfort"
  }
];

function Home() {
  return (
    <div className="page-content">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-inner">

          <div className="hero-content">
            <h1>
              Discover Recipes
              <br />
              Based on Your Mood
            </h1>

            <p>Good food. Good mood. Always!</p>

            <Link to="/recipes" className="orange-button">
              Explore Recipes →
            </Link>
          </div>

          <div className="hero-image-wrapper">
            <span className="hero-decoration">♡</span>

            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000"
              alt="Fresh and colourful food"
            />
          </div>

        </div>
      </section>

      {/* MOOD SECTION */}
      <section className="mood-section">
        <div className="section-container">

          <h2 className="section-title">
            How Are You Feeling Today?
          </h2>

          <div className="mood-grid">
            {moods.map((mood) => (
              <Link
                key={mood.name}
                to={`/recipes?mood=${encodeURIComponent(mood.name)}`}
                className="mood-card"
              >
                <span className="mood-emoji">{mood.emoji}</span>
                <h3>{mood.name}</h3>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* RECOMMENDED RECIPES */}
      <section className="recipe-section">
        <div className="section-container">

          <h2 className="section-title">
            Recommended Recipes
          </h2>

          <div className="recipe-grid">
            {recipes.map((recipe) => (
              <div className="recipe-card" key={recipe.name}>

                <img
                  src={recipe.image}
                  alt={recipe.name}
                  loading="lazy"
                />

                <div className="recipe-card-content">
                  <h3>{recipe.name}</h3>
                  <p>{recipe.description}</p>

                  <Link
                    to={`/recipes?mood=${encodeURIComponent(recipe.mood)}`}
                    className="orange-button"
                  >
                    View Recipes →
                  </Link>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="about-preview">

        <div>
          <h2>About Food_Mood</h2>

          <p>
            Food_Mood helps you find delicious recipes based on your mood.
            Whether you're happy, stressed, or just craving something tasty —
            we've got you covered!
          </p>

          <Link to="/about" className="orange-button">
            Learn More →
          </Link>
        </div>

        <div className="about-art">
          <div>👨‍🍳 ❤️</div>
          <h3>Cook Happy,<br />Feel Happy!</h3>
        </div>

      </section>

    </div>
  );
}

export default Home;
