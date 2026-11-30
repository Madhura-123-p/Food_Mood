
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">

        <p>© 2026 Food_Mood. All rights reserved.</p>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/recipes">Recipes</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <span>📘</span> &nbsp;
          <span>📷</span> &nbsp;
          <span>▶️</span>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
