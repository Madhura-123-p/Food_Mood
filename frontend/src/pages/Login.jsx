
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import { useAuth } from "../AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isRegister = mode === "register";

  function switchMode() {
    setMode(isRegister ? "login" : "register");
    setName("");
    setEmail("");
    setPassword("");
    setError("");
    setMessage("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setMessage("");

    if (isRegister && name.trim().length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setSubmitting(true);

    try {
      if (isRegister) {
        await api.post("/auth/register", {
          name: name.trim(),
          email: email.trim(),
          password
        });
      }

      await login(email.trim(), password);
      navigate("/recipes");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-layout">

        <div className="login-visual">
          <p className="eyebrow">WELCOME TO FOOD_MOOD</p>
          <h1>Good food makes every mood better.</h1>
          <p>
            Discover recipes, explore new flavours and find
            something delicious for every day.
          </p>

          <div className="login-food-art">
            <span>🍝</span>
            <span>🥗</span>
            <span>🍓</span>
            <span>🍕</span>
          </div>
        </div>

        <div className="login-card">
          <div className="login-icon">👩‍🍳</div>

          <p className="eyebrow">
            {isRegister ? "JOIN OUR FOOD COMMUNITY" : "YOUR FOOD JOURNEY"}
          </p>

          <h2>{isRegister ? "Create Account" : "Welcome Back!"}</h2>

          <p className="login-description">
            {isRegister
              ? "Create an account and start exploring."
              : "Log in to discover recipes based on your mood."}
          </p>

          <form onSubmit={handleSubmit}>
            {isRegister && (
              <div className="form-field">
                <label>Your name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="form-field">
              <label>Email address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label>Password</label>
              <input
                type="password"
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength="6"
                required
              />
            </div>

            {error && <p className="message error">{error}</p>}
            {message && <p className="message success">{message}</p>}

            <button
              type="submit"
              className="btn primary full-button"
              disabled={submitting}
            >
              {submitting
                ? "Please wait..."
                : isRegister
                  ? "Create My Account"
                  : "Login"}
            </button>
          </form>

          <div className="login-switch">
            {isRegister
              ? "Already have an account?"
              : "Don't have an account?"}

            <button type="button" onClick={switchMode}>
              {isRegister ? "Login" : "Register"}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
