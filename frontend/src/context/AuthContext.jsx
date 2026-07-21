import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { loginUser } from "../api/auth.api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");

    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
    }

    setLoading(false);
  }, []);

  // ============================
  // LOGIN
  // ============================

  const login = async (credentials) => {
    const response = await loginUser(credentials);

    const token = response.data.data.token;
    const user = response.data.data.user;

    localStorage.setItem("token", token);
    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    setToken(token);
    setUser(user);

    return response.data;
  };

  // ============================
  // LOGOUT
  // ============================

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setToken(null);
  };

  // ============================
  // UPDATE USER
  // (Useful after editing profile)
  // ============================

  const updateUser = (updatedUser) => {
    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    setUser(updatedUser);
  };

  // ============================
  // ROLE HELPERS
  // ============================

  const isAdmin =
    user?.role === "Admin" ||
    user?.role_name === "Admin";

  const isEmployee =
    user?.role === "Employee" ||
    user?.role_name === "Employee";

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        logout,
        updateUser,
        isAdmin,
        isEmployee,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);