import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

// Create context
export const AuthContext = createContext();

// Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);  // user info
  const [loading, setLoading] = useState(true);
 

  // Load user info from backend once
  const loadUser = async () => {
    const token = localStorage.getItem("token");
    
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get("http://localhost:8080/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(res)
      setUser(res.data.user);  // store user info
    } catch (err) {
      console.error("Failed to load user", err);
      localStorage.removeItem("token"); // optional: clear invalid token
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser(); // load user once when app starts
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading,loadUser }}>
      {children}
    </AuthContext.Provider>
  );
};
