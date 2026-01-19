import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    role: null,
    user: null,
  });

  const login = (userData) => {
    setAuth({
      isAuthenticated: true,
      role: userData.role,
      user: userData,
    });
  };

  const logout = () => {
    setAuth({
      isAuthenticated: false,
      role: null,
      user: null,
    });
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
