
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Link to="/" className="footer-brand">Food_Mood</Link>
          <p>Good food. Good mood. Always!</p>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/recipes">Recipes</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} Food_Mood. Made for food lovers ♥
        </p>
      </div>
    </footer>
  );
}

export default Footer;
