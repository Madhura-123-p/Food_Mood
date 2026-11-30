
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

        setMessage("Registration successful. Logging you in...");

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
    <div className="login-container">

      <div className="login-card">

        <h2>
          {isRegister ? "Create Your Food_Mood Account" : "Welcome Back!"}
        </h2>

        <p>
          {isRegister
            ? "Join Food_Mood and explore recipes."
            : "Login to discover recipes based on your mood."}
        </p>

        <form onSubmit={handleSubmit}>

          {isRegister && (
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="message error">{error}</p>
          )}

          {message && (
            <p className="message success">{message}</p>
          )}

          <button type="submit" disabled={submitting}>
            {submitting
              ? "Please wait..."
              : isRegister
                ? "Register"
                : "Login"}
          </button>

        </form>

        <p>
          {isRegister
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            type="button"
            className="switch-button"
            onClick={switchMode}
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </p>

      </div>

    </div>
  );
}

export default Login;
