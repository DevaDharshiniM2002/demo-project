import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("pitor-user")); } catch { return null; }
  });

  const login = (data) => {
    localStorage.setItem("pitor-user", JSON.stringify(data));
    setUser(data);
  };

  const logout = () => {
    localStorage.removeItem("pitor-user");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
