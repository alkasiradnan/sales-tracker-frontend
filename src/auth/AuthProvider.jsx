import { createContext, useEffect, useState } from "react";
import { api } from "../api/apiClient";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On app load, try to fetch profile
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return setLoading(false);

    api("/users/me")
      .then((res) => setUser(res.data))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const res = await api("/auth/login", {
      method: "POST",
      body: { email, password }
    });

    localStorage.setItem("token", res.token);
    setUser(res.user);

    return res.user;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
