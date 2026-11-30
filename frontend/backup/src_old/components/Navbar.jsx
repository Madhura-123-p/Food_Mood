
import { Link, NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = sessionStorage.getItem("token");

  function handleLogout() {
    localStorage;
    sessionStorage.removeItem("user");
    navigate("/");
    window.location.reload();
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">

        <Link to="/" className="nav-logo">
          <span>👨‍🍳</span> Food_Mood
        </Link>

        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/recipes">Recipes</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>

        {token ? (
          <button className="nav-login" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <Link to="/login" className="nav-login">
            Login
          </Link>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
