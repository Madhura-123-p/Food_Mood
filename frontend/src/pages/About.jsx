
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="inner-page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">OUR STORY</p>
          <h1>Food brings people and feelings together.</h1>
          <p>
            Welcome to Food_Mood, where every mood deserves a delicious meal.
          </p>
        </div>
      </section>

      <section className="container about-content">
        <div className="about-text">
          <p className="eyebrow">WHO WE ARE</p>
          <h2>More than just recipes</h2>
          <p>
            Food_Mood is an interactive recipe platform designed to make
            discovering food easier, more personal and enjoyable.
          </p>
          <p>
            We believe food is connected with emotions, preferences and
            everyday experiences. Sometimes we want comfort food, sometimes
            something fresh, and sometimes just a little treat.
          </p>
          <p>
            Our goal is to help you discover recipes that fit the way you feel.
          </p>
          <Link to="/recipes" className="btn primary">
            Explore Recipes
          </Link>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1000&q=85"
            alt="Fresh ingredients arranged on a table"
          />
        </div>
      </section>

      <section className="section soft-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">WHAT WE BELIEVE</p>
            <h2>Our little philosophy</h2>
          </div>

          <div className="values-grid">
            <article className="value-card">
              <span>❤️</span>
              <h3>Food with feeling</h3>
              <p>Choose recipes that match your mood and cravings.</p>
            </article>

            <article className="value-card">
              <span>🥗</span>
              <h3>Simple discovery</h3>
              <p>Find recipes without making the process complicated.</p>
            </article>

            <article className="value-card">
              <span>👩‍🍳</span>
              <h3>Enjoy cooking</h3>
              <p>Make everyday cooking a little more enjoyable.</p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
