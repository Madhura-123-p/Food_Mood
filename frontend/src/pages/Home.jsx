
import { Link } from "react-router-dom";

const moods = [
  {
    name: "Comfort",
    emoji: "🍲",
    description: "Warm and cosy food"
  },
  {
    name: "Happy",
    emoji: "🍓",
    description: "Bright and cheerful food"
  },
  {
    name: "Energetic",
    emoji: "🥗",
    description: "Fresh and healthy food"
  },
  {
    name: "Relaxed",
    emoji: "🥞",
    description: "Easy-going treats"
  }
];

const featuredRecipes = [
  {
    name: "Garden Pasta",
    time: "30 minutes",
    mood: "Comfort",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Rainbow Salad",
    time: "15 minutes",
    mood: "Energetic",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Classic Pizza",
    time: "45 minutes",
    mood: "Happy",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80"
  }
];

function Home() {
  return (
    <div className="home-page">

      <section className="hero-section">
        <div className="container hero-inner">

          <div className="hero-content">
            <p className="eyebrow">GOOD FOOD, GOOD MOOD</p>

            <h1>
              What are you in the mood to eat today?
            </h1>

            <p className="hero-description">
              Discover delicious recipes that match your cravings.
              Find something tasty for every mood!
            </p>

            <div className="hero-actions">
              <Link to="/recipes" className="btn primary">
                Explore Recipes
              </Link>

              <Link to="/about" className="btn secondary">
                About Us
              </Link>
            </div>

            <div className="hero-note">
              <span>♡</span> Made with love for food lovers
            </div>
          </div>

          <div className="hero-image-wrap">
            <div className="hero-image-decoration">GOOD FOOD</div>
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85"
              alt="Colourful healthy food bowl"
            />
            <div className="hero-floating-card">
              <span>🥗</span>
              <div>
                <strong>Fresh & Delicious</strong>
                <small>Find your happy plate</small>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="section mood-section">
        <div className="container">

          <div className="section-heading">
            <p className="eyebrow">CHOOSE YOUR VIBE</p>
            <h2>Find food for your mood</h2>
            <p>Tell us how you feel. We'll help you find something delicious.</p>
          </div>

          <div className="mood-grid">
            {moods.map((mood) => (
              <Link
                key={mood.name}
                to={`/recipes?mood=${encodeURIComponent(mood.name)}`}
                className="mood-card"
              >
                <span className="mood-icon">{mood.emoji}</span>
                <h3>{mood.name}</h3>
                <p>{mood.description}</p>
                <span className="mood-arrow">Explore →</span>
              </Link>
            ))}
          </div>

        </div>
      </section>

      <section className="section soft-section">
        <div className="container">

          <div className="section-heading">
            <p className="eyebrow">MADE FOR YOUR CRAVINGS</p>
            <h2>Popular Recipes</h2>
            <p>A little inspiration for your next delicious meal.</p>
          </div>

          <div className="card-grid three">
            {featuredRecipes.map((recipe) => (
              <article className="home-recipe-card" key={recipe.name}>
                <img src={recipe.image} alt={recipe.name} loading="lazy" />

                <div className="recipe-info">
                  <span className="mood-tag">{recipe.mood}</span>
                  <h3>{recipe.name}</h3>
                  <p>⏱ {recipe.time}</p>

                  <Link
                    to={`/recipes?mood=${encodeURIComponent(recipe.mood)}`}
                    className="text-link"
                  >
                    Find recipes →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="center-action">
            <Link to="/recipes" className="btn primary">
              View All Recipes
            </Link>
          </div>

        </div>
      </section>

      <section className="about-preview">
        <div className="container about-preview-inner">
          <div>
            <p className="eyebrow">A LITTLE ABOUT US</p>
            <h2>Food tastes better when it matches your mood.</h2>
            <p>
              Food_Mood makes discovering recipes simple and enjoyable.
              Whether you want something comforting, refreshing or sweet,
              there's always something worth cooking.
            </p>
            <Link to="/about" className="btn primary">
              Discover Our Story
            </Link>
          </div>

          <div className="about-preview-art">
            <span>🍊</span>
            <span>🍓</span>
            <span>🥑</span>
            <span>🍋</span>
            <h3>Cook Happy.<br />Feel Happy!</h3>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
