import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);

  // loading state
  const [loading, setLoading] = useState(true);

  // token ka restoration 
  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false); 
        return;
      }

      try {
        const res = await axios.get("http://localhost:3000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setUser(res.data.user);
        setUserRole(res.data.user.role);
      } catch (error) {
        localStorage.clear();
        setUser(null);
        setUserRole(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  // Manual login
  const login = ({ token, user }) => {
    localStorage.setItem("token", token);
    setUser(user);
    setUserRole(user.role);
  };

  // Manual logout
  const logout = () => {
    localStorage.clear();
    setUser(null);
    setUserRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, userRole, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
