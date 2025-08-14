import React, { createContext, useContext, useReducer, useEffect } from "react";
import axios from "axios";

// Set base URL for axios
axios.defaults.baseURL =
  process.env.NODE_ENV === "production" ? "" : "http://localhost:5001";

const AuthContext = createContext();

const initialState = {
  user: null,
  token: localStorage.getItem("token"),
  isAuthenticated: false,
  loading: true,
};

const authReducer = (state, action) => {
  switch (action.type) {
    case "USER_LOADED":
      return {
        ...state,
        isAuthenticated: true,
        loading: false,
        user: action.payload,
      };
    case "LOGIN_SUCCESS":
    case "REGISTER_SUCCESS":
      localStorage.setItem("token", action.payload.token);
      return {
        ...state,
        ...action.payload,
        isAuthenticated: true,
        loading: false,
      };
    case "AUTH_ERROR":
    case "LOGIN_FAIL":
    case "REGISTER_FAIL":
    case "LOGOUT":
      localStorage.removeItem("token");
      return {
        ...state,
        token: null,
        isAuthenticated: false,
        loading: false,
        user: null,
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Set auth token
  const setAuthToken = (token) => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }
  };

  // Load user
  const loadUser = async () => {
    const token = localStorage.getItem("token");
    console.log("LoadUser called, token exists:", !!token);

    if (token) {
      setAuthToken(token);
    } else {
      console.log("No token found, dispatching AUTH_ERROR");
      dispatch({ type: "AUTH_ERROR" });
      return;
    }

    try {
      console.log("Making request to /api/auth/me");
      const res = await axios.get("/api/auth/me");
      console.log("User loaded successfully:", res.data.user);
      dispatch({
        type: "USER_LOADED",
        payload: res.data.user,
      });
    } catch (err) {
      console.error("Load user error:", err.response?.data || err.message);
      localStorage.removeItem("token");
      dispatch({ type: "AUTH_ERROR" });
    }
  };

  // Register user
  const register = async (formData) => {
    try {
      const res = await axios.post("/api/auth/register", formData);

      // Set the token in axios headers immediately
      setAuthToken(res.data.token);

      dispatch({
        type: "REGISTER_SUCCESS",
        payload: res.data,
      });

      // Load user data after setting token
      await loadUser();
    } catch (err) {
      dispatch({
        type: "REGISTER_FAIL",
      });
      throw err;
    }
  };

  // Login user
  const login = async (formData) => {
    try {
      console.log("Attempting login with:", formData.email);
      const res = await axios.post("/api/auth/login", formData);
      console.log("Login response:", res.data);

      // Save token to localStorage first
      localStorage.setItem("token", res.data.token);
      console.log("Token saved to localStorage:", res.data.token);

      // Set the token in axios headers immediately
      setAuthToken(res.data.token);

      dispatch({
        type: "LOGIN_SUCCESS",
        payload: res.data,
      });

      // Load user data after setting token - but we don't need to since we have user data
      console.log("Setting user data directly from login response");
      dispatch({
        type: "USER_LOADED",
        payload: res.data.user,
      });
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      dispatch({
        type: "LOGIN_FAIL",
      });
      throw err;
    }
  };

  // Logout
  const logout = () => {
    dispatch({ type: "LOGOUT" });
  };

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        register,
        login,
        logout,
        loadUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
