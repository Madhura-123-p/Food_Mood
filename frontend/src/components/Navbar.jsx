
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

function Navbar() {
  const { isAuthenticated, user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="site-header">
      <nav className="navbar container">
        <Link to="/" className="brand">
          Food<span>_Mood</span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/recipes">Recipes</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          {isAdmin && (
            <NavLink to="/admin/messages">Messages</NavLink>
          )}
        </div>

        <div className="nav-account">
          {isAuthenticated ? (
            <>
              <span className="nav-user">
                Hi, {user?.name?.split(" ")[0]}
              </span>
              <button className="nav-button" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="nav-button">
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
