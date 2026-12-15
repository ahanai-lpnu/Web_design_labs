import React, { createContext, useContext, useState } from "react";

export const AUTH_STORAGE_KEY = "authUserEmail";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const getStoredAuthEmail = () => {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const trimmed = raw.trim();
    if (!EMAIL_REGEX.test(trimmed)) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }
    return trimmed;
  } catch (error) {
    return null;
  }
};

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userEmail, setUserEmail] = useState(() => getStoredAuthEmail());

  const login = (email) => {
    const normalized = String(email).trim();
    localStorage.setItem(AUTH_STORAGE_KEY, normalized);
    setUserEmail(normalized);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setUserEmail(null);
  };

  return (
    <AuthContext.Provider
      value={{
        userEmail,
        isAuthenticated: Boolean(userEmail),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
