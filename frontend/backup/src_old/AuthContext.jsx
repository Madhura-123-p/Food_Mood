
import {
  createContext,
  useContext,
  useMemo,
  useState
} from "react";

import api from "./services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("fm_token");
    const storedUser = localStorage.getItem("fm_user");

    if (!token || !storedUser) {
      return null;
    }

    try {
      return JSON.parse(storedUser);
    } catch {
      return null;
    }
  });

  // Login function
  async function login(email, password) {

    const response = await api.post("/auth/login", {
      email,
      password
    });

    const data = response.data;

    localStorage.setItem("fm_token", data.token);
    localStorage.setItem("fm_user", JSON.stringify(data.user));

    setUser(data.user);

    return data.user;
  }

  // Logout function
  function logout() {

    localStorage.removeItem("fm_token");
    localStorage.removeItem("fm_user");

    setUser(null);
  }

  const value = useMemo(() => ({
    user,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === "admin",
    login,
    logout
  }), [user]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook
export function useAuth() {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
